"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

export function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link href={href} className={clsx('block px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800', active && 'bg-gray-100 dark:bg-gray-800 font-medium')}>
      {label}
    </Link>
  );
}
