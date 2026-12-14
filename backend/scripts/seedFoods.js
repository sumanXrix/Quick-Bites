require('dotenv').config();
const mongoose = require('mongoose');
const Food = require('../models/Food');
const foods = [
  { name: 'Classic Chicken Burger', price: 149, category: 'Burger', description: 'Juicy chicken patty with lettuce, tomato and our signature sauce.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900', available: true },
  { name: 'Veg Cheese Burger', price: 129, category: 'Burger', description: 'A delicious vegetable patty layered with cheese and fresh salad.', image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=900', available: true },
  { name: 'Margherita Pizza', price: 199, category: 'Pizza', description: 'Classic pizza topped with mozzarella, tomato and basil.', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900', available: true },
  { name: 'Farmhouse Pizza', price: 249, category: 'Pizza', description: 'Loaded with fresh vegetables, cheese and herbs.', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900', available: true },
  { name: 'Chicken Biryani', price: 249, category: 'Biryani', description: 'Aromatic basmati rice cooked with tender chicken and spices.', image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=900', available: true },
  { name: 'Paneer Biryani', price: 219, category: 'Biryani', description: 'Fragrant basmati rice with spiced paneer and fresh herbs.', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=900', available: true },
  { name: 'French Fries', price: 99, category: 'Snacks', description: 'Golden crispy fries seasoned just right.', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900', available: true },
  { name: 'Chocolate Brownie', price: 119, category: 'Dessert', description: 'Rich chocolate brownie for a sweet finish.', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900', available: true }
];
(async () => {
  try {
    const uri = process.env.MONGO_URI || process.env.MONGO_URL;
    if (!uri) throw new Error('MONGO_URI is missing from backend/.env');
    await mongoose.connect(uri);
    const count = await Food.countDocuments();
    if (count) console.log(`Seed skipped: ${count} food items already exist.`);
    else { await Food.insertMany(foods); console.log(`Inserted ${foods.length} sample food items.`); }
  } catch (error) { console.error(error.message); process.exitCode = 1; }
  finally { await mongoose.disconnect(); }
})();
