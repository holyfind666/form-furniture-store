'use client';
import { products } from '@/data/products';
import { useState } from 'react';
import { X, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ComparePage() {
  const categories = [...new Set(products.map((p) => p.category))];
  const [selected, setSelected] = useState<Record<string, string>>({});

  const select = (category: string, id: string) => {
    setSelected({ ...selected, [category]: id });
  };

  const remove = (category: string) => {
    const next = { ...selected };
    delete next[category];
    setSelected(next);
  };

  const compared = Object.values(selected).map((id) => products.find((p) => p.id === id)).filter(Boolean);

  return (
    <div className="pt-32 pb-20 bg-[var(--bg)] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <Link href="/products" className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[#e07a5f] mb-8">
          <ArrowLeft size={16} /> Назад в каталог
        </Link>
        <h1 className="font-display text-5xl font-bold mb-4 text-[var(--text)]">
          Сравнение <span className="italic text-[#e07a5f]">товаров</span>
        </h1>
        <p className="text-[var(--text-secondary)] mb-12">Сравнивайте товары только внутри одной категории</p>

        {categories.map((cat) => {
          const catProducts = products.filter((p) => p.category === cat);
          const selectedId = selected[cat];

          return (
            <div key={cat} className="mb-12">
              <h3 className="font-display text-2xl text-[#e07a5f] mb-4">{cat}</h3>
              {selectedId ? (
                <div className="flex items-center gap-4">
                  <img src={catProducts.find((p) => p.id === selectedId)?.image} alt="" className="w-16 h-16 object-cover rounded-lg" />
                  <span className="text-[var(--text)]">{catProducts.find((p) => p.id === selectedId)?.name}</span>
                  <button onClick={() => remove(cat)} className="text-red-400"><X size={18} /></button>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {catProducts.map((p) => (
                    <button key={p.id} onClick={() => select(cat, p.id)} className="px-4 py-2 bg-[var(--surface)] border border-[var(--muted)] rounded-full text-sm text-[var(--text)] hover:border-[#e07a5f] transition-colors">
                      {p.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {compared.length >= 2 && (
          <div className="mt-16 border-t border-[var(--muted)] pt-12">
            <h2 className="font-display text-3xl font-bold mb-8 text-[var(--text)]">Результат сравнения</h2>
            <div className="grid gap-6" style={{ gridTemplateColumns: `repeat(${compared.length}, 1fr)` }}>
              {compared.map((p) => p && (
                <div key={p.id} className="bg-[var(--surface)] border border-[var(--muted)] rounded-2xl p-6 text-center">
                  <img src={p.image} alt={p.name} className="w-full h-40 object-cover rounded-xl mb-4" />
                  <h4 className="font-display text-xl text-[var(--text)] mb-2">{p.name}</h4>
                  <p className="text-[#e07a5f] font-bold text-lg mb-2">{p.price.toLocaleString('ru-RU')} ₽</p>
                  <p className="text-[var(--text-secondary)] text-sm">{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}