// Creates an admin account. Admins have their own account and their own sign-in at /admin/signin.
//   npm run make-admin -- admin@example.com "Admin Name" "a-strong-password"
import { pool } from '../config/pool';
import { createAdmin } from '../services/authService';

async function makeAdmin(): Promise<void> {
  const email = (process.argv[2] ?? '').trim().toLowerCase();
  const name = (process.argv[3] ?? '').trim();
  const password = process.argv[4] ?? '';

  if (email === '' || name === '' || password === '') {
    console.log('Usage: npm run make-admin -- admin@example.com "Admin Name" "a-strong-password"');
    process.exit(1);
  }

  try {
    await createAdmin(name, email, password);
    console.log(`Admin account created for ${email}. Sign in at /admin/signin.`);
  } catch (error) {
    if (typeof error === 'object' && error !== null && (error as { code?: string }).code === '23505') {
      console.log(`${email} is already registered. Use a different email for the admin account.`);
    } else {
      console.log('Could not create the admin account:', error);
    }
  }
  await pool.end();
}

makeAdmin();