import './product-card.css';

export interface ProductCardProps {
  name: string;
  description: string;
  price: string;
  imageUrl: string;
  inStock?: boolean;
}

export const ProductCard = ({
  name,
  description,
  price,
  imageUrl,
  inStock = true,
}: ProductCardProps) => {
  return (
    <article className="storybook-product-card">
      <img className="storybook-product-card__image" src={imageUrl} alt={name} />
      <div className="storybook-product-card__body">
        <p className="storybook-product-card__name">{name}</p>
        <p className="storybook-product-card__description">{description}</p>
        <div className="storybook-product-card__footer">
          <span className="storybook-product-card__price">{price}</span>
          <span className={inStock ? 'storybook-product-card__stock' : 'storybook-product-card__stock storybook-product-card__stock--out'}>
            {inStock ? 'In stock' : 'Out of stock'}
          </span>
        </div>
      </div>
    </article>
  );
};
