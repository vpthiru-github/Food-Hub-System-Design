import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { orderService } from '../services';

const OrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const response = await orderService.getOrderById(id);
      setOrder(response.data);
    } catch (error) {
      console.error('Error fetching order:', error);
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

  if (loading) {
    return <div style={{ textAlign: 'center', paddingTop: '2rem' }}><div className="spinner"></div></div>;
  }

  if (!order) {
    return <div className="container" style={{ paddingTop: '2rem' }}>Order not found</div>;
  }

  const statusSteps = [
    { step: 'pending', label: 'Order Placed', icon: '📦' },
    { step: 'confirmed', label: 'Confirmed', icon: '✓' },
    { step: 'preparing', label: 'Preparing', icon: '👨‍🍳' },
    { step: 'ready', label: 'Ready', icon: '✓' },
    { step: 'out_for_delivery', label: 'Out for Delivery', icon: '🚗' },
    { step: 'delivered', label: 'Delivered', icon: '🏠' }
  ];

  const currentStepIndex = statusSteps.findIndex(s => s.step === order.status);

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <button onClick={() => navigate('/orders')} className="btn btn-secondary" style={{ marginBottom: '1.5rem' }}>
        ← Back to Orders
      </button>

      <h1 style={{ marginBottom: '2rem' }}>Order #{order.orderId}</h1>

      {/* Status Timeline */}
      <div className="card" style={{ marginBottom: '2rem', padding: '2rem' }}>
        <h3 style={{ marginBottom: '1.5rem' }}>Order Status</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {statusSteps.map((step, idx) => (
            <div key={step.step} style={{ textAlign: 'center', flex: 1 }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: idx <= currentStepIndex ? '#667eea' : '#f0f0f0',
                  color: idx <= currentStepIndex ? 'white' : '#999',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 0.5rem',
                  fontSize: '1.2rem'
                }}
              >
                {step.icon}
              </div>
              <small style={{ fontSize: '0.8rem' }}>{step.label}</small>
              {idx < statusSteps.length - 1 && (
                <div
                  style={{
                    position: 'absolute',
                    width: 'calc(100% - 50px)',
                    height: '2px',
                    background: idx < currentStepIndex ? '#667eea' : '#e0e0e0',
                    top: '20px',
                    left: 'calc(50% + 25px)'
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        {/* Order Items */}
        <div className="card">
          <h3 style={{ marginBottom: '1rem' }}>Order Items</h3>
          {order.items?.map((item, idx) => (
            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid #eee' }}>
              <div>
                <p style={{ fontWeight: 'bold' }}>{item.food?.name}</p>
                <small>Quantity: {item.quantity}</small>
              </div>
              <p style={{ fontWeight: 'bold' }}>₹{item.price * item.quantity}</p>
            </div>
          ))}

          <h3 style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>Delivery Address</h3>
          <div style={{ background: '#f9f9f9', padding: '1rem', borderRadius: '4px' }}>
            <p>{order.deliveryAddress?.street}</p>
            <p>{order.deliveryAddress?.city} - {order.deliveryAddress?.zipCode}</p>
          </div>

          {order.specialInstructions && (
            <>
              <h3 style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>Special Instructions</h3>
              <p style={{ background: '#f9f9f9', padding: '1rem', borderRadius: '4px' }}>
                {order.specialInstructions}
              </p>
            </>
          )}
        </div>

        {/* Order Summary */}
        <div className="cart-summary">
          <h3 style={{ marginBottom: '1rem' }}>Order Summary</h3>
          
          <div className="summary-row">
            <span>Restaurant</span>
            <span>{order.restaurant?.name}</span>
          </div>

          <div className="summary-row">
            <span>Order Date</span>
            <span>{new Date(order.createdAt).toLocaleDateString()}</span>
          </div>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{order.subtotal}</span>
          </div>

          <div className="summary-row">
            <span>Delivery Charge</span>
            <span>₹{order.deliveryCharge}</span>
          </div>

          <div className="summary-row">
            <span>Tax</span>
            <span>₹{order.tax}</span>
          </div>

          {order.discount > 0 && (
            <div className="summary-row">
              <span>Discount</span>
              <span>-₹{order.discount}</span>
            </div>
          )}

          <div className="summary-row">
            <span>Total Amount</span>
            <span>₹{order.total}</span>
          </div>

          <div style={{ marginTop: '1rem', padding: '1rem', background: '#f9f9f9', borderRadius: '4px' }}>
            <p><strong>Payment Method:</strong> {order.paymentMethod?.toUpperCase()}</p>
            <p><strong>Payment Status:</strong></p>
            <div className={`status-badge ${order.paymentStatus === 'completed' ? 'status-delivered' : 'status-pending'}`}>
              {order.paymentStatus?.toUpperCase()}
            </div>
          </div>

          {order.estimatedDeliveryTime && (
            <div style={{ marginTop: '1rem', padding: '1rem', background: '#e3f2fd', borderRadius: '4px' }}>
              <p><strong>Estimated Delivery:</strong></p>
              <p>{new Date(order.estimatedDeliveryTime).toLocaleString()}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
