'use client';
export default function Newsletter() {
  return (
    <section className="py-24 bg-[#1a1814] text-white text-center">
      <div className="max-w-2xl mx-auto px-6">
        <h2 className="font-display text-4xl lg:text-5xl font-bold mb-6">Будьте в курсе</h2>
        <p className="text-white/50 mb-10">Новые коллекции, закрытые распродажи, приглашения в шоурум.</p>
        <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
          <input type="email" placeholder="Ваш email" className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-4 text-white placeholder-white/40 focus:outline-none focus:border-[#c9a96e]" required />
          <button type="submit" className="bg-[#c9a96e] text-[#1a1814] px-8 py-4 rounded-full font-semibold tracking-[3px] uppercase text-sm hover:bg-white transition-colors whitespace-nowrap">Подписаться</button>
        </form>
      </div>
    </section>
  );
}