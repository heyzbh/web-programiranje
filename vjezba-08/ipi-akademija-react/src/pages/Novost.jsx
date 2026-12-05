import { useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { novosti } from "../data.js";

export default function Novost() {
  const { id } = useParams();
  const navigate = useNavigate();

  // id iz URL-a je string, a u data.js je broj
  const novost = novosti.find((n) => n.id === Number(id));

  useEffect(() => {
    if (novost) document.title = novost.naslov;
  }, [novost]);

  if (!novost) {
    return (
      <div className="okvir stranica">
        <h2>Novost ne postoji</h2>
        <button className="dugme" onClick={() => navigate("/")}>
          ← Nazad na početnu
        </button>
      </div>
    );
  }

  return (
    <div className="okvir stranica novost-detalji">
      <button className="dugme dugme-sivo" onClick={() => navigate(-1)}>
        ← Nazad
      </button>
      <h2>{novost.naslov}</h2>
      <small>Objavljeno: {novost.datum}</small>
      <img src={novost.slika} alt={novost.naslov} />
      <p>{novost.tekst}</p>
    </div>
  );
}
