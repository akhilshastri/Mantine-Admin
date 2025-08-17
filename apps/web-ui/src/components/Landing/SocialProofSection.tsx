import { Container, Text, Group, Avatar } from '@mantine/core';

export function SocialProofSection() {
  return (
    <Container size="md" py="xl">
      <Text ta="center" c="dimmed" mb="md">
        Trusted by developers from these companies
      </Text>
      
      <Group justify="center" gap="xl">
        <Avatar size="lg" radius="md" src="https://via.placeholder.com/60x60?text=A" />
        <Avatar size="lg" radius="md" src="https://via.placeholder.com/60x60?text=B" />
        <Avatar size="lg" radius="md" src="https://via.placeholder.com/60x60?text=C" />
        <Avatar size="lg" radius="md" src="https://via.placeholder.com/60x60?text=D" />
        <Avatar size="lg" radius="md" src="https://via.placeholder.com/60x60?text=E" />
      </Group>
    </Container>
  );
}
