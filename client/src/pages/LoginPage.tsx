import { FormEvent, useState } from 'react';
import {
  Alert,
  AlertIcon,
  Box,
  Button,
  Card,
  CardBody,
  Heading,
  Input,
  Stack,
  Text,
} from '@chakra-ui/react';
import { useNavigate, useLocation } from 'react-router-dom';

import { useSignIn } from '../api/hooks';

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const { mutateAsync, isPending, isError } = useSignIn();

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    await mutateAsync(form);
    const redirectTo = (location.state as { from?: { pathname: string } })?.from?.pathname ?? '/';
    navigate(redirectTo, { replace: true });
  };

  return (
    <Box minH="100vh" display="flex" alignItems="center" justifyContent="center" bg="gray.100" px={4}>
      <Card maxW="md" w="full" boxShadow="lg">
        <CardBody as="form" onSubmit={handleSubmit}>
          <Stack spacing={6}>
            <Stack spacing={2} textAlign="center">
              <Heading size="lg">Panel de operadores</Heading>
              <Text color="gray.500">Accede a tu CRM con tu correo y contraseña</Text>
            </Stack>

            {isError && (
              <Alert status="error" borderRadius="md">
                <AlertIcon />
                Credenciales incorrectas
              </Alert>
            )}

            <Stack spacing={4}>
              <Box>
                <Text fontSize="sm" mb={1} color="gray.600">
                  Correo electrónico
                </Text>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                  required
                />
              </Box>
              <Box>
                <Text fontSize="sm" mb={1} color="gray.600">
                  Contraseña
                </Text>
                <Input
                  type="password"
                  value={form.password}
                  onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
                  required
                />
              </Box>
            </Stack>

            <Button type="submit" colorScheme="teal" size="lg" isLoading={isPending}>
              Iniciar sesión
            </Button>
          </Stack>
        </CardBody>
      </Card>
    </Box>
  );
};

export default LoginPage;
