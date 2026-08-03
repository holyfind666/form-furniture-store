import { Truck, Shield, Award, Clock } from 'lucide-react';

const features = [
  { icon: Truck, title: 'Доставка по РФ', desc: 'От 3 дней, бережная упаковка' },
  { icon: Shield, title: 'Гарантия 5 лет', desc: 'На всю мебель из массива' },
  { icon: Award, title: 'Ручная работа', desc: 'Сертификат на каждое изделие' },
  { icon: Clock, title: 'Шоурум в Москве', desc: '7 дней в неделю, 10:00–21:00' },
];

export default function Features() {
  return (
    <section className="py-20 bg-[var(--surface)]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {features.map((f, i) => (
          <div key={i} className="text-center group">
            <div className="inline-flex p-5 bg-[var(--bg)] rounded-full group-hover:bg-[#e07a5f] group-hover:text-white transition-all mb-5 text-[#e07a5f]"><f.icon size={28} /></div>
            <h4 className="font-display text-xl mb-2 text-[var(--text)]">{f.title}</h4>
            <p className="text-[var(--text-secondary)] text-sm">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}