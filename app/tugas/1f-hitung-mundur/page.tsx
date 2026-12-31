const Page = () => {
  const deret = [5,4,3,2,1];
  let i = 5;
  do {
    console.log(i);
    i = i - 1;
  } while (i > 0);
  console.log("Mulai!");

  return (
    <div>
      <h1>1f. Hitung Mundur</h1>
      <p>{deret.join(", ")}</p>
      <p>Mulai!</p>
    </div>
  );
};
export default Page;