export interface Pendidikan {
  jenjang: string;
  institusi: string;
  thnLulus: number;
}

export interface Rekening {
  bank: string;
  noRekening: string;
}

export interface Dosen {
  nidn: string;
  nama: string;
  pendidikan: Pendidikan[];
  mataKuliah?: string[];
  rekening?: Rekening;
  gaji?: number;
  fungsi?: () => void;
  jmlAnak?: number;
}

export const dosen1: Dosen & {
  alamatLengkap: string;
  pekerjaan: string;
  kendaraan: { merk: string; tipe: string };
  lulusan: { jenjang: string; universitas: string; thn_lulus: number }[];
} = {
  nidn: "0613127804",
  nama: "Yusuf Yudhistira",
  alamatLengkap: "Jl. Kesana Kemari Bumiayu",
  pekerjaan: "Dosen",
  jmlAnak: 2,
  pendidikan: [
    { jenjang: "S1", institusi: "UI", thnLulus: 2001 },
    { jenjang: "S2", institusi: "UI", thnLulus: 2003 },
  ],
  mataKuliah: [
    "Algoritma & Pemrograman",
    "Sistem Basisdata",
    "Akal Imitasi",
  ],
  rekening: { bank: "BNI", noRekening: "123456" },
  gaji: 25000,
  kendaraan: { merk: "Lamborghini", tipe: "Aventador" },
  lulusan: [
    { jenjang: "S1", universitas: "Universitas Indonesia", thn_lulus: 2001 },
    { jenjang: "S2", universitas: "Universitas Indonesia", thn_lulus: 2003 },
  ],
  fungsi: () => {
    console.log("Fungsi dijalankan");
  },
};

export const response1 = {
  success: true,
  message: "Data mahasiswa berhasil diambil",
  data: { id: 101, nama: "Budi Santoso", nim: "20260101" },
  meta: { timestamp: "2026-11-23T09:40:00Z" },
};

export const response2 = {
  success: false,
  message: "Validasi input gagal",
  errors: [
    { field: "email", message: "Format email tidak valid" },
    { field: "password", message: "Minimal 8 karakter" },
  ],
};