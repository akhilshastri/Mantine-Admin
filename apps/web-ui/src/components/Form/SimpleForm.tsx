import {
  TextInput,
  Textarea,
  Select,
  Button,
  Group,
  Card,
  Text,
  Stack,
} from '@mantine/core';
import { useForm } from '@mantine/form';

export function SimpleForm() {
  const form = useForm({
    initialValues: {
      name: '',
      email: '',
      category: '',
      message: '',
    },
    validate: {
      name: (value) => (value.length < 2 ? 'Name must be at least 2 characters' : null),
      email: (value) => (/^\S+@\S+$/.test(value) ? null : 'Invalid email'),
      category: (value) => (value ? null : 'Please select a category'),
    },
  });

  const handleSubmit = (values: typeof form.values) => {
    console.log('Form submitted:', values);
  };

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Text fw={500} mb="md">Contact Form</Text>
      
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack>
          <TextInput
            required
            label="Name"
            placeholder="Your name"
            {...form.getInputProps('name')}
          />

          <TextInput
            required
            label="Email"
            placeholder="your@email.com"
            {...form.getInputProps('email')}
          />

          <Select
            required
            label="Category"
            placeholder="Select category"
            data={[
              { value: 'general', label: 'General Inquiry' },
              { value: 'support', label: 'Support' },
              { value: 'sales', label: 'Sales' },
            ]}
            {...form.getInputProps('category')}
          />

          <Textarea
            label="Message"
            placeholder="Your message"
            minRows={4}
            {...form.getInputProps('message')}
          />

          <Group justify="flex-end">
            <Button type="submit">Submit</Button>
          </Group>
        </Stack>
      </form>
    </Card>
  );
}
