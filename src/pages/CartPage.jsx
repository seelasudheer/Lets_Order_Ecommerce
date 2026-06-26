import { Minus, Plus, Trash2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader.jsx';

export function CartPage({ cartItems, cartTotal, onQuantityChange, setPage }) {
  return (
    <section data-testid="cart-page">
      <PageHeader eyebrow="Review" title="Cart">
        Confirm quantities before moving to checkout.
      </PageHeader>
      {cartItems.length === 0 ? (
        <div className="empty-state">
          <p>Your cart is empty.</p>
          <button className="primary-action" type="button" onClick={() => setPage('products')}>
            Continue shopping
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {cartItems.map((item) => (
              <article className="cart-row" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div>
                  <h2>{item.name}</h2>
                  <span>${item.price} each</span>
                </div>
                <div className="quantity-control" aria-label={`${item.name} quantity`}>
                  <button type="button" onClick={() => onQuantityChange(item.id, item.quantity - 1)}>
                    <Minus size={16} aria-hidden="true" />
                  </button>
                  <strong>{item.quantity}</strong>
                  <button type="button" onClick={() => onQuantityChange(item.id, item.quantity + 1)}>
                    <Plus size={16} aria-hidden="true" />
                  </button>
                  <button type="button" onClick={() => onQuantityChange(item.id, 0)} aria-label={`Remove ${item.name}`}>
                    <Trash2 size={16} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
          <aside className="summary-panel">
            <span>Total</span>
            <strong data-testid="cart-total">${cartTotal}</strong>
            <button className="primary-action" type="button" onClick={() => setPage('checkout')}>
              Checkout
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}
