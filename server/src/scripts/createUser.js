// Creates an account from the terminal, mainly the first Admin.
//   node src/scripts/createUser.js Admin admin@gymflow.com "Admin Name" "password"
import { connectDatabase, disconnectDatabase } from '../config/db.js';
import { hashPassword, passwordProblem, userService } from '../controllers/auth.controller.js';
import { ROLES } from '../models/User.model.js';

const [role, email, name, password] = process.argv.slice(2);

const problem = !ROLES.includes(role) || !email || !name
  ? 'Usage: node src/scripts/createUser.js <Admin|Trainer|Member> <email> "<name>" "<password>"'
  : passwordProblem(password);

if (problem) {
  console.error(problem);
  process.exit(1);
}

await connectDatabase();
try {
  await userService.create({ name, email, role, passwordHash: await hashPassword(password) });
  console.log(`${role} account created for ${email}`);
} catch (error) {
  console.error(error.code === 11000 ? 'An account with this email already exists.' : error.message);
  process.exitCode = 1;
} finally {
  await disconnectDatabase();
}