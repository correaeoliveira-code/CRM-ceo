"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
exports.router = (0, express_1.Router)();
// Simple in-memory users for MVP
const users = [
    { id: '1', name: 'Admin', email: 'admin@crm.local', role: 'ADMIN', passwordHash: bcryptjs_1.default.hashSync('admin123', 10) },
    { id: '2', name: 'Dr. Silva', email: 'adv@crm.local', role: 'LAWYER', passwordHash: bcryptjs_1.default.hashSync('adv123', 10) },
    { id: '3', name: 'Atendente', email: 'att@crm.local', role: 'AGENT', passwordHash: bcryptjs_1.default.hashSync('att123', 10) }
];
exports.router.post('/login', (req, res) => {
    const { email, password } = req.body ?? {};
    const user = users.find(u => u.email === email);
    if (!user || !bcryptjs_1.default.compareSync(password ?? '', user.passwordHash)) {
        return res.status(401).json({ error: 'Credenciais inválidas' });
    }
    const token = jsonwebtoken_1.default.sign({ sub: user.id, role: user.role, name: user.name }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '7d' });
    res.json({ token, user: { id: user.id, name: user.name, role: user.role, email: user.email } });
});
exports.router.get('/me', (req, res) => {
    const auth = req.headers.authorization;
    if (!auth)
        return res.status(401).end();
    try {
        const payload = jsonwebtoken_1.default.verify(auth.replace('Bearer ', ''), process.env.JWT_SECRET || 'devsecret');
        const user = users.find(u => u.id === payload.sub);
        if (!user)
            return res.status(401).end();
        res.json({ id: user.id, name: user.name, role: user.role, email: user.email });
    }
    catch (e) {
        res.status(401).end();
    }
});
