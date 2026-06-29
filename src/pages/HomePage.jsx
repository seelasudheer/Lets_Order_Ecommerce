import { ArrowRight, Clock, MapPin, ShieldCheck, Truck } from 'lucide-react';
import { useState } from 'react';

export function HomePage({ products, onShopNow }) {
  const [pinCode, setPinCode] = useState('');
  const [deliveryMessage, setDeliveryMessage] = useState('');
  const availableProducts = products.filter((product) => product.stock > 0).length;

  function checkDelivery(event) {
    event.preventDefault();
    const normalizedPin = pinCode.trim();
    if (/^\d{6}$/.test(normalizedPin)) {
      setDeliveryMessage(`Delivery available for ${normalizedPin}`);
      return;
    }
    setDeliveryMessage('Enter a valid 6 digit pincode');
  }

  return (
    <section className="hero" data-testid="home-page">
      <div className="hero-copy">
        <p>Fresh orders delivered fast</p>
        <h1>Lets Order</h1>
        <span>Pick daily essentials, review your cart, and checkout in a few clean steps.</span>
        <div className="hero-metrics" aria-label="Store highlights">
          <span><Truck size={18} aria-hidden="true" /> Same-day delivery</span>
          <span><ShieldCheck size={18} aria-hidden="true" /> Quality checked</span>
          <span><Clock size={18} aria-hidden="true" /> {availableProducts} products ready now</span>
        </div>
        <button className="primary-action" type="button" onClick={onShopNow}>
          <span>Shop now</span>
          <ArrowRight size={18} aria-hidden="true" />
        </button>
        <form className="pin-checker" onSubmit={checkDelivery} aria-label="Delivery pincode checker">
          <label>
            <MapPin size={18} aria-hidden="true" />
            <span>Check delivery</span>
            <input
              value={pinCode}
              onChange={(event) => setPinCode(event.target.value)}
              inputMode="numeric"
              placeholder="500001"
              aria-label="Delivery pincode"
            />
          </label>
          <button className="secondary-action" type="submit">Check</button>
          {deliveryMessage ? <strong data-testid="delivery-message">{deliveryMessage}</strong> : null}
        </form>
      </div>
      <div className="hero-products" aria-label="Featured products">
        {products.map((product) => (
          <article key={product.id}>
            <img src={product.image} alt={product.name} />
            <em>{product.badge}</em>
            <strong>{product.name}</strong>
            <span>${product.price} - {product.delivery}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
