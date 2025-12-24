import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CartContext from '../context/CartContext';
import AuthContext from '../context/AuthContext';
import { orderService, cartService } from '../services';

const Cart = () => {
  const cartContext = useContext(CartContext);
  const authContext = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState({
    street: '',
    city: '',
    zipCode: '',
    coordinates: { latitude: 0, longitude: 0 }
  });
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [specialInstructions, setSpecialInstructions] = useState('');

  if (!authContext.isAuthenticated) {
    return (
      <div className="container" style={{ paddingTop: '2rem', textAlign: 'center' }}>
        <h2>Please login to view your cart</h2>
        <button onClick={() => navigate('/login')} className="btn btn-primary">Login</button>
      </div>
    );
  }

  const subtotal = cartContext.subtotal;
  const deliveryCharge = 50;
  const tax = Math.round((subtotal * 5) / 100);
  const total = subtotal + deliveryCharge + tax;

  const handleCheckout = async () => {
    if (!deliveryAddress.street || !deliveryAddress.city || !deliveryAddress.zipCode) {
      alert('Please fill in the delivery address');
      return;
    }

    if (!cartContext.cart.restaurant) {
      alert('Restaurant information is missing from cart');
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        restaurant: cartContext.cart.restaurant,
        deliveryAddress,
        paymentMethod,
        specialInstructions
      };
      
      console.log('Placing order with data:', orderData);
      const response = await orderService.createOrder(orderData);
      await cartService.clearCart();
      cartContext.clearCart();
      
      navigate(`/order-confirmation/${response.data._id}`);
    } catch (error) {
      console.error('Error placing order:', error);
      console.error('Error response:', error.response?.data);
      alert(`Failed to place order: ${error.response?.data?.message || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <h1 style={{ marginBottom: '2rem' }}>Shopping Cart</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        {/* Cart Items */}
        <div>
          {cartContext.cart.items.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <p>Your cart is empty</p>
              <button onClick={() => navigate('/')} className="btn btn-primary">
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              {cartContext.cart.items.map(item => (
                <div key={item._id} className="cart-item">
                  <div className="item-details">
                    <div className="item-name">{item.name}</div>
                    <div className="item-price">₹{item.price}</div>
                  </div>
                  <div className="quantity-control">
                    <button onClick={() => cartContext.updateQuantity(item._id, item.quantity - 1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => cartContext.updateQuantity(item._id, item.quantity + 1)}>+</button>
                  </div>
                  <div style={{ fontWeight: 'bold' }}>₹{item.price * item.quantity}</div>
                  <button 
                    onClick={() => cartContext.removeItem(item._id)}
                    className="btn btn-danger"
                  >
                    Remove
                  </button>
                </div>
              ))}

              {/* Delivery Address */}
              <div className="card" style={{ marginTop: '2rem' }}>
                <h3>Delivery Address</h3>
                <div className="form-group">
                  <label>Street Address</label>
                  <input
                    type="text"
                    value={deliveryAddress.street}
                    onChange={(e) => setDeliveryAddress({ ...deliveryAddress, street: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>City</label>
                  <input
                    type="text"
                    value={deliveryAddress.city}
                    onChange={(e) => setDeliveryAddress({ ...deliveryAddress, city: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Zip Code</label>
                  <input
                    type="text"
                    value={deliveryAddress.zipCode}
                    onChange={(e) => setDeliveryAddress({ ...deliveryAddress, zipCode: e.target.value })}
                  />
                </div>
              </div>

              {/* Special Instructions */}
              <div className="card" style={{ marginTop: '1rem' }}>
                <h3>Special Instructions (Optional)</h3>
                <textarea
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  placeholder="Any special requests or allergies..."
                  style={{ width: '100%', minHeight: '80px', padding: '0.75rem' }}
                />
              </div>

              {/* Payment Method */}
              <div className="card" style={{ marginTop: '1rem' }}>
                <h3>Payment Method</h3>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  {['cash', 'card', 'wallet'].map(method => (
                    <label key={method} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <input
                        type="radio"
                        value={method}
                        checked={paymentMethod === method}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      {method.charAt(0).toUpperCase() + method.slice(1)}
                    </label>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Order Summary */}
        {cartContext.cart.items.length > 0 && (
          <div className="cart-summary">
            <h3 style={{ marginBottom: '1rem' }}>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Charge</span>
              <span>₹{deliveryCharge}</span>
            </div>
            <div className="summary-row">
              <span>Tax (5%)</span>
              <span>₹{tax}</span>
            </div>
            <div className="summary-row">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
            
            <button
              onClick={handleCheckout}
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '1.5rem' }}
              disabled={loading}
            >
              {loading ? 'Processing...' : 'Place Order'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
