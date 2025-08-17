import { ActionIcon, Group, Text, useMantineColorScheme } from "@mantine/core";
import { IconMoon, IconSun } from "@tabler/icons-react";
import { useThemeStore } from "../../stores/theme";

export function ThemeSwitcher() {
  const { setColorScheme } = useMantineColorScheme();
  const { colorScheme, toggleColorScheme } = useThemeStore();

  const handleToggle = () => {
    toggleColorScheme();
    setColorScheme(colorScheme === 'light' ? 'dark' : 'light');
  };

  return (
    <Group justify="space-between">
      <Text size="sm">Theme</Text>
      <ActionIcon
        onClick={handleToggle}
        variant="default"
        size="lg"
        aria-label="Toggle color scheme"
      >
        {colorScheme === 'dark' ? (
          <IconSun size="1.2rem" />
        ) : (
          <IconMoon size="1.2rem" />
        )}
      </ActionIcon>
    </Group>
  );
}
