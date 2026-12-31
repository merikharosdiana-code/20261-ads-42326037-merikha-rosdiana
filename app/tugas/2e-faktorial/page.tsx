const Page = () => {
  const n = 4;
  let hasilFaktorial = 1;
  let i = n;
  let teks = "";

  do {
    hasilFaktorial = hasilFaktorial * i;
    if (i === n) teks = `${i}`;
    else teks = teks + ` * ${i}`;
    i = i - 1;
  } while (i >= 1);

  console.log(`Faktorial ${n} => ${teks} = ${hasilFaktorial}.`);

  return (
    <div>
      <h1>2e. Faktorial</h1>
      <p>Faktorial {n} =&gt; {teks} = {hasilFaktorial}.</p>
    </div>
  );
};
export default Page;