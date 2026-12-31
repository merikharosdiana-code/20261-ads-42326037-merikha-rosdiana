// Named export
export function prosesPesanan(
  pesanan: { id: string; menu: string },
  jedaMs: number,
  saatSelesai: (pesan: string) => void
): void {
  // Langsung mencetak "Memproses pesanan [id]..."
  console.log(`Memproses pesanan ${pesanan.id}...`);

  // Gunakan setTimeout selama jedaMs untuk memanggil callback
  setTimeout(() => {
    saatSelesai(
      `Pesanan ${pesanan.id} (${pesanan.menu}) sudah siap disajikan!`
    );
  }, jedaMs);
}