"use client";
import { useEffect, useState } from 'react';
import { API_URL } from '../../lib/api';

export default function BuscarPage() {
  const [q, setQ] = useState('');
  const [results, setResults] = useState<any | null>(null);

  const search = async () => {
    const res = await fetch(`${API_URL}/search?q=${encodeURIComponent(q)}`);
    const data = await res.json();
    setResults(data);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input value={q} onChange={e=>setQ(e.target.value)} className="border rounded px-3 py-1 dark:bg-gray-800" placeholder="Nome, telefone, CPF/CNPJ, termos" />
        <button className="px-3 py-1 border rounded" onClick={search}>Buscar</button>
      </div>

      {results && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <section>
            <h3 className="font-semibold mb-2">Leads</h3>
            <div className="border rounded divide-y">
              {results.leads.map((l: any) => <div key={l.id} className="p-2 text-sm">{l.name} — {l.phone}</div>)}
            </div>
          </section>
          <section>
            <h3 className="font-semibold mb-2">Conversas</h3>
            <div className="border rounded divide-y">
              {results.conversations.map((c: any, idx: number) => <div key={idx} className="p-2 text-sm">{c.snippet}</div>)}
            </div>
          </section>
          <section>
            <h3 className="font-semibold mb-2">Mensagens</h3>
            <div className="border rounded divide-y">
              {results.messages.map((m: any) => <div key={m.id} className="p-2 text-sm">{m.snippet}</div>)}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
