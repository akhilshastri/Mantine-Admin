import { Card, Text, Group, Button } from "@mantine/core";

export function WelcomeCard() {
  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Group justify="space-between" mb="xs">
        <Text fw={500}>Welcome back!</Text>
      </Group>

      <Text size="sm" c="dimmed" mb="md">
        Here's what's happening with your dashboard today.
      </Text>

      <Button variant="light" size="sm">
        View Details
      </Button>
    </Card>
  );
}
