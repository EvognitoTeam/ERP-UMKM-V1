// Tandai sebagai Client Component karena kita butuh interaktivitas (useState)
'use client'; 

import { useState, useEffect } from 'react';
import { createSale } from './actions'; // Logic backend akan kita buat di file terpisah
import type { Product } from '@prisma/client';
import toast from 'react-hot-toast';


// Definisikan tipe untuk item di keranjang
type CartItem = {
  productId: string;
  name: string;
  quantity: number;
  price: number;
};

export default function SalesPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Ambil data produk saat komponen pertama kali dimuat
  useEffect(() => {
    // Ini adalah cara sederhana mengambil data di Client Component
    // Di aplikasi nyata, ini bisa di-handle dengan lebih canggih
    fetch('/api/products') // Kita akan buat API sederhana untuk ini nanti
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const addToCart = () => {
    const product = products.find(p => p.id === selectedProduct);
    if (product && quantity > 0) {
      const newItem: CartItem = {
        productId: product.id,
        name: product.name,
        quantity: quantity,
        price: Number(product.sellingPrice),
      };
      setCart([...cart, newItem]);
      // Reset form
      setSelectedProduct('');
      setQuantity(1);
    }
  };

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCreateSale = async () => {
    if (cart.length === 0) {
      toast.error('Keranjang masih kosong!'); // Ganti alert dengan toast.error
      return;
    }

    // Tampilkan notifikasi "loading" saat proses dimulai
    const promise = createSale(cart, totalAmount);

    toast.promise(promise, {
        loading: 'Menyimpan penjualan...',
        success: (result) => {
          if (result.success) {
            setCart([]); // Kosongkan keranjang jika berhasil
            return result.message; // Pesan sukses
          } else {
            // Jika backend mengembalikan success: false, kita lempar error
            // agar masuk ke blok .error
            throw new Error(result.message);
          }
        },
        error: (err) => `${err.message}`, // Pesan error
      }
    );
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen text-gray-800 dark:text-gray-200">
      <main className="max-w-4xl mx-auto p-4 sm:p-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Point of Sale (POS)</h1>

        {/* Form untuk menambah item ke keranjang */}
        <div className="mb-8 p-6 border rounded-lg bg-white dark:bg-gray-800 dark:border-gray-700 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Tambah Item</h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <select 
              value={selectedProduct} 
              onChange={(e) => setSelectedProduct(e.target.value)}
              className="border p-2 rounded-md flex-1 bg-gray-50 dark:bg-gray-700 dark:border-gray-600"
            >
              <option value="">-- Pilih Produk --</option>
              {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
            <input 
              type="number" 
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              min="1"
              className="border p-2 rounded-md w-24 bg-gray-50 dark:bg-gray-700 dark:border-gray-600"
            />
            <button onClick={addToCart} className="bg-blue-600 text-white p-2 px-6 rounded-md hover:bg-blue-700">
              Tambah
            </button>
          </div>
        </div>

        {/* Daftar item di keranjang */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border dark:border-gray-700 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Keranjang</h2>
          <div className="space-y-3 mb-4">
            {cart.map((item, index) => (
              <div key={index} className="p-3 border-b dark:border-gray-700 grid grid-cols-3 gap-4 items-center">
                <p>{item.name}</p>
                <p className="text-center">{item.quantity} Pcs</p>
                <p className="text-right">Rp {(item.price * item.quantity).toLocaleString()}</p>
              </div>
            ))}
            {cart.length === 0 && <p className="text-gray-500 text-center col-span-3">Keranjang kosong</p>}
          </div>
          <div className="border-t dark:border-gray-700 pt-4 flex justify-between items-center font-bold text-lg">
            <p>Total</p>
            <p>Rp {totalAmount.toLocaleString()}</p>
          </div>
          <button onClick={handleCreateSale} className="mt-4 w-full bg-green-600 text-white p-2 rounded-md hover:bg-green-700 text-lg">
            Selesaikan Penjualan
          </button>
        </div>
      </main>
    </div>
  );
}