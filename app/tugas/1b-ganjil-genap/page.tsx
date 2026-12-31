const Page = () => {
  const angka = 7;
  const hasil = angka % 2 === 0 ? "genap" : "ganjil";

  console.log(`Angka ${angka} merupakan bilangan ${hasil}.`);

  return (
    <div>
      <h1>1b. Ganjil Genap</h1>
      <p>Angka: {angka}</p>
      <p>Angka {angka} merupakan bilangan {hasil}.</p>
    </div>
  );
};
export default Page;