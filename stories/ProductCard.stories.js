import { fn } from 'storybook/test';
import ProductCard from '../components/ProductCard';
import Container from '../components/Container';

const meta = {
  title: 'Design System/ProductCard',
  component: ProductCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    image: { control: 'text' },
    title: { control: 'text' },
    price: { control: 'text' },
  },
  args: {
    image: 'https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?w=900',
    title: 'Noise Cancelling Headphones',
    price: '$249.00',
    onAddToCart: fn(),
  },
};

export default meta;

const Template = (args) => (
  <Container className="py-8">
    <ProductCard {...args} />
  </Container>
);

export const Default = {
  render: Template,
};

export const BudgetVariant = {
  render: Template,
  args: {
    title: 'Wireless Earbuds',
    price: '$79.00',
    image: 'https://images.unsplash.com/photo-1606220838315-056192d5e927?w=900',
  },
};
