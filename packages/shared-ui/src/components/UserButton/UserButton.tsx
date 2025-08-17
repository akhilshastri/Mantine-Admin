import { UnstyledButton, Group, Avatar, Text } from "@mantine/core";
import classes from "./UserButton.module.css";

interface UserButtonProps {
  image: string;
  name: string;
  email: string;
}

export function UserButton({ image, name, email }: UserButtonProps) {
  return (
    <UnstyledButton className={classes.user}>
      <Group>
        <Avatar src={image} radius="xl" />

        <div style={{ flex: 1 }}>
          <Text size="sm" fw={500}>
            {name}
          </Text>

          <Text c="dimmed" size="xs">
            {email}
          </Text>
        </div>
      </Group>
    </UnstyledButton>
  );
}
