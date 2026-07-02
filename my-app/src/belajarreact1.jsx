import React, { useState } from "react";

export default function App() {
  return (
    <div>
      <h1 style={{ color: "blue" }}>Belajar React Di Inilah</h1>
      <UserList name="Ahdi" />
    </div>
  );
}

function UserList({ name }) {
  const [users, setUsers] = useState(["Budi", "Andi", "Siti"]);
  const [show, setShow] = useState(true);

  const addUser = () => {
    setUsers([...users, "User Baru"]);
  };

  const toggleShow = () => {
    setShow(!show);
  };

  return (
    <div style={{ border: "1px solid black", padding: "10px" }}>
      <p>Halo, {name}</p>

      <button onClick={addUser}>Tambah User</button>
      <button onClick={toggleShow}>Show/Hide</button>

      {show ? (
        <ul>
          {users.map((user, index) => (
            <li key={index}>{user}</li>
          ))}
        </ul>
      ) : (
        <p>Data disembunyikan</p>
      )}
    </div>
  );
}