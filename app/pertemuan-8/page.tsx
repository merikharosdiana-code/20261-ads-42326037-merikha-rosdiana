"use client";
import { useEffect } from "react";
import { dosen1, response1, response2 } from "./dosen";

const Page = () => {
  useEffect(() => {
    console.log(dosen1["nidn"]);
    console.log(dosen1["nama"]);
    console.log(dosen1["kendaraan"]["merk"]);

    console.log(dosen1.nidn);
    console.log(dosen1.kendaraan.merk);
    console.log(dosen1.lulusan[0].jenjang);
    console.log(response1.data.nama);
    console.log(response2.errors[0].message);

    console.log(Object.keys(dosen1));
    console.log(dosen1.jmlAnak);
    dosen1.jmlAnak = 3;
    console.log(dosen1.jmlAnak);

    const { nidn, nama, alamatLengkap } = dosen1;
    console.log(`NIDN: ${nidn}, Nama: ${nama}, Alamat: ${alamatLengkap}`);

    const dosen2 = {
      nidn: "0613127804",
      nama: "Yusuf Yudhistira",
      pekerjaan: "Dosen",
    };
    const { nama: nama2, ...rest } = dosen2;
    console.log(nama2);
    console.log(rest);

    const pekerjaan = {
      jabatan: "Dosen Tetap",
      institusi: "Univ Peradaban",
    };

    const dosen3 = { ...dosen2 };
    console.log(dosen3);

    const dosen4 = { ...dosen2, jmlAnak: 2 };
    console.log(dosen4);
    console.log("dosen2 asli tetap:", dosen2);

    const gabungan = { ...dosen2, ...pekerjaan };
    console.log(gabungan);

    dosen1.fungsi?.();
  }, []);

  return (
    <div>
      <h1>S8 - Pengenalan Object</h1>
      <p>NIDN: {dosen1.nidn}</p>
      <p>Nama: {dosen1.nama}</p>
      <p>Alamat: {dosen1.alamatLengkap}</p>
      <p>Kendaraan: {dosen1.kendaraan.merk} {dosen1.kendaraan.tipe}</p>
      <p>Jumlah Anak: {dosen1.jmlAnak}</p>
      <p>Buka Console (F12) untuk liat semua output</p>
    </div>
  );
};

export default Page;