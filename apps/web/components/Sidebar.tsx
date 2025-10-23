import Link from 'next/link';
import { NavLink } from './ui/NavLink';

const items = [
  { href: '/', label: 'Dashboard' },
  { href: '/leads', label: 'Leads' },
  { href: '/kanban', label: 'Kanban' },
  { href: '/buscar', label: 'Buscar' },
  { href: '/contatos', label: 'Contatos' },
  { href: '/fluxogramas', label: 'Fluxogramas' },
  { href: '/financeiro', label: 'Financeiro' },
  { href: '/configuracoes', label: 'Configurações' },
];

export function Sidebar() {
  return (
    <aside className="w-64 border-r bg-white dark:bg-gray-900 dark:border-gray-800">
      <div className="p-4 font-semibold text-brand-600">CRM do Escritório</div>
      <nav className="px-2 space-y-1">
        {items.map((item) => (
          <NavLink key={item.href} href={item.href} label={item.label} />
        ))}
      </nav>
    </aside>
  );
}
