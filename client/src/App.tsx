import { Suspense } from 'react';
import { Spinner, Stack } from '@chakra-ui/react';

import { AppRoutes } from './routes/AppRoutes';

const App = () => (
  <Suspense
    fallback={
      <Stack minH="100vh" align="center" justify="center">
        <Spinner size="xl" />
      </Stack>
    }
  >
    <AppRoutes />
  </Suspense>
);

export default App;
