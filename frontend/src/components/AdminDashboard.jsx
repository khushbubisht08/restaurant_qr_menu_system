// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import axios from 'axios';
// import io from 'socket.io-client';

// const AdminDashboard = () => {
//   const [orders, setOrders] = useState([]);
//   const [filteredOrders, setFilteredOrders] = useState([]);
//   const [activeFilter, setActiveFilter] = useState('all');
//   const [stats, setStats] = useState({
//     totalOrders: 0,
//     pendingOrders: 0,
//     preparingOrders: 0,
//     completedOrders: 0
//   });
//   const [loading, setLoading] = useState(true);

//   const { logout, isAuthenticated, token } = useAuth();
//   const navigate = useNavigate();

//   const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
//   const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

//   useEffect(() => {
//     if (!isAuthenticated) {
//       navigate('/admin/login');
//       return;
//     }

//     // Setup socket connection
//     const socket = io(SOCKET_URL);

//     socket.on('connect', () => {
//       console.log('Socket connected');
//     });

//     socket.on('newOrder', (newOrder) => {
//       fetchOrders();
//       // You can add a notification sound or alert here
//     });

//     socket.on('orderStatusUpdate', (updatedOrder) => {
//       setOrders(prevOrders =>
//         prevOrders.map(order =>
//           order._id === updatedOrder._id ? updatedOrder : order
//         )
//       );
//     });

//     fetchOrders();
//     fetchStats();

//     return () => {
//       socket.disconnect();
//     };
//   }, [isAuthenticated, navigate, token]);

//   useEffect(() => {
//     filterOrders();
//   }, [activeFilter, orders]);

//   const fetchOrders = async () => {
//     try {
//       const response = await axios.get(`${API_URL}/orders`, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       setOrders(response.data);
//       setLoading(false);
//     } catch (error) {
//       console.error('Error fetching orders:', error);
//       setLoading(false);
//     }
//   };

//   const fetchStats = async () => {
//     try {
//       const response = await axios.get(`${API_URL}/orders/stats/summary`, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       setStats(response.data);
//     } catch (error) {
//       console.error('Error fetching stats:', error);
//     }
//   };

//   const filterOrders = () => {
//     if (activeFilter === 'all') {
//       setFilteredOrders(orders);
//     } else {
//       setFilteredOrders(orders.filter(order => order.status === activeFilter));
//     }
//   };

//   const handleStatusChange = async (orderId, newStatus) => {
//     try {
//       await axios.put(
//         `${API_URL}/orders/${orderId}/status`,
//         { status: newStatus },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       fetchOrders();
//       fetchStats();
//     } catch (error) {
//       console.error('Error updating status:', error);
//     }
//   };

//   const handleLogout = () => {
//     logout();
//     navigate('/');
//   };

//   const getStatusBadgeClass = (status) => {
//     switch (status) {
//       case 'pending':
//         return 'badge-pending';
//       case 'preparing':
//         return 'badge-preparing';
//       case 'completed':
//         return 'badge-completed';
//       default:
//         return '';
//     }
//   };

//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleString();
//   };

//   if (loading) {
//     return <div className="loading">Loading dashboard...</div>;
//   }

//   return (
//     <div className="dashboard-container">
//       <div className="dashboard-header">
//         <h1 className="dashboard-title">Admin Dashboard</h1>
//         <button onClick={handleLogout} className="btn-logout">
//           Logout
//         </button>
//       </div>

//       <div className="dashboard-content">
//         <div className="stats-grid">
//           <div className="stat-card">
//             <div className="stat-value">{stats.totalOrders}</div>
//             <div className="stat-label">Total Orders</div>
//           </div>
//           <div className="stat-card">
//             <div className="stat-value">{stats.pendingOrders}</div>
//             <div className="stat-label">Pending</div>
//           </div>
//           <div className="stat-card">
//             <div className="stat-value">{stats.preparingOrders}</div>
//             <div className="stat-label">Preparing</div>
//           </div>
//           <div className="stat-card">
//             <div className="stat-value">{stats.completedOrders}</div>
//             <div className="stat-label">Completed</div>
//           </div>
//         </div>

//         <div className="orders-section">
//           <h2 className="section-title">Orders</h2>
          
//           <div className="filter-buttons">
//             <button
//               className={`btn-filter ${activeFilter === 'all' ? 'active' : ''}`}
//               onClick={() => setActiveFilter('all')}
//             >
//               All Orders
//             </button>
//             <button
//               className={`btn-filter ${activeFilter === 'pending' ? 'active' : ''}`}
//               onClick={() => setActiveFilter('pending')}
//             >
//               Pending
//             </button>
//             <button
//               className={`btn-filter ${activeFilter === 'preparing' ? 'active' : ''}`}
//               onClick={() => setActiveFilter('preparing')}
//             >
//               Preparing
//             </button>
//             <button
//               className={`btn-filter ${activeFilter === 'completed' ? 'active' : ''}`}
//               onClick={() => setActiveFilter('completed')}
//             >
//               Completed
//             </button>
//           </div>

//           <div className="orders-grid">
//             {filteredOrders.length === 0 ? (
//               <div className="empty-state">No orders found</div>
//             ) : (
//               filteredOrders.map((order) => (
//                 <div key={order._id} className="order-card">
//                   <div className="order-header">
//                     <div className="order-info">
//                       <span style={{ 
//                         fontWeight: 'bold', 
//                         fontSize: '1.3rem',
//                         background: '#667eea',
//                         color: 'white',
//                         padding: '8px 16px',
//                         borderRadius: '10px',
//                         display: 'inline-block'
//                       }}>
//                         🪑 Table {order.tableNumber}
//                       </span>
//                       <span className={`order-badge ${getStatusBadgeClass(order.status)}`}>
//                         {order.status.toUpperCase()}
//                       </span>
//                     </div>
//                     <div style={{ fontSize: '0.9rem', color: '#666' }}>
//                       {formatDate(order.createdAt)}
//                     </div>
//                   </div>

//                   {order.customerName !== 'Guest' && (
//                     <div style={{ marginBottom: '10px' }}>
//                       <strong>Customer:</strong> {order.customerName}
//                       {order.customerPhone && ` • ${order.customerPhone}`}
//                     </div>
//                   )}

//                   <div className="order-items">
//                     <strong>Items:</strong>
//                     {order.items.map((item, index) => (
//                       <div key={index} className="order-item">
//                         <span>{item.name} x {item.quantity}</span>
//                         <span>₹{item.price * item.quantity}</span>
//                       </div>
//                     ))}
//                   </div>

//                   {order.notes && (
//                     <div style={{ marginTop: '10px', fontStyle: 'italic', color: '#666' }}>
//                       Note: {order.notes}
//                     </div>
//                   )}

//                   <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #e0e0e0' }}>
//                     <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
//                       <span>Subtotal:</span>
//                       <span>₹{order.subtotal.toFixed(2)}</span>
//                     </div>
//                     <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
//                       <span>GST (5%):</span>
//                       <span>₹{order.gst.toFixed(2)}</span>
//                     </div>
//                     <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
//                       <span>Service Charge (2%):</span>
//                       <span>₹{order.serviceCharge.toFixed(2)}</span>
//                     </div>
//                     <div className="order-total">
//                       Total: ₹{order.total.toFixed(2)}
//                     </div>
//                   </div>

//                   {order.status !== 'completed' && order.status !== 'cancelled' && (
//                     <div className="status-buttons">
//                       {order.status === 'pending' && (
//                         <button
//                           className="btn-status btn-preparing"
//                           onClick={() => handleStatusChange(order._id, 'preparing')}
//                         >
//                           Mark as Preparing
//                         </button>
//                       )}
//                       {order.status === 'preparing' && (
//                         <button
//                           className="btn-status btn-completed"
//                           onClick={() => handleStatusChange(order._id, 'completed')}
//                         >
//                           Mark as Completed
//                         </button>
//                       )}
//                     </div>
//                   )}
//                 </div>
//               ))
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import io from 'socket.io-client';

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    preparingOrders: 0,
    completedOrders: 0
  });
  const [loading, setLoading] = useState(true);

  const { logout, isAuthenticated, token } = useAuth();
  const navigate = useNavigate();

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
  const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin/login');
      return;
    }

    const socket = io(SOCKET_URL);

    socket.on('connect', () => {
      console.log('Socket connected');
    });

    socket.on('newOrder', (newOrder) => {
      fetchOrders();
      // Play notification sound (optional)
      const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBi59z/TZiTQIFmS56+e'); audio.play().catch(e => {});
    });

    socket.on('orderStatusUpdate', (updatedOrder) => {
      setOrders(prevOrders =>
        prevOrders.map(order =>
          order._id === updatedOrder._id ? updatedOrder : order
        )
      );
    });

    fetchOrders();
    fetchStats();

    return () => {
      socket.disconnect();
    };
  }, [isAuthenticated, navigate, token]);

  useEffect(() => {
    filterOrders();
  }, [activeFilter, orders]);

  const fetchOrders = async () => {
    try {
      const response = await axios.get(`${API_URL}/orders`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/orders/stats/summary`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const filterOrders = () => {
    if (activeFilter === 'all') {
      setFilteredOrders(orders);
    } else {
      setFilteredOrders(orders.filter(order => order.status === activeFilter));
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await axios.put(
        `${API_URL}/orders/${orderId}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchOrders();
      fetchStats();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'pending':
        return 'badge-pending';
      case 'preparing':
        return 'badge-preparing';
      case 'completed':
        return 'badge-completed';
      default:
        return '';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="dashboard-brand">
          <div className="dashboard-logo">☕</div>
          <div>
            <h1 className="dashboard-title">Admin Dashboard</h1>
            <p className="cafe-name">Cafe Alpha Square</p>
          </div>
        </div>
        <button onClick={handleLogout} className="btn-logout">
          🚪 Logout
        </button>
      </div>

      <div className="dashboard-content">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{stats.totalOrders}</div>
            <div className="stat-label">📊 Total Orders</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.pendingOrders}</div>
            <div className="stat-label">⏳ Pending</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.preparingOrders}</div>
            <div className="stat-label">👨‍🍳 Preparing</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.completedOrders}</div>
            <div className="stat-label">✅ Completed</div>
          </div>
        </div>

        <div className="orders-section">
          <h2 className="section-title">📋 Orders</h2>
          
          <div className="filter-buttons">
            <button
              className={`btn-filter ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              All Orders
            </button>
            <button
              className={`btn-filter ${activeFilter === 'pending' ? 'active' : ''}`}
              onClick={() => setActiveFilter('pending')}
            >
              Pending
            </button>
            <button
              className={`btn-filter ${activeFilter === 'preparing' ? 'active' : ''}`}
              onClick={() => setActiveFilter('preparing')}
            >
              Preparing
            </button>
            <button
              className={`btn-filter ${activeFilter === 'completed' ? 'active' : ''}`}
              onClick={() => setActiveFilter('completed')}
            >
              Completed
            </button>
          </div>

          <div className="orders-grid">
            {filteredOrders.length === 0 ? (
              <div className="empty-state">No orders found</div>
            ) : (
              filteredOrders.map((order) => (
                <div key={order._id} className="order-card">
                  <div className="order-header">
                    <div style={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
                      <span className="table-badge">
                        🪑 Table {order.tableNumber}
                      </span>
                      <span className={`order-badge ${getStatusBadgeClass(order.status)}`}>
                        {order.status.toUpperCase()}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.9rem', color: '#666' }}>
                      🕐 {formatDate(order.createdAt)}
                    </div>
                  </div>

                  {order.customerName !== 'Guest' && (
                    <div style={{ marginBottom: '15px', padding: '10px', background: '#f8f9fa', borderRadius: '8px' }}>
                      <strong>👤 Customer:</strong> {order.customerName}
                      {order.customerPhone && ` • 📱 ${order.customerPhone}`}
                    </div>
                  )}

                  <div className="order-items">
                    <strong style={{ fontSize: '1.1rem', color: '#333' }}>🍽️ Items:</strong>
                    {order.items.map((item, index) => (
                      <div key={index} className="order-item">
                        <span style={{ fontWeight: '500' }}>{item.name} × {item.quantity}</span>
                        <span style={{ fontWeight: '700', color: '#667eea' }}>₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  {order.notes && (
                    <div style={{ 
                      marginTop: '15px', 
                      padding: '12px',
                      background: '#fff3cd',
                      borderRadius: '8px',
                      border: '1px solid #ffc107'
                    }}>
                      <strong style={{ color: '#856404' }}>📝 Note:</strong>
                      <span style={{ color: '#856404', marginLeft: '8px' }}>{order.notes}</span>
                    </div>
                  )}

                  <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '2px solid #e0e0e0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span>Subtotal:</span>
                      <span style={{ fontWeight: '600' }}>₹{order.subtotal.toFixed(2)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span>GST (5%):</span>
                      <span style={{ fontWeight: '600' }}>₹{order.gst.toFixed(2)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                      <span>Service Charge (2%):</span>
                      <span style={{ fontWeight: '600' }}>₹{order.serviceCharge.toFixed(2)}</span>
                    </div>
                    <div className="order-total">
                      💰 Total: ₹{order.total.toFixed(2)}
                    </div>
                  </div>

                  {order.status !== 'completed' && order.status !== 'cancelled' && (
                    <div className="status-buttons">
                      {order.status === 'pending' && (
                        <button
                          className="btn-status btn-preparing"
                          onClick={() => handleStatusChange(order._id, 'preparing')}
                        >
                          👨‍🍳 Mark as Preparing
                        </button>
                      )}
                      {order.status === 'preparing' && (
                        <button
                          className="btn-status btn-completed"
                          onClick={() => handleStatusChange(order._id, 'completed')}
                        >
                          ✅ Mark as Completed
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;