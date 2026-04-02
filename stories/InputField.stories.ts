import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { InputField } from './InputField';

const meta = {
  title: 'Core/Input Field',
  component: InputField,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['text', 'email', 'password'],
    },
    disabled: { control: 'boolean' },
  },
  args: {
    label: 'Email address',
    placeholder: 'you@company.com',
    helperText: 'We will never share your email.',
    type: 'email',
    disabled: false,
  },
} satisfies Meta<typeof InputField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};
