export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  description: string;
  details: string;
  image: string;
  images: string[];
  inStock: boolean;
  badge?: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Кресло Luno',
    category: 'Кресла',
    price: 189000,
    description: 'Итальянский минимализм. Натуральная кожа, ручная сборка.',
    details: 'Каркас из массива бука. Обивка — итальянская кожа премиум-класса. Наполнитель — латекс и пух.',
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
    ],
    inStock: true,
    badge: 'Хит',
  },
  {
    id: '2',
    name: 'Диван Forma',
    category: 'Диваны',
    price: 349000,
    originalPrice: 399000,
    description: 'Модульный диван премиум-класса. Трансформируется за секунды.',
    details: 'Модульная система из 3 секций. Обивка — датский текстиль Kvadrat.',
    image: 'https://images.unsplash.com/photo-1550254478-ead40cc54b8a?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1550254478-ead40cc54b8a?w=800&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80',
    ],
    inStock: true,
    badge: '-14%',
  },
  {
    id: '3',
    name: 'Стол Noma',
    category: 'Столы',
    price: 129000,
    description: 'Обеденный стол из цельного дуба. Брутальный и элегантный.',
    details: 'Столешница — массив дуба 40 мм. Рассчитан на 6-8 персон.',
    image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
    ],
    inStock: true,
  },
  {
    id: '4',
    name: 'Светильник Arco',
    category: 'Освещение',
    price: 89000,
    description: 'Архитектурный свет. Мрамор, латунь, ручная работа.',
    details: 'Основание — каррарский мрамор. Дуга — полированная латунь.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=800&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&q=80',
    ],
    inStock: true,
    badge: 'New',
  },
  {
    id: '5',
    name: 'Стеллаж Kube',
    category: 'Хранение',
    price: 159000,
    originalPrice: 189000,
    description: 'Модульный стеллаж. Комбинируйте секции как хотите.',
    details: 'Материал — массив ясеня. 4 независимых модуля.',
    image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
    ],
    inStock: true,
  },
  {
    id: '6',
    name: 'Зеркало Mira',
    category: 'Декор',
    price: 69000,
    description: 'Настенное зеркало с фацетом. Ручная огранка кромки.',
    details: 'Размер 120×80 см. Фацет 15 мм. Рама — массив ореха.',
    image: 'https://images.unsplash.com/photo-1618220252344-8ec99ec624b1?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1618220252344-8ec99ec624b1?w=800&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
    ],
    inStock: true,
  },
];