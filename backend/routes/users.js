const express = require('express');
const router = express.Router();
const { dbGet, dbAll, dbRun } = require('../db');
const { hashPassword } = require('../utils/hash');
const { authenticate, authorize, logAction } = require('../middleware/auth');

router.get('/', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const rows = await dbAll('SELECT id, username, role, display_name, created_at FROM users');
    res.json({ users: rows });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.post('/', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const { username, password, role, display_name } = req.body;
    if (!username || !password || !role) return res.status(400).json({ error: 'Missing fields' });
    const password_hash = await hashPassword(password);
    const result = await dbRun(
      'INSERT INTO users (username, password_hash, role, display_name) VALUES (?, ?, ?, ?)',
      [username, password_hash, role, display_name || null]
    );
    logAction(req.user.id, 'create_user', 'users', result.lastID);
    res.json({ id: result.lastID });
  } catch (e) {
    res.status(400).json({ error: 'Could not create user', detail: e.message });
  }
});

router.put('/:id', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { password, role, display_name } = req.body;
    const user = await dbGet('SELECT * FROM users WHERE id = ?', [id]);
    if (!user) return res.status(404).json({ error: 'User not found' });

    let password_hash = user.password_hash;
    if (password) password_hash = await hashPassword(password);

    await dbRun(
      'UPDATE users SET password_hash = ?, role = ?, display_name = ? WHERE id = ?',
      [password_hash, role || user.role, display_name || user.display_name, id]
    );
    logAction(req.user.id, 'update_user', 'users', id);
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: 'Could not update', detail: e.message });
  }
});

router.delete('/:id', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const id = Number(req.params.id);
    await dbRun('DELETE FROM users WHERE id = ?', [id]);
    logAction(req.user.id, 'delete_user', 'users', id);
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: 'Could not delete', detail: e.message });
  }
});

module.exports = router;
