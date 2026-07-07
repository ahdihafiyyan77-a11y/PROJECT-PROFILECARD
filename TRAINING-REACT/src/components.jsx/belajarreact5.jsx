import React, { useState } from "react";


function Header({ title }) {
    return (
        <header style={{ backgroundColor: "#4F46E5", color: "white", padding: "15px", textAlign: "center" }}>
            <h1>{title}</h1>
        </header>
    );
}


function CardNews({ item, onClick }) {
    return (
        <div
            onClick={() => onClick(item)}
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
    );
}


function DaftarNama({ DataNama, news }) {

    const handleClick = (item) => {
        alert(`kamu klik: ${item.judul}`);
    };

    return (
        <div style={{
            backgroundColor: "lightblue",
            padding: "20px",
            color: "darkblue"
        }}>

            <h2 style={{ color: "red" }}>Pilihan Materi</h2>

            {/* 🔥 Conditional Rendering */}
            {news.length === 0 ? (
                <p>Tidak ada berita</p>
            ) : (
                <div style={{
                    display: "flex",
                    gap: "15px",
                    flexDirection: "row",
                    justifyContent: "center"
                }}>
                    {/* 🔥 Render List */}
                    {news.map((item, index) => (
                        <CardNews key={index} item={item} onClick={handleClick} />
                    ))}
                </div>
            )}

            <h2 style={{ marginTop: "30px" }}>Daftar Nama</h2>

            {/* 🔥 Conditional + List */}
            {DataNama.length === 0 ? (
                <p>Tidak ada nama</p>
            ) : (
                <ul>
                    {DataNama.map((item, index) => (
                        <li key={index} style={{ color: "green" }}>{item}</li>
                    ))}
                </ul>
            )}
        </div>
    );
}


function Footer({ nama }) {
    return (
        <footer style={{ backgroundColor: "#E5E7EB", padding: "10px", textAlign: "center" }}>
            <p>© 2026 {nama}</p>
        </footer>
    );
}


export default function App() {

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

    return (
        <div>
            {/* 🔥 Props */}
            <Header title="Belajar React CRUD" />

            {/* 🔥 Kirim props ke komponen */}
            <DaftarNama DataNama={DataNama} news={news} />

            {/* 🔥 Props */}
            <Footer nama="Ahdi Hafiyyan" />
        </div>
    );
}