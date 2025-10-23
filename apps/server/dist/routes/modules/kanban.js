"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
exports.router = (0, express_1.Router)();
let kanban = {
    Novo: [], Contato: [], Negociação: [], Contrato: [], Finalizado: []
};
exports.router.get('/', (req, res) => {
    res.json(kanban);
});
exports.router.post('/move', (req, res) => {
    const { cardId, from, to } = req.body;
    const idx = kanban[from].findIndex(c => c.id === cardId);
    if (idx === -1)
        return res.status(404).end();
    const [card] = kanban[from].splice(idx, 1);
    card.stage = to;
    kanban[to].push(card);
    res.json({ ok: true });
});
