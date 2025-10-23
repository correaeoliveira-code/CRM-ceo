"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
exports.router = (0, express_1.Router)();
const contacts = [
    { id: 'c1', name: 'João Silva', phone: '+55 11 90000-0001', area: 'Família', tags: ['Urgente'] },
    { id: 'c2', name: 'Maria Souza', phone: '+55 11 90000-0002', area: 'Trabalhista', tags: [] }
];
exports.router.get('/', (req, res) => {
    res.json(contacts);
});
exports.router.post('/', (req, res) => {
    const { name, phone, email, area, tags = [], notes, ownerId } = req.body ?? {};
    const id = `c${Date.now()}`;
    const c = { id, name, phone, email, area, tags, notes, ownerId };
    contacts.push(c);
    res.status(201).json(c);
});
