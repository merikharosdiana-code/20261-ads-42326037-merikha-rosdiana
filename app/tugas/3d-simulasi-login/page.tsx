const Page = () => {
  const pinRahasia = 1234;
  const tebakan = [1111, 2222, 1234];
  let jumlahPercobaan = 0;
  let aksesDiberikan = false;
  let i = 0;

  do {
    jumlahPercobaan = jumlahPercobaan + 1;
    if (tebakan[i] === pinRahasia) {
      aksesDiberikan = true;
    }
    i = i + 1;
  } while (i < tebakan.length && jumlahPercobaan < 3 && aksesDiberikan === false);

  const hasil = aksesDiberikan ? "diberikan" : "diblokir";
  console.log(`Akses ${hasil}.`);

  return (
    <div>
      <h1>3d. Simulasi Login</h1>
      <p>PIN Rahasia: {pinRahasia}</p>
      <p>Tebakan: {tebakan.join(", ")}</p>
      <p>Jumlah Percobaan: {jumlahPercobaan}</p>
      <p>Akses {hasil}.</p>
    </div>
  );
};
export default Page;