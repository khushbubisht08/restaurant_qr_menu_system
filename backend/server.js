const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const socketIo = require('socket.io');

dotenv.config();

const app = express();
const server = http.createServer(app);

const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
  }
});

app.use(cors({
  origin: "*",
  credentials: true
}));

app.use(express.json());

io.on('connection', (socket) => {
  console.log('✅ Client connected:', socket.id);
  socket.on('disconnect', () => {
    console.log('❌ Client disconnected:', socket.id);
  });
});

app.set('io', io);

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB Connected'))
.catch((err) => console.error('❌ MongoDB error:', err));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/menu', require('./routes/menu'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/tables', require('./routes/tables'));

app.get('/', (req, res) => {
  res.json({ 
    message: '✅ Cafe Alpha Square API Running',
    ip: '10.98.107.171',
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, '0.0.0.0', () => {
  console.log('\n╔════════════════════════════════════════════════╗');
  console.log('║    ☕ CAFE ALPHA SQUARE - BACKEND READY      ║');
  console.log('╚════════════════════════════════════════════════╝\n');
  console.log('🚀 Server started on port:', PORT);
  console.log('🌐 Computer: http://localhost:' + PORT);
  console.log('📱 Phone:    http://10.98.107.171:' + PORT);
  console.log('✅ Ready to accept connections!\n');
});