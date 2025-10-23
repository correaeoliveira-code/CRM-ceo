"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
exports.router = (0, express_1.Router)();
const leadsStore = [
    {
        id: 'lead-101',
        name: 'João Silva',
        phone: '+55 11 90000-0001',
        area: 'Família',
        tags: ['Urgente'],
        stage: 'Contato',
        ownerId: '2',
        messages: [
            { id: 'm1', from: 'client', type: 'text', content: 'Olá', ts: Date.now() - 3600_000, read: false },
            { id: 'm2', from: 'agent', type: 'text', content: 'Olá, como posso ajudar?', ts: Date.now() - 3500_000, read: true }
        ]
    },
    {
        id: 'lead-102',
        name: 'Maria Souza',
        phone: '+55 11 90000-0002',
        area: 'Trabalhista',
        tags: [],
        stage: 'Novo',
        ownerId: '2',
        messages: [
            { id: 'm3', from: 'client', type: 'text', content: 'Tenho uma dúvida', ts: Date.now() - 60_000, read: false }
        ]
    }
];
exports.router.get('/', (req, res) => {
    const ownerId = req.query.ownerId || '2';
    const result = leadsStore.filter(l => l.ownerId === ownerId);
    res.json(result.map(l => ({
        id: l.id,
        name: l.name,
        phone: l.phone,
        lastMessage: l.messages[l.messages.length - 1]?.content ?? '',
        lastTs: l.messages[l.messages.length - 1]?.ts ?? 0,
        unread: l.messages.some(m => m.from === 'client' && !m.read),
        awaitingReply: l.messages[l.messages.length - 1]?.from === 'client',
        stale48h: (Date.now() - (l.messages[l.messages.length - 1]?.ts ?? 0)) > 48 * 3600_000,
        tags: l.tags,
        area: l.area,
        stage: l.stage
    })));
});
exports.router.get('/:id', (req, res) => {
    const lead = leadsStore.find(l => l.id === req.params.id);
    if (!lead)
        return res.status(404).end();
    res.json(lead);
});
exports.router.post('/:id/read', (req, res) => {
    const lead = leadsStore.find(l => l.id === req.params.id);
    if (!lead)
        return res.status(404).end();
    lead.messages.forEach(m => { if (m.from === 'client')
        m.read = true; });
    res.json({ ok: true });
});
exports.router.post('/:id/message', (req, res) => {
    const lead = leadsStore.find(l => l.id === req.params.id);
    if (!lead)
        return res.status(404).end();
    const { type = 'text', content = '' } = req.body ?? {};
    const msg = { id: `m${Date.now()}`, from: 'agent', type, content, ts: Date.now(), read: true };
    lead.messages.push(msg);
    res.json(msg);
});
