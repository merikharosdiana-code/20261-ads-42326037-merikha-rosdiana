import { hitungLuas } from "./geometri";

const Page = () => {
  const panjang = 10;
  const lebar = 5;
  const luas = hitungLuas(panjang, lebar);

  console.log(`Luas persegi panjang dengan panjang ${panjang} dan lebar ${lebar} adalah ${luas}.`);

  return (
    <div>
      <h1>4b. Luas Persegi Panjang</h1>
      <p>Panjang: {panjang}</p>
      <p>Lebar: {lebar}</p>
      <p>Luas persegi panjang dengan panjang {panjang} dan lebar {lebar} adalah {luas}.</p>
    </div>
  );
};
export default Page;