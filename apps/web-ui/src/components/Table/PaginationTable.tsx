import { Card, Text, Table, Pagination, Group } from '@mantine/core';
import { useState } from 'react';
import { useProducts } from '../../services/products';

export function PaginationTable() {
  const { data: products = [], isLoading } = useProducts();
  const [activePage, setPage] = useState(1);
  const itemsPerPage = 5;

  if (isLoading) {
    return <Text>Loading...</Text>;
  }

  const startIndex = (activePage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProducts = products.slice(startIndex, endIndex);

  const rows = paginatedProducts.map((product) => (
    <Table.Tr key={product.id}>
      <Table.Td>{product.name}</Table.Td>
      <Table.Td>{product.category}</Table.Td>
      <Table.Td>${product.price}</Table.Td>
      <Table.Td>{product.inventoryStatus}</Table.Td>
    </Table.Tr>
  ));

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Text fw={500} mb="md">Products Table</Text>
      <Table>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Name</Table.Th>
            <Table.Th>Category</Table.Th>
            <Table.Th>Price</Table.Th>
            <Table.Th>Status</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>{rows}</Table.Tbody>
      </Table>
      
      <Group justify="center" mt="md">
        <Pagination
          value={activePage}
          onChange={setPage}
          total={Math.ceil(products.length / itemsPerPage)}
        />
      </Group>
    </Card>
  );
}
