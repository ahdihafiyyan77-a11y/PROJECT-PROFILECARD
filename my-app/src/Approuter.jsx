import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./home";
import Belajar from "./belajar";
import DaftarNama from "./daftar";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/belajar" element={<Belajar />} />
        <Route path="/nama" element={<DaftarNama />} />
      </Routes>
    </BrowserRouter>
  );
}