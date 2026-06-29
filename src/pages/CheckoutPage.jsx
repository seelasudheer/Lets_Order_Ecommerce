import { CreditCard } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PageHeader } from '../components/PageHeader.jsx';

export function CheckoutPage({ cartItems, cartTotal, customer, setCustomer, onPlaceOrder, setPage }) {
  const [deliveryMethod, setDeliveryMethod] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const deliveryFee = deliveryMethod === 'express' ? 6 : 0;
  const finalTotal = useMemo(() => cartTotal + deliveryFee, [cartTotal, deliveryFee]);

  function updateField(field, value) {
    setCustomer((currentCustomer) => ({ ...currentCustomer, [field]: value }));
  }

  return (
    <section data-testid="checkout-page">
      <PageHeader eyebrow="Payment" title="Checkout">
        Add delivery details and place the order.
      </PageHeader>
      {cartItems.length === 0 ? (
        <div className="empty-state">
          <p>Add at least one product before checkout.</p>
          <button className="primary-action" type="button" onClick={() => setPage('products')}>
            Browse products
          </button>
        </div>
      ) : (
        <form className="checkout-form" onSubmit={onPlaceOrder}>
          <label>
            Full name
            <input
              name="name"
              value={customer.name}
              onChange={(event) => updateField('name', event.target.value)}
              required
            />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              value={customer.email}
              onChange={(event) => updateField('email', event.target.value)}
              required
            />
          </label>
          <label>
            Delivery address
            <textarea
              name="address"
              value={customer.address}
              onChange={(event) => updateField('address', event.target.value)}
              required
            />
          </label>
          <fieldset>
            <legend>Delivery method</legend>
            <label>
              <input
                type="radio"
                name="delivery-method"
                checked={deliveryMethod === 'standard'}
                onChange={() => setDeliveryMethod('standard')}
              />
              Standard delivery - free
            </label>
            <label>
              <input
                type="radio"
                name="delivery-method"
                checked={deliveryMethod === 'express'}
                onChange={() => setDeliveryMethod('express')}
              />
              Express delivery - $6
            </label>
          </fieldset>
          <label>
            Payment method
            <select value={paymentMethod} onChange={(event) => setPaymentMethod(event.target.value)}>
              <option value="card">Card</option>
              <option value="cash">Cash on delivery</option>
              <option value="upi">UPI</option>
            </select>
          </label>
          <label className="toggle-line">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(event) => setAcceptedTerms(event.target.checked)}
              required
            />
            I agree to the order terms
          </label>
          <div className="summary-panel checkout-summary">
            <span>{cartItems.length} item type in cart</span>
            <span>Delivery: ${deliveryFee}</span>
            <span>Payment: {paymentMethod.toUpperCase()}</span>
            <strong data-testid="checkout-total">${finalTotal}</strong>
            <button className="primary-action" type="submit" disabled={!acceptedTerms}>
              <CreditCard size={18} aria-hidden="true" />
              <span>Place order</span>
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
