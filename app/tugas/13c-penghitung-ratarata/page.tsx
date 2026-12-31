// Alias import
import { hitungRataRata as prosesNilai } from "./kalkulasi";

export default function Page() {
  // Panggil 2x dengan jumlah argumen berbeda
  const hasil1 = prosesNilai("Siti", 80, 75, 79);
  const hasil2 = prosesNilai("Budi", 90, 85, 88, 92, 70);

  console.log(hasil1);
  console.log(hasil2);

  return <h1>Cek output pada konsol</h1>;
}