import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import io from 'socket.io-client';

const OrderStatus = () => {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const { orderId } = useParams();

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
  const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

  useEffect(() => {
    fetchOrder();

    // Setup socket connection for real-time updates
    const socket = io(SOCKET_URL);

    socket.on('orderStatusUpdate', (updatedOrder) => {
      if (updatedOrder._id === orderId) {
        setOrder(updatedOrder);
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      const response = await axios.get(`${API_URL}/orders/${orderId}`);
      setOrder(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching order:', error);
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return '⏳';
      case 'preparing':
        return '👨‍🍳';
      case 'completed':
        return '✅';
      case 'cancelled':
        return '❌';
      default:
        return '📋';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending':
        return 'Order Received';
      case 'preparing':
        return 'Being Prepared';
      case 'completed':
        return 'Order Ready!';
      case 'cancelled':
        return 'Order Cancelled';
      default:
        return 'Processing';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return '#FFA726';
      case 'preparing':
        return '#42A5F5';
      case 'completed':
        return '#66BB6A';
      case 'cancelled':
        return '#EF5350';
      default:
        return '#667eea';
    }
  };

  if (loading) {
    return <div className="loading">Loading order details...</div>;
  }

  if (!order) {
    return (
      <div className="status-container">
        <div className="status-card">
          <div className="error-message">Order not found</div>
          <Link to="/" className="btn btn-primary" style={{ marginTop: '20px' }}>
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="status-container">
      <div className="status-card">
        <div className="status-header">
          <div className="status-icon" style={{ color: getStatusColor(order.status) }}>
            {getStatusIcon(order.status)}
          </div>
          <h2 className="status-text" style={{ color: getStatusColor(order.status) }}>
            {getStatusText(order.status)}
          </h2>
          <p style={{ color: '#666', marginTop: '10px' }}>
            Table {order.tableNumber}
          </p>
        </div>

        <div style={{ marginBottom: '30px' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px',
            paddingBottom: '20px',
            borderBottom: '2px solid #e0e0e0'
          }}>
            <div style={{
              width: '30%',
              textAlign: 'center',
              position: 'relative'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: order.status === 'pending' || order.status === 'preparing' || order.status === 'completed' ? '#66BB6A' : '#e0e0e0',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto',
                fontWeight: 'bold'
              }}>
                1
              </div>
              <div style={{ marginTop: '10px', fontSize: '0.9rem', color: '#666' }}>
                Received
              </div>
            </div>
            <div style={{
              width: '30%',
              textAlign: 'center',
              position: 'relative'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: order.status === 'preparing' || order.status === 'completed' ? '#66BB6A' : '#e0e0e0',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto',
                fontWeight: 'bold'
              }}>
                2
              </div>
              <div style={{ marginTop: '10px', fontSize: '0.9rem', color: '#666' }}>
                Preparing
              </div>
            </div>
            <div style={{
              width: '30%',
              textAlign: 'center',
              position: 'relative'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: order.status === 'completed' ? '#66BB6A' : '#e0e0e0',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto',
                fontWeight: 'bold'
              }}>
                3
              </div>
              <div style={{ marginTop: '10px', fontSize: '0.9rem', color: '#666' }}>
                Ready
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '15px', color: '#333' }}>Order Items</h3>
          {order.items.map((item, index) => (
            <div key={index} style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '10px 0',
              borderBottom: '1px solid #f0f0f0'
            }}>
              <span>{item.name} x {item.quantity}</span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
        </div>

        <div style={{
          background: '#f5f5f5',
          padding: '20px',
          borderRadius: '10px',
          marginBottom: '20px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '8px'
          }}>
            <span>Subtotal:</span>
            <span>₹{order.subtotal.toFixed(2)}</span>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '8px'
          }}>
            <span>GST (5%):</span>
            <span>₹{order.gst.toFixed(2)}</span>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '15px',
            paddingBottom: '15px',
            borderBottom: '2px solid #e0e0e0'
          }}>
            <span>Service Charge (2%):</span>
            <span>₹{order.serviceCharge.toFixed(2)}</span>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '1.3rem',
            fontWeight: 'bold',
            color: '#667eea'
          }}>
            <span>Total:</span>
            <span>₹{order.total.toFixed(2)}</span>
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#666', marginBottom: '15px', fontSize: '0.9rem' }}>
            Order placed at {new Date(order.createdAt).toLocaleTimeString()}
          </p>
          <Link to={`/menu/${order.tableNumber}`} className="btn btn-primary">
            Order More Items
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderStatus;