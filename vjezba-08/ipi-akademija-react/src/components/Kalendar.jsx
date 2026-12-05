import { useState } from "react";
import { periodi } from "../data.js";

const mjeseci = [
  "Januar", "Februar", "Mart", "April", "Maj", "Juni",
  "Juli", "August", "Septembar", "Oktobar", "Novembar", "Decembar",
];
const dani = ["Pon", "Uto", "Sri", "Čet", "Pet", "Sub", "Ned"];

// 5 -> "05"
function dvaBroja(n) {
  return n < 10 ? "0" + n : "" + n;
}

export default function Kalendar() {
  const danas = new Date();
  const [godina, setGodina] = useState(danas.getFullYear());
  const [mjesec, setMjesec] = useState(danas.getMonth()); // 0 = januar

  function prethodni() {
    if (mjesec === 0) {
      setMjesec(11);
      setGodina(godina - 1);
    } else {
      setMjesec(mjesec - 1);
    }
  }

  function sljedeci() {
    if (mjesec === 11) {
      setMjesec(0);
      setGodina(godina + 1);
    } else {
      setMjesec(mjesec + 1);
    }
  }

  const brojDana = new Date(godina, mjesec + 1, 0).getDate();
  // getDay vraca 0 za nedjelju, a mi pocinjemo od ponedjeljka
  let prviDan = new Date(godina, mjesec, 1).getDay() - 1;
  if (prviDan === -1) prviDan = 6;

  const polja = [];
  for (let i = 0; i < prviDan; i++) {
    polja.push(<div key={"prazno" + i} className="dan prazan"></div>);
  }

  for (let d = 1; d <= brojDana; d++) {
    const datum = godina + "-" + dvaBroja(mjesec + 1) + "-" + dvaBroja(d);
    const period = periodi.find((p) => datum >= p.od && datum <= p.do);
    const jeDanas =
      d === danas.getDate() &&
      mjesec === danas.getMonth() &&
      godina === danas.getFullYear();

    polja.push(
      <div
        key={datum}
        className={jeDanas ? "dan danas" : "dan"}
        style={{ background: period ? period.boja : "white" }}
        title={period ? period.naziv : ""}
      >
        {d}
      </div>
    );
  }

  // legenda bez duplikata
  const legenda = [];
  periodi.forEach((p) => {
    if (!legenda.find((l) => l.naziv === p.naziv)) legenda.push(p);
  });

  return (
    <div className="kalendar">
      <div className="kalendar-vrh">
        <button onClick={prethodni}>‹</button>
        <h3>
          {mjeseci[mjesec]} {godina}
        </h3>
        <button onClick={sljedeci}>›</button>
      </div>

      <div className="kalendar-mreza">
        {dani.map((d) => (
          <div key={d} className="dan-naziv">
            {d}
          </div>
        ))}
        {polja}
      </div>

      <div className="legenda">
        {legenda.map((l) => (
          <span key={l.naziv}>
            <i style={{ background: l.boja }}></i> {l.naziv}
          </span>
        ))}
      </div>
    </div>
  );
}
