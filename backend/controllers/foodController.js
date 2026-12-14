const mongoose = require('mongoose');
const Food = require('../models/Food');

const getFoods = async (req, res) => {
  try {
    const filter = req.isAdmin ? {} : { available: true };
    if (req.query.category && req.query.category !== 'All') filter.category = req.query.category;
    if (req.query.search) filter.name = { $regex: req.query.search.trim(), $options: 'i' };
    const foods = await Food.find(filter).sort({ createdAt: -1 });
    res.json(foods);
  } catch (error) { res.status(500).json({ message: 'Failed to fetch foods.' }); }
};

const getFoodById = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid food ID.' });
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: 'Food not found.' });
    res.json(food);
  } catch (error) { res.status(500).json({ message: 'Failed to fetch food.' }); }
};

const createFood = async (req, res) => {
  try {
    const { name, price, category, description = '', image = '', available = true } = req.body;
    if (!name?.trim() || price === undefined || price === '' || !category?.trim()) return res.status(400).json({ message: 'Name, price and category are required.' });
    const numericPrice = Number(price);
    if (!Number.isFinite(numericPrice) || numericPrice < 0) return res.status(400).json({ message: 'Enter a valid non-negative price.' });
    const food = await Food.create({ name: name.trim(), price: numericPrice, category: category.trim(), description: String(description), image: String(image), available: available === true || available === 'true' });
    res.status(201).json({ message: 'Food created successfully.', food });
  } catch (error) { res.status(400).json({ message: error.message || 'Could not create food.' }); }
};

const updateFood = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid food ID.' });
  try {
    const updates = { ...req.body };
    if (updates.price !== undefined) updates.price = Number(updates.price);
    const food = await Food.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!food) return res.status(404).json({ message: 'Food not found.' });
    res.json({ message: 'Food updated successfully.', food });
  } catch (error) { res.status(400).json({ message: error.message || 'Could not update food.' }); }
};

const deleteFood = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid food ID.' });
  try {
    const food = await Food.findByIdAndDelete(req.params.id);
    if (!food) return res.status(404).json({ message: 'Food not found.' });
    res.json({ message: 'Food deleted successfully.' });
  } catch (error) { res.status(500).json({ message: 'Could not delete food.' }); }
};

module.exports = { getFoods, getFoodById, createFood, updateFood, deleteFood };
