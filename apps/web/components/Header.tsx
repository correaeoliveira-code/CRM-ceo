"use client";
import { useEffect, useState } from 'react';
import { ThemeToggle } from './ui/ThemeToggle';
import { getWhatsappStatus } from '../lib/api';

export function Header() {
  const [userName] = useState('Dr. Silva');
  const [waStatus, setWaStatus] = useState<'CONNECTED' | 'DISCONNECTED'>('DISCONNECTED');
  const [lastSyncAgo, setLastSyncAgo] = useState<number | null>(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const s = await getWhatsappStatus();
        if (!mounted) return;
        setWaStatus(s.status);
        setLastSyncAgo(s.lastSyncAgo);
      } catch {}
    };
    load();
    const t = setInterval(load, 5000);
    return () => { mounted = false; clearInterval(t); };
  }, []);

  return (
    <header className="h-16 border-b flex items-center px-4 justify-between bg-white/70 dark:bg-gray-900/70 backdrop-blur">
      <div className="flex items-center gap-3">
        <div className="font-medium">{userName}</div>
        <div className={`text-sm px-2 py-0.5 rounded ${waStatus === 'CONNECTED' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          WhatsApp: {waStatus === 'CONNECTED' ? 'Conectado' : 'Desconectado'}
          {lastSyncAgo != null && <span className="ml-2 text-gray-500">({lastSyncAgo}s)</span>}
        </div>
        <button className="text-sm text-brand-600 border px-2 py-1 rounded" onClick={() => window.dispatchEvent(new CustomEvent('open-qr'))}>Conectar via QR</button>
      </div>
      <div className="flex items-center gap-2">
        <input className="border rounded px-3 py-1 text-sm w-80 dark:bg-gray-800" placeholder="Busca rápida" />
        <button aria-label="Notificações" className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800">🔔</button>
        <ThemeToggle />
      </div>
    </header>
  );
}
