"use client";
import { useEffect, useState } from 'react';
import { API_URL } from '../../lib/api';

type Stage = 'Novo' | 'Contato' | 'Negociação' | 'Contrato' | 'Finalizado';

type KanbanCard = { id: string; name: string; phone: string; ownerId: string; stage: Stage; tags: string[]; area?: string; lastInteractionTs: number; awaitingReply: boolean };

type Board = Record<Stage, KanbanCard[]>;

export default function KanbanPage() {
  const [board, setBoard] = useState<Board>({ Novo: [], Contato: [], Negociação: [], Contrato: [], Finalizado: [] });

  const load = async () => {
    const res = await fetch(`${API_URL}/kanban`);
    const data = await res.json();
    setBoard(data);
  };

  useEffect(() => { load(); }, []);

  const move = async (cardId: string, from: Stage, to: Stage) => {
    await fetch(`${API_URL}/kanban/move`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ cardId, from, to }) });
    load();
  };

  const stages: Stage[] = ['Novo', 'Contato', 'Negociação', 'Contrato', 'Finalizado'];

  return (
    <div className="grid grid-cols-5 gap-3">
      {stages.map(stage => (
        <div key={stage} className="border rounded p-2 bg-gray-50 dark:bg-gray-900">
          <div className="font-semibold mb-2 flex items-center justify-between">
            <span>{stage}</span>
            <span className="text-xs text-gray-500">{board[stage].length}</span>
          </div>
          <div className="space-y-2">
            {board[stage].map(c => (
              <div key={c.id} className="bg-white dark:bg-gray-800 rounded p-2 shadow-sm">
                <div className="font-medium">{c.name}</div>
                <div className="text-xs text-gray-500">{c.phone}</div>
                <div className="flex gap-2 mt-1">
                  {['Novo','Contato','Negociação','Contrato','Finalizado'].filter(s => s !== stage).map(s => (
                    <button key={s} className="text-xs border rounded px-1 py-0.5" onClick={() => move(c.id, stage, s as Stage)}>→ {s}</button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
