import { useState } from 'react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import CartItem from './CartItem.jsx';
import cartReducer from './CartSlice.jsx';
import './App.css';
import './Shop.css';

const store = configureStore({ reducer: { cart: cartReducer } });

function Storefront() {
  const [page, setPage] = useState('home');
  if (page === 'home') {
    return (
      <main className="landing-page">
        <div className="hero-content">
          <h1>Paradise Nursery</h1>
          <button onClick={() => setPage('products')}>Get Started</button>
          <AboutUs />
        </div>
      </main>
    );
  }
  return page === 'cart'
    ? <CartItem onContinue={() => setPage('products')} />
    : <ProductList onCart={() => setPage('cart')} onHome={() => setPage('home')} />;
}

export default function App() {
  return <Provider store={store}><Storefront /></Provider>;
}
