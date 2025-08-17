import { Container, Title, Text, Card, Group, Button, Badge, Stack } from '@mantine/core';
import { IconCheck } from '@tabler/icons-react';

const plans = [
  {
    name: 'Basic',
    price: '$9',
    period: '/month',
    features: ['Up to 5 projects', '10GB storage', 'Email support'],
    popular: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/month',
    features: ['Unlimited projects', '100GB storage', 'Priority support', 'Advanced analytics'],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: '$99',
    period: '/month',
    features: ['Everything in Pro', 'Custom integrations', 'Dedicated support', 'SLA guarantee'],
    popular: false,
  },
];

export function PricingSection() {
  return (
    <Container size="lg" py="xl">
      <Title order={2} ta="center" mb="xl">
        Choose your plan
      </Title>
      
      <Group justify="center" gap="lg">
        {plans.map((plan) => (
          <Card key={plan.name} shadow="md" radius="md" padding="xl" style={{ position: 'relative', minWidth: 280 }}>
            {plan.popular && (
              <Badge
                variant="filled"
                color="blue"
                style={{ position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)' }}
              >
                Most Popular
              </Badge>
            )}
            
            <Stack align="center" gap="md">
              <Text size="xl" fw={700}>
                {plan.name}
              </Text>
              
              <Group gap={4} align="baseline">
                <Text size="3rem" fw={900} lh={1}>
                  {plan.price}
                </Text>
                <Text c="dimmed">
                  {plan.period}
                </Text>
              </Group>
              
              <Stack gap="xs" w="100%">
                {plan.features.map((feature) => (
                  <Group key={feature} gap="xs">
                    <IconCheck size={16} color="var(--mantine-color-green-6)" />
                    <Text size="sm">{feature}</Text>
                  </Group>
                ))}
              </Stack>
              
              <Button
                variant={plan.popular ? 'filled' : 'outline'}
                fullWidth
                mt="md"
              >
                Get started
              </Button>
            </Stack>
          </Card>
        ))}
      </Group>
    </Container>
  );
}
