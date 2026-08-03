'use client';
import { useParams } from 'next/navigation';
import { products } from '@/data/products';
import { useCart } from '@/store/cart';
import { useWishlist } from '@/store/wishlist';
import { ShoppingBag, Check, Truck, Shield, ArrowLeft, Heart, RotateCw } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

const colors = ['#1e1b4b', '#e07a5f', '#2d5a27', '#8b5e3c', '#d4a574', '#3d3d3d'];
const materials = ['textile', 'leather', 'velvet', 'wood'];

export default function ProductPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const addItem = useCart((s) => s.addItem);
  const { hasItem, toggleItem } = useWishlist();
  const [added, setAdded] = useState(false);
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [selectedMaterial, setSelectedMaterial] = useState(materials[0]);
  const [is3D, setIs3D] = useState(false);

  if (!product) return <div className="pt-32 text-center font-display text-3xl">Товар не найден</div>;

  const isLiked = hasItem(product.id);

  const handleAdd = () => {
    addItem({ id: product.id + '-' + selectedColor, name: product.name, price: product.price, image: product.image });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <Link href="/products" className="inline-flex items-center gap-2 text-sm text-[var(--text)]/60 hover:text-[#e07a5f] mb-8"><ArrowLeft size={16} /> Назад в каталог</Link>
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-4">
            <div className={`relative rounded-2xl overflow-hidden bg-[var(--muted)] ${is3D ? 'perspective-1000' : ''}`}>
              <img
                src={product.image}
                alt={product.name}
                className={`w-full h-[500px] object-cover ${is3D ? 'preserve-3d rotate-y-360' : ''}`}
                style={{ filter: `drop-shadow(0 0 20px ${selectedColor}40)` }}
              />
              <button onClick={() => setIs3D(!is3D)} className="absolute bottom-4 right-4 bg-white/90 p-3 rounded-full text-[#1e1b4b] hover:bg-white transition-colors">
                <RotateCw size={20} className={is3D ? 'animate-spin-slow' : ''} />
              </button>
              <button onClick={() => toggleItem(product.id)} className={`absolute top-4 right-4 p-3 rounded-full ${isLiked ? 'bg-[#e07a5f] text-white' : 'bg-white/90 text-gray-600'}`}>
                <Heart size={20} fill={isLiked ? 'white' : 'none'} />
              </button>
            </div>
          </div>

          <div>
            <p className="text-[#e07a5f] text-sm tracking-[3px] uppercase mb-3">{product.category}</p>
            <h1 className="font-display text-5xl font-bold mb-6">{product.name}</h1>
            <p className="text-[var(--text)]/60 text-lg leading-relaxed mb-6">{product.details}</p>

            {/* Конфигуратор: цвет */}
            <div className="mb-6">
              <p className="text-sm font-semibold mb-3">Цвет: <span className="text-[var(--text)]/60 font-normal">{selectedColor}</span></p>
              <div className="flex gap-3">
                {colors.map((c) => (
                  <button key={c} onClick={() => setSelectedColor(c)} className={`w-10 h-10 rounded-full border-2 transition-all ${selectedColor === c ? 'border-[#e07a5f] scale-110' : 'border-transparent'}`} style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>

            {/* Конфигуратор: материал */}
            <div className="mb-8">
              <p className="text-sm font-semibold mb-3">Материал обивки:</p>
              <div className="flex gap-3">
                {materials.map((m) => (
                  <button key={m} onClick={() => setSelectedMaterial(m)} className={`px-4 py-2 rounded-full text-sm border transition-all ${selectedMaterial === m ? 'bg-[#1e1b4b] text-white border-[#1e1b4b]' : 'border-[var(--muted)] text-[var(--text)]/60 hover:border-[#e07a5f]'}`}>{m}</button>
                ))}
              </div>
            </div>

            <div className="flex items-baseline gap-3 mb-8">
              <span className="font-display text-4xl font-bold">{product.price.toLocaleString('ru-RU')} ₽</span>
              {product.originalPrice && <span className="text-[var(--text)]/40 line-through text-lg">{product.originalPrice.toLocaleString('ru-RU')} ₽</span>}
            </div>

            <button onClick={handleAdd} className={`w-full py-4 rounded-full font-semibold tracking-[3px] uppercase text-sm flex items-center justify-center gap-3 transition-all ${added ? 'bg-green-500 text-white' : 'bg-[#1e1b4b] text-white hover:bg-[#e07a5f]'}`}>
              {added ? <><Check size={20} /> Добавлено</> : <><ShoppingBag size={20} /> В корзину</>}
            </button>

            <div className="flex gap-8 mt-8 pt-8 border-t border-[var(--muted)]">
              <div className="flex items-center gap-3 text-sm text-[var(--text)]/60"><Truck size={18} /> Доставка 3–7 дней</div>
              <div className="flex items-center gap-3 text-sm text-[var(--text)]/60"><Shield size={18} /> Гарантия 5 лет</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}