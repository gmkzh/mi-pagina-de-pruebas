import { Card, CardBody, Heading, SimpleGrid, Stack, Stat, StatLabel, StatNumber, Table, Tbody, Td, Th, Thead, Tr } from '@chakra-ui/react';

import { MainLayout } from '../components/layout/MainLayout';
import { useAnalyticsOperators, useAnalyticsOverview } from '../api/hooks';

const DashboardPage = () => {
  const { data: overview } = useAnalyticsOverview();
  const { data: operators } = useAnalyticsOperators();

  return (
    <MainLayout title="Dashboard">
      <SimpleGrid columns={{ base: 1, md: 4 }} gap={6} mb={8}>
        <StatCard label="Leads" value={overview?.leadsCount ?? 0} />
        <StatCard label="Ganados" value={overview?.wonCount ?? 0} />
        <StatCard label="Perdidos" value={overview?.lostCount ?? 0} />
        <StatCard
          label="Conversion Rate"
          value={`${Math.round((overview?.conversionRate ?? 0) * 100)}%`}
        />
      </SimpleGrid>

      <Card>
        <CardBody>
          <Heading size="md" mb={4}>
            Productividad por operador
          </Heading>
          <Table size="sm">
            <Thead>
              <Tr>
                <Th>Operador</Th>
                <Th isNumeric>Conversaciones</Th>
                <Th isNumeric>Mensajes enviados</Th>
              </Tr>
            </Thead>
            <Tbody>
              {operators?.map((operator) => (
                <Tr key={operator.id}>
                  <Td>{operator.name}</Td>
                  <Td isNumeric>{operator.conversations}</Td>
                  <Td isNumeric>{operator.outboundMessages}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </CardBody>
      </Card>
    </MainLayout>
  );
};

const StatCard = ({ label, value }: { label: string; value: number | string }) => (
  <Card>
    <CardBody>
      <Stack spacing={1}>
        <Stat>
          <StatLabel>{label}</StatLabel>
          <StatNumber>{value}</StatNumber>
        </Stat>
      </Stack>
    </CardBody>
  </Card>
);

export default DashboardPage;
