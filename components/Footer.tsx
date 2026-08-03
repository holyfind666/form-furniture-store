import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#1e1b4b] text-white pt-20 pb-8">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid md:grid-cols-4 gap-10 mb-16">
        <div>
          <Link href="/" className="font-display text-3xl font-bold tracking-[6px]">FORM<span className="text-[#e07a5f]">.</span></Link>
          <p className="text-white/40 text-sm mt-4 leading-relaxed max-w-xs">Дизайнерская мебель с возможностью конфигурации. Создайте свой идеальный интерьер.</p>
        </div>
        <div>
          <h5 className="font-display text-xl text-[#e07a5f] mb-6">Каталог</h5>
          <div className="space-y-3 text-white/50 text-sm"><Link href="/products" className="block hover:text-[#e07a5f] transition-colors">Вся мебель</Link><Link href="/compare" className="block hover:text-[#e07a5f] transition-colors">Сравнить</Link></div>
        </div>
        <div>
          <h5 className="font-display text-xl text-[#e07a5f] mb-6">Компания</h5>
          <div className="space-y-3 text-white/50 text-sm"><Link href="/about" className="block hover:text-[#e07a5f] transition-colors">О нас</Link><Link href="/contact" className="block hover:text-[#e07a5f] transition-colors">Контакты</Link></div>
        </div>
        <div>
          <h5 className="font-display text-xl text-[#e07a5f] mb-6">Контакты</h5>
          <div className="space-y-3 text-white/50 text-sm"><p>Москва, Б. Дмитровка, 20</p><p>+7 495 123-45-67</p><p>hello@formfurniture.ru</p></div>
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between text-white/30 text-xs gap-4">
        <p>© 2026 FORM. Все права защищены.</p>
        <p>Политика конфиденциальности</p>
      </div>
    </footer>
  );
}