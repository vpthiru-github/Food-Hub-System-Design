import React, { useState, useEffect, useContext } from 'react';
import { orderService } from '../services';
import AuthContext from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const authContext = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!authContext.isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchOrders();
  }, [authContext.isAuthenticated]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await orderService.getOrders();
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'status-pending',
      confirmed: 'status-confirmed',
      preparing: 'status-preparing',
      ready: 'status-ready',
      out_for_delivery: 'status-delivering',
      delivered: 'status-delivered',
      cancelled: 'status-cancelled'
    };
    return colors[status] || 'status-pending';
  };

  const handleCancelOrder = async (orderId) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      try {
        await orderService.cancelOrder(orderId);
        fetchOrders();
      } catch (error) {
        alert('Failed to cancel order');
      }
    }
  };

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <h1 style={{ marginBottom: '2rem' }}>My Orders</h1>

      {loading ? (
        <div style={{ textAlign: 'center' }}><div className="spinner"></div></div>
      ) : orders.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <p>No orders yet. Start ordering now!</p>
          <button onClick={() => navigate('/')} className="btn btn-primary">
            Browse Restaurants
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {orders.map(order => (
            <div key={order._id} className="order-status">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <h3>Order #{order.orderId}</h3>
                  <p>Restaurant: {order.restaurant?.name}</p>
                  <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className={`status-badge ${getStatusColor(order.status)}`}>
                    {order.status.replace('_', ' ').toUpperCase()}
                  </div>
                  <p style={{ marginTop: '0.5rem', fontSize: '1.2rem', fontWeight: 'bold' }}>
                    Total: ₹{order.total}
                  </p>
                </div>
              </div>

              <div style={{ borderTop: '1px solid #eee', paddingTop: '1rem' }}>
                <h4>Items:</h4>
                {order.items?.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0' }}>
                    <span>{item.food?.name} x {item.quantity}</span>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
                <button
                  onClick={() => navigate(`/order/${order._id}`)}
                  className="btn btn-primary"
                >
                  View Details
                </button>
                {order.status === 'pending' && (
                  <button
                    onClick={() => handleCancelOrder(order._id)}
                    className="btn btn-danger"
                  >
                    Cancel Order
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
