import { Router } from 'express';

export const router = Router();

router.get('/', (req, res) => {
  // Placeholder values for MVP
  res.json({
    unread: 3,
    awaitingReply: 5,
    stale48h: 2,
    todayQueue: [
      { id: 'lead-101', name: 'João Silva', area: 'Família', tags: ['Urgente'] },
      { id: 'lead-102', name: 'Maria Souza', area: 'Trabalhista', tags: [] }
    ],
    alerts: [
      { type: 'payment_due', message: 'Parcela #2 de João vence hoje' },
      { type: 'deadline', message: 'Audiência Maria às 14:00' }
    ],
    whatsapp: { status: 'DISCONNECTED', lastSyncAgo: null }
  });
});
