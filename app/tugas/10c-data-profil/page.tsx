"use client";
import { gabungProfil as buatProfilAman } from "./pengguna";

export default function Page() {
  const dataAkun = { id: 111, username: "yudhis96", password: "rahasia123" };
  const kontak = { email: "cakep@gmail.com", kota: "Bumiayu" };

  const hasil = buatProfilAman(dataAkun, kontak);
  console.log(hasil);
  // Output:
  // { id: 111, username: 'yudhis96', email: 'cakep@gmail.com', kota: 'Bumiayu' }
  // password sudah hilang

  return <h1>Cek hasil di Console (F12)</h1>;
}