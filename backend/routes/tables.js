const express = require('express');
const router = express.Router();
const QRCode = require('qrcode');
const Table = require('../models/Table');
const { auth } = require('../middleware/auth');

// Get all tables (Public)
router.get('/', async (req, res) => {
  try {
    const tables = await Table.find().sort({ tableNumber: 1 });
    res.json(tables);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single table (Public)
router.get('/:tableNumber', async (req, res) => {
  try {
    const table = await Table.findOne({ tableNumber: req.params.tableNumber });
    
    if (!table) {
      return res.status(404).json({ message: 'Table not found' });
    }
    
    res.json(table);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create table with QR code (Admin only)
router.post('/', auth, async (req, res) => {
  try {
    const { tableNumber, capacity } = req.body;
    
    // Check if table already exists
    const existingTable = await Table.findOne({ tableNumber });
    if (existingTable) {
      return res.status(400).json({ message: 'Table number already exists' });
    }
    
    // Generate QR code URL
    const clientUrl = process.env.CLIENT_URL || 'http://localhost:3000';
    const menuUrl = `${clientUrl}/menu/${tableNumber}`;
    
    // Generate QR code
    const qrCode = await QRCode.toDataURL(menuUrl);
    
    const table = new Table({
      tableNumber,
      capacity: capacity || 4,
      qrCode
    });
    
    await table.save();
    
    res.status(201).json({
      message: 'Table created successfully',
      table
    });
  } catch (error) {
    console.error('Create table error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update table (Admin only)
router.put('/:tableNumber', auth, async (req, res) => {
  try {
    const { capacity, status } = req.body;
    
    const table = await Table.findOneAndUpdate(
      { tableNumber: req.params.tableNumber },
      { capacity, status },
      { new: true, runValidators: true }
    );
    
    if (!table) {
      return res.status(404).json({ message: 'Table not found' });
    }
    
    res.json({
      message: 'Table updated successfully',
      table
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete table (Admin only)
router.delete('/:tableNumber', auth, async (req, res) => {
  try {
    const table = await Table.findOneAndDelete({ tableNumber: req.params.tableNumber });
    
    if (!table) {
      return res.status(404).json({ message: 'Table not found' });
    }
    
    res.json({ message: 'Table deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Generate QR code for existing table (Admin only)
router.post('/:tableNumber/qr', auth, async (req, res) => {
  try {
    const table = await Table.findOne({ tableNumber: req.params.tableNumber });
    
    if (!table) {
      return res.status(404).json({ message: 'Table not found' });
    }
    
    // Generate QR code URL
    const clientUrl = process.env.CLIENT_URL || 'http://localhost:3000';
    const menuUrl = `${clientUrl}/menu/${table.tableNumber}`;
    
    // Generate QR code
    const qrCode = await QRCode.toDataURL(menuUrl);
    
    table.qrCode = qrCode;
    await table.save();
    
    res.json({
      message: 'QR code generated successfully',
      table
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;