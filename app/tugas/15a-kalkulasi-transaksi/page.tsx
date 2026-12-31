// Import dari aturan-harga.ts, gunakan minimal satu alias import
import { buatAturanDiskonMember, buatAturanPajak as buatPajak } from "./aturan-harga";
import jalankanPipeline from "./pipeline";

export default function Page() {
  const trxMember = {
    id: "TRX-01",
    pelanggan: { nama: "Rina", isMember: true },
    total: 200000,
  };

  const trxNonMember = {
    id: "TRX-02",
    pelanggan: { nama: "Bima", isMember: false },
    total: 200000,
  };

  // 3 tahapan: 1. Diskon Member 10%  2. Pajak 11%  3. Biaya Layanan 500
  const diskonMember = buatAturanDiskonMember(10);
  const pajak = buatPajak(11);
  const biayaLayanan = (trx: typeof trxMember) => ({
    ...trx,
    pelanggan: { ...trx.pelanggan },
    total: trx.total + 500,
  });

  const akhirMember = jalankanPipeline(trxMember, diskonMember, pajak, biayaLayanan);
  const akhirNonMember = jalankanPipeline(trxNonMember, diskonMember, pajak, biayaLayanan);

  console.log("Contoh output pada konsol:");
  console.log("Awal TRX-01 :", JSON.stringify(trxMember));
  console.log("Akhir Member:", JSON.stringify(akhirMember));
  console.log("Awal TRX-02 :", JSON.stringify(trxNonMember));
  console.log("Akhir Non-Member:", JSON.stringify(akhirNonMember));
  // Bukti objek awal tetap utuh (tidak termutasi)
  console.log("Cek objek awal tetap 200000:", trxMember.total, trxNonMember.total);

  return <h1>Cek output pada konsol</h1>;
}