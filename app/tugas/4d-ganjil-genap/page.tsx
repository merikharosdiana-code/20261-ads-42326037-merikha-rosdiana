import { cekGanjilGenap } from "./utilitas";

const Page = () => {
  const angka = 7;
  const hasil = cekGanjilGenap(angka);

  console.log(`Angka ${angka} merupakan bilangan ${hasil}.`);

  return (
    <div>
      <h1>4d. Ganjil Genap</h1>
      <p>Angka: {angka}</p>
      <p>Angka {angka} merupakan bilangan {hasil}.</p>
    </div>
  );
};
export default Page;