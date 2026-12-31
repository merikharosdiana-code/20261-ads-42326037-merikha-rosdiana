import { mulaiHitungMundur } from "./sistem";

const Page = () => {
  const waktuAwal = 5;
  const data = mulaiHitungMundur(waktuAwal);

  console.log(`${data.list.join(", ")}, ${data.pesan}`);

  return (
    <div>
      <h1>5b. Simulasi Hitung Mundur</h1>
      <p>Waktu Awal: {waktuAwal}</p>
      <p>{data.list.join(", ")}</p>
      <p>{data.pesan}</p>
    </div>
  );
};
export default Page;