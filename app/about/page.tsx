export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold text-amber-900 mb-8">О нашей кофейне</h1>
      <div className="space-y-6">
        <section>
          <h2 className="text-2xl font-bold text-amber-800 mb-3">
            Наша история
          </h2>
          <p className="text-lg">
            Coffee Place открылась в 2020 году с одной целью — дарить людям
            идеальный кофе. Начиная как маленькая пекарня, мы выросли в уютное
            место, куда приходят за атмосферой, общением и, конечно, вкусом.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-amber-800 mb-3">
            Наша философия
          </h2>
          <p className="text-lg">
            Мы верим, что кофе — это не просто напиток, а искусство. Каждое
            зерно отбирается вручную, обжарка происходит под контролем
            бариста, а подача — с заботой о клиенте.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-amber-800 mb-3">Ценности</h2>
          <ul className="list-disc pl-6 space-y-2 text-lg">
            <li>Качество — только свежие и натуральные продукты</li>
            <li>Экологичность — бумажные стаканы и перерабатываемая упаковка</li>
            <li>Сообщество — место для встреч, работы и отдыха</li>
            <li>Инновации — постоянно экспериментируем с новыми вкусами</li>
          </ul>
        </section>
      </div>
    </div>
  );
}