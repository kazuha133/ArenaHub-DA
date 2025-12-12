// seed-admin.js
const db = require('./db');
const { hashPassword } = require('./utils/hash');

async function seed() {
  const username = 'admin';
  const password = 'adminpass'; // đổi mật khẩu sau khi seed
  const role = 'admin';
  const display_name = 'Administrator';
  const password_hash = await hashPassword(password);

  try {
    const stmt = db.prepare('INSERT OR IGNORE INTO users (username, password_hash, role, display_name) VALUES (?, ?, ?, ?)');
    stmt.run(username, password_hash, role, display_name);
    console.log('Admin seeded. username=admin password=adminpass (change immediately)');
  } catch (e) {
    console.error(e);
  }
  process.exit(0);
}

seed();
