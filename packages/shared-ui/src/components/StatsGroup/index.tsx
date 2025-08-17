import { Group, Paper, SimpleGrid, Text } from '@mantine/core';
import { IconArrowDownRight, IconArrowUpRight } from '@tabler/icons-react';
import classes from './StatsGroup.module.css';

interface StatsGroupProps {
  data: {
    title: string;
    value: string;
    diff: number;
  }[];
}

export function StatsGroup({ data }: StatsGroupProps) {
  const stats = data.map((stat) => {
    const DiffIcon = stat.diff > 0 ? IconArrowUpRight : IconArrowDownRight;

    return (
      <Paper withBorder p="md" radius="md" key={stat.title}>
        <Group justify="space-between">
          <div>
            <Text c="dimmed" tt="uppercase" fw={700} fz="xs">
              {stat.title}
            </Text>
            <Text fw={700} fz="xl">
              {stat.value}
            </Text>
          </div>
          <DiffIcon
            className={classes.icon}
            size="1.4rem"
            stroke={1.5}
            style={{ color: stat.diff > 0 ? 'var(--mantine-color-teal-6)' : 'var(--mantine-color-red-6)' }}
          />
        </Group>
        <Text c={stat.diff > 0 ? 'teal' : 'red'} fz="sm" fw={500} className={classes.diff}>
          <span>{stat.diff}%</span>
          <Text component="span" c="dimmed" fw={400}>
            {' '}
            compared to last month
          </Text>
        </Text>
      </Paper>
    );
  });

  return <SimpleGrid cols={{ base: 1, sm: 3 }}>{stats}</SimpleGrid>;
}
