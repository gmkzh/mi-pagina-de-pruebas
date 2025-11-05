import { useMemo } from 'react';
import { Box, Flex, Icon, Link as ChakraLink, Text } from '@chakra-ui/react';
import { Link, useLocation } from 'react-router-dom';
import {
  FiActivity,
  FiBarChart2,
  FiHome,
  FiMessageCircle,
  FiSettings,
  FiUsers,
} from 'react-icons/fi';

import { useAuthStore } from '../../store/useAuthStore';

export const Sidebar = () => {
  const location = useLocation();
  const { user } = useAuthStore();

  const links = useMemo(
    () => [
      { label: 'Dashboard', to: '/', icon: FiHome },
      { label: 'Leads', to: '/leads', icon: FiUsers },
      { label: 'Conversaciones', to: '/conversations', icon: FiMessageCircle },
      { label: 'Flujos', to: '/flows', icon: FiActivity, roles: ['ADMIN', 'SUPERVISOR'] },
      { label: 'Analítica', to: '/analytics', icon: FiBarChart2, roles: ['ADMIN', 'SUPERVISOR', 'ANALYST'] },
      { label: 'Configuración', to: '/settings', icon: FiSettings, roles: ['ADMIN'] },
    ],
    [],
  );

  return (
    <Box w="72" bg="white" borderRightWidth="1px" py={6} px={4} display={{ base: 'none', md: 'block' }}>
      <Text fontWeight="bold" fontSize="xl" mb={8} color="teal.500">
        WhatsApp CRM
      </Text>
      <Flex direction="column" gap={2}>
        {links
          .filter((link) => !link.roles || (user && link.roles.includes(user.role)))
          .map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <ChakraLink
                key={link.to}
                as={Link}
                to={link.to}
                px={3}
                py={2.5}
                borderRadius="md"
                bg={isActive ? 'teal.50' : 'transparent'}
                color={isActive ? 'teal.600' : 'gray.600'}
                fontWeight={isActive ? 'semibold' : 'medium'}
                _hover={{ textDecoration: 'none', bg: 'teal.50', color: 'teal.600' }}
              >
                <Flex align="center" gap={3}>
                  <Icon as={link.icon} boxSize={4} />
                  <Text>{link.label}</Text>
                </Flex>
              </ChakraLink>
            );
          })}
      </Flex>
    </Box>
  );
};
