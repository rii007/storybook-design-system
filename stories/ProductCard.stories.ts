import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { ProductCard } from './ProductCard';

const meta = {
  title: 'Core/Product Card',
  component: ProductCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    inStock: { control: 'boolean' },
  },
  args: {
    name: 'Noise-Canceling Headphones',
    description: 'Studio-quality sound with 40-hour battery life.',
    price: '$199.00',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
    inStock: true,
  },
} satisfies Meta<typeof ProductCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OutOfStock: Story = {
  args: {
    inStock: false,
  },
};
