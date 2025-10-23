"use client";
import { useEffect, useState } from 'react';
import { API_URL } from '../../lib/api';

export function WhatsappQRModal() {
  const [open, setOpen] = useState(false);
  const [qr, setQr] = useState<string | null>(null);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener('open-qr' as any, handler);
    return () => window.removeEventListener('open-qr' as any, handler);
  }, []);

  const connect = async () => {
    const res = await fetch(`${API_URL}/whatsapp/connect`, { method: 'POST' });
    const data = await res.json();
    setQr(data.qrSvg);
  };

  const confirm = async () => {
    await fetch(`${API_URL}/whatsapp/confirm`, { method: 'POST' });
    setOpen(false);
    setQr(null);
  };

  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 p-6 rounded shadow-lg w-[420px]">
        <h2 className="text-lg font-semibold mb-2">Conectar WhatsApp</h2>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">Abra o WhatsApp no celular e escaneie o QR Code.</p>
        <div className="flex items-center justify-center h-64 border rounded bg-gray-50 dark:bg-gray-800">
          {qr ? <div dangerouslySetInnerHTML={{ __html: qr }} /> : <button className="px-3 py-2 border rounded" onClick={connect}>Gerar QR</button>}
        </div>
        <div className="flex justify-end gap-2 mt-4">
          <button className="px-3 py-1 border rounded" onClick={() => setOpen(false)}>Cancelar</button>
          <button className="px-3 py-1 bg-brand-600 text-white rounded" onClick={confirm}>Já escaneei</button>
        </div>
      </div>
    </div>
  );
}
