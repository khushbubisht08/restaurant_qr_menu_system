// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import Cart from './Cart';

// const CustomerMenu = () => {
//   const [menuItems, setMenuItems] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState('all');
//   const [cart, setCart] = useState([]);
//   const [showCart, setShowCart] = useState(false);
//   const [loading, setLoading] = useState(true);

//   const { tableNumber } = useParams();
//   const navigate = useNavigate();

//   const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

//   useEffect(() => {
//     fetchMenuItems();
//     fetchCategories();
//   }, []);

//   const fetchMenuItems = async () => {
//     try {
//       const response = await axios.get(`${API_URL}/menu/items?available=true`);
//       setMenuItems(response.data);
//       setLoading(false);
//     } catch (error) {
//       console.error('Error fetching menu:', error);
//       setLoading(false);
//     }
//   };

//   const fetchCategories = async () => {
//     try {
//       const response = await axios.get(`${API_URL}/menu/categories`);
//       setCategories(['all', ...response.data]);
//     } catch (error) {
//       console.error('Error fetching categories:', error);
//     }
//   };

//   const addToCart = (item) => {
//     const existingItem = cart.find(cartItem => cartItem._id === item._id);
    
//     if (existingItem) {
//       setCart(cart.map(cartItem =>
//         cartItem._id === item._id
//           ? { ...cartItem, quantity: cartItem.quantity + 1 }
//           : cartItem
//       ));
//     } else {
//       setCart([...cart, { ...item, quantity: 1 }]);
//     }
//   };

//   const updateQuantity = (itemId, change) => {
//     setCart(cart.map(item => {
//       if (item._id === itemId) {
//         const newQuantity = item.quantity + change;
//         return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
//       }
//       return item;
//     }).filter(item => item.quantity > 0));
//   };

//   const removeFromCart = (itemId) => {
//     setCart(cart.filter(item => item._id !== itemId));
//   };

//   const getCartTotal = () => {
//     return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
//   };

//   const getCartCount = () => {
//     return cart.reduce((count, item) => count + item.quantity, 0);
//   };

//   const handleCheckout = async (customerInfo) => {
//     try {
//       const orderData = {
//         tableNumber: parseInt(tableNumber),
//         items: cart.map(item => ({
//           menuItem: item._id,
//           quantity: item.quantity
//         })),
//         customerName: customerInfo.name,
//         customerPhone: customerInfo.phone,
//         notes: customerInfo.notes
//       };

//       const response = await axios.post(`${API_URL}/orders`, orderData);
      
//       // Navigate to order status page
//       navigate(`/order/${response.data.order._id}`);
//     } catch (error) {
//       console.error('Error placing order:', error);
//       alert('Failed to place order. Please try again.');
//     }
//   };

//   const filteredItems = selectedCategory === 'all'
//     ? menuItems
//     : menuItems.filter(item => item.category === selectedCategory);

//   if (loading) {
//     return <div className="loading">Loading menu...</div>;
//   }

//   return (
//     <div className="menu-container">
//       <div className="menu-header">
//         <h1>🍽️ Our Menu</h1>
//         <div className="table-badge">
//           🪑 Table {tableNumber}
//         </div>
//         <p style={{ marginTop: '10px', fontSize: '0.9rem', opacity: 0.9 }}>
//           Your order will be sent from Table {tableNumber}
//         </p>
//       </div>

//       <div className="menu-content">
//         <div className="category-filter">
//           {categories.map(category => (
//             <button
//               key={category}
//               className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
//               onClick={() => setSelectedCategory(category)}
//             >
//               {category === 'all' ? 'All Items' : category}
//             </button>
//           ))}
//         </div>

//         <div className="menu-grid">
//           {filteredItems.length === 0 ? (
//             <div className="empty-state">No items available in this category</div>
//           ) : (
//             filteredItems.map(item => (
//               <div key={item._id} className="menu-item-card">
//                 <img
//                   src={item.image}
//                   alt={item.name}
//                   className="menu-item-image"
//                   onError={(e) => {
//                     e.target.src = 'https://via.placeholder.com/200?text=No+Image';
//                   }}
//                 />
//                 <div className="menu-item-content">
//                   <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
//                     {item.isVeg ? (
//                       <span className="veg-indicator"></span>
//                     ) : (
//                       <span className="non-veg-indicator"></span>
//                     )}
//                     <h3 className="menu-item-name">{item.name}</h3>
//                   </div>
//                   <p className="menu-item-description">{item.description}</p>
//                   <div className="menu-item-footer">
//                     <span className="menu-item-price">₹{item.price}</span>
//                     <button
//                       className="btn-add-cart"
//                       onClick={() => addToCart(item)}
//                       disabled={!item.available}
//                     >
//                       {item.available ? 'Add to Cart' : 'Unavailable'}
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//       </div>

//       {cart.length > 0 && (
//         <div className="cart-float" onClick={() => setShowCart(true)}>
//           🛒 View Cart
//           <span className="cart-count">{getCartCount()}</span>
//         </div>
//       )}

//       {showCart && (
//         <Cart
//           cart={cart}
//           tableNumber={tableNumber}
//           onClose={() => setShowCart(false)}
//           onUpdateQuantity={updateQuantity}
//           onRemoveItem={removeFromCart}
//           onCheckout={handleCheckout}
//           getCartTotal={getCartTotal}
//         />
//       )}
//     </div>
//   );
// };

// export default CustomerMenu;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Cart from './Cart';

const CustomerMenu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [loading, setLoading] = useState(true);
  const [tableNumber, setTableNumber] = useState(null);
  const [showTableSelector, setShowTableSelector] = useState(true);

  const navigate = useNavigate();
  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchMenuItems();
    fetchCategories();
  }, []);

  const fetchMenuItems = async () => {
    try {
      const response = await axios.get(`${API_URL}/menu/items?available=true`);
      setMenuItems(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching menu:', error);
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API_URL}/menu/categories`);
      setCategories(['all', ...response.data]);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleTableSelection = (tableNum) => {
    setTableNumber(tableNum);
    setShowTableSelector(false);
  };

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem._id === item._id);
    
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem._id === item._id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const updateQuantity = (itemId, change) => {
    setCart(cart.map(item => {
      if (item._id === itemId) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item._id !== itemId));
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  const handleCheckout = async (customerInfo) => {
    if (!tableNumber) {
      alert('Please select your table number first!');
      return;
    }

    try {
      const orderData = {
        tableNumber: parseInt(tableNumber),
        items: cart.map(item => ({
          menuItem: item._id,
          quantity: item.quantity
        })),
        customerName: customerInfo.name,
        customerPhone: customerInfo.phone,
        notes: customerInfo.notes
      };

      const response = await axios.post(`${API_URL}/orders`, orderData);
      navigate(`/order/${response.data.order._id}`);
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order. Please try again.');
    }
  };

  const filteredItems = selectedCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  if (loading) {
    return <div className="loading">Loading menu...</div>;
  }

  if (showTableSelector) {
    return (
      <div className="menu-container">
        <div className="menu-header">
          <h1>☕ Cafe Alpha Square</h1>
          <p className="menu-subtitle">Welcome! Please select your table</p>
        </div>

        <div className="table-selector">
          <h2 style={{ 
            textAlign: 'center', 
            color: '#667eea', 
            marginBottom: '25px',
            fontSize: '1.8rem',
            fontWeight: '700'
          }}>
            🪑 Select Your Table Number
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
            gap: '15px',
            marginBottom: '20px'
          }}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
              <button
                key={num}
                onClick={() => handleTableSelection(num)}
                style={{
                  padding: '25px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '15px',
                  cursor: 'pointer',
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  transition: 'all 0.3s',
                  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'scale(1.1)';
                  e.target.style.boxShadow = '0 6px 25px rgba(102, 126, 234, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
                }}
              >
                Table {num}
              </button>
            ))}
          </div>

          <div style={{
            background: '#f0f8ff',
            padding: '20px',
            borderRadius: '12px',
            border: '2px solid #667eea',
            textAlign: 'center'
          }}>
            <p style={{ margin: 0, color: '#667eea', fontWeight: '600' }}>
              💡 Click on the table number where you're sitting
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="menu-container">
      <div className="menu-header">
        <h1>☕ Cafe Alpha Square</h1>
        <p className="menu-subtitle">Delicious food, Great ambiance</p>
        <div className="table-badge" style={{ marginTop: '15px' }}>
          🪑 Table {tableNumber}
        </div>
      </div>

      <div className="menu-content">
        <div className="category-filter">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category === 'all' ? '🍽️ All Items' : category}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {filteredItems.length === 0 ? (
            <div className="empty-state">No items available in this category</div>
          ) : (
            filteredItems.map(item => (
              <div key={item._id} className="menu-item-card">
                <img
                  src={item.image}
                  alt={item.name}
                  className="menu-item-image"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x220?text=Cafe+Alpha+Square';
                  }}
                />
                <div className="menu-item-content">
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                    {item.isVeg ? (
                      <span className="veg-indicator"></span>
                    ) : (
                      <span className="non-veg-indicator"></span>
                    )}
                    <h3 className="menu-item-name">{item.name}</h3>
                  </div>
                  <p className="menu-item-description">{item.description}</p>
                  <div className="menu-item-footer">
                    <span className="menu-item-price">₹{item.price}</span>
                    <button
                      className="btn-add-cart"
                      onClick={() => addToCart(item)}
                      disabled={!item.available}
                    >
                      {item.available ? '+ Add' : 'Unavailable'}
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {cart.length > 0 && (
        <div className="cart-float" onClick={() => setShowCart(true)}>
          🛒 View Cart
          <span className="cart-count">{getCartCount()}</span>
        </div>
      )}

      {showCart && (
        <Cart
          cart={cart}
          tableNumber={tableNumber}
          onClose={() => setShowCart(false)}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeFromCart}
          onCheckout={handleCheckout}
          getCartTotal={getCartTotal}
        />
      )}
    </div>
  );
};

export default CustomerMenu;