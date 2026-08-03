'use client';
import { useCart } from '@/store/cart';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const router = useRouter();
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', comment: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      setError('Имя и телефон обязательны');
      return;
    }
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          items: items.map((i) => ({
            id: i.id,
            name: i.name,
            price: i.price,
            quantity: i.quantity,
            image: i.image,
          })),
          total: total(),
        }),
      });

      if (res.ok) {
        setSuccess(true);
        clearCart();
        setTimeout(() => router.push('/'), 3000);
      } else {
        setError('Ошибка при оформлении заказа');
      }
    } catch {
      setError('Ошибка соединения');
    }
    setLoading(false);
  };

  if (items.length === 0 && !success) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="font-display text-4xl text-[var(--text)] mb-4">Корзина пуста</h1>
        <Link href="/products" className="text-[#e07a5f] hover:underline">В каталог</Link>
      </div>
    );
  }

  if (success) {
    return (
      <div className="pt-32 pb-20 text-center">
        <div className="text-6xl mb-6">🎉</div>
        <h1 className="font-display text-4xl text-[var(--text)] mb-4">Заказ оформлен!</h1>
        <p className="text-[var(--text-secondary)]">Мы свяжемся с вами в ближайшее время.</p>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-2xl mx-auto px-6">
        <Link href="/cart" className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[#e07a5f] mb-8">
          <ArrowLeft size={16} /> Назад в корзину
        </Link>
        <h1 className="font-display text-4xl font-bold mb-8 text-[var(--text)]">Оформление заказа</h1>

        <div className="bg-[var(--surface)] border border-[var(--muted)] rounded-2xl p-6 mb-8">
          <h3 className="font-display text-xl mb-4 text-[var(--text)]">Ваш заказ</h3>
          {items.map((item) => (
            <div key={item.id} className="flex justify-between py-2 border-b border-[var(--muted)] text-sm text-[var(--text)]">
              <span>{item.name} × {item.quantity}</span>
              <span className="font-semibold">{(item.price * item.quantity).toLocaleString('ru-RU')} ₽</span>
            </div>
          ))}
          <div className="flex justify-between mt-4 text-lg font-bold text-[var(--text)]">
            <span>Итого:</span>
            <span className="text-[#e07a5f]">{total().toLocaleString('ru-RU')} ₽</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <div>
            <label className="block text-sm font-semibold mb-2 text-[var(--text)]">Имя *</label>
            <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-[var(--surface)] border border-[var(--muted)] focus:border-[#e07a5f] outline-none px-5 py-4 rounded-xl text-[var(--text)]" required />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2 text-[var(--text)]">Телефон *</label>
            <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full bg-[var(--surface)] border border-[var(--muted)] focus:border-[#e07a5f] outline-none px-5 py-4 rounded-xl text-[var(--text)]" required />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2 text-[var(--text)]">Email</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full bg-[var(--surface)] border border-[var(--muted)] focus:border-[#e07a5f] outline-none px-5 py-4 rounded-xl text-[var(--text)]" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2 text-[var(--text)]">Адрес доставки</label>
            <input type="text" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full bg-[var(--surface)] border border-[var(--muted)] focus:border-[#e07a5f] outline-none px-5 py-4 rounded-xl text-[var(--text)]" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2 text-[var(--text)]">Комментарий</label>
            <textarea rows={3} value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} className="w-full bg-[var(--surface)] border border-[var(--muted)] focus:border-[#e07a5f] outline-none px-5 py-4 rounded-xl resize-none text-[var(--text)]" />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-[#e07a5f] text-white py-4 rounded-full font-semibold tracking-[3px] uppercase text-sm hover:bg-[#1e1b4b] transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
            {loading ? <Loader2 size={18} className="animate-spin" /> : null}
            {loading ? 'Оформление...' : 'Оформить заказ'}
          </button>
        </form>
      </div>
    </div>
  );
}
