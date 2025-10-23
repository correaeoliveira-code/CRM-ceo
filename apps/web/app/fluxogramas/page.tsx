"use client";
import { useState } from 'react';

// Minimal demo: trigger (mensagem inicial), condition (tag), action (sortear atendente)
export default function FluxogramasPage() {
  const [active, setActive] = useState(true);
  const [tag, setTag] = useState('Família');
  const [assign, setAssign] = useState('aleatório');

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={active} onChange={e=>setActive(e.target.checked)} /> Ativo</label>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="border rounded p-3">
          <div className="font-semibold mb-2">Gatilho</div>
          <div className="text-sm">Primeira mensagem do cliente</div>
        </div>
        <div className="border rounded p-3">
          <div className="font-semibold mb-2">Condição</div>
          <div className="text-sm">Tag contém</div>
          <input className="mt-2 border rounded px-2 py-1 text-sm dark:bg-gray-800" value={tag} onChange={e=>setTag(e.target.value)} />
        </div>
        <div className="border rounded p-3">
          <div className="font-semibold mb-2">Ação</div>
          <div className="text-sm">Sortear atendente aleatoriamente</div>
          <select className="mt-2 border rounded px-2 py-1 text-sm dark:bg-gray-800" value={assign} onChange={e=>setAssign(e.target.value)}>
            <option value="aleatório">Aleatório</option>
            <option value="round-robin">Round-robin</option>
          </select>
        </div>
      </div>
      <div className="text-sm text-gray-600">Pré-visualização e teste com um contato estarão disponíveis em breve.</div>
    </div>
  );
}
