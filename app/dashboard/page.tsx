import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export default async function Home() {
  const users = await prisma.user.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });

  async function createUser(formData: FormData) {
    'use server';
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;

    if (!name || !email) {
      return;
    }

    await prisma.user.create({
      data: {
        name,
        email,
      },
    });
    
    revalidatePath('/');
  }

  return (
    // Latar belakang utama yang berubah warna
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <main className="max-w-4xl mx-auto p-4 sm:p-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Manajemen User</h1>
        
        {/* Form dengan warna yang adaptif */}
        <form action={createUser} className="mb-8 p-6 border rounded-lg bg-white dark:bg-gray-800 dark:border-gray-700 shadow-sm">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Tambah User Baru</h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <input 
              type="text" 
              name="name" 
              placeholder="Nama" 
              className="border p-2 rounded-md flex-1 bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none" 
              required 
            />
            <input 
              type="email" 
              name="email" 
              placeholder="Email" 
              className="border p-2 rounded-md flex-1 bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none" 
              required 
            />
            <button 
              type="submit" 
              className="bg-blue-600 text-white p-2 px-6 rounded-md hover:bg-blue-700 transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 outline-none"
            >
              Simpan
            </button>
          </div>
        </form>

        {/* Tabel daftar user yang adaptif */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border dark:border-gray-700 shadow-sm">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Daftar User</h2>
          <div className="space-y-3">
            {users.map((user) => (
              <div key={user.id} className="p-3 border-b dark:border-gray-700 flex justify-between items-center">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{user.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                </div>
                <p className="text-xs text-gray-400 dark:text-gray-500">{user.createdAt.toLocaleDateString()}</p>
              </div>
            ))}
          </div>
          {users.length === 0 && <p className="text-gray-500 dark:text-gray-400">Belum ada user.</p>}
        </div>
      </main>
    </div>
  );
}