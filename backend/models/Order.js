const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    food: { type: mongoose.Schema.Types.ObjectId, ref: 'Food', required: true },
    name: { type: String, required: true },
    image: { type: String, default: '' },
    price: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1 }
  }],
  deliveryAddress: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  total: { type: Number, required: true, min: 0 },
  paymentMethod: { type: String, enum: ['Cash on Delivery'], default: 'Cash on Delivery' },
  status: { type: String, enum: ['Placed', 'Preparing', 'Out for delivery', 'Delivered', 'Cancelled'], default: 'Placed' }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
