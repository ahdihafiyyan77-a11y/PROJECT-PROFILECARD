//Mmebuat komponen BookItem dan menerima data serta fungsi dari BookList melalui props
function BookItem({
    book,
    books,
    setBooks,
    setTitle,
    setAuthor,
    editingId,
    setEditingId,
}) {

    //Fungsi yang dijalankan saat tombol ditekan
    const handleDelete = () => {

        //Menghapus buku berdasarkan id menggunakan filter()
        const filteredBooks = books.filter(
            (item) => item.id !== book.id
        );

        //Menyimpan daftar buku yang sudah diperbarui 
        setBooks(filteredBooks);
    };

    //Fungsi yang dijalankan saat tobol edit ditekan
    const handleEdit = () => {

        //Mengiai input judul dengan data buku yang dipilih
        setTitle(book.title);

        //Mengisi input penulis dengan data buku yang dipilih
        setAuthor(book.author);

        //Menyimpan id buku yang sedang diedit
        setEditingId(book.id);
    };

    //Menampilkan tampilan (UI) komponen
    return (

        //Wadah yang menampung data satu buku
        <div>

            {/*Menampilkan judul buku*/}
            <p>judul : {book.title}</p>

            {/*Menampilkan nama penulis*/}
            <p>penulis : {book.author}</p>

            {/*Tombol untuk mengubah data buku*/}
            <button onClick={handleEdit}>Edit</button>

            {/*Tombol untuk menghapus data buku*/}
            <button onClick={handleDelete}>Hapus</button>

            <hr />

        </div>
    );
}

//Mengekspor komponen BookItem agar dapat digunakan pada BookList.jsx
export default BookItem;