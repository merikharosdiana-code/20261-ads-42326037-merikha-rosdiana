// named export
export function kirimNotifikasi(
  pelanggan: { nama: string; email: string },
  formatPesan: (nama: string) => void
): void {
  // Object destructuring
  const { nama, email } = pelanggan;

  // Jalankan callback formatPesan(nama)
  formatPesan(nama);

  // Cetak hasil pesan beserta alamat email tujuan
  console.log(`Pesan dikirim ke ${email}`);
}