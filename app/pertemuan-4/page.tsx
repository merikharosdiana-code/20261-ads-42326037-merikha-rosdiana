export default function Page() {
  // Slide 15-16: Variabel dan typeof
  let namaLengkap: string;
  namaLengkap = "Yusuf Yudhistira";

  let isZero: boolean;
  isZero = false;

  const a15: number = 10;

  console.log(typeof namaLengkap); // string
  console.log(typeof isZero); // boolean
  console.log(typeof a15); // number

  // Slide 17: number dan bigint
  let number = 100;
  let bigint = 100n;
  console.log(number);
  console.log(bigint);

  // Slide 18: string
  let teks = "Ini adalah string";
  console.log(teks);

  let teks2 = "Ini adalah string";
  console.log(teks2);

  let a18 = 10;
  let b18 = 15;
  let teks3 = `Penjumlahan a + b = ${a18 + b18}`;
  console.log(teks3);

  // Slide 19: Template Literals
  const a19 = 5;
  const b19 = 10;
  console.log(`Hasil penjumlahan ${a19} + ${b19} = ${a19 + b19}`);

  // Slide 20: Template Literals HTML
  const user = "Adit";
  const pesan = `
    <div class="card">
      <h2>Halo, ${user}!</h2>
      <p>Selamat datang di dashboard Anda.</p>
    </div>
  `;
  console.log(pesan);
  // document.body.innerHTML = pesan; // hanya bisa di browser/client

  // Slide 21: boolean
  let a21 = true;
  let b21 = false;
  console.log(!a21);
  console.log(!b21);
  console.log(a21 && b21);
  console.log(a21 || b21);

  // Slide 22: if else
  const kondisi1 = false;
  const kondisi2 = true;

  if (kondisi1) {
    console.log("kondisi1 terpenuhi");
  } else if (kondisi2) {
    console.log("kondisi2 terpenuhi");
  } else {
    console.log("kondisi1 dan kondisi2 tidak terpenuhi");
  }

  // Slide 23: Ternary Operator
  let nilai = 70;
  let nama = "Yusuf";
  let hasilTes = nilai >= 60 ? `${nama} lulus` : `${nama} tidak lulus`;
  console.log(hasilTes);

  // Slide 24: for loop
  for (let i = 0; i < 10; i++) {
    console.log(i);
  }

  // Slide 25: while loop
  let i25 = 0;
  while (i25 < 10) {
    console.log(i25);
    i25++;
  }

  // Slide 26: while loop alternatif
  let kondisi26 = true;
  let i26 = 0;
  while (kondisi26) {
    console.log(i26);
    i26++;
    if (i26 == 10) {
      kondisi26 = false;
    }
  }

  // Slide 27: do while loop
  let kondisi27 = true;
  let i27 = 0;
  do {
    console.log(i27);
    i27++;
    if (i27 == 10) {
      kondisi27 = false;
    }
  } while (kondisi27);

  // Slide 30: Variable Lexical Scope
  let a30: number;
  a30 = 10;
  {
    let a30: string;
    a30 = "Hello";
    {
      let a30: boolean;
      a30 = false;
      console.log("Innermost a:", a30);
    }
    console.log("Inner a:", a30);
  }
  {
    console.log("Outer a:", a30);
    let b30: boolean;
    let c30: number;
    b30 = true;
    c30 = 20;
    console.log("Inner b:", b30);
    console.log("Inner c:", c30);
  }
  console.log("Outer a:", a30);
  // console.log(b30); // ReferenceError: b is not defined
  // console.log(c30); // ReferenceError: c is not defined

  // Slide 31: Hoisting
  // console.log("X:", x); // ReferenceError
  // console.log("Y:", y); // undefined
  // console.log("Z", z); // ReferenceError
  let x: number;
  var y: number;
  x = 10;
  y = 20;
  console.log("X:", x);
  console.log("Y:", y);

  return (
    <main>
      <h1>S4 - Algoritma dan Struktur Data</h1>
      <p>{teks}</p>
      <p>{teks3}</p>
      <p>{hasilTes}</p>
      <p>Lihat semua hasil codingan di Console browser, tekan F12</p>
    </main>
  );
}