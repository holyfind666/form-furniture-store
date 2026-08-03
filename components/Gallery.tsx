'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const images = [
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80',
  'https://images.unsplash.com/photo-1618220178468-d269f01e9bd3?w=800&q=80',
  'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=800&q=80',
  'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
];

export default function Gallery() {
  return (
    <section className="py-20 bg-[var(--bg)]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <p className="text-[#e07a5f] text-sm tracking-[6px] uppercase mb-4 flex items-center gap-5"><span className="w-16 h-[1px] bg-[#e07a5f]" />Атмосфера</p>
        <h2 className="font-display text-5xl font-bold mb-12 text-[var(--text)]">FORM <span className="italic text-[#e07a5f]">в деталях</span></h2>
      </div>
      <Swiper modules={[Navigation, Autoplay]} navigation autoplay={{ delay: 4000 }} spaceBetween={20} slidesPerView={1.2} breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 2.5 } }} className="!px-6 lg:!px-12">
        {images.map((img, i) => (
          <SwiperSlide key={i}><img src={img} alt="" className="w-full h-[500px] object-cover rounded-2xl" /></SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}