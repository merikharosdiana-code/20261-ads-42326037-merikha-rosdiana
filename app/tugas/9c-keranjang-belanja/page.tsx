import { jalankanCheckout } from "./checkout";

export default function Page() {
  const ringkasan = jalankanCheckout();

  return (
    <main>
      <h1>9C - Pembersih Duplikat & Ringkasan Keranjang Belanja</h1>
      <p>Lihat hasil di Console browser (F12)</p>
      <p>{ringkasan}</p>
    </main>
  );
}