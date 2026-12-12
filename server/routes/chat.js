import { Router } from 'express';
import { limit, wrap } from '../middleware/limits.js';
import { chat } from '../controllers/chatController.js';
const router = Router();
router.post('/chat', limit(15), wrap(chat));
export default router;
