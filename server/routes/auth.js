import { Router } from 'express';
import { limit, wrap } from '../middleware/limits.js';
import { signup, login, logout } from '../controllers/authController.js';
const router = Router();
router.post('/signup', limit(10), wrap(signup));
router.post('/login', limit(10), wrap(login));
router.post('/logout', logout);
export default router;
