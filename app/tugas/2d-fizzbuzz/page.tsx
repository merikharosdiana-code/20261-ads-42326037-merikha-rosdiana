const Page = () => {
  let i = 1;
  const hasil: string[] = [];

  while (i <= 20) {
    if (i % 3 === 0 && i % 5 === 0) {
      hasil.push(`${i}(FizzBuzz)`);
    } else if (i % 3 === 0) {
      hasil.push(`${i}(Fizz)`);
    } else if (i % 5 === 0) {
      hasil.push(`${i}(Buzz)`);
    } else {
      hasil.push(`${i}`);
    }
    i = i + 1;
  }

  console.log(hasil.join(", "));

  return (
    <div>
      <h1>2d. FizzBuzz</h1>
      <p>{hasil.join(", ")}.</p>
    </div>
  );
};
export default Page;