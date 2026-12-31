const cetakFibonacci = (jumlahSuku: number) => {
  let current = 0;
  let previous = 1;
  let temp = 0;
  let count = 0;
  let teks = "";

  while (count < jumlahSuku) {
    if (count === 0) teks = `${current}`;
    else teks = teks + `, ${current}`;

    temp = current + previous;
    current = previous;
    previous = temp;
    count = count + 1;
  }

  return teks;
};

export default cetakFibonacci;