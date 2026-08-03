'use client';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';

const categories = ['Все', ...new Set(products.map((p) => p.category))];
const sortOptions = [
  { label: 'По умолчанию', value: 'default' },
  { label: 'Цена: по возрастанию', value: 'price-asc' },
  { label: 'Цена: по убыванию', value: 'price-desc' },
];

export default function ProductsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Все');
  const [sort, setSort] = useState('default');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const filtered = useMemo(() => {
    let result = [...products];
    
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    
    if (category !== 'Все') {
      result = result.filter((p) => p.category === category);
    }
    
    if (minPrice) result = result.filter((p) => p.price >= Number(minPrice));
    if (maxPrice) result = result.filter((p) => p.price <= Number(maxPrice));
    
    if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
    
    return result;
  }, [search, category, sort, minPrice, maxPrice]);

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <p className="text-[#e07a5f] text-sm tracking-[6px] uppercase mb-4">Каталог</p>
        <h1 className="font-display text-5xl font-bold mb-10">Вся <span className="italic text-[#e07a5f]">мебель</span></h1>

        {/* Поиск */}
        <div className="relative mb-8">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" />
          <input
            type="text"
            placeholder="Поиск товаров..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-96 bg-[var(--surface)] border border-[var(--muted)] rounded-full pl-12 pr-10 py-3 outline-none focus:border-[#e07a5f] text-[var(--text)]"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]">
              <X size={18} />
            </button>
          )}
        </div>

        {/* Фильтры */}
        <div className="flex flex-wrap gap-4 mb-8 items-center">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${category === cat ? 'bg-[#1e1b4b] text-white' : 'bg-[var(--surface)] border border-[var(--muted)] text-[var(--text)] hover:border-[#e07a5f]'}`}
              >
                {cat}
              </button>
            ))}
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="bg-[var(--surface)] border border-[var(--muted)] rounded-full px-4 py-2 text-sm outline-none text-[var(--text)]">
            {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <div className="flex items-center gap-2">
            <input type="number" placeholder="От" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="w-24 bg-[var(--surface)] border border-[var(--muted)] rounded-full px-4 py-2 text-sm outline-none text-[var(--text)]" />
            <span className="text-[var(--text-secondary)]">—</span>
            <input type="number" placeholder="До" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="w-24 bg-[var(--surface)] border border-[var(--muted)] rounded-full px-4 py-2 text-sm outline-none text-[var(--text)]" />
            <span className="text-[var(--text-secondary)] text-sm">₽</span>
          </div>
        </div>

        {/* Результат */}
        {filtered.length === 0 ? (
          <p className="text-center text-[var(--text-secondary)] py-20 text-lg">Ничего не найдено. Попробуйте изменить фильтры.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}