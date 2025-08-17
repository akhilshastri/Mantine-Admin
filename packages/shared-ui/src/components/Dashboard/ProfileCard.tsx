import { Card, Text, Group, Avatar, Stack } from "@mantine/core";

export function ProfileCard() {
  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Group justify="space-between" mb="xs">
        <Text fw={500}>Profile</Text>
      </Group>

      <Stack align="center" gap="md">
        <Avatar
          src="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=255&q=80"
          size="xl"
          radius="xl"
        />
        <div>
          <Text fw={500} ta="center">
            Harriette Spoon
          </Text>
          <Text size="sm" c="dimmed" ta="center">
            hspoon@outlook.com
          </Text>
        </div>
      </Stack>
    </Card>
  );
}
