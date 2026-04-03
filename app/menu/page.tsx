import Link from 'next/link';
import { menuItems } from './data';

export default function MenuPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-amber-900 mb-8">Наше меню</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl font-bold text-amber-800">
                {item.name}
              </h3>
              <span className="text-xl font-bold text-amber-900">
                {item.price} ₽
              </span>
            </div>
            <p className="text-gray-600 mb-6">{item.description}</p>
            <Link
              href={`/menu/${item.id}`}
              className="inline-block bg-amber-600 text-white px-6 py-2 rounded-full hover:bg-amber-700 transition-colors"
            >
              Подробнее
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}