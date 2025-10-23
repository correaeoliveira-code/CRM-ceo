export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export async function getWhatsappStatus() {
  const res = await fetch(`${API_URL}/whatsapp/status`, { cache: 'no-store' });
  if (!res.ok) throw new Error('failed');
  return res.json() as Promise<{ status: 'CONNECTED' | 'DISCONNECTED'; lastSyncAgo: number | null }>;
}
