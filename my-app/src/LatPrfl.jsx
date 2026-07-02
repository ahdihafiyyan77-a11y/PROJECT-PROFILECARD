function LatPrfl({ nama, umur, pekerjaan }) {
  return (
    <div
      style={{
        border: "1px solid black",
        padding: "15px",
        width: "250px",
        borderRadius: "10px",
      }}
    >
      <h3>Profile Card</h3>

      <p><strong>Nama:</strong> {nama}</p>
      <p><strong>Umur:</strong> {umur}</p>
      <p><strong>Pekerjaan:</strong> {pekerjaan}</p>
    </div>
  );
}

export default LatPrfl;