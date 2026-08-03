'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden bg-[#1e1b4b]">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#e07a5f] rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#e07a5f] rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 w-full">
        <div className="max-w-2xl">
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-[#e07a5f] text-sm tracking-[6px] uppercase mb-8 flex items-center gap-5">
            <span className="w-16 h-[1px] bg-[#e07a5f]" />
            Мебель с характером
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="font-display text-6xl sm:text-7xl lg:text-8xl font-bold text-white leading-none mb-8">
            Ваш стиль,
            <br />
            <span className="italic text-[#e07a5f]">ваши правила</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="text-white/60 text-lg leading-relaxed mb-10 max-w-lg font-light">
            Конфигурируйте каждый предмет под себя. Цвет, материал, размер — всё решаете вы.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="flex gap-4 flex-wrap">
            <Link href="/products" className="bg-[#e07a5f] text-white px-8 py-4 rounded-full font-semibold tracking-[3px] uppercase text-sm flex items-center gap-3 hover:bg-white hover:text-[#1e1b4b] transition-all group shadow-lg shadow-[#e07a5f]/30">
              В каталог
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/about" className="border border-white/30 text-white px-8 py-4 rounded-full font-medium tracking-[3px] uppercase text-sm hover:border-[#e07a5f] hover:text-[#e07a5f] transition-all">
              О бренде
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}