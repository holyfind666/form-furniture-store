import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import Features from '@/components/Features';
import Gallery from '@/components/Gallery';
import Newsletter from '@/components/Newsletter';
import { products } from '@/data/products';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <section className="py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-end mb-12 flex-wrap gap-4">
            <div>
              <p className="text-[#c9a96e] text-sm tracking-[6px] uppercase mb-4 flex items-center gap-5"><span className="w-16 h-[1px] bg-[#c9a96e]" />Каталог</p>
              <h2 className="font-display text-5xl font-bold">Популярные <span className="italic text-[#c9a96e]">модели</span></h2>
            </div>
            <Link href="/products" className="text-[#c9a96e] font-semibold tracking-[3px] uppercase text-sm flex items-center gap-2 hover:gap-4 transition-all">Всё <ArrowRight size={18} /></Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 6).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>
      <Gallery />
      <Newsletter />
    </>
  );
}