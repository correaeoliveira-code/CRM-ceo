"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
exports.router = (0, express_1.Router)();
exports.router.get('/', (req, res) => {
    const q = req.query.q?.toLowerCase() ?? '';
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
