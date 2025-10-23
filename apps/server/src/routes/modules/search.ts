import { Router } from 'express';

export const router = Router();

router.get('/', (req, res) => {
  const q = (req.query.q as string)?.toLowerCase() ?? '';
  // Stub results
  res.json({
    leads: [
      { id: 'lead-101', name: 'João Silva', phone: '+55 11 90000-0001' }
    ],
    conversations: [
      { leadId: 'lead-101', snippet: 'Olá, como posso ajudar?' }
    ],
    messages: [
      { id: 'm3', leadId: 'lead-102', snippet: 'Tenho uma dúvida' }
    ]
  });
});
