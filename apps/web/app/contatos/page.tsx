"use client";
import { useEffect, useState } from 'react';
import { API_URL } from '../../lib/api';

type Contact = { id: string; name: string; phone: string; email?: string; area?: string; tags: string[]; notes?: string };

export default function ContatosPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const load = async () => {
    const res = await fetch(`${API_URL}/contacts`);
    const data = await res.json();
    setContacts(data);
  };

  const add = async () => {
    if (!name || !phone) return;
    await fetch(`${API_URL}/contacts`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, phone, tags: [] }) });
    setName(''); setPhone('');
    load();
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="space-y-4">
      <div className="border rounded p-3 flex gap-2 items-end">
        <div>
          <label className="block text-xs text-gray-500">Nome</label>
          <input value={name} onChange={e=>setName(e.target.value)} className="border rounded px-2 py-1 dark:bg-gray-800" />
        </div>
        <div>
          <label className="block text-xs text-gray-500">Telefone</label>
          <input value={phone} onChange={e=>setPhone(e.target.value)} className="border rounded px-2 py-1 dark:bg-gray-800" />
        </div>
        <button className="px-3 py-1 border rounded" onClick={add}>Criar contato</button>
      </div>

      <div className="border rounded divide-y">
        {contacts.map(c => (
          <div key={c.id} className="p-3">
            <div className="font-medium">{c.name}</div>
            <div className="text-sm text-gray-500">{c.phone}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
