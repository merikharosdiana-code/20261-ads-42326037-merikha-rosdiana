const Page = () => {
  const celcius = 30;
  const fahrenheit = (celcius * 9/5) + 32;

  console.log(`Suhu ${celcius} Celcius setara dengan ${fahrenheit} Fahrenheit.`);

  return (
    <div>
      <h1>1d. Celcius ke Fahrenheit</h1>
      <p>Celcius: {celcius}</p>
      <p>Fahrenheit: {fahrenheit}</p>
      <p>Suhu {celcius} Celcius setara dengan {fahrenheit} Fahrenheit.</p>
    </div>
  );
};
export default Page;