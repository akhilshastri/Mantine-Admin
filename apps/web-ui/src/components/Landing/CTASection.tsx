import { Container, Title, Text, Button, Group, Stack } from '@mantine/core';
import { Link } from 'react-router-dom';

export function CTASection() {
  return (
    <Container size="md" py="xl">
      <Stack align="center" gap="md">
        <Title order={2} ta="center">
          Ready to get started?
        </Title>
        
        <Text ta="center" c="dimmed" size="lg">
          Join thousands of developers who are already using our platform
        </Text>
        
        <Group>
          <Button size="lg" component={Link} to="/register">
            Get started for free
          </Button>
          <Button size="lg" variant="outline" component={Link} to="/login">
            Sign in
          </Button>
        </Group>
      </Stack>
    </Container>
  );
}
