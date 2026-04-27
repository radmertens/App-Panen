import { useState } from "react";

function App() {
  const [komoditas, setKomoditas] = useState("");
  const [lanjut, setLanjut] = useState(false);
  const [jumlahPanen, setJumlahPanen] = useState("");
  const [hargaJual, setHargaJual] = useState("");
  const [keuntungan, setKeuntungan] = useState(null);

  const handleSolve = async () => {
  const response = await fetch("http://127.0.0.1:8000/hitung-keuntungan", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      komoditas: komoditas,
      jumlah_panen: Number(jumlahPanen),
      harga_jual: Number(hargaJual),
    }),
  });

  const data = await response.json();
  setKeuntungan(data.keuntungan);
};

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>Kalkulator Alokasi Hasil Panen</h1>

      {!lanjut && (
        <>
          <p>Pilih komoditas yang ingin dihitung:</p>

          <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
            <button onClick={() => setKomoditas("Paprika")}>
              Paprika
            </button>

            <button onClick={() => setKomoditas("Timun Kyuri")}>
              Timun Kyuri
            </button>
          </div>

          {komoditas && (
            <div style={{ marginTop: "30px" }}>
              <h2>Kamu memilih: {komoditas}</h2>
              <button onClick={() => setLanjut(true)}>Lanjut</button>
            </div>
          )}
        </>
      )}

      {lanjut && (
        <div style={{ marginTop: "30px" }}>
          <h2>Input Data {komoditas}</h2>

          <div>
            <label>Jumlah Hasil Panen (kg)</label>
            <br />
            <input
              type="number"
              value={jumlahPanen}
              onChange={(e) => setJumlahPanen(e.target.value)}
            />
          </div>

          <br />

          <div>
            <label>Harga Jual per kg (Rp)</label>
            <br />
            <input
              type="number"
              value={hargaJual}
              onChange={(e) => setHargaJual(e.target.value)}
            />
          </div>

          <br />

          <button onClick={handleSolve}>Solve</button>

          {keuntungan !== null && (
            <div style={{ marginTop: "25px" }}>
              <h3>Hasil Perhitungan</h3>
              <p>Komoditas: {komoditas}</p>
              <p>
                Keuntungan: Rp {keuntungan.toLocaleString("id-ID")}
              </p>
            </div>
          )}

          <br />

          <button onClick={() => setLanjut(false)}>Kembali</button>
        </div>
      )}
    </div>
  );
}

export default App;