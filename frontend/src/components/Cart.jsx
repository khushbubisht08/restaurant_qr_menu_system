// import React, { useState } from 'react';

// const Cart = ({ cart, onClose, onUpdateQuantity, onRemoveItem, onCheckout, getCartTotal, tableNumber }) => {
//   const [showCheckout, setShowCheckout] = useState(false);
//   const [customerInfo, setCustomerInfo] = useState({
//     name: '',
//     phone: '',
//     notes: ''
//   });

//   const subtotal = getCartTotal();
//   const gst = subtotal * 0.05; // 5% GST
//   const serviceCharge = subtotal * 0.02; // 2% Service Charge
//   const total = subtotal + gst + serviceCharge;

//   const handleInputChange = (e) => {
//     setCustomerInfo({
//       ...customerInfo,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handlePlaceOrder = () => {
//     if (cart.length === 0) {
//       alert('Your cart is empty!');
//       return;
//     }
//     setShowCheckout(true);
//   };

//   const handleConfirmOrder = () => {
//     onCheckout(customerInfo);
//   };

//   return (
//     <div className="cart-modal" onClick={onClose}>
//       <div className="cart-content" onClick={(e) => e.stopPropagation()}>
//         <div className="cart-header">
//           <h2>{showCheckout ? 'Checkout' : 'Your Cart'}</h2>
//           <button className="btn-close" onClick={onClose}>×</button>
//         </div>

//         {!showCheckout ? (
//           <>
//             {cart.length === 0 ? (
//               <div className="empty-state">Your cart is empty</div>
//             ) : (
//               <>
//                 <div style={{ 
//                   background: '#f0f8ff', 
//                   padding: '15px', 
//                   borderRadius: '10px',
//                   marginBottom: '20px',
//                   border: '2px solid #667eea'
//                 }}>
//                   <p style={{ margin: 0, color: '#667eea', fontWeight: 'bold', fontSize: '1rem' }}>
//                     🪑 Order from: Table {tableNumber}
//                   </p>
//                 </div>

//                 <div>
//                   {cart.map((item) => (
//                     <div key={item._id} className="cart-item">
//                       <div className="cart-item-info">
//                         <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
//                           {item.name}
//                         </div>
//                         <div style={{ color: '#666', fontSize: '0.9rem' }}>
//                           ₹{item.price} each
//                         </div>
//                       </div>
//                       <div className="cart-item-controls">
//                         <button
//                           className="btn-quantity"
//                           onClick={() => onUpdateQuantity(item._id, -1)}
//                         >
//                           -
//                         </button>
//                         <span className="cart-quantity">{item.quantity}</span>
//                         <button
//                           className="btn-quantity"
//                           onClick={() => onUpdateQuantity(item._id, 1)}
//                         >
//                           +
//                         </button>
//                         <button
//                           className="btn-quantity"
//                           onClick={() => onRemoveItem(item._id)}
//                           style={{ background: '#f44336', marginLeft: '10px' }}
//                         >
//                           🗑️
//                         </button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>

//                 <div className="cart-summary">
//                   <div className="summary-row">
//                     <span>Subtotal:</span>
//                     <span>₹{subtotal.toFixed(2)}</span>
//                   </div>
//                   <div className="summary-row">
//                     <span>GST (5%):</span>
//                     <span>₹{gst.toFixed(2)}</span>
//                   </div>
//                   <div className="summary-row">
//                     <span>Service Charge (2%):</span>
//                     <span>₹{serviceCharge.toFixed(2)}</span>
//                   </div>
//                   <div className="summary-row summary-total">
//                     <span>Total:</span>
//                     <span>₹{total.toFixed(2)}</span>
//                   </div>
//                 </div>

//                 <button className="btn-checkout" onClick={handlePlaceOrder}>
//                   Proceed to Checkout
//                 </button>
//               </>
//             )}
//           </>
//         ) : (
//           <>
//             <div style={{ 
//               background: '#f0f8ff', 
//               padding: '15px', 
//               borderRadius: '10px',
//               marginBottom: '20px',
//               border: '2px solid #667eea'
//             }}>
//               <p style={{ margin: 0, color: '#667eea', fontWeight: 'bold', fontSize: '1rem' }}>
//                 🪑 Ordering from: Table {tableNumber}
//               </p>
//             </div>

//             <div style={{ marginBottom: '20px' }}>
//               <div className="form-group">
//                 <label>Name (Optional)</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={customerInfo.name}
//                   onChange={handleInputChange}
//                   placeholder="Enter your name"
//                 />
//               </div>

//               <div className="form-group">
//                 <label>Phone Number (Optional)</label>
//                 <input
//                   type="tel"
//                   name="phone"
//                   value={customerInfo.phone}
//                   onChange={handleInputChange}
//                   placeholder="Enter your phone number"
//                 />
//               </div>

//               <div className="form-group">
//                 <label>Special Instructions (Optional)</label>
//                 <textarea
//                   name="notes"
//                   value={customerInfo.notes}
//                   onChange={handleInputChange}
//                   placeholder="Any special requests?"
//                   rows="3"
//                   style={{
//                     width: '100%',
//                     padding: '12px',
//                     border: '2px solid #e0e0e0',
//                     borderRadius: '10px',
//                     fontSize: '1rem',
//                     fontFamily: 'inherit',
//                     resize: 'vertical'
//                   }}
//                 />
//               </div>
//             </div>

//             <div className="cart-summary">
//               <div className="summary-row">
//                 <span>Items:</span>
//                 <span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
//               </div>
//               <div className="summary-row">
//                 <span>Subtotal:</span>
//                 <span>₹{subtotal.toFixed(2)}</span>
//               </div>
//               <div className="summary-row">
//                 <span>GST (5%):</span>
//                 <span>₹{gst.toFixed(2)}</span>
//               </div>
//               <div className="summary-row">
//                 <span>Service Charge (2%):</span>
//                 <span>₹{serviceCharge.toFixed(2)}</span>
//               </div>
//               <div className="summary-row summary-total">
//                 <span>Total Amount:</span>
//                 <span>₹{total.toFixed(2)}</span>
//               </div>
//             </div>

//             <div style={{ display: 'flex', gap: '10px' }}>
//               <button
//                 className="btn-checkout"
//                 onClick={() => setShowCheckout(false)}
//                 style={{ background: '#666' }}
//               >
//                 Back to Cart
//               </button>
//               <button className="btn-checkout" onClick={handleConfirmOrder}>
//                 Place Order
//               </button>
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Cart;

import React, { useState } from 'react';

const Cart = ({ cart, tableNumber, onClose, onUpdateQuantity, onRemoveItem, onCheckout, getCartTotal }) => {
  const [showCheckout, setShowCheckout] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    notes: ''
  });

  const subtotal = getCartTotal();
  const gst = subtotal * 0.05; // 5% GST
  const serviceCharge = subtotal * 0.02; // 2% Service Charge
  const total = subtotal + gst + serviceCharge;

  const handleInputChange = (e) => {
    setCustomerInfo({
      ...customerInfo,
      [e.target.name]: e.target.value
    });
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    setShowCheckout(true);
  };

  const handleConfirmOrder = () => {
    onCheckout(customerInfo);
  };

  return (
    <div className="cart-modal" onClick={onClose}>
      <div className="cart-content" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>{showCheckout ? 'Checkout' : 'Your Cart'}</h2>
          <button className="btn-close" onClick={onClose}>×</button>
        </div>

        {!showCheckout ? (
          <>
            {cart.length === 0 ? (
              <div className="empty-state">Your cart is empty</div>
            ) : (
              <>
                <div style={{ 
                  background: '#f0f8ff', 
                  padding: '15px', 
                  borderRadius: '10px',
                  marginBottom: '20px',
                  border: '2px solid #667eea'
                }}>
                  <p style={{ margin: 0, color: '#667eea', fontWeight: 'bold', fontSize: '1rem' }}>
                    🪑 Order from: Table {tableNumber}
                  </p>
                </div>

                <div>
                  {cart.map((item) => (
                    <div key={item._id} className="cart-item">
                      <div className="cart-item-info">
                        <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
                          {item.name}
                        </div>
                        <div style={{ color: '#666', fontSize: '0.9rem' }}>
                          ₹{item.price} each
                        </div>
                      </div>
                      <div className="cart-item-controls">
                        <button
                          className="btn-quantity"
                          onClick={() => onUpdateQuantity(item._id, -1)}
                        >
                          -
                        </button>
                        <span className="cart-quantity">{item.quantity}</span>
                        <button
                          className="btn-quantity"
                          onClick={() => onUpdateQuantity(item._id, 1)}
                        >
                          +
                        </button>
                        <button
                          className="btn-quantity"
                          onClick={() => onRemoveItem(item._id)}
                          style={{ background: '#f44336', marginLeft: '10px' }}
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="summary-row">
                    <span>GST (5%):</span>
                    <span>₹{gst.toFixed(2)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Service Charge (2%):</span>
                    <span>₹{serviceCharge.toFixed(2)}</span>
                  </div>
                  <div className="summary-row summary-total">
                    <span>Total:</span>
                    <span>₹{total.toFixed(2)}</span>
                  </div>
                </div>

                <button className="btn-checkout" onClick={handlePlaceOrder}>
                  Proceed to Checkout
                </button>
              </>
            )}
          </>
        ) : (
          <>
            <div style={{ 
              background: '#f0f8ff', 
              padding: '15px', 
              borderRadius: '10px',
              marginBottom: '20px',
              border: '2px solid #667eea'
            }}>
              <p style={{ margin: 0, color: '#667eea', fontWeight: 'bold', fontSize: '1rem' }}>
                🪑 Ordering from: Table {tableNumber}
              </p>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <div className="form-group">
                <label>Name (Optional)</label>
                <input
                  type="text"
                  name="name"
                  value={customerInfo.name}
                  onChange={handleInputChange}
                  placeholder="Enter your name"
                />
              </div>

              <div className="form-group">
                <label>Phone Number (Optional)</label>
                <input
                  type="tel"
                  name="phone"
                  value={customerInfo.phone}
                  onChange={handleInputChange}
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="form-group">
                <label>Special Instructions (Optional)</label>
                <textarea
                  name="notes"
                  value={customerInfo.notes}
                  onChange={handleInputChange}
                  placeholder="Any special requests?"
                  rows="3"
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '2px solid #e0e0e0',
                    borderRadius: '10px',
                    fontSize: '1rem',
                    fontFamily: 'inherit',
                    resize: 'vertical'
                  }}
                />
              </div>
            </div>

            <div className="cart-summary">
              <div className="summary-row">
                <span>Items:</span>
                <span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
              </div>
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>GST (5%):</span>
                <span>₹{gst.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Service Charge (2%):</span>
                <span>₹{serviceCharge.toFixed(2)}</span>
              </div>
              <div className="summary-row summary-total">
                <span>Total Amount:</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                className="btn-checkout"
                onClick={() => setShowCheckout(false)}
                style={{ background: '#666' }}
              >
                Back to Cart
              </button>
              <button className="btn-checkout" onClick={handleConfirmOrder}>
                Place Order
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;