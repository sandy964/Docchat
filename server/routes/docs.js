import { Router } from 'express';
import multer from 'multer';
import { limit, wrap } from '../middleware/limits.js';
import { list, upload, destroy } from '../controllers/docsController.js';
const router = Router();
const readFile = multer({ limits: { fileSize: 15e6 }, defParamCharset: 'utf8' }).single('file'); // memory only
router.get('/docs', wrap(list));
router.post('/docs', limit(10), readFile, wrap(upload));
router.delete('/docs/:id', wrap(destroy));
export default router;
