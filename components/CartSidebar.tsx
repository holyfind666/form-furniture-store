'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '@/store/cart';
import Link from 'next/link';

export default function CartSidebar() {
  const { items, isOpen, toggleCart, removeItem, updateQuantity, total } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <div className="fixed inset-0 bg-black/60 z-50" onClick={toggleCart} />
          <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween' }} className="fixed right-0 top-0 h-full w-full max-w-md bg-[var(--surface)] z-50 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-[var(--muted)]">
              <h2 className="font-display text-2xl text-[var(--text)]">Корзина ({items.length})</h2>
              <button onClick={toggleCart} className="text-[var(--text)]"><X size={24} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 && <p className="text-[var(--text-secondary)] text-center py-20">Корзина пуста</p>}
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 items-center bg-[var(--bg)] p-4 rounded-xl">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm text-[var(--text)]">{item.name}</h4>
                    <p className="text-[#e07a5f] font-bold text-sm">{item.price.toLocaleString('ru-RU')} ₽</p>
                    <div className="flex items-center gap-3 mt-2">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 border border-[var(--muted)] rounded text-[var(--text)]"><Minus size={14} /></button>
                      <span className="text-sm font-bold text-[var(--text)]">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className={`p-1 border rounded ${item.quantity >= 10 ? 'border-red-300 text-red-300 cursor-not-allowed' : 'border-[var(--muted)] text-[var(--text)]'}`} disabled={item.quantity >= 10}><Plus size={14} /></button>
                    </div>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-600"><Trash2 size={16} /></button>
                </div>
              ))}
            </div>
            {items.length > 0 && (
              <div className="p-6 border-t border-[var(--muted)]">
                <div className="flex justify-between mb-4 text-lg font-bold text-[var(--text)]">
                  <span>Итого:</span>
                  <span className="text-[#e07a5f]">{total().toLocaleString('ru-RU')} ₽</span>
                </div>
                <Link href="/checkout" onClick={toggleCart} className="block w-full bg-[#e07a5f] text-white text-center py-4 rounded-full font-semibold tracking-[3px] uppercase text-sm hover:bg-[#1e1b4b] transition-colors">
                  Оформить заказ
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}