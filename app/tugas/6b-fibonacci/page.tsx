import cetakFibonacci from "./fibonacci";

const Page = () => {
  const jumlahSuku = 10;
  const deret = cetakFibonacci(jumlahSuku);

  console.log(`Deret Fibonacci: ${deret}.`);

  return (
    <div>
      <h1>6b. Fibonacci</h1>
      <p>Deret Fibonacci: {deret}.</p>
    </div>
  );
};
export default Page;