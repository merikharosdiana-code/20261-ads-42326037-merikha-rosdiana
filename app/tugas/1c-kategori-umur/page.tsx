const Page = () => {
  const umur = 15;
  let kategori = "";
  if (umur < 12) kategori = "anak-anak";
  else if (umur <= 17) kategori = "remaja";
  else kategori = "dewasa";

  console.log(`Umur ${umur} tahun masuk dalam kategori ${kategori}.`);

  return (
    <div>
      <h1>1c. Kategori Umur</h1>
      <p>Umur: {umur} tahun</p>
      <p>Umur {umur} tahun masuk dalam kategori {kategori}.</p>
    </div>
  );
};
export default Page;