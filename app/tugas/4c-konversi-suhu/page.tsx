import { konversiCelciusKeFahrenheit as ubahSuhu } from "./suhu";

const Page = () => {
  const celcius = 30;
  const fahrenheit = ubahSuhu(celcius);

  console.log(`Suhu ${celcius} Celcius setara dengan ${fahrenheit} Fahrenheit.`);

  return (
    <div>
      <h1>4c. Konversi Suhu</h1>
      <p>Celcius: {celcius}</p>
      <p>Suhu {celcius} Celcius setara dengan {fahrenheit} Fahrenheit.</p>
    </div>
  );
};
export default Page;