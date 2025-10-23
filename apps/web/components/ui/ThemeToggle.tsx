"use client";
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);
  return (
    <button className="px-2 py-1 text-sm border rounded" onClick={() => setDark(v => !v)}>
      {dark ? 'Tema claro' : 'Tema escuro'}
    </button>
  );
}
