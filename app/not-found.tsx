import Link from 'next/link';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg)] px-6">
      <div className="text-center">
        <h1 className="font-display text-8xl font-bold text-[var(--text)] mb-4">404</h1>
        <p className="text-[var(--text-secondary)] text-xl mb-8">Страница не найдена</p>
        <Link href="/" className="inline-flex items-center gap-2 bg-[#e07a5f] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#1e1b4b] transition-colors">
          <Home size={20} /> На главную
        </Link>
      </div>
    </div>
  );
}
