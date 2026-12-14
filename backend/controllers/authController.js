const crypto = require('crypto');
const User = require('../models/User');
const { signToken } = require('../utils/tokens');

const hashPassword = (password) => new Promise((resolve, reject) => {
  const salt = crypto.randomBytes(16).toString('hex');
  crypto.scrypt(password, salt, 64, (error, key) => error ? reject(error) : resolve(`${salt}:${key.toString('hex')}`));
});
const verifyPassword = (password, stored) => new Promise((resolve, reject) => {
  const [salt, keyHex] = String(stored).split(':');
  if (!salt || !keyHex) return resolve(false);
  crypto.scrypt(password, salt, 64, (error, derived) => {
    if (error) return reject(error);
    const expected = Buffer.from(keyHex, 'hex');
    resolve(expected.length === derived.length && crypto.timingSafeEqual(expected, derived));
  });
});
const publicUser = user => ({ id: user._id, name: user.name, email: user.email, role: user.role });

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name?.trim() || !email?.trim() || !password) return res.status(400).json({ message: 'Name, email and password are required.' });
    if (password.length < 6) return res.status(400).json({ message: 'Password must contain at least 6 characters.' });
    const normalizedEmail = email.trim().toLowerCase();
    if (await User.exists({ email: normalizedEmail })) return res.status(409).json({ message: 'An account with this email already exists.' });
    const user = await User.create({ name: name.trim(), email: normalizedEmail, password: await hashPassword(password) });
    res.status(201).json({ token: signToken(user._id), user: publicUser(user) });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'An account with this email already exists.' });
    res.status(500).json({ message: 'Could not create your account.' });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required.' });
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
    if (!user || !(await verifyPassword(password, user.password))) return res.status(401).json({ message: 'Incorrect email or password.' });
    res.json({ token: signToken(user._id), user: publicUser(user) });
  } catch (error) {
    res.status(500).json({ message: 'Could not log in. Please try again.' });
  }
};
const me = (req, res) => res.json({ user: publicUser(req.user) });
module.exports = { register, login, me };
