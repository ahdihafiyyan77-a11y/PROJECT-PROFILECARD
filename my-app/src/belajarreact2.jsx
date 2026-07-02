import React, { useState } from "react";

export default function App() {
  return (
    <div>
      <h1 style={{ color: "blue" }}>Belajar React Dasar (CRUD)</h1>
      <UserList name="Ahdi" />
    </div>
  );
}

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
    <div style={{ border: "1px solid black", padding: "10px" }}>
      <p>Halo, {name}</p>

      <input
        type="text"
        placeholder="Masukkan nama..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={addUser}>Tambah</button>
      <button onClick={toggleShow}>Show/Hide</button>

      {show ? (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              {user.nama}
              <button onClick={() => deleteUser(user.id)}>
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