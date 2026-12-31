const Page = () => {
  let a = 0;
  let b = 1;
  let count = 0;
  const deret: number[] = [];

  while (count < 10) {
    deret.push(a);
    const temp = a + b;
    a = b;
    b = temp;
    count = count + 1;
  }

  console.log(`Deret Fibonacci => ${deret.join(", ")}.`);

  return (
    <div>
      <h1>3a. Fibonacci</h1>
      <p>Deret Fibonacci =&gt; {deret.join(", ")}.</p>
    </div>
  );
};
export default Page;