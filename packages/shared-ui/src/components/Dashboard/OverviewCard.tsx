import { Card, Text, Group } from "@mantine/core";

export function OverviewCard() {
  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Group justify="space-between" mb="xs">
        <Text fw={500}>Overview</Text>
      </Group>

      <Text size="sm" c="dimmed">
        This is a sample overview card showing key metrics and insights.
      </Text>
    </Card>
  );
}
