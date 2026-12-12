import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import config from '../config.js';
import { User } from '../models/index.js';

function sendToken(res, user) {
  const token = jwt.sign({ id: String(user.id) }, config.jwtSecret, { expiresIn: '1d' });
  res.cookie('t', token, { httpOnly: true, sameSite: 'strict', secure: config.secureCookie }).json({ ok: true });
}
const credentials = body => ({ email: String(body.email ?? '').trim().toLowerCase(), password: String(body.password ?? '') });

export async function signup(req, res) {
  const { email, password } = credentials(req.body);
  if (!email.includes('@') || password.length < 8) return res.status(400).json({ error: 'Use a valid email and at least 8 characters.' });
  if (await User.findOne({ email })) return res.status(409).json({ error: 'That email already has an account.' });
  sendToken(res, await User.create({ email, hash: await bcrypt.hash(password, 12) }));
}
export async function login(req, res) {
  const { email, password } = credentials(req.body);
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.hash))) return res.status(401).json({ error: 'Wrong email or password.' });
  sendToken(res, user);
}
export const logout = (req, res) => res.clearCookie('t').json({});
