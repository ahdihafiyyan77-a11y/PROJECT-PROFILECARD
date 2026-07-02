//Memasukkan useState dari React agar bisa digunakan
import { useState } from "react";

//Memasukkan komponen ProfileCard dari file ProfileCard
import ProfileCard from "./ProfileCard";

//Membuat komponen utama
function AppProfileCard() {

    //State untuk menyimpan input nama
    const [nama, setNama] = useState("");

    //State untuk menyimpan input umur
    const [umur, setUmur] = useState("");

    //State untuk menyimpan input pekerjaan
    const [pekerjaan, setPekerjaan] = useState("");

    //State untuk menyimpan data profil yang akan ditampilkan
    const [profile, setProfile] = useState({ 
        nama: "", //Nilai awal nama
        umur: "", //Nilai awal umur
        pekerjaan: "", //Nilai awal pekerjaan
        })
    
    //Fungsi yang dijalankan saat form disubmit
    const handleSubmit = (e) => {

        //Mencegah halaman melakukan refresh
        e.preventDefault();
        
        //Menyimpan data input ke dalam state profile
        setProfile({
            nama, //Mengisi nama
            umur, //Mengisi umur
            pekerjaan, //Mengisi pekerjaan
        });

        //Mengosongkan input nama setelah submit
        setNama("");

        //Mengosongkan input umur setelah submit
        setUmur("");

        //Mengosongkan input pekerjaan setelah submit
        setPekerjaan("");
    }
    
    //Menampilkan tampilan (UI) komponen ApppProfileCard
    return (

        //Wadah yang menampung seluruh isi komponen
        <div>

            {/*Judul halaman*/}
            <h2>Input Data Diri</h2>

            {/*Form yang akan memanggil handleSubmit saat tombol submit ditekan*/}
            <form onSubmit={handleSubmit}>
                
                {/*Input untuk mengisi nama*/}
                <input
                    type="text" //Tipe input teks
                    placeholder="Masukkan Nama" //Teks petunjuk
                    value={nama} //Nilai input diambil dari state nama
                    onChange={(e) => setNama(e.target.value)} //Menyimpan tulisan yang diketik ke dalam state nama
                />

                {/*Memberi jarak*/}
                <br /> <br />

                {/*Input untuk mengisi umur*/}
                <input
                    type="number" //Tipe input angka
                    placeholder="Masukkan Umur" //Teks petunjuk
                    value={umur} //Nilai input diambil dari state umur
                    onChange={(e) => setUmur(e.target.value)} //Menyimpan angka yang diketik ke dalam state umur
                />

                {/*Memberi jarak*/}
                <br /> <br />
                
                {/*Input untuk mengisi pekerjaan*/}
                <input
                    type="text" //Tipe input teks
                    placeholder="Masukkan Pekerjaan" //Teks petunjuk
                    value={pekerjaan} //Nilai input diambil dari state pekerjaan
                    onChange={(e) => setPekerjaan(e.target.value)} //Menyimpan tulisan yang diketik ke dalam state pekerjaan
                />

                {/*Memberi jarak*/}
                <br /> <br />

                {/*Tombol untuk mengirim data*/}
                <button type="submit">Submit</button>
            </form>
            
            {/*Garis pemisah*/}
            <hr />

            {/*Menampilkan komponen ProfileCard dan mengirim data melalui props*/}
            <ProfileCard
                nama={profile.nama} //Mengirim data nama
                umur={profile.umur} //Mengirim data umur
                pekerjaan={profile.pekerjaan} //Mengirim data pekerjaan
            />
        </div>
    );
}

//Mengekspor komponen agar dapat digunakan di file lain
export default AppProfileCard;



