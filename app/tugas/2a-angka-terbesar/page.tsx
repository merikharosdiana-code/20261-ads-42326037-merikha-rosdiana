const Page = () => {
  const a = 12;
  const b = 25;
  const c = 18;
  let terbesar = 0;

  if (a >= b && a >= c) {
    terbesar = a;
  } else if (b >= a && b >= c) {
    terbesar = b;
  } else {
    terbesar = c;
  }

  console.log(`Dari angka ${a}, ${b}, dan ${c}, yang paling besar angka ${terbesar}.`);

  return (
    <div>
      <h1>2a. Angka Terbesar</h1>
      <p>Angka: {a}, {b}, {c}</p>
      <p>Dari angka {a}, {b}, dan {c}, yang paling besar angka {terbesar}.</p>
    </div>
  );
};
export default Page;