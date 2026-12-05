import { useEffect } from "react";
import KontaktForma from "../components/KontaktForma.jsx";
import { kontakt, osobe } from "../data.js";

export default function Kontakt() {
  useEffect(() => {
    document.title = "IPI Akademija - Kontakt";
  }, []);

  return (
    <div className="okvir stranica">
      <div className="dvije-kolone">
        <section>
          <h2>Kontakt</h2>
          <p>📍 {kontakt.adresa}</p>
          <p>
            📞 <a href={"tel:" + kontakt.telefon.replaceAll(" ", "")}>{kontakt.telefon}</a>
          </p>
          <p>
            ✉ <a href={"mailto:" + kontakt.email}>{kontakt.email}</a>
          </p>
          <p>🕗 Radno vrijeme: {kontakt.radnoVrijeme}</p>

          <h3>Kontakt osobe</h3>
          {osobe.map((o) => (
            <div key={o.id} className="osoba">
              <b>{o.uloga}</b>
              <br />
              {o.ime}
              <br />
              <a href={"mailto:" + o.email}>{o.email}</a>
            </div>
          ))}
        </section>

        <section>
          <h2>Pišite nam</h2>
          <KontaktForma />
        </section>
      </div>

      <iframe
        className="mapa"
        title="Mapa IPI Akademije"
        src="https://maps.google.com/maps?q=Kulina%20bana%202%20Tuzla&z=16&output=embed"
        loading="lazy"
      ></iframe>
    </div>
  );
}
