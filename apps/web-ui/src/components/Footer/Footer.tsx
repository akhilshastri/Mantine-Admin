import { Container, Group, Text, Anchor } from '@mantine/core';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <Container size="xl" py="xl">
      <Group justify="space-between">
        <Text c="dimmed" size="sm">
          © 2024 Mantine Admin. All rights reserved.
        </Text>
        
        <Group gap="md">
          <Anchor component={Link} to="/privacy" size="sm" c="dimmed">
            Privacy
          </Anchor>
          <Anchor component={Link} to="/terms" size="sm" c="dimmed">
            Terms
          </Anchor>
          <Anchor component={Link} to="/contact" size="sm" c="dimmed">
            Contact
          </Anchor>
        </Group>
      </Group>
    </Container>
  );
}
