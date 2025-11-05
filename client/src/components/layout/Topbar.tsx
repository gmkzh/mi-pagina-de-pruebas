import { ReactNode } from 'react';
import { Avatar, Box, Button, Flex, Heading, HStack, Text, VStack } from '@chakra-ui/react';

import { useAuthStore } from '../../store/useAuthStore';

interface TopbarProps {
  title: string;
  actions?: ReactNode;
}

export const Topbar = ({ title, actions }: TopbarProps) => {
  const { user, signOut } = useAuthStore();

  return (
    <Flex
      as="header"
      bg="white"
      borderBottomWidth="1px"
      px={6}
      py={4}
      align="center"
      justify="space-between"
      gap={4}
    >
      <Heading size="md" color="gray.700">
        {title}
      </Heading>
      <HStack spacing={4}>
        {actions && <Box>{actions}</Box>}
        <HStack spacing={3} align="center">
          <VStack spacing={0} align="flex-end">
            <Text fontSize="sm" fontWeight="semibold">
              {user?.fullName ?? user?.email}
            </Text>
            <Text fontSize="xs" color="gray.500">
              {user?.role}
            </Text>
          </VStack>
          <Avatar size="sm" name={user?.fullName} bg="teal.500" color="white" />
          <Button size="sm" variant="ghost" onClick={signOut}>
            Cerrar sesión
          </Button>
        </HStack>
      </HStack>
    </Flex>
  );
};
