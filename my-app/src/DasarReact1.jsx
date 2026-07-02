import "./DasarReact1.css";

function ProfileCard(props) {
  return (
    <div className="card">
      <div className="icon">👤</div>
      <p><strong>Nama :</strong> {props.nama}</p>
      <p><strong>Umur :</strong> {props.umur}</p>
      <p><strong>Pekerjaan :</strong> {props.pekerjaan}</p>
    </div>
  );
}

export default ProfileCard;
