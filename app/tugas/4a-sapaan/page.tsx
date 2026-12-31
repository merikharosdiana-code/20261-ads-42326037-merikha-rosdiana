import sapaan from "./sapaan";

const Page = () => {
  const hasil = sapaan("Budi");
  console.log(`Halo, Budi!`);

  return (
    <div>
      <h1>4a. Sapaan</h1>
      <p>{hasil}</p>
    </div>
  );
};
export default Page;