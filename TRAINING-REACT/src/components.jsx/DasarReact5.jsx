import { useState } from "react";

function DasarReact5() {
    const [nama, setNama] =
        useState("");
    const [umur, setUmur] =
        useState("");
    const [kota, setKota] =
        useState("");

    return (
        <div style={{ padding: "20px" }}>
            <h2>Data diri</h2>

            <div>
                <label>Nama</label>
                <br />
                <input
                    type="text"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                />
            </div>
            <br />

            <div>
                <label>Number</label>
                <br />
                <input
                    type="number"
                    value={umur}
                    onChange={(e) => setUmur(e.target.value)}
                />
            </div>
            <br />

            <div>
                <label>Kota</label>
                <br />
                <input
                    type="text"
                    value={kota}
                    onChange={(e) => setKota(e.target.value)}
                />
            </div>

            <hr />

            <p>Nama :{nama}</p>
            <p>Umur :{umur}</p>
            <p>Kota :{kota}</p>
        </div>
    );
}

export default DasarReact5;