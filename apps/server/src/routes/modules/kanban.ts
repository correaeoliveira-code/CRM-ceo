import { Router } from 'express';

export const router = Router();

export type Stage = 'Novo' | 'Contato' | 'Negociação' | 'Contrato' | 'Finalizado';

type KanbanCard = {
  id: string;
  name: string;
  phone: string;
  ownerId: string;
  stage: Stage;
  tags: string[];
  area?: string;
  lastInteractionTs: number;
  awaitingReply: boolean;
};

let kanban: Record<Stage, KanbanCard[]> = {
  Novo: [], Contato: [], Negociação: [], Contrato: [], Finalizado: []
};

router.get('/', (req, res) => {
  res.json(kanban);
});

router.post('/move', (req, res) => {
  const { cardId, from, to } = req.body as { cardId: string; from: Stage; to: Stage };
  const idx = kanban[from].findIndex(c => c.id === cardId);
  if (idx === -1) return res.status(404).end();
  const [card] = kanban[from].splice(idx, 1);
  card.stage = to;
  kanban[to].push(card);
  res.json({ ok: true });
});
