// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { QRCodeSVG } from 'qrcode.react';
// import axios from 'axios';

// const Home = () => {
//   const [showQR, setShowQR] = useState(false);
//   const [tables, setTables] = useState([]);
//   const [selectedTable, setSelectedTable] = useState(null);

//   const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

//   useEffect(() => {
//     fetchTables();
//   }, []);

//   const fetchTables = async () => {
//     try {
//       const response = await axios.get(`${API_URL}/tables`);
//       setTables(response.data);
      
//       // If no tables exist, create some default tables
//       if (response.data.length === 0) {
//         await createDefaultTables();
//       }
//     } catch (error) {
//       console.error('Error fetching tables:', error);
//     }
//   };

//   const createDefaultTables = async () => {
//     try {
//       // Create 10 default tables (you'll need admin token for this in production)
//       for (let i = 1; i <= 10; i++) {
//         await axios.post(`${API_URL}/tables`, {
//           tableNumber: i,
//           capacity: 4
//         });
//       }
//       fetchTables();
//     } catch (error) {
//       console.error('Error creating default tables:', error);
//     }
//   };

//   const handleScanQR = () => {
//     setShowQR(true);
//   };

//   const handleTableSelect = (table) => {
//     setSelectedTable(table);
//     // Directly navigate to menu after selecting table
//     // No QR code needed for desktop/tablet users
//   };

//   const closeQRModal = () => {
//     setShowQR(false);
//     setSelectedTable(null);
//   };

//   return (
//     <div className="home-container">
//       <h1 className="home-title">🍽️ Restaurant Menu</h1>
//       <p className="home-subtitle">Choose your option to get started</p>
      
//       <div className="home-buttons">
//         <button className="btn btn-primary" onClick={handleScanQR}>
//           📱 Scan QR Code
//         </button>
//         <Link to="/admin/login" className="btn btn-secondary">
//           🔐 Admin Login
//         </Link>
//       </div>

//       {showQR && (
//         <div className="cart-modal" onClick={closeQRModal}>
//           <div className="cart-content" onClick={(e) => e.stopPropagation()}>
//             <div className="cart-header">
//               <h2>Select Your Table</h2>
//               <button className="btn-close" onClick={closeQRModal}>×</button>
//             </div>
            
//             {!selectedTable ? (
//               <div>
//                 <p style={{ marginBottom: '20px', color: '#666' }}>
//                   Please select your table number to view the menu:
//                 </p>
//                 <div style={{
//                   display: 'grid',
//                   gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
//                   gap: '10px',
//                   marginBottom: '20px'
//                 }}>
//                   {tables.map((table) => (
//                     <Link
//                       key={table._id}
//                       to={`/menu/${table.tableNumber}`}
//                       style={{
//                         padding: '20px',
//                         background: '#667eea',
//                         color: 'white',
//                         border: 'none',
//                         borderRadius: '10px',
//                         cursor: 'pointer',
//                         fontSize: '1.2rem',
//                         fontWeight: 'bold',
//                         textDecoration: 'none',
//                         textAlign: 'center',
//                         display: 'block'
//                       }}
//                     >
//                       Table {table.tableNumber}
//                     </Link>
//                   ))}
//                 </div>
//                 <div style={{ 
//                   padding: '15px', 
//                   background: '#f0f0f0', 
//                   borderRadius: '10px',
//                   marginTop: '20px'
//                 }}>
//                   <p style={{ margin: '0', color: '#666', fontSize: '0.9rem' }}>
//                     💡 <strong>Tip:</strong> Click on your table number to view the menu and place your order.
//                     The table number will be automatically sent with your order.
//                   </p>
//                 </div>
//               </div>
//             ) : (
//               <div style={{ textAlign: 'center' }}>
//                 <h3 style={{ marginBottom: '20px', color: '#667eea' }}>
//                   Table {selectedTable.tableNumber}
//                 </h3>
//                 <p style={{ marginBottom: '20px', color: '#666' }}>
//                   Scan this QR code with your phone camera
//                 </p>
//                 <div style={{ 
//                   display: 'flex', 
//                   justifyContent: 'center',
//                   marginBottom: '20px'
//                 }}>
//                   <QRCodeSVG
//                     value={`${window.location.origin}/menu/${selectedTable.tableNumber}`}
//                     size={256}
//                     level="H"
//                   />
//                 </div>
//                 <p style={{ marginBottom: '15px', color: '#666', fontSize: '0.9rem' }}>
//                   Or click the button below to open menu
//                 </p>
//                 <Link
//                   to={`/menu/${selectedTable.tableNumber}`}
//                   className="btn btn-primary"
//                   style={{ display: 'inline-block' }}
//                 >
//                   Open Menu
//                 </Link>
//                 <button
//                   onClick={() => setSelectedTable(null)}
//                   style={{
//                     display: 'block',
//                     margin: '15px auto 0',
//                     background: 'none',
//                     border: 'none',
//                     color: '#667eea',
//                     cursor: 'pointer',
//                     textDecoration: 'underline'
//                   }}
//                 >
//                   ← Back to table selection
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Home;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
// ✅ Use QRCodeSVG instead of QRCodeCanvas
import { QRCodeSVG } from 'qrcode.react';

const Home = () => {
  const [showQR, setShowQR] = useState(false);

  const handleShowQR = () => {
    setShowQR(true);
  };

  const closeQRModal = () => {
    setShowQR(false);
  };

  const downloadQR = () => {
    const svg = document.getElementById('menu-qr-code');
    if (svg) {
      const serializer = new XMLSerializer();
      const svgBlob = new Blob([serializer.serializeToString(svg)], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'cafe-alpha-square-menu-qr.svg';
      link.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="home-container">
      <div className="cafe-logo">☕</div>
      <h1 className="home-title">CAFE ALPHA SQUARE</h1>
      <p className="home-subtitle">Digital Menu & Ordering System</p>
      
      <div className="home-buttons">
        <button className="btn btn-primary" onClick={handleShowQR}>
          📱 Show Menu QR Code
        </button>
        <Link to="/admin/login" className="btn btn-secondary">
          🔐 Admin Login
        </Link>
      </div>

      {showQR && (
        <div className="qr-modal" onClick={closeQRModal}>
          <div className="qr-content" onClick={(e) => e.stopPropagation()}>
            <div className="qr-header">
              <h2>📱 Menu QR Code</h2>
              <button className="btn-close" onClick={closeQRModal}>×</button>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <div style={{
                background: '#f0f8ff',
                padding: '20px',
                borderRadius: '15px',
                marginBottom: '25px',
                border: '2px solid #667eea'
              }}>
                <h3 style={{ color: '#667eea', marginBottom: '10px', fontSize: '1.4rem' }}>
                  ☕ Cafe Alpha Square
                </h3>
                <p style={{ color: '#666', margin: 0, fontSize: '1rem' }}>
                  Print this QR code and place it on <strong>ALL tables</strong>
                </p>
              </div>
              
              <div className="qr-code-container" style={{ display: 'inline-block' }}>
                {/* ✅ Updated to QRCodeSVG */}
                <QRCodeSVG
                  id="menu-qr-code"
                  value={`http://10.98.107.171:3000/menu`}

                  size={280}
                  level="H"
                  includeMargin={true}
                  style={{ display: 'block' }}
                />
              </div>
              
              <button
                onClick={downloadQR}
                style={{
                  padding: '15px 40px',
                  background: 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  marginTop: '25px',
                  boxShadow: '0 5px 20px rgba(76, 175, 80, 0.4)',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-3px)';
                  e.target.style.boxShadow = '0 8px 30px rgba(76, 175, 80, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 5px 20px rgba(76, 175, 80, 0.4)';
                }}
              >
                📥 Download QR Code (SVG)
              </button>
              
              <div style={{
                background: '#fff3cd',
                padding: '20px',
                borderRadius: '12px',
                marginTop: '25px',
                border: '2px solid #ffc107'
              }}>
                <p style={{ margin: '0 0 15px 0', color: '#856404', fontWeight: 'bold', fontSize: '1.1rem' }}>
                  ℹ️ How it works:
                </p>
                <ol style={{ margin: 0, color: '#856404', fontSize: '0.95rem', textAlign: 'left', paddingLeft: '20px' }}>
                  <li style={{ marginBottom: '8px' }}>Print this ONE QR code</li>
                  <li style={{ marginBottom: '8px' }}>Place it on ALL tables (1–10)</li>
                  <li style={{ marginBottom: '8px' }}>Customer scans QR with phone</li>
                  <li style={{ marginBottom: '8px' }}>Customer selects their table number</li>
                  <li style={{ marginBottom: '8px' }}>Customer browses menu & orders</li>
                  <li style={{ marginBottom: '8px' }}>You see: "Order from Table X"</li>
                </ol>
              </div>

              <p style={{ marginTop: '25px', color: '#666', fontSize: '0.95rem' }}>
                <strong>For Testing:</strong> Click below to open menu
              </p>
              <Link
                to="/menu"
                className="btn btn-primary"
                style={{ display: 'inline-block', marginTop: '10px' }}
              >
                Open Menu
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
