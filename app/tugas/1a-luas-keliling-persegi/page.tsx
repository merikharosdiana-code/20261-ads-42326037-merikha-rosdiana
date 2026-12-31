const Page = () => {
  const panjang = 10;
  const lebar = 5;
  const luas = panjang * lebar;
  const keliling = 2 * (panjang + lebar);

  console.log(`Persegi panjang dengan panjang sisi ${panjang} dan ${lebar} memiliki luas ${luas} dan keliling ${keliling}.`);

  return (
    <div>
      <h1>1a. Persegi Panjang</h1>
      <p>Panjang: {panjang}</p>
      <p>Lebar: {lebar}</p>
      <p>Luas: {luas}</p>
      <p>Keliling: {keliling}</p>
    </div>
  );
};
export default Page;