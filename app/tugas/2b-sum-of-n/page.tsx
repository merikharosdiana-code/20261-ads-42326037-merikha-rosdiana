const Page = () => {
  const batasAkhir = 5;
  let total = 0;
  let i = 1;
  let teks = "";

  while (i <= batasAkhir) {
    total = total + i;
    if (i === 1) teks = `${i}`;
    else teks = teks + ` + ${i}`;
    i = i + 1;
  }

  console.log(`Sum of ${batasAkhir} => ${teks} = ${total}.`);

  return (
    <div>
      <h1>2b. Sum of N</h1>
      <p>Sum of {batasAkhir} =&gt; {teks} = {total}.</p>
    </div>
  );
};
export default Page;