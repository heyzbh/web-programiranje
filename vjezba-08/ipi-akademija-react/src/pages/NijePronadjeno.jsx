import { Link } from "react-router";

export default function NijePronadjeno() {
  return (
    <div className="okvir stranica nema">
      <h1>404</h1>
      <p>Ova stranica ne postoji.</p>
      <Link to="/" className="dugme">
        Idi na početnu
      </Link>
    </div>
  );
}
