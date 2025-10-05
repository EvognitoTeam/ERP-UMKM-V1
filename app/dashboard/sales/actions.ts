'use server';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

type CartItem = {
  productId: string;
  quantity: number;
  price: number;
};

export async function createSale(cart: CartItem[], totalAmount: number) {
  try {
    // === LANGKAH VALIDASI DIMULAI DI SINI ===
    
    // 1. Ambil semua ID produk dari keranjang
    const productIds = cart.map(item => item.productId);

    // 2. Ambil data produk yang relevan dari database dalam satu query
    const productsInDb = await prisma.product.findMany({
      where: {
        id: { in: productIds },
      },
    });

    // 3. Lakukan pengecekan untuk setiap item di keranjang
    for (const item of cart) {
      const product = productsInDb.find(p => p.id === item.productId);
      
      // Jika produk tidak ditemukan atau stok tidak cukup, batalkan transaksi
      if (!product || product.stock < item.quantity) {
        throw new Error(`Stok untuk produk "${product?.name || 'Unknown'}" tidak mencukupi!`);
      }
    }
    
    // === LANGKAH VALIDASI SELESAI ===


    // Jika validasi lolos, lanjutkan dengan transaksi
    await prisma.$transaction(async (tx) => {
      // Buat catatan Penjualan (Sale)
      const sale = await tx.sale.create({
        data: {
          totalAmount,
        },
      });

      // Siapkan data untuk SaleItem
      const saleItemsData = cart.map(item => ({
        saleId: sale.id,
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
      }));
      
      // Buat semua catatan SaleItem
      await tx.saleItem.createMany({
        data: saleItemsData,
      });

      // Update (kurangi) stok untuk setiap produk yang terjual
      for (const item of cart) {
        await tx.product.update({
          where: { id: item.productId },
          data: {
            stock: {
              decrement: item.quantity,
            },
          },
        });
      }
    });

    revalidatePath('/products'); 
    revalidatePath('/sales');
    
    // Kembalikan pesan sukses
    return { success: true, message: 'Penjualan berhasil disimpan!' };

  } catch (error) {
    console.error('Transaksi penjualan gagal:', error);
    // Kembalikan pesan error yang jelas ke front-end
    return { success: false, message: (error as Error).message };
  }
}