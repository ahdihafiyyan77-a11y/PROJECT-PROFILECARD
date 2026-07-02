import {useState} from "react"

function DasarReact2() {
    const [count, setCount] =
        useState(0);

    const tambah = () => {
        setCount(count + 1);
    };

    const kurang = () => {
        if (count > 0) {
            setCount(count - 1);
        }
    };

    const reset = () => {
        setCount(0);
    };

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>{count}</h1>

            <button onClick={tambah}>+</button>
            <button onClick={kurang} style={{ margin: "0 10px" }}>-</button>
            <button onClick={reset}>Reset</button>
        </div>
    );
}

export default DasarReact2;