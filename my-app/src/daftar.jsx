import { useState } from "react";

export default function DaftarNama() {

  const [DataNama] = useState(["Andi", "Budi", "Caca", "Deni"]);
  const [news] = useState([
    {
      judul: "Belajar React Dasar",
      tanggal: "20 April 2026",
      isi: "memahami komponen dan JSX",
    },
    {
      judul: "Belajar CRUD",
      tanggal: "20 April 2026",
      isi: "Create, Read, Update, Delete",
    },
    {
      judul: "Belajar State",
      tanggal: "20 April 2026",
      isi: "Menggunakan useState di React",
    }
  ]);

  const handleClick = (item) => {
    alert(`kamu klik: ${item.judul}`)
  };

  return (
    <div style={{
      backgroundColor: "lightblue",
      padding: "20px",
      color: "darkblue"
    }}>

      <h2 style={{ color: "red" }}>Pilihan Materi</h2>

      <div style={{
        display: "flex",
        gap: "15px",
        flexDirection: "Row",
        justifyContent: "center" //pastikan ke samping
      }}>
        {news.map((item, index) => (
          <div
            key={index}
            onClick={() => handleClick(item)}
            style={{
              backgroundColor: "white",
              padding: "15px",
              borderRadius: "10px",
              cursor: "pointer",
              width: "200px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
            }}
          >
            <h3 style={{ color: "black" }}>{item.judul}</h3>
            <p style={{ fontSize: "14px", color: "gray" }}>{item.isi}</p>
            <p style={{ fontSize: "14px", color: "gray" }}>{item.tanggal}</p>
          </div>
        ))}
      </div>
      <h2 style={{ marginTop: "30px" }}>Daftar Nama</h2>
      <ul>
        {DataNama.map((item, index) =>
          (<li key={index} style={{ color: "green" }}>{item}</li>))}
      </ul>
    </div>
  );
}