const Page = () => {
  const tinggiSegitiga = 5;
  let pola = "";
  let i = 1;

  while (i <= tinggiSegitiga) {
    let j = 1;
    let baris = "";
    while (j <= i) {
      baris = baris + "*";
      j = j + 1;
    }
    pola = pola + baris + "\n";
    i = i + 1;
  }

  console.log(pola);

  return (
    <div>
      <h1>3c. Segitiga</h1>
      <p>Tinggi: {tinggiSegitiga}</p>
      <pre>{pola}</pre>
    </div>
  );
};
export default Page;