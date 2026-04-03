import { notFound } from 'next/navigation';
import Link from 'next/link';
import { menuItems } from '../data';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function MenuItemPage({ params }: PageProps) {
  const { id } = await params;
  const item = menuItems.find((item) => item.id === parseInt(id));

  if (!item) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <Link
          href="/menu"
          className="text-amber-700 hover:text-amber-900 font-semibold"
        >
          ← Назад в меню
        </Link>
      </div>
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/2 p-8">
            <h1 className="text-4xl font-bold text-amber-900 mb-4">
              {item.name}
            </h1>
            <p className="text-2xl font-bold text-amber-800 mb-6">
              {item.price} ₽
            </p>
            <p className="text-gray-700 text-lg mb-8">{item.description}</p>
            <div className="bg-amber-100 p-4 rounded-xl">
              <p className="font-semibold">Категория: {item.category}</p>
              <p className="mt-2">🍃 Все ингредиенты — натуральные</p>
              <p>⏱️ Время приготовления: 5–10 минут</p>
            </div>
          </div>
          <div className="md:w-1/2 bg-amber-200 flex items-center justify-center p-8">
            <div className="text-center">
              <div className="text-6xl mb-4">
                {item.category === 'coffee' && '☕'}
                {item.category === 'tea' && '🍵'}
                {item.category === 'dessert' && '🍰'}
              </div>
              <p className="text-amber-900 text-xl">Изображение блюда</p>
              <p className="text-amber-800">(здесь будет фото)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}