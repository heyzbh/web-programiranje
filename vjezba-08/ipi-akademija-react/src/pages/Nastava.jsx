import { useEffect } from "react";
import Kalendar from "../components/Kalendar.jsx";
import { dokumenti } from "../data.js";

export default function Nastava() {
  useEffect(() => {
    document.title = "IPI Akademija - Nastava";
  }, []);

  return (
    <div className="okvir stranica dvije-kolone">
      <section>
        <h2>Dokumenti</h2>
        <ul className="dokumenti">
          {dokumenti.map((d) => (
            <li key={d.id}>
              📄{" "}
              <a href={d.link} target="_blank" rel="noreferrer">
                {d.naziv}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Kalendar nastave i ispita</h2>
        <Kalendar />
      </section>
    </div>
  );
}
