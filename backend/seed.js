const { dbRun, dbGet } = require('./db');
const { hashPassword } = require('./utils/hash');

async function seed() {
  try {
    // Check if admin exists
    const adminExists = await dbGet('SELECT id FROM users WHERE username = ?', ['admin']);
    if (adminExists) {
      console.log('Admin account already exists');
      process.exit(0);
    }

    // Create admin account
    const adminHash = await hashPassword('adminpass');
    await dbRun(
      'INSERT INTO users (username, password_hash, role, display_name) VALUES (?, ?, ?, ?)',
      ['admin', adminHash, 'admin', 'Administrator']
    );
    console.log('✅ Admin account created: admin/adminpass');

    // Create coach account
    const coachHash = await hashPassword('coachpass');
    await dbRun(
      'INSERT INTO users (username, password_hash, role, display_name) VALUES (?, ?, ?, ?)',
      ['coach', coachHash, 'coach', 'Coach Player']
    );
    console.log('✅ Coach account created: coach/coachpass');

    // Create player account
    const playerHash = await hashPassword('playerpass');
    await dbRun(
      'INSERT INTO users (username, password_hash, role, display_name) VALUES (?, ?, ?, ?)',
      ['player', playerHash, 'player', 'Player User']
    );
    console.log('✅ Player account created: player/playerpass');

    // Create a test team
    await dbRun(
      'INSERT INTO teams (name, coach_id, members) VALUES (?, ?, ?)',
      ['Team Alpha', 1, JSON.stringify(['Player 1', 'Player 2', 'Player 3', 'Player 4', 'Player 5'])]
    );
    console.log('✅ Test team created');

    console.log('\nDatabase seeding completed!');
    process.exit(0);
  } catch (e) {
    console.error('Seed error:', e);
    process.exit(1);
  }
}

seed();
