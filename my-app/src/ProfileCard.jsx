//Membuat komponen ProfileCard dan menerima data nama, umur, serta pekerjaan dari komponen lain (props)
function ProfileCard({nama, umur, pekerjaan}) {
    
    //Menampilkan tampilan (UI) komponen ProfileCard
    return (

        //Wadah yang menampung seluruh isi komponen
        <div>

            {/*Judul profil*/}
            <h2>Nama Profile</h2>

            {/*Menampilkan data nama*/}
            <p>nama:{nama}</p>

            {/*Menampilkan data umur*/}
            <p>umur:{umur}</p>

            {/*Menampilkan data pekerjaan*/}
            <p>pekerjaan:{pekerjaan}</p>

        </div>
    );
}

//Mengekspor komponen ProfileCard agar dapat digunakan di file lain
export default ProfileCard;