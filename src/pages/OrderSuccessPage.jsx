import { CheckCircle, Copy } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PageHeader } from '../components/PageHeader.jsx';

export function OrderSuccessPage({ customer, orderTotal, setPage }) {
  const [copied, setCopied] = useState(false);
  const customerName = customer.name || 'Shopper';
  const orderId = useMemo(
    () => `LO-${customerName.replace(/\W/g, '').slice(0, 4).toUpperCase() || 'SHOP'}-1001`,
    [customerName]
  );

  function copyOrderId() {
    setCopied(true);
  }

  return (
    <section data-testid="success-page">
      <PageHeader eyebrow="Confirmed" title="Order Success">
        Your order has been placed successfully.
      </PageHeader>
      <div className="success-panel">
        <CheckCircle size={48} aria-hidden="true" />
        <h2>Thank you, {customerName}!</h2>
        <strong data-testid="order-id">{orderId}</strong>
        <p>We received your ${orderTotal} order and will send delivery updates soon.</p>
        <p>Estimated delivery: Today, 6 PM - 9 PM</p>
        <button className="secondary-action" type="button" onClick={copyOrderId}>
          <Copy size={18} aria-hidden="true" />
          <span>{copied ? 'Copied' : 'Copy order id'}</span>
        </button>
        <button className="primary-action" type="button" onClick={() => setPage('products')}>
          Order more
        </button>
      </div>
    </section>
  );
}
