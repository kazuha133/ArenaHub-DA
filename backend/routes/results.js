const express = require('express');
const router = express.Router();
const { dbAll, dbRun } = require('../db');
const { authenticate, authorize, logAction } = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const rows = await dbAll('SELECT r.*, t.name as team_name FROM results r LEFT JOIN teams t ON r.team_id = t.id ORDER BY match_date DESC');
    res.json({ results: rows });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.post('/', authenticate, authorize(['coach','admin']), async (req, res) => {
  try {
    const { match_date, team_id, opponent, score, notes } = req.body;
    if (!match_date) return res.status(400).json({ error: 'Missing match_date' });
    const result = await dbRun(
      'INSERT INTO results (match_date, team_id, opponent, score, notes, recorded_by) VALUES (?, ?, ?, ?, ?, ?)',
      [match_date, team_id || null, opponent, score, notes, req.user.id]
    );
    logAction(req.user.id, 'create_result', 'results', result.lastID);
    res.json({ id: result.lastID });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.put('/:id', authenticate, authorize(['coach','admin']), async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { match_date, team_id, opponent, score, notes } = req.body;
    await dbRun(
      'UPDATE results SET match_date = ?, team_id = ?, opponent = ?, score = ?, notes = ? WHERE id = ?',
      [match_date, team_id || null, opponent, score, notes, id]
    );
    logAction(req.user.id, 'update_result', 'results', id);
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.delete('/:id', authenticate, authorize(['coach','admin']), async (req, res) => {
  try {
    const id = Number(req.params.id);
    await dbRun('DELETE FROM results WHERE id = ?', [id]);
    logAction(req.user.id, 'delete_result', 'results', id);
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

module.exports = router;
