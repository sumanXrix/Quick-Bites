const Food = require('../models/Food');
const Order = require('../models/Order');

const createOrder = async (req, res) => {
  try {
    const { items, deliveryAddress, phone } = req.body;
    if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ message: 'Your cart is empty.' });
    if (!deliveryAddress?.trim() || !phone?.trim()) return res.status(400).json({ message: 'Delivery address and phone are required.' });
    const ids = items.map(item => item.foodId);
    const foods = await Food.find({ _id: { $in: ids }, available: true });
    if (foods.length !== items.length) return res.status(400).json({ message: 'One or more foods are unavailable. Refresh your cart.' });
    const orderItems = items.map(item => {
      const food = foods.find(f => f._id.toString() === item.foodId);
      const quantity = Math.max(1, Math.min(20, Number(item.quantity) || 1));
      return { food: food._id, name: food.name, image: food.image, price: food.price, quantity };
    });
    const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = await Order.create({ user: req.user._id, items: orderItems, deliveryAddress: deliveryAddress.trim(), phone: phone.trim(), total });
    res.status(201).json({ message: 'Your order has been placed!', order });
  } catch (error) { res.status(500).json({ message: 'Could not place your order.' }); }
};

const getMyOrders = async (req, res) => {
  try { res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 })); }
  catch (error) { res.status(500).json({ message: 'Could not load orders.' }); }
};

const getAllOrders = async (req, res) => {
  try { res.json(await Order.find().populate('user', 'name email').sort({ createdAt: -1 })); }
  catch (error) { res.status(500).json({ message: 'Could not load orders.' }); }
};

const updateOrderStatus = async (req, res) => {
  const allowed = ['Preparing', 'Out for delivery', 'Delivered', 'Cancelled'];
  if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid order status.' });
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
    if (!order) return res.status(404).json({ message: 'Order not found.' });
    res.json(order);
  } catch (error) { res.status(500).json({ message: 'Could not update order.' }); }
};

module.exports = { createOrder, getMyOrders, getAllOrders, updateOrderStatus };
