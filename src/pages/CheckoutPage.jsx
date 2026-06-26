import { CreditCard } from 'lucide-react';
import { PageHeader } from '../components/PageHeader.jsx';

export function CheckoutPage({ cartItems, cartTotal, customer, setCustomer, onPlaceOrder, setPage }) {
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
          <div className="summary-panel checkout-summary">
            <span>{cartItems.length} item type in cart</span>
            <strong>${cartTotal}</strong>
            <button className="primary-action" type="submit">
              <CreditCard size={18} aria-hidden="true" />
              <span>Place order</span>
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
