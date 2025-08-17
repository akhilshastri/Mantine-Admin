import { ActionIcon, Group, Text, useDirection } from "@mantine/core";
import { IconTextDirectionLtr, IconTextDirectionRtl } from "@tabler/icons-react";
import { useThemeStore } from "../../stores/theme";

export function DirectionSwitcher() {
  const { setDirection } = useDirection();
  const { direction, toggleDirection } = useThemeStore();

  const handleToggle = () => {
    toggleDirection();
    setDirection(direction === 'ltr' ? 'rtl' : 'ltr');
  };

  return (
    <Group justify="space-between">
      <Text size="sm">Direction</Text>
      <ActionIcon
        onClick={handleToggle}
        variant="default"
        size="lg"
        aria-label="Toggle text direction"
      >
        {direction === 'rtl' ? (
          <IconTextDirectionLtr size="1.2rem" />
        ) : (
          <IconTextDirectionRtl size="1.2rem" />
        )}
      </ActionIcon>
    </Group>
  );
}
