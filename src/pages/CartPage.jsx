import { Minus, Plus, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PageHeader } from '../components/PageHeader.jsx';

export function CartPage({ cartItems, cartTotal, onQuantityChange, setPage }) {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const discount = appliedCoupon === 'LETSORDER10' ? Math.round(cartTotal * 0.1) : 0;
  const payableTotal = cartTotal - discount;
  const freeDeliveryRemaining = Math.max(0, 50 - payableTotal);
  const itemCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems]
  );

  function applyCoupon(event) {
    event.preventDefault();
    setAppliedCoupon(couponCode.trim().toUpperCase() === 'LETSORDER10' ? 'LETSORDER10' : 'INVALID');
  }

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
                  <small>Subtotal: ${item.price * item.quantity}</small>
                </div>
                <div className="quantity-control" aria-label={`${item.name} quantity`}>
                  <button
                    type="button"
                    aria-label={`Decrease ${item.name} quantity`}
                    onClick={() => onQuantityChange(item.id, item.quantity - 1)}
                  >
                    <Minus size={16} aria-hidden="true" />
                  </button>
                  <strong>{item.quantity}</strong>
                  <button
                    type="button"
                    aria-label={`Increase ${item.name} quantity`}
                    onClick={() => onQuantityChange(item.id, item.quantity + 1)}
                  >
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
            <span>{itemCount} item{itemCount === 1 ? '' : 's'} in cart</span>
            <span>Subtotal: ${cartTotal}</span>
            <form className="coupon-form" onSubmit={applyCoupon}>
              <label>
                Coupon code
                <input
                  value={couponCode}
                  onChange={(event) => setCouponCode(event.target.value)}
                  placeholder="LETSORDER10"
                />
              </label>
              <button className="secondary-action" type="submit">Apply</button>
            </form>
            {appliedCoupon === 'LETSORDER10' ? <span data-testid="coupon-message">Coupon applied: -${discount}</span> : null}
            {appliedCoupon === 'INVALID' ? <span data-testid="coupon-message">Coupon is not valid</span> : null}
            <span data-testid="delivery-threshold">
              {freeDeliveryRemaining === 0 ? 'Free delivery unlocked' : `$${freeDeliveryRemaining} away from free delivery`}
            </span>
            <strong data-testid="cart-total">${payableTotal}</strong>
            <button className="primary-action" type="button" onClick={() => setPage('checkout')}>
              Checkout
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}
