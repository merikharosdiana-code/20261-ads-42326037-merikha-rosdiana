const Page = () => {
  const angkaUji = 17;
  let isPrima = true;
  let i = 2;

  while (i <= angkaUji - 1) {
    if (angkaUji % i === 0) {
      isPrima = false;
    }
    i = i + 1;
  }

  const status = isPrima ? "merupakan" : "bukan";
  console.log(`Angka ${angkaUji} ${status} bilangan prima.`);

  return (
    <div>
      <h1>3b. Bilangan Prima</h1>
      <p>Angka yang diuji: {angkaUji}</p>
      <p>Angka {angkaUji} {status} bilangan prima.</p>
    </div>
  );
};
export default Page;