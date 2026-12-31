export const hitungFaktorial = (angka: number) => {
  let hasil = 1;
  let i = angka;
  let teks = "";

  do {
    hasil = hasil * i;
    if (i === angka) teks = `${i}`;
    else teks = teks + ` * ${i}`;
    i = i - 1;
  } while (i >= 1);

  return { hasil, teks };
};