import { hitungFaktorial } from "./matematika";

const Page = () => {
  const angka = 4;
  const data = hitungFaktorial(angka);

  console.log(`Faktorial [${angka}]! => ${data.teks} = ${data.hasil}.`);

  return (
    <div>
      <h1>5a. Faktorial Modular</h1>
      <p>Faktorial [{angka}]! =&gt; {data.teks} = {data.hasil}.</p>
    </div>
  );
};
export default Page;