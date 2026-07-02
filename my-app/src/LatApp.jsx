import { useState } from "react";
import ProfileCard from "./LatPrfl";

function LatApp() {
  const [nama, setNama] = useState("");
  const [umur, setUmur] = useState("");
  const [pekerjaan, setPekerjaan] = useState("");

  return (
    <div style={{ padding: "20px" }}>
      <h2>Input Data Diri</h2>

      <input
        type="text"
        placeholder="Masukkan nama"
        value={nama}
        onChange={(e) => setNama(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Masukkan umur"
        value={umur}
        onChange={(e) => setUmur(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Masukkan pekerjaan"
        value={pekerjaan}
        onChange={(e) => setPekerjaan(e.target.value)}
      />

      <hr />

      <ProfileCard
        nama={nama}
        umur={umur}
        pekerjaan={pekerjaan}
      />
    </div>
  );
}

export default LatApp;