//Membuat komponen BookForm dan menerima data serta fungsi dari AppBook.jsx melalui props 
function BookForm({
    title,
    author,
    setTitle,
    setAuthor,
    books,
    setBooks,
    editingId,
    setEditingId,
}) {

    //Fungsi yang dijalankan saat tombol tambah buku atau simpan perubahan ditekan
    const handleSubmit = (e) => {

        //Mencegah halaman melakukan refresh saat form disubmit
        e.preventDefault();

        //Jika sedang mengedit data 
        if (editingId !== null) {

            //Mengubah data buku berdasarkan id yang dipilih 
            const updatedBooks = books.map((book) => book.id === editingId ?
                {
                    ...book,
                    title: title,
                    author: author,
                }
                : book);


            //Menyimpan hasil perubahan ke state books
            setBooks(updatedBooks);

            //Mengembalikan editingId menjadi null
            setEditingId(null);
        } else {

            //Membuat data buku baru
            const newBook = {
                id: Date.now(),
                title: title,
                author: author,
            };

            //Menambahkan buku baru ke dalam daftar
            setBooks({ ...books, newBook });
        }

        //Mengosongkan input judul
        setTitle("");

        //Mengosongkan input penulis
        setAuthor("");
    };

    //Mensmpilkan tampilan (UI) komponen
    return (

        //Wadah yang menampung isi komponen
        <div>

            {/*Judul form*/}
            <h2>Form buku</h2>

            {/*Form untuk menambah atau mengubah data buku*/}
            <form onSubmit={handleSubmit}>

                {/*Input judul buku*/}
                <input
                    type="text"
                    placeholder="Masukkan judul buku"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <br /> <br />

                {/*Input nama penulis*/}
                <input
                    type="text"
                    placeholder="Masukkan nama penulis"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                />

                <br /> <br />

                {/*Menampilkan tombol sesuai kondisi*/}
                <button
                    type="submit">{editingId  !== null ? "Simpan Perubahan" : "Tambah Buku"}</button>

            </form>

        </div>
    );
}

//Mengekspor komponen BookForm agar dapat digunakan pada App.jsx
export default BookForm;