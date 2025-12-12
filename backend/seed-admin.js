const { pool } = require('./db');
const bcrypt = require('bcrypt');
async function seed() {
  const hash = await bcrypt.hash('adminpass', 10);
  await pool.query('INSERT INTO users (username, password_hash, role, display_name) VALUES ($1,$2,$3,$4) ON CONFLICT (username) DO NOTHING', ['admin', hash, 'admin', 'Administrator']);
  process.exit(0);
}
seed();