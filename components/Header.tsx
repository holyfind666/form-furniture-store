'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Heart, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/store/cart';
import { useTheme } from '@/store/theme';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { items, toggleCart } = useCart();
  const { isDark, toggle } = useTheme();
  const count = items.reduce((s, i) => s + i.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '/', label: 'Главная' },
    { href: '/products', label: 'Каталог' },
    { href: '/compare', label: 'Сравнить' },
    { href: '/about', label: 'О нас' },
    { href: '/contact', label: 'Контакты' },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#1e1b4b]/95 backdrop-blur-xl py-3 shadow-2xl' : 'bg-transparent py-6'}`}>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex items-center justify-between">
        <Link href="/" className="font-display text-3xl font-bold tracking-[6px] text-white">
          FORM<span className="text-[#e07a5f]">.</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-white/80 hover:text-[#e07a5f] tracking-[2px] uppercase transition-colors">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button onClick={toggle} className="text-white hover:text-[#e07a5f] transition-colors">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <Link href="/wishlist" className="text-white hover:text-[#e07a5f] transition-colors relative">
            <Heart size={20} />
          </Link>
          <button onClick={toggleCart} className="relative text-white hover:text-[#e07a5f] transition-colors">
            <ShoppingBag size={20} />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#e07a5f] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
          <button className="lg:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="lg:hidden bg-[#1e1b4b] border-t border-white/10 mt-3">
            <div className="flex flex-col items-center gap-6 py-8">
              {links.map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="font-display text-3xl text-white hover:text-[#e07a5f] transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}