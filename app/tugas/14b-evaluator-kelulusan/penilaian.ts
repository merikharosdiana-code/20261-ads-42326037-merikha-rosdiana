export type Mahasiswa = {
  nama: string;
  nilai: number[];
};

export type HasilPenilaian = {
  nama: string;
  rataRata: number;
  status: string;
};

// Fungsi 1: HOF yang mengembalikan fungsi penilai
export function buatPenilai(batasLulus: number, labelLulus: string) {
  return (mhs: Mahasiswa): HasilPenilaian => {
    let total = 0;

    // Hitung rata-rata pakai for...of
    for (const n of mhs.nilai) {
      total += n;
    }

    const rataRata = mhs.nilai.length === 0 ? 0 : total / mhs.nilai.length;

    // Tentukan status
    let status: string;
    if (rataRata >= batasLulus) {
      status = labelLulus;
    } else {
      status = "Remedial";
    }

    return {
      nama: mhs.nama,
      rataRata: rataRata,
      status: status,
    };
  };
}

// Fungsi 2: Terima fungsi penilai + banyak mahasiswa via rest parameter
export function evaluasiBanyak(
  penilai: (mhs: Mahasiswa) => HasilPenilaian,
  ...daftarMhs: Mahasiswa[]
): HasilPenilaian[] {
  const hasil: HasilPenilaian[] = [];

  for (const mhs of daftarMhs) {
    hasil.push(penilai(mhs));
  }

  return hasil;
}