"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
exports.router = (0, express_1.Router)();
let waStatus = 'DISCONNECTED';
let qrCodeSvg = null;
let lastSyncAt = null;
exports.router.get('/status', (req, res) => {
    const lastSyncAgo = lastSyncAt ? Math.floor((Date.now() - lastSyncAt) / 1000) : null;
    res.json({ status: waStatus, lastSyncAgo });
});
exports.router.post('/connect', (req, res) => {
    // Stub: generate a fake QR svg
    qrCodeSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='256' height='256'><rect width='100%' height='100%' fill='#eee'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='16'>QR-DEMO</text></svg>`;
    res.json({ qrSvg: qrCodeSvg });
});
exports.router.post('/confirm', (req, res) => {
    // Stub: confirm pairing
    waStatus = 'CONNECTED';
    lastSyncAt = Date.now();
    qrCodeSvg = null;
    res.json({ ok: true });
});
exports.router.post('/disconnect', (req, res) => {
    waStatus = 'DISCONNECTED';
    lastSyncAt = null;
    res.json({ ok: true });
});
