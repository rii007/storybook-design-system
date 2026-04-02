import { useState } from 'react';
import Input from '../components/Input';
import Container from '../components/Container';

const meta = {
  title: 'Design System/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    error: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: {
    label: 'Email address',
    placeholder: 'name@example.com',
    error: '',
    disabled: false,
  },
};

export default meta;

const Template = (args) => {
  const [value, setValue] = useState('');

  return (
    <Container className="w-90">
      <Input {...args} value={value} onChange={(e) => setValue(e.target.value)} />
    </Container>
  );
};

export const Default = {
  render: Template,
};

export const WithError = {
  render: Template,
  args: {
    error: 'Please enter a valid email address.',
  },
};

export const Disabled = {
  render: Template,
  args: {
    disabled: true,
  },
};
