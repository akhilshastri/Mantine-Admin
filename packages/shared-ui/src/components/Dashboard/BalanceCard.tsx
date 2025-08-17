import { Card, Text, Group, Stack } from "@mantine/core";

export function BalanceCard() {
  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Group justify="space-between" mb="xs">
        <Text fw={500}>Balance</Text>
      </Group>

      <Stack gap="xs">
        <Group justify="space-between">
          <Text size="sm" c="dimmed">
            Current Balance
          </Text>
          <Text size="sm" fw={500}>
            $12,345.67
          </Text>
        </Group>
        <Group justify="space-between">
          <Text size="sm" c="dimmed">
            Income
          </Text>
          <Text size="sm" fw={500} c="green">
            +$2,345.67
          </Text>
        </Group>
        <Group justify="space-between">
          <Text size="sm" c="dimmed">
            Expenses
          </Text>
          <Text size="sm" fw={500} c="red">
            -$1,234.56
          </Text>
        </Group>
      </Stack>
    </Card>
  );
}
