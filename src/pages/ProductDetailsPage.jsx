import { Check, Star, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { PageHeader } from '../components/PageHeader.jsx';

export function ProductDetailsPage({ product, onAddToCart, setPage }) {
  const [selectedTab, setSelectedTab] = useState('highlights');
  const [selectedPack, setSelectedPack] = useState('standard');
  const packPrice = selectedPack === 'family' ? product.price + 8 : product.price;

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
          <div className="tag-list" aria-label="Product tags">
            {product.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          <fieldset className="pack-options">
            <legend>Pack size</legend>
            <label>
              <input
                type="radio"
                name="pack-size"
                checked={selectedPack === 'standard'}
                onChange={() => setSelectedPack('standard')}
              />
              Standard pack
            </label>
            <label>
              <input
                type="radio"
                name="pack-size"
                checked={selectedPack === 'family'}
                onChange={() => setSelectedPack('family')}
              />
              Family pack
            </label>
          </fieldset>
          <strong data-testid="details-price">${packPrice}</strong>
          <div className="details-tabs" role="tablist" aria-label="Product information">
            <button
              type="button"
              role="tab"
              aria-selected={selectedTab === 'highlights'}
              onClick={() => setSelectedTab('highlights')}
            >
              Highlights
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedTab === 'delivery'}
              onClick={() => setSelectedTab('delivery')}
            >
              Delivery
            </button>
          </div>
          {selectedTab === 'highlights' ? (
            <ul className="details-list">
              {product.highlights.map((highlight) => (
                <li key={highlight}><Check size={16} aria-hidden="true" /> {highlight}</li>
              ))}
            </ul>
          ) : (
            <p data-testid="delivery-panel">Ships {product.delivery.toLowerCase()} with insulated packing.</p>
          )}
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
