import { Router } from 'express';

export const router = Router();

type Installment = { id: string; dueDate: string; amount: number; status: 'open' | 'paid' | 'late' };

type Plan = {
  id: string;
  leadId: string;
  total: number;
  installments: Installment[];
};

const plans: Plan[] = [];

router.post('/plans', (req, res) => {
  const { leadId, total, numInstallments, firstDueDate } = req.body as any;
  const planId = `p${Date.now()}`;
  const per = Math.round((total / numInstallments) * 100) / 100;
  const installments: Installment[] = Array.from({ length: numInstallments }).map((_, i) => ({
    id: `${planId}-${i + 1}`,
    dueDate: new Date(new Date(firstDueDate).getTime() + i * 30 * 24 * 3600_000).toISOString(),
    amount: per,
    status: 'open'
  }));
  const plan: Plan = { id: planId, leadId, total, installments };
  plans.push(plan);
  res.status(201).json(plan);
});

router.get('/plans/:leadId', (req, res) => {
  res.json(plans.filter(p => p.leadId === req.params.leadId));
});

router.post('/installments/:id/pay', (req, res) => {
  const inst = plans.flatMap(p => p.installments).find(i => i.id === req.params.id);
  if (!inst) return res.status(404).end();
  inst.status = 'paid';
  res.json({ ok: true });
});
