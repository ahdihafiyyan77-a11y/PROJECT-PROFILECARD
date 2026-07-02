import react, { useState } from "react";

// 🔵 Header Component
function Header() {
  return (
    <header style={{ backgroundColor: "#4F46E5", color: "white", padding: "15px", textAlign: "center" }}>
      <h1>Belajar React CRUD</h1>
    </header>
  );
}

// ⚪ Content Component (UserList kamu)
function Content() {
  return (
    <main style={{ padding: "20px" }}>
      <UserList name="Ahdi Hafiyyan" />
    </main>
  );
}

// ⚫ Footer Component
function Footer() {
  return (
    <footer style={{ backgroundColor: "#E5E7EB", padding: "10px", textAlign: "center" }}>
      <p>© 2026 Ahdi Hafiyyan</p>
    </footer>
  );
}

// 🔥 Komponen utama (App)
export default function App() {
  return (
    <div>
      {/* <Header /> */}
      <Content />
      <Footer />
    </div>
  );
}

// 🧠 Komponen CRUD (punyamu)
function UserList({ name }) {
  const [users, setUsers] = useState([
    { id: 1, nama: "Budi" },
    { id: 2, nama: "Andi" },
    { id: 3, nama: "Siti" }
  ]);

  const [show, setShow] = useState(true);
  const [input, setInput] = useState("");

  const addUser = () => {
    if (input.trim() === "") return;

    const newUser = {
      id: Date.now(),
      nama: input
    };

    setUsers([...users, newUser]);
    setInput("");
  };

  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  const toggleShow = () => {
    setShow(!show);
  };

  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "20px",
      borderRadius: "10px",
      maxWidth: "400px",
      margin: "auto",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    }}>
      <h3>Halo, {name}</h3>

      <input
        type="text"
        placeholder="Masukkan nama..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ padding: "8px", width: "70%", marginRight: "5px" }}
      />

      <button onClick={addUser}>Tambah</button>
      <button onClick={toggleShow} style={{ marginLeft: "5px" }}>
        Show/Hide
      </button>

      {show ? (
        <ul style={{ marginTop: "15px" }}>
          {users.map((user) => (
            <li key={user.id} style={{ marginBottom: "5px" }}>
              {user.nama}
              <button
                onClick={() => deleteUser(user.id)}
                style={{ marginLeft: "10px", color: "red" }}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>Data disembunyikan</p>
      )}
    </div>
  );
}