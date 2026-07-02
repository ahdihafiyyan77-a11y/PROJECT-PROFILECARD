import {useState} from "react";

function App() {
    const [email, setEmail] =
    useState("");
    const [password,setPassword] =
    useState("");
    const [message,setMessage] =
    useState("");

    const handleLogin = (e) => {
    e.preventDefault();
    setMessage(Selamat ,{email});
    };

    return(
    <div style={{padding:"20px"}}>
     <h2>Login</h2>
    
    <form onSubmit={handleLogin}>
    <div>
    <label>Email</label>
    <br />
    <input
    type="email"
    placeholder="Masukkan email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    />   
    </div>

    <br />

    
    </form>
    </div>
    )    
}