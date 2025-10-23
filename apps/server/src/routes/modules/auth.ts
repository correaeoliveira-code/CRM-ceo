import { Router } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

export const router = Router();

// Simple in-memory users for MVP
const users = [
  { id: '1', name: 'Admin', email: 'admin@crm.local', role: 'ADMIN', passwordHash: bcrypt.hashSync('admin123', 10) },
  { id: '2', name: 'Dr. Silva', email: 'adv@crm.local', role: 'LAWYER', passwordHash: bcrypt.hashSync('adv123', 10) },
  { id: '3', name: 'Atendente', email: 'att@crm.local', role: 'AGENT', passwordHash: bcrypt.hashSync('att123', 10) }
];

router.post('/login', (req, res) => {
  const { email, password } = req.body ?? {};
  const user = users.find(u => u.email === email);
  if (!user || !bcrypt.compareSync(password ?? '', user.passwordHash)) {
    return res.status(401).json({ error: 'Credenciais inválidas' });
  }
  const token = jwt.sign({ sub: user.id, role: user.role, name: user.name }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, name: user.name, role: user.role, email: user.email } });
});

router.get('/me', (req, res) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).end();
  try {
    const payload = jwt.verify(auth.replace('Bearer ', ''), process.env.JWT_SECRET || 'devsecret') as any;
    const user = users.find(u => u.id === payload.sub);
    if (!user) return res.status(401).end();
    res.json({ id: user.id, name: user.name, role: user.role, email: user.email });
  } catch (e) {
    res.status(401).end();
  }
});
