import { useEffect, useState } from 'react';
import {
  Badge,
  Box,
  Button,
  Card,
  CardBody,
  Code,
  Flex,
  Heading,
  HStack,
  IconButton,
  Spacer,
  Stack,
  Text,
  Textarea,
  VStack,
  useToast,
} from '@chakra-ui/react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { FiPlay, FiSave } from 'react-icons/fi';

import { useFlows } from '../api/hooks';
import { apiClient } from '../api/client';
import { MainLayout } from '../components/layout/MainLayout';
import { Flow } from '../types/api';

const FlowBuilderPage = () => {
  const toast = useToast();
  const queryClient = useQueryClient();
  const { data: flows } = useFlows();
  const [selected, setSelected] = useState<Flow | null>(null);
  const [definition, setDefinition] = useState('{}');

  useEffect(() => {
    if (!selected && flows?.length) {
      setSelected(flows[0]);
      setDefinition(JSON.stringify(flows[0].definition ?? {}, null, 2));
    }
  }, [flows, selected]);

  const updateMutation = useMutation({
    mutationFn: async (payload: { id: string; definition: string }) => {
      const parsed = JSON.parse(payload.definition);
      await apiClient.put(`/flows/${payload.id}`, { definition: parsed });
      return parsed;
    },
    onSuccess: (parsedDefinition) => {
      queryClient.invalidateQueries({ queryKey: ['flows'] });
      setSelected((prev) => (prev ? { ...prev, definition: parsedDefinition } : prev));
      toast({ status: 'success', title: 'Flujo actualizado' });
    },
    onError: () => {
      toast({ status: 'error', title: 'JSON inválido' });
    },
  });

  const toggleMutation = useMutation({
    mutationFn: async (payload: { id: string; active: boolean }) => {
      await apiClient.post(`/flows/${payload.id}/toggle`, { active: payload.active });
      return payload.active;
    },
    onSuccess: (active) => {
      queryClient.invalidateQueries({ queryKey: ['flows'] });
      setSelected((prev) => (prev ? { ...prev, active } : prev));
      toast({ status: 'success', title: 'Estado actualizado' });
    },
    onError: () => {
      toast({ status: 'error', title: 'No se pudo actualizar el estado' });
    },
  });

  const handleSelect = (flow: Flow) => {
    setSelected(flow);
    setDefinition(JSON.stringify(flow.definition ?? {}, null, 2));
  };

  const handleSave = () => {
    if (!selected) return;
    updateMutation.mutate({ id: selected.id, definition });
  };

  const handleToggle = () => {
    if (!selected) return;
    toggleMutation.mutate({ id: selected.id, active: !selected.active });
  };

  return (
    <MainLayout title="Flujos">
      <Flex gap={6} align="stretch">
        <Card flex="0 0 320px" overflow="hidden">
          <CardBody>
            <Stack spacing={3}>
              <Heading size="sm">Mis flujos</Heading>
              <VStack align="stretch" spacing={2}>
                {flows?.map((flow) => (
                  <FlowCard
                    key={flow.id}
                    flow={flow}
                    isActive={selected?.id === flow.id}
                    onClick={() => handleSelect(flow)}
                  />
                ))}
              </VStack>
            </Stack>
          </CardBody>
        </Card>

        <Card flex="1">
          <CardBody>
            {selected ? (
              <Stack spacing={4} h="full">
                <HStack>
                  <Heading size="md">{selected.name}</Heading>
                  <Badge colorScheme={selected.active ? 'green' : 'gray'}>
                    {selected.active ? 'Activo' : 'Inactivo'}
                  </Badge>
                  <Spacer />
                  <IconButton
                    aria-label="Guardar"
                    icon={<FiSave />}
                    onClick={handleSave}
                    isLoading={updateMutation.isPending}
                  />
                  <IconButton
                    aria-label="Activar / desactivar"
                    icon={<FiPlay />}
                    onClick={handleToggle}
                    isLoading={toggleMutation.isPending}
                  />
                </HStack>
                <Text color="gray.500">Define el flujo en formato JSON (DSL por nodos y transiciones).</Text>
                <Textarea
                  flex="1"
                  value={definition}
                  onChange={(event) => setDefinition(event.target.value)}
                  fontFamily="mono"
                  whiteSpace="pre"
                />
                <Box>
                  <Text fontWeight="semibold" mb={2}>
                    Ejemplo de DSL
                  </Text>
                  <Code display="block" whiteSpace="pre" p={4} borderRadius="md" bg="gray.900" color="gray.100">
{`{
  "nodes": [
    { "id": "start", "type": "trigger", "event": "message.received" },
    { "id": "reply", "type": "send_message", "template": "Hola {{name}}" }
  ],
  "edges": [
    { "from": "start", "to": "reply" }
  ]
}`}
                  </Code>
                </Box>
              </Stack>
            ) : (
              <Flex h="100%" align="center" justify="center" color="gray.500">
                <Text>Selecciona un flujo para editarlo</Text>
              </Flex>
            )}
          </CardBody>
        </Card>
      </Flex>
    </MainLayout>
  );
};

const FlowCard = ({ flow, isActive, onClick }: { flow: Flow; isActive: boolean; onClick: () => void }) => (
  <Button
    variant="outline"
    justifyContent="space-between"
    onClick={onClick}
    borderColor={isActive ? 'teal.500' : 'gray.200'}
    bg={isActive ? 'teal.50' : 'white'}
  >
    <Stack align="flex-start" spacing={1}>
      <Text fontWeight="semibold">{flow.name}</Text>
      <Text fontSize="xs" color="gray.500">
        {new Date(flow.updatedAt).toLocaleString()}
      </Text>
    </Stack>
    <Badge colorScheme={flow.active ? 'green' : 'gray'}>{flow.active ? 'ON' : 'OFF'}</Badge>
  </Button>
);

export default FlowBuilderPage;
