// app/components/Navbar.js
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
        
          <Link href="/" className="text-2xl font-bold hover:text-blue-200 transition">
            Jarurat Care
          </Link>

         
          <div className="flex gap-6">
            <Link 
              href="/adduser"
              className={`px-4 py-2 rounded transition ${
                pathname === '/adduser' 
                  ? 'bg-blue-700' 
                  : 'hover:bg-blue-500'
              }`}
            >
              Add User
            </Link>
            
            <Link 
              href="/userlist"
              className={`px-4 py-2 rounded transition ${
                pathname === '/userlist' 
                  ? 'bg-blue-700' 
                  : 'hover:bg-blue-500'
              }`}
            >
              See Users
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}