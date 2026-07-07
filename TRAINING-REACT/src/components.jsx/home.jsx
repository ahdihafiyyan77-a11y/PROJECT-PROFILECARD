import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Home</h1>

      <button onClick={() => navigate("/belajar")}>Belajar</button>
      <button onClick={() => navigate("/nama")}>List</button>
    </div>
  );
}