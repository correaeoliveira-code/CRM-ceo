"use client";
import { useState } from 'react';

export default function ConfiguracoesPage() {
  const [logo, setLogo] = useState('CRM do Escritório');
  const [primary, setPrimary] = useState('#6366f1');

  return (
    <div className="space-y-4">
      <div className="border rounded p-3">
        <div className="font-semibold mb-2">Branding</div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-xs text-gray-500">Nome/Logo</label>
            <input value={logo} onChange={e=>setLogo(e.target.value)} className="border rounded px-2 py-1 dark:bg-gray-800" />
          </div>
          <div>
            <label className="block text-xs text-gray-500">Cor primária</label>
            <input type="color" value={primary} onChange={e=>setPrimary(e.target.value)} className="border rounded w-20 h-9" />
          </div>
        </div>
      </div>
      <div className="border rounded p-3">
        <div className="font-semibold mb-2">Usuários e permissões</div>
        <div className="text-sm text-gray-600">Gerencie Administrador, Advogado e Atendente (MVP em breve).</div>
      </div>
      <div className="border rounded p-3">
        <div className="font-semibold mb-2">Privacidade (LGPD)</div>
        <div className="text-sm text-gray-600">Exportação e exclusão de dados a pedido (em breve).</div>
      </div>
    </div>
  );
}
