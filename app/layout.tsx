import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartSidebar from '@/components/CartSidebar';
import ThemeProvider from '@/components/ThemeProvider';

export const metadata: Metadata = {
  title: {
    default: 'FORM | Дизайнерская мебель премиум-класса',
    template: '%s | FORM',
  },
  description: 'Дизайнерская мебель с доставкой по России. Конфигуратор цвета и материалов. Гарантия 5 лет. Шоурум в Москве.',
  keywords: 'мебель, дизайнерская мебель, купить мебель, конфигуратор мебели, премиум мебель',
  openGraph: {
    title: 'FORM | Дизайнерская мебель',
    description: 'Мебель премиум-класса с возможностью кастомизации.',
    url: 'https://form-furniture.vercel.app',
    type: 'website',
    locale: 'ru_RU',
  },
  robots: 'index, follow',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartSidebar />
        </ThemeProvider>
      </body>
    </html>
  );
}