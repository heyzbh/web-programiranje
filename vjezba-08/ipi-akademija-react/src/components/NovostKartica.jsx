import { Link } from "react-router";

export default function NovostKartica({ id, naslov, slika, datum, kratko }) {
  return (
    <article className="novost">
      <img src={slika} alt={naslov} />
      <div className="novost-tekst">
        <small>{datum}</small>
        <h3>{naslov}</h3>
        <p>{kratko}</p>
        <Link to={"/novosti/" + id}>Pročitaj više →</Link>
      </div>
    </article>
  );
}
