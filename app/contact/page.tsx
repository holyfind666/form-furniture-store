'use client';
import { MapPin, Clock, Phone, Mail, Send, Loader2 } from 'lucide-react';
import { useState } from 'react';
export const metadata = {
  title: 'Контакты',
  description: 'Шоурум в Москве. Звоните +7 495 123-45-67 или пишите hello@formfurniture.ru.',
};

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSent(true);
        setForm({ name: '', email: '', message: '' });
        setTimeout(() => setSent(false), 3000);
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <p className="text-[#e07a5f] text-sm tracking-[6px] uppercase mb-4 flex items-center gap-5"><span className="w-16 h-[1px] bg-[#e07a5f]" />Контакты</p>
        <h1 className="font-display text-5xl font-bold mb-12">Ждём <span className="italic text-[#e07a5f]">вас</span></h1>
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            {[
              { icon: MapPin, title: 'Адрес', text: 'Москва, Большая Дмитровка, 20/5' },
              { icon: Clock, title: 'Часы работы', text: '10:00–21:00 без выходных' },
              { icon: Phone, title: 'Телефон', text: '+7 495 123-45-67' },
              { icon: Mail, title: 'Email', text: 'hello@formfurniture.ru' },
            ].map((c, i) => (
              <div key={i} className="flex gap-5 items-start">
                <div className="p-4 bg-[var(--muted)] rounded-full text-[#e07a5f]"><c.icon size={24} /></div>
                <div><h3 className="font-display text-xl mb-1">{c.title}</h3><p className="text-[var(--text)]/60">{c.text}</p></div>
              </div>
            ))}
          </div>
          <div className="bg-[var(--surface)] rounded-2xl p-10 border border-[var(--muted)]">
            {sent ? (
              <div className="text-center py-12"><div className="text-5xl mb-4">✅</div><p className="font-display text-2xl text-[#e07a5f]">Сообщение отправлено!</p></div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <input type="text" placeholder="Ваше имя" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-[var(--bg)] border border-[var(--muted)] focus:border-[#e07a5f] outline-none px-5 py-4 rounded-xl" required />
                <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full bg-[var(--bg)] border border-[var(--muted)] focus:border-[#e07a5f] outline-none px-5 py-4 rounded-xl" required />
                <textarea rows={5} placeholder="Сообщение" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full bg-[var(--bg)] border border-[var(--muted)] focus:border-[#e07a5f] outline-none px-5 py-4 rounded-xl resize-none" required />
                <button type="submit" disabled={loading} className="w-full bg-[#1e1b4b] text-white py-4 rounded-full font-semibold tracking-[3px] uppercase text-sm hover:bg-[#e07a5f] transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
                  {loading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                  {loading ? 'Отправка...' : 'Отправить'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}