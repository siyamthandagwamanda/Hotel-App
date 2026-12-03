import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { requireAuth, requireRole } from '../middleware/auth';
import { adminLogin, editProfile, login, register } from '../controllers/authControllers';

const router = Router();


const limitAttempts = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: { error: { code: 'TOO_MANY_REQUESTS', message: 'Too many attempts. Please wait a few minutes and try again.' } },
});

router.post('/register', limitAttempts, register);
router.post('/login', limitAttempts, login);
router.post('/admin/login', limitAttempts, adminLogin);
router.patch('/profile', requireAuth, requireRole('guest'), editProfile);

export default router;