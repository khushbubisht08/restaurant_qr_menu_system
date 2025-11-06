const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const MenuItem = require('./models/MenuItem');
const Table = require('./models/Table');

dotenv.config();

const menuItems = [
  {
    name: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    price: 299,
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400",
    available: true,
    isVeg: true
  },
  {
    name: "Chicken Biryani",
    description: "Aromatic basmati rice with tender chicken pieces",
    price: 349,
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400",
    available: true,
    isVeg: false
  },
  {
    name: "Paneer Tikka",
    description: "Grilled cottage cheese with spices and vegetables",
    price: 249,
    category: "Appetizer",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400",
    available: true,
    isVeg: true
  },
  {
    name: "Butter Chicken",
    description: "Creamy tomato-based curry with tender chicken",
    price: 399,
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400",
    available: true,
    isVeg: false
  },
  {
    name: "Veg Spring Rolls",
    description: "Crispy rolls filled with fresh vegetables",
    price: 179,
    category: "Appetizer",
    image: "https://images.unsplash.com/photo-1601924357840-3ff0a18e4e6b?w=400",
    available: true,
    isVeg: true
  },
  {
    name: "Chocolate Brownie",
    description: "Rich chocolate brownie with vanilla ice cream",
    price: 149,
    category: "Dessert",
    image: "https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=400",
    available: true,
    isVeg: true
  },
  {
    name: "Mango Lassi",
    description: "Traditional Indian yogurt-based drink with mango",
    price: 99,
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400",
    available: true,
    isVeg: true
  },
  {
    name: "Grilled Chicken Sandwich",
    description: "Toasted sandwich with grilled chicken and veggies",
    price: 229,
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400",
    available: true,
    isVeg: false
  },
  {
    name: "French Fries",
    description: "Crispy golden fries served with ketchup",
    price: 129,
    category: "Appetizer",
    image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400",
    available: true,
    isVeg: true
  },
  {
    name: "Pasta Alfredo",
    description: "Creamy white sauce pasta with herbs",
    price: 279,
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400",
    available: true,
    isVeg: true
  },
  {
    name: "Chicken Wings",
    description: "Spicy glazed chicken wings with dipping sauce",
    price: 329,
    category: "Appetizer",
    image: "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=400",
    available: true,
    isVeg: false
  },
  {
    name: "Tiramisu",
    description: "Classic Italian coffee-flavored dessert",
    price: 199,
    category: "Dessert",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400",
    available: true,
    isVeg: true
  },
  {
    name: "Cold Coffee",
    description: "Chilled coffee with ice cream topping",
    price: 119,
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400",
    available: true,
    isVeg: true
  },
  {
    name: "Veg Hakka Noodles",
    description: "Stir-fried noodles with vegetables and sauces",
    price: 199,
    category: "Chinese",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400",
    available: true,
    isVeg: true
  },
  {
    name: "Dal Makhani",
    description: "Creamy black lentils cooked with butter and spices",
    price: 239,
    category: "Indian",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400",
    available: true,
    isVeg: true
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB Connected for seeding');
    
    // Clear existing data
    await User.deleteMany({});
    await MenuItem.deleteMany({});
    await Table.deleteMany({});
    console.log('🗑️  Cleared existing data');
    
    // Create Admin User
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('alpha123', salt);
    
    const admin = new User({
      username: 'admin',
      email: 'admin@cafealpha.com',
      password: hashedPassword,
      role: 'admin'
    });
    
    await admin.save();
    console.log('✅ Admin user created!');
    console.log('   📧 Email: admin@cafealpha.com');
    console.log('   🔑 Password: alpha123');
    
    // Insert menu items
    await MenuItem.insertMany(menuItems);
    console.log('✅ Successfully seeded 15 menu items!');
    
    // Create 10 tables
    const tables = [];
    for (let i = 1; i <= 10; i++) {
      tables.push({
        tableNumber: i,
        capacity: 4,
        status: 'available'
      });
    }
    await Table.insertMany(tables);
    console.log('✅ Successfully created 10 tables!');
    
    console.log('\n🎉 Database seeding completed successfully!');
    console.log('\n📱 Next steps:');
    console.log('   1. Start backend: npm run dev');
    console.log('   2. Start frontend: npm start');
    console.log('   3. Login as admin with above credentials');
    console.log('   4. Generate QR code and start taking orders!\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();