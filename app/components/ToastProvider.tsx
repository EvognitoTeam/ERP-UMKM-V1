'use client';

import { Toaster } from 'react-hot-toast';
import { useTheme } from 'next-themes';

export function ToastProvider() {
  const { theme } = useTheme();

  return (
    <Toaster
      position="top-center" // Mengatur posisi di atas-tengah
      toastOptions={{
        // Gaya notifikasi akan berubah berdasarkan tema
        style: {
          background: theme === 'dark' ? '#1f2937' : '#ffffff', // bg-gray-800 atau bg-white
          color: theme === 'dark' ? '#f9fafb' : '#1f2937',      // text-gray-50 atau text-gray-800
          border: theme === 'dark' ? '1px solid #374151' : '1px solid #e5e7eb', // border-gray-700 atau border-gray-200
        },
      }}
    />
  );
}