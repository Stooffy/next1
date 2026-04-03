import Link from 'next/link';

export default function Header() {
  const links = [
    { name: 'Главная', href: '/' },
    { name: 'Меню', href: '/menu' },
    { name: 'О нас', href: '/about' },
    { name: 'Где нас найти', href: '/contact' },
  ];

  return (
    <header className="bg-amber-900 text-white shadow-md">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          ☕ Coffee Place
        </Link>
        <ul className="flex space-x-6">
          {links.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className="hover:text-amber-200 transition-colors"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}