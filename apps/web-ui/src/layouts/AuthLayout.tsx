import { Container, Paper, Title, Text, Anchor } from "@mantine/core";
import { Link, Outlet, useLocation } from "react-router-dom";

export function AuthLayout() {
  const location = useLocation();
  const isLogin = location.pathname === '/login';

  return (
    <Container size={420} my={40}>
      <Title ta="center">
        Welcome {isLogin ? 'back' : 'to Mantine Admin'}!
      </Title>
      <Text c="dimmed" size="sm" ta="center" mt={5}>
        {isLogin ? "Don't have an account yet?" : "Already have an account?"}{' '}
        <Anchor size="sm" component={Link} to={isLogin ? '/register' : '/login'}>
          {isLogin ? 'Create account' : 'Sign in'}
        </Anchor>
      </Text>

      <Paper withBorder shadow="md" p={30} mt={30} radius="md">
        <Outlet />
      </Paper>
    </Container>
  );
}
