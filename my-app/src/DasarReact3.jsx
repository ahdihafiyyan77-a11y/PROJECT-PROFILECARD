function DasarReact3() {
    const fruits = [
        "Apel",
        "Pisang",
        "Mangga",
        "Anggur"
    ];

    const emoji = {
        Apel: "🍎",
        Pisang: "🍌 ",
        Mangga: "🥭",
        Anggur: "🍇 "
    };

    return (
        <div>
            <h2>DaftarBuah</h2>

            {fruits.map((fruit, index) => (<p key={index}>{emoji[fruit]}{fruit}</p>))}
        </div>
    );
}

export default DasarReact3;