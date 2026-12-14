const crypto = require('crypto');

const base64url = (value) => Buffer.from(value).toString('base64url');
const signToken = (userId) => {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) throw new Error('JWT_SECRET must be set to a random value of at least 32 characters.');
  const header = base64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = base64url(JSON.stringify({ id: String(userId), exp: Math.floor(Date.now() / 1000) + 7 * 24 * 60 * 60 }));
  const signature = crypto.createHmac('sha256', secret).update(`${header}.${payload}`).digest('base64url');
  return `${header}.${payload}.${signature}`;
};

const verifyToken = (token) => {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) throw new Error('Invalid server authentication configuration.');
  const parts = token.split('.');
  if (parts.length !== 3) throw new Error('Invalid token.');
  const expected = crypto.createHmac('sha256', secret).update(`${parts[0]}.${parts[1]}`).digest();
  const actual = Buffer.from(parts[2], 'base64url');
  if (actual.length !== expected.length || !crypto.timingSafeEqual(actual, expected)) throw new Error('Invalid token.');
  const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
  if (!payload.id || !payload.exp || payload.exp < Math.floor(Date.now() / 1000)) throw new Error('Expired token.');
  return payload;
};

module.exports = { signToken, verifyToken };
