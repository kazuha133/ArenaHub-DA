const jwt = require('jsonwebtoken');
const { dbRun } = require('../db');
const SECRET = process.env.JWT_SECRET || 'devsecret_change_me_in_prod';

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: 'No token' });
  const token = authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Malformed token' });
  try {
    const payload = jwt.verify(token, SECRET);
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

function authorize(allowedRoles = []) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
    if (allowedRoles.length === 0) return next();
    if (allowedRoles.includes(req.user.role)) return next();
    return res.status(403).json({ error: 'Forbidden' });
  };
}

function logAction(userId, action, target_table, target_id) {
  try {
    dbRun(`INSERT INTO audit_logs (user_id, action, target_table, target_id) VALUES (?, ?, ?, ?)`,
      [userId || null, action, target_table || null, target_id || null]).catch(e => console.error('Audit log error', e));
  } catch (e) {
    console.error('Audit log error', e);
  }
}

module.exports = { authenticate, authorize, SECRET, logAction };
