'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Add Patient', href: '/adduser' },
    { name: 'All Patient', href: '/userlist' },
    { name: 'About', href: '/about' },
  ];

  return (
    <nav className="bg-blue-600 text-white shadow-lg fixed w-full z-50 top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
       
          <Link
            href="/"
            className="text-2xl font-bold hover:text-blue-200 transition duration-200"
          >
            Jarurat Care
          </Link>

   
          <div className="hidden md:flex gap-6">
            {navItems.map(({ name, href }) => (
              <Link
                key={href}
                href={href}
                className={`px-4 py-2 rounded transition duration-200 ${
                  pathname === href
                    ? 'bg-blue-700'
                    : 'hover:bg-blue-500 hover:text-white'
                }`}
              >
                {name}
              </Link>
            ))}
          </div>

       
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded hover:bg-blue-500 transition"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

   
      {menuOpen && (
        <div className="md:hidden bg-blue-700 border-t border-blue-500">
          <div className="flex flex-col space-y-2 px-4 py-3">
            {navItems.map(({ name, href }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-white text-sm font-medium transition duration-200 ${
                  pathname === href
                    ? 'bg-blue-800'
                    : 'hover:bg-blue-600 hover:text-white'
                }`}
              >
                {name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
