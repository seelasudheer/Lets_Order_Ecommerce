import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CheckCircle, CreditCard, Home, Package, ShoppingCart, Store } from 'lucide-react';
import { products } from './data/products.js';
import { HomePage } from './pages/HomePage.jsx';
import { ProductsPage } from './pages/ProductsPage.jsx';
import { ProductDetailsPage } from './pages/ProductDetailsPage.jsx';
import { CartPage } from './pages/CartPage.jsx';
import { CheckoutPage } from './pages/CheckoutPage.jsx';
import { OrderSuccessPage } from './pages/OrderSuccessPage.jsx';
import './styles.css';

const pages = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'products', label: 'Products', icon: Store },
  { id: 'details', label: 'Details', icon: Package },
  { id: 'cart', label: 'Cart', icon: ShoppingCart },
  { id: 'checkout', label: 'Checkout', icon: CreditCard },
  { id: 'success', label: 'Success', icon: CheckCircle }
];

function App() {
  const [page, setPage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState(products[0].id);
  const [cartItems, setCartItems] = useState([]);
  const [customer, setCustomer] = useState({ name: '', email: '', address: '' });
  const selectedProduct = products.find((product) => product.id === selectedProductId) ?? products[0];

  const cartTotal = useMemo(
    () => cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems]
  );

  function addToCart(product) {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);
      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...currentItems, { ...product, quantity: 1 }];
    });
    setPage('cart');
  }

  function updateQuantity(productId, quantity) {
    setCartItems((currentItems) =>
      currentItems
        .map((item) => (item.id === productId ? { ...item, quantity } : item))
        .filter((item) => item.quantity > 0)
    );
  }

  function viewProduct(productId) {
    setSelectedProductId(productId);
    setPage('details');
  }

  function placeOrder(event) {
    event.preventDefault();
    if (cartItems.length === 0) {
      setPage('products');
      return;
    }
    setPage('success');
  }

  function renderPage() {
    const commonProps = { setPage };

    switch (page) {
      case 'products':
        return <ProductsPage products={products} onViewProduct={viewProduct} onAddToCart={addToCart} />;
      case 'details':
        return <ProductDetailsPage product={selectedProduct} onAddToCart={addToCart} {...commonProps} />;
      case 'cart':
        return (
          <CartPage
            cartItems={cartItems}
            cartTotal={cartTotal}
            onQuantityChange={updateQuantity}
            {...commonProps}
          />
        );
      case 'checkout':
        return (
          <CheckoutPage
            cartItems={cartItems}
            cartTotal={cartTotal}
            customer={customer}
            setCustomer={setCustomer}
            onPlaceOrder={placeOrder}
            {...commonProps}
          />
        );
      case 'success':
        return <OrderSuccessPage customer={customer} orderTotal={cartTotal} {...commonProps} />;
      case 'home':
      default:
        return <HomePage products={products} onShopNow={() => setPage('products')} />;
    }
  }

  return (
    <div className="app">
      <header className="site-header">
        <button className="brand" type="button" onClick={() => setPage('home')} aria-label="Go to home page">
          <span className="brand-mark">LO</span>
          <span>Lets Order</span>
        </button>
        <nav aria-label="Primary navigation">
          {pages.map(({ id, label, icon: Icon }) => (
            <button
              className={page === id ? 'nav-link active' : 'nav-link'}
              type="button"
              key={id}
              onClick={() => setPage(id)}
              aria-current={page === id ? 'page' : undefined}
            >
              <Icon size={17} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </header>
      <main>{renderPage()}</main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
