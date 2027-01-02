//  /api/auth. There is no public sign-up: an Admin creates accounts.
import { Router } from 'express';
import * as auth from '../controllers/auth.controller.js';
import { authenticate, hardenRequests } from '../middleware/auth.middleware.js';
import { authorizeRoles } from '../middleware/role.middleware.js';

// Passes errors from async handlers to the global error handler
const handle = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);

const router = Router();
const admin = [authenticate, authorizeRoles('Admin')];

router.use(hardenRequests);

router.post('/login', handle(auth.login));
router.get('/me', handle(auth.getCurrentUser));
router.post('/logout', handle(auth.logout));
router.post('/password', authenticate, handle(auth.changePassword));

router.get('/users', admin, handle(auth.listUsers));
router.post('/users', admin, handle(auth.createUser));
router.patch('/users/:id', admin, handle(auth.updateUser));
router.delete('/users/:id', admin, handle(auth.deleteUser));

export default router;