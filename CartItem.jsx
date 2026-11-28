import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, selectCartCount, selectItems, updateQuantity } from './CartSlice.jsx';
import { money } from './ProductList.jsx';

export default function CartItem({ onContinue }) {
  const [checkoutMessage, setCheckoutMessage] = useState('');
  const dispatch = useDispatch();
  const items = useSelector(selectItems);
  const count = useSelector(selectCartCount);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return (
    <>
      <header className="shop-header">
        <strong>Paradise Nursery</strong>
        <span>🛒 Shopping Cart ({count})</span>
      </header>
      <main className="shop-content">
        <h1>Shopping Cart</h1>
        {items.length === 0 && <p>Your cart is empty.</p>}
        {items.map(item => (
          <article className="cart-row" key={item.id}>
            <img src={item.image} alt={item.name} />
            <div>
              <h2>{item.name}</h2>
              <p>Unit price: {money.format(item.price)}</p>
              <p>Item total: {money.format(item.price * item.quantity)}</p>
              <div className="cart-actions">
                <button aria-label={`Decrease ${item.name} quantity`} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>−</button>
                <span aria-label="Quantity">{item.quantity}</span>
                <button aria-label={`Increase ${item.name} quantity`} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</button>
                <button onClick={() => dispatch(removeItem(item.id))}>Delete</button>
              </div>
            </div>
          </article>
        ))}
        <h2>Total Cart Amount: {money.format(total)}</h2>
        <div className="cart-actions">
          <button onClick={onContinue}>Continue Shopping</button>
          <button disabled={items.length === 0} onClick={() => setCheckoutMessage('Checkout is coming soon.')}>Checkout</button>
        </div>
        <p role="status">{items.length > 0 && checkoutMessage}</p>
      </main>
    </>
  );
}
