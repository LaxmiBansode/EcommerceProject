import React, { useState, useEffect, useCallback } from 'react';
import { orderAPI } from '../services/api';

const Orders = ({ user }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fix: useCallback to prevent infinite re-renders
  const loadOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      console.log('Loading orders for user:', user);
      
      let response;
      if (user.role === 'ADMIN') {
        response = await orderAPI.getAll();
      } else {
        response = await orderAPI.getByUser(user.id);
      }
      
      console.log('Raw API response:', response);
      console.log('Response data:', response.data);
      
      // Handle different response formats
      let ordersData = [];
      if (Array.isArray(response.data)) {
        ordersData = response.data;
      } else if (response.data && Array.isArray(response.data.orders)) {
        ordersData = response.data.orders;
      } else if (response.data && typeof response.data === 'object') {
        // If it's a single order object, wrap it in array
        ordersData = [response.data];
      }
      
      console.log('Processed orders data:', ordersData);
      setOrders(ordersData);
      
    } catch (error) {
      console.error('Error loading orders:', error);
      console.error('Error response:', error.response);
      setError('Error loading orders: ' + (error.response?.data || error.message));
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, [user]); // Add user as dependency

  useEffect(() => {
    loadOrders();
  }, [loadOrders]); // Now loadOrders is stable

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      console.log('Updating order status:', orderId, newStatus);
      await orderAPI.updateStatus(orderId, newStatus);
      loadOrders();
      alert('Order status updated successfully!');
    } catch (error) {
      console.error('Status update error:', error);
      alert('Error updating order status: ' + (error.response?.data || error.message));
    }
  };

  // Test direct API call
  const testOrdersAPI = async () => {
    try {
      console.log('Testing orders API directly...');
      const response = await fetch('http://localhost:8080/api/orders');
      const data = await response.json();
      console.log('Direct API call result:', data);
    } catch (error) {
      console.error('Direct API call failed:', error);
    }
  };

  if (loading) {
    return (
      <div className="orders">
        <h2>{user.role === 'ADMIN' ? 'All Orders' : 'My Orders'}</h2>
        <p>Loading orders...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders">
        <h2>{user.role === 'ADMIN' ? 'All Orders' : 'My Orders'}</h2>
        <div className="error-message">{error}</div>
        <button onClick={loadOrders} className="btn-primary">Try Again</button>
      </div>
    );
  }

  return (
    <div className="orders">
      <div className="orders-header">
        <h2>{user.role === 'ADMIN' ? 'All Orders' : 'My Orders'}</h2>
        <div>
          <button onClick={testOrdersAPI} className="btn-secondary">Test API</button>
          <button onClick={loadOrders} className="btn-secondary" style={{marginLeft: '10px'}}>Refresh</button>
        </div>
      </div>
      
      {orders.length === 0 ? (
        <div className="empty-orders">
          <p>No orders found</p>
          <p>Total orders in state: {orders.length}</p>
          <button onClick={testOrdersAPI} className="btn-primary">Test Orders API</button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <h3>Order #{order.id}</h3>
                <div className="order-info">
                  <span><strong>Date:</strong> {new Date(order.orderDate).toLocaleDateString()}</span>
                  <span className={`status status-${order.status?.toLowerCase()}`}>
                    {order.status}
                  </span>
                  <span><strong>Total:</strong> ${order.totalAmount?.toFixed(2)}</span>
                </div>
              </div>
              
              <div className="order-items">
                <h4>Items:</h4>
                {order.orderItems && order.orderItems.map(item => (
                  <div key={item.id} className="order-item">
                    <span className="item-name">{item.product?.name}</span>
                    <span className="item-quantity">Qty: {item.quantity}</span>
                    <span className="item-price">${item.price?.toFixed(2)}</span>
                  </div>
                ))}
              </div>
              
              {user.role === 'ADMIN' && (
                <div className="admin-controls">
                  <label>Update Status:</label>
                  <select 
                    value={order.status}
                    onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                  >
                    <option value="PENDING">Pending</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="CANCELLED">Cancelled</option>
                  </select>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;