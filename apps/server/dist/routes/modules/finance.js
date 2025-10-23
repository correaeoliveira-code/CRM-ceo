"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
exports.router = (0, express_1.Router)();
const plans = [];
exports.router.post('/plans', (req, res) => {
    const { leadId, total, numInstallments, firstDueDate } = req.body;
    const planId = `p${Date.now()}`;
    const per = Math.round((total / numInstallments) * 100) / 100;
    const installments = Array.from({ length: numInstallments }).map((_, i) => ({
        id: `${planId}-${i + 1}`,
        dueDate: new Date(new Date(firstDueDate).getTime() + i * 30 * 24 * 3600_000).toISOString(),
        amount: per,
        status: 'open'
    }));
    const plan = { id: planId, leadId, total, installments };
    plans.push(plan);
    res.status(201).json(plan);
});
exports.router.get('/plans/:leadId', (req, res) => {
    res.json(plans.filter(p => p.leadId === req.params.leadId));
});
exports.router.post('/installments/:id/pay', (req, res) => {
    const inst = plans.flatMap(p => p.installments).find(i => i.id === req.params.id);
    if (!inst)
        return res.status(404).end();
    inst.status = 'paid';
    res.json({ ok: true });
});
