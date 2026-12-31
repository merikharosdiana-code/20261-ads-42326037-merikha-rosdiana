import { jalankanKasir } from "./kasir";

export default function Page() {
  const denah = jalankanKasir();

  return (
    <main>
      <h1>9B - Simulasi Pemesanan Kursi Bioskop</h1>
      <p>Lihat hasil di Console browser (F12)</p>
      <pre>{JSON.stringify(denah)}</pre>
    </main>
  );
}