const express = require('express');
const router = express.Router();
const { dbGet, dbAll, dbRun } = require('../db');
const { authenticate, authorize, logAction } = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const rows = await dbAll('SELECT * FROM teams ORDER BY created_at DESC');
    res.json({ teams: rows });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.post('/', authenticate, authorize(['coach','admin']), async (req, res) => {
  try {
    const { name, coach_id, members } = req.body;
    if (!name) return res.status(400).json({ error: 'Missing name' });
    const result = await dbRun(
      'INSERT INTO teams (name, coach_id, members) VALUES (?, ?, ?)',
      [name, coach_id || null, members ? JSON.stringify(members) : null]
    );
    logAction(req.user.id, 'create_team', 'teams', result.lastID);
    res.json({ id: result.lastID });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.put('/:id', authenticate, authorize(['coach','admin']), async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, coach_id, members } = req.body;
    await dbRun(
      'UPDATE teams SET name = ?, coach_id = ?, members = ? WHERE id = ?',
      [name, coach_id || null, members ? JSON.stringify(members) : null, id]
    );
    logAction(req.user.id, 'update_team', 'teams', id);
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.delete('/:id', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const id = Number(req.params.id);
    await dbRun('DELETE FROM teams WHERE id = ?', [id]);
    logAction(req.user.id, 'delete_team', 'teams', id);
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

module.exports = router;
