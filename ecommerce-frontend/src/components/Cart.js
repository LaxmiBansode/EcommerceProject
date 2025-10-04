import React from 'react';
import { orderAPI } from '../services/api';

const Cart = ({ cart, onUpdateQuantity, onRemove, onClear, user }) => {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

 const handleCheckout = async () => {
  if (cart.length === 0) {
    alert('Cart is empty!');
    return;
  }

  try {
    const orderData = {
      userId: user.id,
      items: cart.map(item => ({
        productId: item.id,
        quantity: item.quantity
      }))
    };

    console.log('Sending order data:', orderData);
    
    const response = await orderAPI.create(orderData);
    console.log('Order creation response:', response);
    
    if (response.data && response.data.id) {
      alert(`Order placed successfully! Order ID: ${response.data.id}`);
    } else {
      alert('Order placed successfully!');
    }
    
    onClear();
    
    // Reload the page to refresh orders
    window.location.reload();
    
  } catch (error) {
    console.error('Order creation error:', error);
    alert('Error placing order: ' + (error.response?.data || error.message));
  }
};

  if (cart.length === 0) {
    return (
      <div className="cart">
        <h2>Shopping Cart</h2>
        <p>Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart-header">
        <h2>Shopping Cart</h2>
        <button onClick={onClear} className="btn-secondary">Clear Cart</button>
      </div>

      <div className="cart-items">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <div className="item-info">
              <h4>{item.name}</h4>
              <p>${item.price.toFixed(2)}</p>
            </div>
            
            <div className="quantity-controls">
              <button 
                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                disabled={item.quantity <= 1}
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button 
                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                disabled={item.quantity >= item.stockQuantity}
              >
                +
              </button>
            </div>
            
            <div className="item-total">
              ${(item.price * item.quantity).toFixed(2)}
            </div>
            
            <button 
              onClick={() => onRemove(item.id)}
              className="remove-btn"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>Total: ${total.toFixed(2)}</h3>
        <button onClick={handleCheckout} className="btn-primary">
          Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;