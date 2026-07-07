//Memasukkan useState dari React agar dapat digunakan
import { useState } from "react";

//Memasukkan komponen BookForm
import BookForm from "./BookForm";

//Memasukkan komponen BookList
import BookList from "./BookList";

//Membuat komponen utama App
function AppBook() {

    //State yang menyimpan daftar buku
    const [books, setBooks] = useState([{
        id: 1,
        title: "React Dasar",
        author: "Andi",
    },
    {
        id: 2,
        title: "belajar JavaScript",
        author: "Budi",
    },
    ]);

    //State untuk menyimpan input judul buku
    const [title, setTitle] = useState("");

    //State untuk menyimpan input penulis
    const [author, setAuthor] = useState("");

    //State untuk mengetahui apakah sedang mengedit data 
    const [editingId, setEditingId] = useState(null);

    //Menampilkan tampilan (UI) komponen
    return (

        //Wadah utama seluruh isi aplikasi
        <div>

            {/*Judul Aplikasi*/}
            <h1>Daftar Buku</h1>

            {/*Menampilkan komponen form*/}
            <BookForm
                title={title}
                author={author}
                setTitle={setTitle}
                setAuthor={setAuthor}
                books={books}
                setBooks={setBooks}
                editingId={editingId}
                setEditingId={setEditingId}
            />

            <hr />

            {/*Menampilkan komponen daftar buku*/}
            <BookList
                books={books}
                setBooks={setBooks}
                setTitle={setTitle}
                setAuthor={setAuthor}
                editingId={editingId}
                setEditingId={setEditingId}
            />
        </div>
    );
}

//Mengekspor komponen App agar dapat digunakan oleh file lain 
export default AppBook;