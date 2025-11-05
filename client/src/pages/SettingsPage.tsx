import { Card, CardBody, FormControl, FormLabel, Heading, Input, Stack, Switch, Text } from '@chakra-ui/react';

import { MainLayout } from '../components/layout/MainLayout';

const SettingsPage = () => (
  <MainLayout title="Configuración">
    <Stack spacing={6} maxW="2xl">
      <Card>
        <CardBody>
          <Heading size="md" mb={4}>
            Credenciales de WhatsApp
          </Heading>
          <Stack spacing={4}>
            <FormControl>
              <FormLabel>Access Token</FormLabel>
              <Input type="password" placeholder="Configurar en backend (.env)" value="" readOnly />
              <Text fontSize="sm" color="gray.500" mt={1}>
                Gestiona tus tokens en la configuración del servidor para mayor seguridad.
              </Text>
            </FormControl>
            <FormControl>
              <FormLabel>Phone Number ID</FormLabel>
              <Input placeholder="Configurar en backend (.env)" value="" readOnly />
            </FormControl>
          </Stack>
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <Heading size="md" mb={4}>
            Preferencias del espacio de trabajo
          </Heading>
          <Stack spacing={4}>
            <FormControl display="flex" alignItems="center" justifyContent="space-between">
              <FormLabel mb="0">Asignación automática de conversaciones</FormLabel>
              <Switch colorScheme="teal" isChecked={false} isDisabled />
            </FormControl>
            <FormControl display="flex" alignItems="center" justifyContent="space-between">
              <FormLabel mb="0">Habilitar modo vacaciones</FormLabel>
              <Switch colorScheme="teal" isChecked={false} isDisabled />
            </FormControl>
          </Stack>
        </CardBody>
      </Card>
    </Stack>
  </MainLayout>
);

export default SettingsPage;
