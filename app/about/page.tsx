export const metadata = {
  title: 'О бренде',
  description: 'История бренда FORM. 6 лет опыта, 500+ проектов, рейтинг 4.9.',
};
export default function AboutPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <p className="text-[#e07a5f] text-sm tracking-[6px] uppercase mb-4 flex items-center gap-5"><span className="w-16 h-[1px] bg-[#e07a5f]" />О нас</p>
        <h1 className="font-display text-5xl font-bold mb-12 text-[var(--text)]">История <span className="italic text-[#e07a5f]">FORM</span></h1>
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-6 text-[var(--text-secondary)] text-lg leading-relaxed">
            <p>FORM основан в 2018 году дизайнером Алексеем Волковым. Идея проста: создавать мебель, которая живёт вне времени.</p>
            <p>Мы объединили японский минимализм, скандинавскую функциональность и итальянское качество. Каждый предмет проходит 47 этапов контроля.</p>
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-[var(--muted)]">
              <div><span className="font-display text-4xl text-[#e07a5f] block">6</span><span className="text-sm text-[var(--text-secondary)]">лет опыта</span></div>
              <div><span className="font-display text-4xl text-[#e07a5f] block">500+</span><span className="text-sm text-[var(--text-secondary)]">проектов</span></div>
              <div><span className="font-display text-4xl text-[#e07a5f] block">4.9</span><span className="text-sm text-[var(--text-secondary)]">рейтинг</span></div>
            </div>
          </div>
          <img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80" alt="Шоурум FORM" className="rounded-2xl w-full object-cover" />
        </div>
      </div>
    </div>
  );
}