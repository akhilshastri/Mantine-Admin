import { Card, Text, Group, Table } from "@mantine/core";

const transactions = [
  { id: '1', description: 'Payment received', amount: '+$500.00', date: '2024-01-15' },
  { id: '2', description: 'Office supplies', amount: '-$125.50', date: '2024-01-14' },
  { id: '3', description: 'Subscription fee', amount: '-$29.99', date: '2024-01-13' },
];

export function TransactionCard() {
  const rows = transactions.map((transaction) => (
    <Table.Tr key={transaction.id}>
      <Table.Td>{transaction.description}</Table.Td>
      <Table.Td>{transaction.date}</Table.Td>
      <Table.Td ta="right" c={transaction.amount.startsWith('+') ? 'green' : 'red'}>
        {transaction.amount}
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Group justify="space-between" mb="xs">
        <Text fw={500}>Recent Transactions</Text>
      </Group>

      <Table>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Description</Table.Th>
            <Table.Th>Date</Table.Th>
            <Table.Th ta="right">Amount</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>{rows}</Table.Tbody>
      </Table>
    </Card>
  );
}
