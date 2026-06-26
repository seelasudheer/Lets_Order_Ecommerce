import { Star, ShoppingCart } from 'lucide-react';
import { PageHeader } from '../components/PageHeader.jsx';

export function ProductDetailsPage({ product, onAddToCart, setPage }) {
  return (
    <section data-testid="details-page">
      <PageHeader eyebrow={product.category} title={product.name}>
        Review the product before adding it to the shopping cart.
      </PageHeader>
      <article className="details-layout">
        <img src={product.image} alt={product.name} />
        <div className="details-panel">
          <div className="rating">
            <Star size={18} fill="currentColor" aria-hidden="true" />
            <span>{product.rating} customer rating</span>
          </div>
          <p>{product.description}</p>
          <strong>${product.price}</strong>
          <div className="details-actions">
            <button className="secondary-action" type="button" onClick={() => setPage('products')}>
              Back to products
            </button>
            <button className="primary-action" type="button" onClick={() => onAddToCart(product)}>
              <ShoppingCart size={18} aria-hidden="true" />
              <span>Add to cart</span>
            </button>
          </div>
        </div>
      </article>
    </section>
  );
}
