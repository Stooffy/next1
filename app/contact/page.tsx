export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-amber-900 mb-8">Где нас найти</h1>
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold text-amber-800 mb-4">Контакты</h2>
          <div className="space-y-4 text-lg">
            <p>
              <strong>Адрес:</strong> г. Москва, ул. Кофейная, 15
            </p>
            <p>
              <strong>Часы работы:</strong>
              <br />
              Пн–Пт: 8:00–22:00
              <br />
              Сб–Вс: 9:00–23:00
            </p>
            <p>
              <strong>Телефон:</strong> +7 (999) 123-45-67
            </p>
            <p>
              <strong>Email:</strong> hello@coffeeplace.ru
            </p>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-amber-800 mb-4">Карта</h2>
          <div className="bg-amber-200 rounded-xl p-8 h-64 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-4">🗺️</div>
              <p className="text-amber-900 text-xl">Карта расположения</p>
              <p className="text-amber-800">
                (здесь будет встроенная карта)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}