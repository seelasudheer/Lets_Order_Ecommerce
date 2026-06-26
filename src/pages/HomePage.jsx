import { ArrowRight, Clock, ShieldCheck, Truck } from 'lucide-react';

export function HomePage({ products, onShopNow }) {
  const availableProducts = products.filter((product) => product.stock > 0).length;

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
      </div>
      <div className="hero-products" aria-label="Featured products">
        {products.map((product) => (
          <article key={product.id}>
            <img src={product.image} alt={product.name} />
            <em>{product.badge}</em>
            <strong>{product.name}</strong>
            <span>${product.price} · {product.delivery}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
