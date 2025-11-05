import { Card, CardBody, Heading, SimpleGrid, Stack, Text } from '@chakra-ui/react';

import { useAnalyticsOverview, useAnalyticsOperators } from '../api/hooks';
import { MainLayout } from '../components/layout/MainLayout';

const AnalyticsPage = () => {
  const { data: overview } = useAnalyticsOverview();
  const { data: operators } = useAnalyticsOperators();

  return (
    <MainLayout title="Analítica">
      <SimpleGrid columns={{ base: 1, md: 3 }} gap={6} mb={8}>
        <AnalyticsCard title="Leads totales" value={overview?.leadsCount ?? 0} />
        <AnalyticsCard title="Conversaciones" value={overview?.conversationsCount ?? 0} />
        <AnalyticsCard
          title="Tasa de conversión"
          value={`${Math.round((overview?.conversionRate ?? 0) * 100)}%`}
        />
      </SimpleGrid>

      <Card>
        <CardBody>
          <Heading size="md" mb={4}>
            Operadores destacados
          </Heading>
          <Stack spacing={3}>
            {operators?.map((operator) => (
              <Stack
                key={operator.id}
                direction="row"
                justify="space-between"
                borderWidth="1px"
                borderRadius="md"
                px={4}
                py={3}
              >
                <Stack spacing={0}>
                  <Text fontWeight="semibold">{operator.name}</Text>
                  <Text fontSize="sm" color="gray.500">
                    {operator.conversations} conversaciones activas
                  </Text>
                </Stack>
                <Text fontWeight="bold">{operator.outboundMessages} mensajes</Text>
              </Stack>
            ))}
          </Stack>
        </CardBody>
      </Card>
    </MainLayout>
  );
};

const AnalyticsCard = ({ title, value }: { title: string; value: number | string }) => (
  <Card>
    <CardBody>
      <Heading size="sm" color="gray.500" mb={2}>
        {title}
      </Heading>
      <Text fontSize="2xl" fontWeight="bold">
        {value}
      </Text>
    </CardBody>
  </Card>
);

export default AnalyticsPage;
