import { Router } from 'express';

export const router = Router();

type Contact = {
  id: string;
  name: string;
  phone: string;
  email?: string;
  area?: string;
  tags: string[];
  notes?: string;
  ownerId?: string;
};

const contacts: Contact[] = [
  { id: 'c1', name: 'João Silva', phone: '+55 11 90000-0001', area: 'Família', tags: ['Urgente'] },
  { id: 'c2', name: 'Maria Souza', phone: '+55 11 90000-0002', area: 'Trabalhista', tags: [] }
];

router.get('/', (req, res) => {
  res.json(contacts);
});

router.post('/', (req, res) => {
  const { name, phone, email, area, tags = [], notes, ownerId } = req.body ?? {};
  const id = `c${Date.now()}`;
  const c: Contact = { id, name, phone, email, area, tags, notes, ownerId };
  contacts.push(c);
  res.status(201).json(c);
});
