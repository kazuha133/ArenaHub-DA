const express = require('express');
const router = express.Router();
const { dbAll, dbRun } = require('../db');
const { authenticate, authorize, logAction } = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const rows = await dbAll('SELECT s.*, t.name as team_name FROM schedules s LEFT JOIN teams t ON s.team_id = t.id ORDER BY datetime DESC');
    res.json({ schedules: rows });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.post('/', authenticate, authorize(['coach','admin']), async (req, res) => {
  try {
    const { team_id, title, datetime, location, description } = req.body;
    if (!title) return res.status(400).json({ error: 'Missing title' });
    const result = await dbRun(
      'INSERT INTO schedules (team_id, title, datetime, location, description, created_by) VALUES (?, ?, ?, ?, ?, ?)',
      [team_id || null, title, datetime, location, description, req.user.id]
    );
    logAction(req.user.id, 'create_schedule', 'schedules', result.lastID);
    res.json({ id: result.lastID });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.put('/:id', authenticate, authorize(['coach','admin']), async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { team_id, title, datetime, location, description } = req.body;
    await dbRun(
      'UPDATE schedules SET team_id = ?, title = ?, datetime = ?, location = ?, description = ? WHERE id = ?',
      [team_id || null, title, datetime, location, description, id]
    );
    logAction(req.user.id, 'update_schedule', 'schedules', id);
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.delete('/:id', authenticate, authorize(['coach','admin']), async (req, res) => {
  try {
    const id = Number(req.params.id);
    await dbRun('DELETE FROM schedules WHERE id = ?', [id]);
    logAction(req.user.id, 'delete_schedule', 'schedules', id);
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

module.exports = router;
