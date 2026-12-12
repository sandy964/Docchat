import jwt from 'jsonwebtoken';
import config from '../config.js';
export default function requireAuth(req, res, next) {
  try { req.user = jwt.verify(req.cookies.t, config.jwtSecret).id; next(); }
  catch { res.status(401).json({ error: 'Please log in.' }); }
}
