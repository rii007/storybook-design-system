import React from 'react';
import Button from './Button';
import Card from './Card';
import { cn, tokens } from '../styles/tokens';

export default function ProductCard({
  image = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
  title = 'Premium Headphones',
  price = '$199.00',
  onAddToCart,
}) {
  return (
    <Card className="w-full max-w-sm transition-transform duration-300 hover:-translate-y-1">
      <div className={cn('overflow-hidden', tokens.radius.md)}>
        <img
          src={image}
          alt={title}
          className="h-48 w-full object-cover transition-transform duration-300 hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="mt-4 space-y-3">
        <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">{title}</h3>
        <p className="text-xl font-semibold text-sky-600 dark:text-sky-400">{price}</p>
        <Button label="Add to Cart" variant="primary" size="md" onClick={onAddToCart} />
      </div>
    </Card>
  );
}
