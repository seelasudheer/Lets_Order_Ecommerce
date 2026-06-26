import { Eye, Heart, Plus, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PageHeader } from '../components/PageHeader.jsx';

export function ProductsPage({ products, onViewProduct, onAddToCart }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const [wishlistIds, setWishlistIds] = useState([]);
  const categories = ['All', ...new Set(products.map((product) => product.category))];

  const visibleProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    return products
      .filter((product) => product.name.toLowerCase().includes(normalizedSearch))
      .filter((product) => category === 'All' || product.category === category)
      .filter((product) => !showAvailableOnly || product.stock > 0)
      .sort((first, second) => {
        if (sortBy === 'price-low') return first.price - second.price;
        if (sortBy === 'rating') return second.rating - first.rating;
        return second.popularity - first.popularity;
      });
  }, [category, products, searchTerm, showAvailableOnly, sortBy]);

  function toggleWishlist(productId) {
    setWishlistIds((currentIds) =>
      currentIds.includes(productId)
        ? currentIds.filter((id) => id !== productId)
        : [...currentIds, productId]
    );
  }

  return (
    <section data-testid="products-page">
      <PageHeader eyebrow="Browse" title="Products">
        Select an item to inspect details or add it directly to the cart.
      </PageHeader>
      <div className="catalog-toolbar" aria-label="Product controls">
        <label className="search-box">
          <Search size={18} aria-hidden="true" />
          <span>Search products</span>
          <input
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by name"
          />
        </label>
        <label>
          Category
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((categoryName) => (
              <option key={categoryName}>{categoryName}</option>
            ))}
          </select>
        </label>
        <label>
          Sort by
          <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-low">Price: low to high</option>
            <option value="rating">Customer rating</option>
          </select>
        </label>
        <label className="toggle-line">
          <input
            type="checkbox"
            checked={showAvailableOnly}
            onChange={(event) => setShowAvailableOnly(event.target.checked)}
          />
          In-stock only
        </label>
      </div>
      <div className="catalog-status" data-testid="catalog-status">
        Showing {visibleProducts.length} of {products.length} products · {wishlistIds.length} saved
      </div>
      <div className="product-grid">
        {visibleProducts.map((product) => (
          <article className="product-card" key={product.id} data-testid={`product-card-${product.id}`}>
            <img src={product.image} alt={product.name} />
            <div>
              <p>{product.category}</p>
              <h2>{product.name}</h2>
              <small>{product.badge} · {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</small>
              <span>${product.price}</span>
            </div>
            <div className="card-actions">
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-pressed={wishlistIds.includes(product.id)}
                aria-label={`${wishlistIds.includes(product.id) ? 'Remove' : 'Save'} ${product.name}`}
              >
                <Heart size={17} aria-hidden="true" />
                <span>{wishlistIds.includes(product.id) ? 'Saved' : 'Save'}</span>
              </button>
              <button type="button" onClick={() => onViewProduct(product.id)} aria-label={`View ${product.name}`}>
                <Eye size={17} aria-hidden="true" />
                <span>View</span>
              </button>
              <button
                type="button"
                disabled={product.stock === 0}
                onClick={() => onAddToCart(product)}
                aria-label={`Add ${product.name} to cart`}
              >
                <Plus size={17} aria-hidden="true" />
                <span>{product.stock === 0 ? 'Sold out' : 'Add'}</span>
              </button>
            </div>
          </article>
        ))}
      </div>
      {visibleProducts.length === 0 ? <p className="empty-state">No products match your filters.</p> : null}
    </section>
  );
}
