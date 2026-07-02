import {useState} from "react";
function DasarReact4() {
    const [input, setInput] =
        useState("");
    const [todos, setTodos] = useState(["Belajar React", "Mengerjakan Tugas", "Tidur",]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (input.trim() === "") return;

        setTodos([...todos, input]);
        setInput("");
    };

    const handleDelete = (index) => {
        const newTodos = todos.filter((_, i) => i !== index);
        setTodos(newTodos);
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Todo</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value="{input}"
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Masukkan todo"
                />
                <button type="submit">tambah</button>
            </form>

            <ul>
                {todos.map((todo, index) => (<li key={index}>{todo}
                    <button onClick={() => handleDelete(index)} style={{ marginLeft: "10px" }}>Hapus</button>
                </li>
                ))}
            </ul>
        </div>
    );
}

export default DasarReact4;
