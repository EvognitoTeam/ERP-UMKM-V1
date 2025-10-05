// app/components/Navbar.tsx
import Link from 'next/link';
// import Link from 'next-intl/link'; // <-- Gunakan Link dari next-intl
// import { useTranslations } from 'next-intl';

export function Navbar() {
  // const t = useTranslations('Navbar');
  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-8"> {/* Dibuat lebih lebar */}
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/dashboard" className="text-xl font-bold text-blue-600 dark:text-blue-500">
              ERP-UMKM
            </Link>
          </div>
          <div className="flex space-x-4 text-gray-700 dark:text-gray-200">
            <Link href="/dashboard" className="hover:text-blue-600 dark:hover:text-blue-500 transition-colors">Users</Link>
            <Link href="/dashboard/products" className="hover:text-blue-600 dark:hover:text-blue-500 transition-colors">Products</Link>
            <Link href="/dashboard/sales" className="hover:text-blue-600 dark:hover:text-blue-500 transition-colors">Sales</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}