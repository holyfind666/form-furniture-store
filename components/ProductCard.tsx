'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShoppingBag, Check, Heart } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/store/cart';
import { useWishlist } from '@/store/wishlist';
import type { Product } from '@/data/products';

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCart((s) => s.addItem);
  const { hasItem, toggleItem } = useWishlist();
  const [added, setAdded] = useState(false);
  const isLiked = hasItem(product.id);

  const handleAdd = () => {
    addItem({ id: product.id, name: product.name, price: product.price, image: product.image });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.div whileHover={{ y: -6 }} className="group bg-[var(--surface)] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 border border-[var(--muted)]">
      <Link href={`/item/${product.id}`} className="block relative h-72 overflow-hidden bg-[var(--muted)]">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        <button
          onClick={(e) => { e.preventDefault(); toggleItem(product.id); }}
          className={`absolute top-4 right-4 p-2.5 rounded-full transition-all ${isLiked ? 'bg-[#e07a5f] text-white' : 'bg-white/80 text-gray-600 hover:bg-white'}`}
        >
          <Heart size={18} fill={isLiked ? 'white' : 'none'} />
        </button>
        {product.badge && (
          <span className={`absolute top-4 left-4 text-xs font-bold tracking-[2px] uppercase px-3 py-1.5 rounded-full ${product.badge === 'New' ? 'bg-[#1e1b4b] text-white' : 'bg-[#e07a5f] text-white'}`}>
            {product.badge}
          </span>
        )}
      </Link>
      <div className="p-6">
        <p className="text-xs text-[#e07a5f] tracking-[3px] uppercase mb-2 font-semibold">{product.category}</p>
        <Link href={`/item/${product.id}`}><h3 className="font-display text-xl mb-2 hover:text-[#e07a5f] transition-colors">{product.name}</h3></Link>
        <p className="text-[var(--text)]/60 text-sm mb-5 leading-relaxed">{product.description}</p>
        <div className="flex items-center justify-between">
          <div>
            <span className="font-display text-2xl font-bold text-[var(--text)]">{product.price.toLocaleString('ru-RU')} ₽</span>
            {product.originalPrice && <span className="text-[var(--text)]/40 line-through text-sm ml-2">{product.originalPrice.toLocaleString('ru-RU')} ₽</span>}
          </div>
          <button onClick={handleAdd} className={`p-3 rounded-full transition-all ${added ? 'bg-green-500 text-white' : 'bg-[#1e1b4b] text-white hover:bg-[#e07a5f]'}`}>
            {added ? <Check size={18} /> : <ShoppingBag size={18} />}
          </button>
        </div>
      </div>
    </motion.div>
  );
}