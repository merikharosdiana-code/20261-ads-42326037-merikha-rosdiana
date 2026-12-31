"use client";

import { useEffect, useRef } from "react";

// 1. Function Declaration
function angkaKeKata(angka: number): string {
  const kata: string[] = ["nol", "satu", "dua", "tiga", "empat", "lima"];
  return kata[angka];
}

// 2. Function Expression
let jumlahPanggilan = 0;
const hitungPanggilan = function (): void {
  jumlahPanggilan++;
  console.log(`Fungsi ini sudah dipanggil ${jumlahPanggilan} kali`);
};

// 3. Arrow Function
const tampilkanTanggal = (): void => {
  console.log(new Date());
};

export default function Page() {
  const sudahJalan = useRef(false);

  useEffect(() => {
    if (sudahJalan.current) return;
    sudahJalan.current = true;

    console.log(angkaKeKata(1)); // satu
    console.log(angkaKeKata(5)); // lima

    hitungPanggilan();
    hitungPanggilan();
    hitungPanggilan();

    tampilkanTanggal();
  }, []);

  return (
    <main>
      <h1>Latihan Membuat Fungsi</h1>
      <p>Lihat hasil di Console, tekan F12</p>
    </main>
  );
}