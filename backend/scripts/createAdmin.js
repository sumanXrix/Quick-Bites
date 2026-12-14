require('dotenv').config();
const crypto = require('crypto');
const mongoose = require('mongoose');
const User = require('../models/User');
const hashPassword = password => new Promise((resolve, reject) => {
  const salt = crypto.randomBytes(16).toString('hex');
  crypto.scrypt(password, salt, 64, (error, key) => error ? reject(error) : resolve(`${salt}:${key.toString('hex')}`));
});
(async () => {
  try {
    const uri = process.env.MONGO_URI || process.env.MONGO_URL;
    if (!uri) throw new Error('MONGO_URI is missing from backend/.env');
    if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD || !process.env.ADMIN_NAME) throw new Error('Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env first.');
    if (process.env.ADMIN_PASSWORD.length < 10) throw new Error('Use an admin password with at least 10 characters.');
    await mongoose.connect(uri);
    const email = process.env.ADMIN_EMAIL.trim().toLowerCase();
    await User.findOneAndUpdate({ email }, { $set: { name: process.env.ADMIN_NAME.trim(), email, password: await hashPassword(process.env.ADMIN_PASSWORD), role: 'admin' } }, { upsert: true, new: true, runValidators: true });
    console.log(`Admin account ready for ${email}`);
  } catch (error) { console.error(error.message); process.exitCode = 1; }
  finally { await mongoose.disconnect(); }
})();
