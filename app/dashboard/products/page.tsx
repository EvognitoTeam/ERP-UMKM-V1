import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });

  async function createProduct(formData: FormData) {
    'use server';
    const name = formData.get('name') as string;
    const sku = formData.get('sku') as string;
    const stock = Number(formData.get('stock'));
    const sellingPrice = Number(formData.get('sellingPrice'));

    if (!name || !sku) return;

    await prisma.product.create({
      data: { name, sku, stock, sellingPrice },
    });

    revalidatePath('/products');
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <main className="max-w-4xl mx-auto p-4 sm:p-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Manajemen Produk</h1>

        <form action={createProduct} className="mb-8 p-6 border rounded-lg bg-white dark:bg-gray-800 dark:border-gray-700 shadow-sm">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Tambah Produk Baru</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" name="name" placeholder="Nama Produk" className="border p-2 rounded-md bg-gray-50 dark:bg-gray-700 dark:border-gray-600" required />
            <input type="text" name="sku" placeholder="SKU (Kode Unik)" className="border p-2 rounded-md bg-gray-50 dark:bg-gray-700 dark:border-gray-600" required />
            <input type="number" name="stock" placeholder="Stok Awal" className="border p-2 rounded-md bg-gray-50 dark:bg-gray-700 dark:border-gray-600" required />
            <input type="number" name="sellingPrice" placeholder="Harga Jual" className="border p-2 rounded-md bg-gray-50 dark:bg-gray-700 dark:border-gray-600" required />
          </div>
          <button type="submit" className="mt-4 w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition-colors">
            Simpan Produk
          </button>
        </form>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border dark:border-gray-700 shadow-sm">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Daftar Produk</h2>
          <div className="space-y-3">
            {products.map((product) => (
              <div key={product.id} className="p-3 border-b dark:border-gray-700 grid grid-cols-3 gap-4 items-center">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{product.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">SKU: {product.sku}</p>
                </div>
                <p className="text-center">{product.stock} Pcs</p>
                <p className="text-right font-semibold">Rp {product.sellingPrice.toString()}</p>
              </div>
            ))}
            {products.length === 0 && <p className="text-gray-500 dark:text-gray-400 text-center col-span-3">Belum ada produk.</p>}
          </div>
        </div>
      </main>
    </div>
  );
}