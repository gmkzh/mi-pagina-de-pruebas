import { ReactNode } from 'react';
import { Box, Flex } from '@chakra-ui/react';

import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

interface MainLayoutProps {
  title: string;
  actions?: ReactNode;
  children: ReactNode;
}

export const MainLayout = ({ title, actions, children }: MainLayoutProps) => (
  <Flex minH="100vh" bg="gray.50">
    <Sidebar />
    <Flex flex="1" direction="column">
      <Topbar title={title} actions={actions} />
      <Box as="main" flex="1" p={6} overflowY="auto">
        {children}
      </Box>
    </Flex>
  </Flex>
);
