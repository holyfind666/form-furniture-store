import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export default function ProductsPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <p className="text-[#e07a5f] text-sm tracking-[6px] uppercase mb-4 flex items-center gap-5"><span className="w-16 h-[1px] bg-[#e07a5f]" />Каталог</p>
        <h1 className="font-display text-5xl font-bold mb-12">Вся <span className="italic text-[#e07a5f]">мебель</span></h1>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </div>
  );
}