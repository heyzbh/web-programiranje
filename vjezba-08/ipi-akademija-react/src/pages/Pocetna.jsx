import { useEffect } from "react";
import NovostKartica from "../components/NovostKartica.jsx";
import { novosti, korisniLinkovi } from "../data.js";

export default function Pocetna() {
  useEffect(() => {
    document.title = "IPI Akademija - Početna";
  }, []);

  return (
    <>
      <section className="hero">
        <div className="okvir hero-unutra">
          <div>
            <h1>Internacionalna poslovno-informaciona akademija Tuzla</h1>
            <p>Visoka škola za savremeno poslovanje, informacione tehnologije i tržišne komunikacije.</p>
          </div>
          <img src="/images/hero.png" alt="Studenti IPI Akademije" />
        </div>
      </section>

      <div className="okvir pocetna">
        <section>
          <h2>Novosti</h2>
          <div className="novosti">
            {novosti.map((n) => (
              <NovostKartica
                key={n.id}
                id={n.id}
                naslov={n.naslov}
                slika={n.slika}
                datum={n.datum}
                kratko={n.kratko}
              />
            ))}
          </div>
        </section>

        <aside className="linkovi">
          <h2>Korisni linkovi</h2>
          <ul>
            {korisniLinkovi.map((l) => (
              <li key={l.link}>
                <a href={l.link} target="_blank" rel="noreferrer">
                  {l.naziv}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}
