const Page = () => {
  const tahun = 2024;
  const isKabisat = (tahun % 400 === 0) || (tahun % 4 === 0 && tahun % 100 !== 0);
  const status = isKabisat ? "merupakan" : "bukan";

  console.log(`Tahun ${tahun} ${status} tahun kabisat.`);

  return (
    <div>
      <h1>2c. Tahun Kabisat</h1>
      <p>Tahun: {tahun}</p>
      <p>Tahun {tahun} {status} tahun kabisat.</p>
    </div>
  );
};
export default Page;