import ConnectQRButton from './ConnectQRButton';
async function getDashboard() {
  const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
  try {
    const res = await fetch(`${api}/dashboard`, { cache: 'no-store' });
    if (!res.ok) throw new Error('bad status');
    return res.json();
  } catch {
    return { unread: 0, awaitingReply: 0, stale48h: 0, todayQueue: [], alerts: [], whatsapp: { status: 'DISCONNECTED', lastSyncAgo: null } };
  }
}

export default async function Dashboard() {
  const data = await getDashboard();
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card title="Não lidas" value={data.unread} />
        <Card title="Não respondidas" value={data.awaitingReply} />
        <Card title="> 48h sem interação" value={data.stale48h} />
      </div>

      <section>
        <h3 className="font-semibold mb-2">Fila de hoje</h3>
        <div className="border rounded divide-y">
          {data.todayQueue.map((i: any) => (
            <div key={i.id} className="p-3 flex items-center justify-between">
              <div>
                <div className="font-medium">{i.name}</div>
                <div className="text-sm text-gray-500">Área: {i.area}</div>
              </div>
              <div className="flex gap-2">{i.tags?.map((t: string) => <span key={t} className="text-xs bg-gray-100 px-2 py-0.5 rounded">{t}</span>)}</div>
            </div>
          ))}
          {data.todayQueue.length === 0 && <div className="p-3 text-sm text-gray-500">Sem itens na fila.</div>}
        </div>
      </section>

      <section>
        <h3 className="font-semibold mb-2">Alertas</h3>
        <div className="border rounded divide-y">
          {data.alerts.map((a: any, idx: number) => (
            <div key={idx} className="p-3 text-sm">{a.message}</div>
          ))}
          {data.alerts.length === 0 && <div className="p-3 text-sm text-gray-500">Sem alertas.</div>}
        </div>
      </section>

      <section>
        <h3 className="font-semibold mb-2">Status do WhatsApp</h3>
        <div className="border rounded p-3 flex items-center justify-between">
          <div>
            <div className="text-sm">{data.whatsapp.status === 'CONNECTED' ? 'Conectado' : 'Desconectado'}</div>
            <div className="text-xs text-gray-500">Última sync: {data.whatsapp.lastSyncAgo ?? '—'}s</div>
          </div>
          <ConnectQRButton />
        </div>
      </section>

      <section>
        <h3 className="font-semibold mb-2">Ações rápidas</h3>
        <div className="flex gap-2 flex-wrap">
          {['Criar contato', 'Nova conversa', 'Registrar pagamento', 'Criar fluxo'].map(a => (
            <button key={a} className="px-3 py-1 border rounded">{a}</button>
          ))}
        </div>
      </section>
    </div>
  );
}

function Card({ title, value }: { title: string; value: number }) {
  return (
    <div className="border rounded p-4">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-3xl font-semibold mt-1">{value}</div>
    </div>
  );
}
