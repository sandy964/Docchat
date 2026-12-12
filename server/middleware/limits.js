import { rateLimit } from 'express-rate-limit';
export const limit = max => rateLimit({ windowMs: 60_000, limit: max });
export const wrap = handler => (req, res, next) => handler(req, res).catch(next);
