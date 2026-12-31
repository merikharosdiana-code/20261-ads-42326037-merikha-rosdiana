const Page = () => {
  const deret = [1,2,3,4,5,6,7,8,9,10];
  let i = 1;
  while (i <= 10) {
    console.log(i);
    i = i + 1;
  }

  return (
    <div>
      <h1>1e. Deret Naik</h1>
      <p>{deret.join(", ")}</p>
    </div>
  );
};
export default Page;