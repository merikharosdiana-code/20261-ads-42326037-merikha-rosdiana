import { cetakDeretPrima } from "./cetakPrima";

const Page = () => {
  const batas = 20;
  const deret = cetakDeretPrima(batas);

  console.log(`Deret bilangan prima kurang dari ${batas} : ${deret.join(", ")}.`);

  return (
    <div>
      <h1>6a. Bilangan Prima</h1>
      <p>Deret bilangan prima kurang dari {batas} : {deret.join(", ")}.</p>
    </div>
  );
};
export default Page;