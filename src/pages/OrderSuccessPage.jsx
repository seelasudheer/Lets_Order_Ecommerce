import { CheckCircle } from 'lucide-react';
import { PageHeader } from '../components/PageHeader.jsx';

export function OrderSuccessPage({ customer, orderTotal, setPage }) {
  const customerName = customer.name || 'Shopper';

  return (
    <section data-testid="success-page">
      <PageHeader eyebrow="Confirmed" title="Order Success">
        Your order has been placed successfully.
      </PageHeader>
      <div className="success-panel">
        <CheckCircle size={48} aria-hidden="true" />
        <h2>Thank you, {customerName}!</h2>
        <p>We received your ${orderTotal} order and will send delivery updates soon.</p>
        <button className="primary-action" type="button" onClick={() => setPage('products')}>
          Order more
        </button>
      </div>
    </section>
  );
}
