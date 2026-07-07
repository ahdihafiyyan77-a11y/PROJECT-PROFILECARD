//Memasukkan komponen BookItem
import BookItem from "./BookItem";

//Membuat komponen BookList dan menerima data serta fungsi dari AppBook.jsx melalui props
function BookList({
    books,
    setBooks,
    setTitle,
    setAuthor,
    editingId,
    setEditingId,
}) {

    //Menampilkan tampilan (UI) komponen
    return (

        //Wadah yang menampung seluruh isi komponen
        <div>

            {/*Judul daftar buku*/}
            <h2>Daftar Buku</h2>

            {/*Menampilkan seluruh data buku menggunakan map()*/}
            {books.map((book) => (

                //Memanggil komponen BookItem untuk setiap data buku 
                <BookItem
                    key={book.id}
                    book={book}
                    books={books}
                    setBooks={setBooks}
                    setTitle={setTitle}
                    setAuthor={setAuthor}
                    editingId={editingId}
                    setEditingId={setEditingId}
                />

            ))}

        </div>
    );
}

//Mengekspor komponen Booklist agar dapat digunakan pada AppBook.jsx
export default BookList;
