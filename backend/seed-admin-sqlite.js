const Database = require('better-sqlite3');
const bcrypt = require('bcrypt');
const path = require('path');
const db = new Database(path.join(__dirname, 'arenahub.db'));
db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL,
  display_name TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
`);
async function seed() {
  const username = 'admin';
  const password = 'adminpass';
  const display_name = 'Administrator';
  const role = 'admin';
  const exists = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
  if (exists) {
    console.log('Admin already exists. No changes made.');
    process.exit(0);
  }
  const hash = await bcrypt.hash(password, 10);
  const info = db.prepare('INSERT INTO users (username, password_hash, role, display_name) VALUES (?, ?, ?, ?)').run(username, hash, role, display_name);
  console.log(`Seeded admin user. username=${username} password=${password} id=${info.lastInsertRowid}`);
  process.exit(0);
}
seed().catch(err => { console.error(err); process.exit(1); });
