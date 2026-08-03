'use client';
import { products } from '@/data/products';
import { useWishlist } from '@/store/wishlist';
import ProductCard from '@/components/ProductCard';
import { Heart, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function WishlistPage() {
  const { items } = useWishlist();
  const likedProducts = products.filter((p) => items.includes(p.id));

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <Link href="/products" className="inline-flex items-center gap-2 text-sm text-[var(--text)]/60 hover:text-[#e07a5f] mb-8"><ArrowLeft size={16} /> В каталог</Link>
        <h1 className="font-display text-5xl font-bold mb-12 flex items-center gap-4">
          <Heart size={40} className="text-[#e07a5f]" fill="#e07a5f" />
          Избранное
        </h1>
        {likedProducts.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {likedProducts.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <p className="text-center text-[var(--text)]/40 py-20 font-display text-2xl">В избранном пока пусто</p>
        )}
      </div>
    </div>
  );
}