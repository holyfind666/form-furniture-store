'use client';
import { useCart } from '@/store/cart';
import { Minus, Plus, Trash2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CartPage() {
  const { items, removeItem, updateQuantity, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="font-display text-4xl mb-4 text-[var(--text)]">Корзина пуста</h1>
        <Link href="/products" className="text-[#e07a5f] hover:underline">Перейти в каталог</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 max-w-[1440px] mx-auto px-6 lg:px-12">
      <Link href="/products" className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[#e07a5f] mb-8"><ArrowLeft size={16} /> Продолжить покупки</Link>
      <h1 className="font-display text-4xl font-bold mb-10 text-[var(--text)]">Корзина</h1>
      <div className="space-y-6">
        {items.map((item) => (
          <div key={item.id} className="flex gap-6 items-center bg-[var(--surface)] p-6 rounded-2xl border border-[var(--muted)]">
            <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl" />
            <div className="flex-1">
              <h3 className="font-semibold text-[var(--text)]">{item.name}</h3>
              <p className="text-[#e07a5f] font-bold">{item.price.toLocaleString('ru-RU')} ₽</p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 border border-[var(--muted)] rounded-full text-[var(--text)]"><Minus size={16} /></button>
              <span className="font-bold w-8 text-center text-[var(--text)]">{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 border border-[var(--muted)] rounded-full text-[var(--text)]"><Plus size={16} /></button>
            </div>
            <p className="font-bold text-lg w-32 text-right text-[var(--text)]">{(item.price * item.quantity).toLocaleString('ru-RU')} ₽</p>
            <button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-600 p-2"><Trash2 size={18} /></button>
          </div>
        ))}
      </div>
      <div className="mt-10 text-right">
        <p className="text-2xl font-bold mb-6 text-[var(--text)]">Итого: <span className="text-[#e07a5f]">{total().toLocaleString('ru-RU')} ₽</span></p>
        <Link href="/checkout" className="inline-block bg-[#e07a5f] text-white px-10 py-4 rounded-full font-semibold tracking-[3px] uppercase text-sm hover:bg-[#1e1b4b] transition-colors">Оформить заказ</Link>
      </div>
    </div>
  );
}