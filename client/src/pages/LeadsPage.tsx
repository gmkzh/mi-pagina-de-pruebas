import {
  Badge,
  Button,
  Card,
  CardBody,
  HStack,
  Input,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Table,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
} from '@chakra-ui/react';
import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';

import { useLeads } from '../api/hooks';
import { MainLayout } from '../components/layout/MainLayout';
import { Lead } from '../types/api';

const statusColor: Record<string, string> = {
  NEW: 'gray',
  IN_PROGRESS: 'blue',
  WON: 'green',
  LOST: 'red',
};

const LeadsPage = () => {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<string | undefined>();
  const { data: leads } = useLeads({ search, status });

  return (
    <MainLayout
      title="Leads"
      actions={
        <HStack spacing={3}>
          <Input
            placeholder="Buscar por nombre, correo o teléfono"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            bg="white"
            w="300px"
          />
          <Menu>
            <MenuButton as={Button} rightIcon={<FiChevronDown />}>
              {status ? `Estado: ${status}` : 'Todos los estados'}
            </MenuButton>
            <MenuList>
              <MenuItem onClick={() => setStatus(undefined)}>Todos</MenuItem>
              {Object.keys(statusColor).map((key) => (
                <MenuItem key={key} onClick={() => setStatus(key)}>
                  {key}
                </MenuItem>
              ))}
            </MenuList>
          </Menu>
        </HStack>
      }
    >
      <Card>
        <CardBody>
          <Table size="sm">
            <Thead>
              <Tr>
                <Th>Nombre</Th>
                <Th>Correo</Th>
                <Th>Teléfono</Th>
                <Th>Estado</Th>
                <Th>Asignado</Th>
              </Tr>
            </Thead>
            <Tbody>
              {leads?.map((lead: Lead) => (
                <Tr key={lead.id}>
                  <Td>{lead.fullName}</Td>
                  <Td>{lead.email ?? '-'}</Td>
                  <Td>{lead.phone ?? '-'}</Td>
                  <Td>
                    <Badge colorScheme={statusColor[lead.status] ?? 'gray'}>{lead.status}</Badge>
                  </Td>
                  <Td>{lead.owner?.fullName ?? 'Sin asignar'}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </CardBody>
      </Card>
    </MainLayout>
  );
};

export default LeadsPage;
