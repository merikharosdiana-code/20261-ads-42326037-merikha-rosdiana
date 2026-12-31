import { cekSaldo, setorTunai, tarikTunai } from "./atm";

const Page = () => {
  let saldoTabungan = 100000;

  // 1. Setor 50000
  saldoTabungan = setorTunai(saldoTabungan, 50000);
  const setelahSetor = saldoTabungan;

  // 2. Tarik 30000 (berhasil)
  saldoTabungan = tarikTunai(saldoTabungan, 30000);
  const setelahTarik = saldoTabungan;

  // 3. Tarik 200000 (gagal, melebihi saldo)
  const sebelumTarikGagal = saldoTabungan;
  saldoTabungan = tarikTunai(saldoTabungan, 200000);
  const tarikGagal = saldoTabungan === sebelumTarikGagal;

  console.log(cekSaldo(saldoTabungan));

  return (
    <div>
      <h1>6c. ATM Sederhana</h1>
      <p>Saldo Awal: 100000</p>
      <p>Setor 50000 -&gt; Saldo: {setelahSetor}</p>
      <p>Tarik 30000 -&gt; Saldo: {setelahTarik}</p>
      <p>Tarik 200000 -&gt; {tarikGagal ? "Gagal, saldo tidak cukup!" : "Berhasil"}</p>
      <p><b>{cekSaldo(saldoTabungan)}</b></p>
    </div>
  );
};
export default Page;