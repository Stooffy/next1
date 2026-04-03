export default function Footer() {
  return (
    <footer className="bg-amber-900 text-white py-6 mt-12">
      <div className="container mx-auto px-4 text-center">
        <p className="text-lg font-semibold">Coffee Place</p>
        <p className="text-amber-200">Лучший кофе с 2020 года</p>
        <p className="mt-4 text-sm">г. Москва, ул. Кофейная, 15</p>
        <p className="text-sm">Ежедневно с 8:00 до 22:00</p>
        <p className="mt-6 text-sm text-amber-300">
          © {new Date().getFullYear()} Coffee Place. Все права защищены.
        </p>
      </div>
    </footer>
  );
}