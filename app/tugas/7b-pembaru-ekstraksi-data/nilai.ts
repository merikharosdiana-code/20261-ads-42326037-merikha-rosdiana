const perbaruiDanAmbil = (daftarNilai: number[], nilaiBaru: number): string => {
  daftarNilai[0] = nilaiBaru;
  const [nilaiPertama, nilaiKedua] = daftarNilai;
  return `Nilai 1: ${nilaiPertama}, Nilai 2: ${nilaiKedua}`;
};

export default perbaruiDanAmbil;