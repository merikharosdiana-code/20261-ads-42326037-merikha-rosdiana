import { tambah as plus, kurang as minus, kali, bagi } from "./kalkulator";

const Page = () => {
  const hasilTambah = plus(10, 5);
  const hasilKurang = minus(10, 5);
  const hasilKali = kali(10, 5);
  const hasilBagi = bagi(10, 5);
  const hasilBagiNol = bagi(10, 0);

  console.log(`10 + 5 = ${hasilTambah}`);
  console.log(`10 - 5 = ${hasilKurang}`);
  console.log(`10 * 5 = ${hasilKali}`);
  console.log(`10 / 5 = ${hasilBagi}`);
  console.log(`10 / 0 = ${hasilBagiNol}`);

  return (
    <div>
      <h1>5c. Kalkulator Mini</h1>
      <p>10 + 5 = {hasilTambah}</p>
      <p>10 - 5 = {hasilKurang}</p>
      <p>10 * 5 = {hasilKali}</p>
      <p>10 / 5 = {hasilBagi}</p>
      <p>10 / 0 = {hasilBagiNol}</p>
    </div>
  );
};
export default Page;