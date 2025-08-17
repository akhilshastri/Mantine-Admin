import { Container, Title, Accordion } from '@mantine/core';

const faqData = [
  {
    value: 'reset-password',
    question: 'How can I reset my password?',
    answer: 'You can reset your password by clicking on the "Forgot Password" link on the login page.',
  },
  {
    value: 'another-account',
    question: 'Can I create more than one account?',
    answer: 'Yes, you can create multiple accounts with different email addresses.',
  },
  {
    value: 'newsletter',
    question: 'How can I subscribe to monthly newsletter?',
    answer: 'You can subscribe to our newsletter in your account settings.',
  },
  {
    value: 'credit-card',
    question: 'Do you store credit card information securely?',
    answer: 'Yes, we use industry-standard encryption to protect all payment information.',
  },
];

export function FAQSection() {
  return (
    <Container size="sm" py="xl">
      <Title order={2} ta="center" mb="xl">
        Frequently Asked Questions
      </Title>
      
      <Accordion variant="separated">
        {faqData.map((item) => (
          <Accordion.Item key={item.value} value={item.value}>
            <Accordion.Control>{item.question}</Accordion.Control>
            <Accordion.Panel>{item.answer}</Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>
    </Container>
  );
}
