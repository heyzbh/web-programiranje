import { Link } from "react-router";

export default function Banner() {
  return (
    <section className="banner">
      <div className="okvir">
        <h2>Odluči se za kvalitet - upiši IPI Akademiju!</h2>
        <p>Imaš pitanja o upisu? Javi nam se, rado ćemo pomoći.</p>
        <Link to="/kontakt" className="dugme dugme-zuto">
          Kontaktiraj nas
        </Link>
      </div>
    </section>
  );
}
