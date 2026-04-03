import Link from 'next/link';

export default function Home() {
  return (
    <div className="text-center">
      <h1 className="text-5xl font-bold text-amber-900 mb-6">
        Добро пожаловать в Coffee Place
      </h1>
      <p className="text-xl text-amber-800 mb-8 max-w-2xl mx-auto">
        Место, где каждый глоток кофе рассказывает историю. Мы обжариваем зерна
        вручную и заботимся о каждой детали.
      </p>
      <div className="my-12">
        <div className="bg-amber-200 rounded-2xl p-8 shadow-xl max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-amber-900 mb-4">
            Попробуйте наш новый летний напиток!
          </h2>
          <p className="text-lg mb-6">
            Кокосовый раф с ванилью — нежность и бодрость в одной чашке.
          </p>
          <img
            src="/images/coffee.jpg"
            alt="Кофе"
            className="rounded-xl shadow-lg mx-auto w-full max-w-2xl"
          />
        </div>
      </div>
      <Link
        href="/menu"
        className="inline-block bg-amber-700 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-amber-800 transition-colors shadow-lg"
      >
        Смотреть меню →
      </Link>
    </div>
  );
}