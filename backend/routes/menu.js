const express = require('express');
const router = express.Router();
const MenuItem = require('../models/MenuItem');
const { auth, adminAuth } = require('../middleware/auth');

// Get all menu items (Public)
router.get('/items', async (req, res) => {
  console.log('\n🍽️  GET /api/menu/items - Request received');
  console.log('📱 Request from:', req.ip);
  console.log('🔍 Query params:', req.query);
  
  try {
    const { category, available } = req.query;
    let filter = {};
    
    if (category) {
      filter.category = category;
    }
    
    if (available !== undefined) {
      filter.available = available === 'true';
    }
    
    const menuItems = await MenuItem.find(filter).sort({ category: 1, name: 1 });
    
    console.log(`✅ Found ${menuItems.length} menu items`);
    console.log('📤 Sending response...\n');
    
    res.json(menuItems);
  } catch (error) {
    console.error('❌ Error fetching menu items:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// ... rest of the file stays the same
// const express = require('express');
// const router = express.Router();
// const MenuItem = require('../models/MenuItem');
// const { auth, adminAuth } = require('../middleware/auth');

// // Get all menu items (Public)
// router.get('/items', async (req, res) => {
//   try {
//     const { category, available } = req.query;
//     let filter = {};
    
//     if (category) {
//       filter.category = category;
//     }
    
//     if (available !== undefined) {
//       filter.available = available === 'true';
//     }
    
//     const menuItems = await MenuItem.find(filter).sort({ category: 1, name: 1 });
//     res.json(menuItems);
//   } catch (error) {
//     console.error('Get menu items error:', error);
//     res.status(500).json({ message: 'Server error', error: error.message });
//   }
// });

// Get single menu item (Public)
router.get('/items/:id', async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id);
    
    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }
    
    res.json(menuItem);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create menu item (Admin only)
router.post('/items', auth, async (req, res) => {
  try {
    const { name, description, price, category, image, available, isVeg } = req.body;
    
    const menuItem = new MenuItem({
      name,
      description,
      price,
      category,
      image: image || 'https://via.placeholder.com/200',
      available: available !== undefined ? available : true,
      isVeg: isVeg !== undefined ? isVeg : true
    });
    
    await menuItem.save();
    
    res.status(201).json({
      message: 'Menu item created successfully',
      menuItem
    });
  } catch (error) {
    console.error('Create menu item error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update menu item (Admin only)
router.put('/items/:id', auth, async (req, res) => {
  try {
    const { name, description, price, category, image, available, isVeg } = req.body;
    
    const menuItem = await MenuItem.findByIdAndUpdate(
      req.params.id,
      {
        name,
        description,
        price,
        category,
        image,
        available,
        isVeg
      },
      { new: true, runValidators: true }
    );
    
    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }
    
    res.json({
      message: 'Menu item updated successfully',
      menuItem
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete menu item (Admin only)
router.delete('/items/:id', auth, async (req, res) => {
  try {
    const menuItem = await MenuItem.findByIdAndDelete(req.params.id);
    
    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }
    
    res.json({ message: 'Menu item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get categories (Public)
router.get('/categories', async (req, res) => {
  try {
    const categories = await MenuItem.distinct('category');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;