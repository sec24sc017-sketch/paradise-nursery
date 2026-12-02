import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

const CartItem = ({ onContinueShopping }) => {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const calculateTotalAmount = () => {
    return cart
      .reduce((total, item) => {
        const price = parseFloat(item.cost.substring(1));
        return total + price * item.quantity;
      }, 0)
      .toFixed(2);
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const calculateTotalCost = (item) => {
    const price = parseFloat(item.cost.substring(1));
    return (price * item.quantity).toFixed(2);
  };

  const handleCheckoutShopping = () => {
    alert('Functionality to be added for future reference');
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h2>Total Cart Amount: ${calculateTotalAmount()}</h2>

      {cart.length === 0 ? (
        <p style={{ margin: '1.5rem 0' }}>Your cart is currently empty.</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div
              key={item.name}
              style={{
                display: 'flex',
                gap: '1.5rem',
                alignItems: 'center',
                border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '1rem',
                margin: '1rem 0',
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '6px' }}
              />
              <div style={{ flex: 1 }}>
                <h3>{item.name}</h3>
                <p>Unit Price: {item.cost}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '0.5rem 0' }}>
                  <button onClick={() => handleDecrement(item)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleIncrement(item)}>+</button>
                </div>
                <p style={{ fontWeight: 'bold' }}>
                  Total: ${calculateTotalCost(item)}
                </p>
                <button
                  onClick={() => handleRemove(item)}
                  style={{
                    marginTop: '0.5rem',
                    backgroundColor: '#e53935',
                    color: '#fff',
                    border: 'none',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
        <button
          onClick={onContinueShopping}
          style={{
            backgroundColor: '#4CAF50',
            color: '#fff',
            border: 'none',
            padding: '10px 18px',
            borderRadius: '5px',
            cursor: 'pointer',
          }}
        >
          Continue Shopping
        </button>
        <button
          onClick={handleCheckoutShopping}
          style={{
            backgroundColor: '#2e7d32',
            color: '#fff',
            border: 'none',
            padding: '10px 18px',
            borderRadius: '5px',
            cursor: 'pointer',
          }}
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default CartItem;
