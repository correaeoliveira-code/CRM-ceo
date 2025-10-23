"use client";
import { useEffect, useState } from 'react';
import { API_URL } from '../../lib/api';

type LeadListItem = {
  id: string;
  name: string;
  phone: string;
  lastMessage: string;
  lastTs: number;
  unread: boolean;
  awaitingReply: boolean;
  stale48h: boolean;
  tags: string[];
  area?: string;
  stage: string;
};

type Message = { id: string; from: 'client' | 'agent'; type: 'text' | 'file' | 'audio'; content: string; ts: number; read: boolean };

type Lead = LeadListItem & { messages: Message[] };

export default function LeadsPage() {
  const [leads, setLeads] = useState<LeadListItem[]>([]);
  const [selected, setSelected] = useState<Lead | null>(null);

  const loadList = async () => {
    const res = await fetch(`${API_URL}/leads?ownerId=2`);
    const data = await res.json();
    setLeads(data);
  };

  const openLead = async (id: string) => {
    const res = await fetch(`${API_URL}/leads/${id}`);
    const data = await res.json();
    setSelected(data);
  };

  useEffect(() => { loadList(); }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-full">
      <div className="md:col-span-1 border rounded overflow-hidden flex flex-col">
        <div className="p-2 border-b"><input placeholder="Buscar por nome/telefone" className="w-full border rounded px-2 py-1 text-sm dark:bg-gray-800"/></div>
        <div className="flex-1 overflow-auto divide-y">
          {leads.map(l => (
            <button key={l.id} className="w-full text-left p-3 hover:bg-gray-50 dark:hover:bg-gray-800" onClick={() => openLead(l.id)}>
              <div className="flex justify-between items-center">
                <div className="font-medium">{l.name}</div>
                {l.unread && <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">Não lida</span>}
                {l.awaitingReply && <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded">A responder</span>}
                {l.stale48h && <span className="text-xs bg-gray-200 text-gray-700 px-2 py-0.5 rounded">+48h</span>}
              </div>
              <div className="text-xs text-gray-500">{l.phone}</div>
              <div className="text-sm line-clamp-1 text-gray-600 dark:text-gray-300">{l.lastMessage}</div>
            </button>
          ))}
        </div>
      </div>
      <div className="md:col-span-2 border rounded overflow-hidden flex flex-col">
        {selected ? (
          <>
            <div className="p-3 border-b flex items-center justify-between">
              <div>
                <div className="font-semibold">{selected.name}</div>
                <div className="text-xs text-gray-500">{selected.phone} · {selected.stage} · {selected.area}</div>
              </div>
              <div className="flex gap-2">
                <button className="px-2 py-1 border rounded" onClick={async ()=>{await fetch(`${API_URL}/leads/${selected.id}/read`,{method:'POST'}); openLead(selected.id);}}>Marcar como lida</button>
                <button className="px-2 py-1 border rounded">Sinalizar</button>
                <button className="px-2 py-1 border rounded">Transferir</button>
                <button className="px-2 py-1 border rounded">Obs. interna</button>
              </div>
            </div>
            <div className="flex-1 overflow-auto p-3 space-y-2">
              {selected.messages.map(m => (
                <div key={m.id} className={`max-w-[70%] ${m.from==='client'?'bg-gray-100':'bg-brand-600 text-white'} rounded px-3 py-2 ${m.from==='client'?'':'ml-auto'}`}>
                  <div className="text-sm">{m.content}</div>
                  <div className="text-[10px] opacity-70 mt-1">{new Date(m.ts).toLocaleString()}</div>
                </div>
              ))}
            </div>
            <div className="p-3 border-t flex gap-2">
              <input id="msg" className="flex-1 border rounded px-2 py-1 dark:bg-gray-800" placeholder="Escreva uma mensagem" />
              <button className="px-3 py-1 border rounded" onClick={async()=>{
                const input = document.getElementById('msg') as HTMLInputElement;
                const content = input.value.trim();
                if(!content) return;
                await fetch(`${API_URL}/leads/${selected.id}/message`,{method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ type: 'text', content })});
                input.value='';
                openLead(selected.id);
              }}>Enviar</button>
              <button className="px-3 py-1 border rounded">Follow-up</button>
            </div>
          </>
        ) : (
          <div className="flex-1 grid place-items-center text-gray-500">Selecione um lead</div>
        )}
      </div>
    </div>
  );
}
