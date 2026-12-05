import { useState } from "react";

const prazno = { ime: "", email: "", tema: "Upis", poruka: "" };

export default function KontaktForma() {
  const [podaci, setPodaci] = useState(prazno);
  const [greska, setGreska] = useState("");
  const [poslano, setPoslano] = useState(false);

  // jedna funkcija za sva polja, name inputa = ime polja u objektu
  function promjena(e) {
    setPodaci({ ...podaci, [e.target.name]: e.target.value });
  }

  function posalji(e) {
    e.preventDefault();

    if (podaci.ime.trim() === "" || podaci.poruka.trim() === "") {
      setGreska("Ime i poruka su obavezni.");
      return;
    }
    if (!podaci.email.includes("@")) {
      setGreska("E-mail nije ispravan.");
      return;
    }

    setGreska("");
    setPoslano(true);
  }

  if (poslano) {
    return (
      <div className="forma-hvala">
        <p>✅ Hvala {podaci.ime}! Poruka na temu "{podaci.tema}" je poslana.</p>
        <button
          className="dugme"
          onClick={() => {
            setPodaci(prazno);
            setPoslano(false);
          }}
        >
          Pošalji novu poruku
        </button>
      </div>
    );
  }

  return (
    <form className="forma" onSubmit={posalji}>
      <label>
        Ime i prezime
        <input name="ime" value={podaci.ime} onChange={promjena} />
      </label>

      <label>
        E-mail
        <input name="email" type="email" value={podaci.email} onChange={promjena} />
      </label>

      <label>
        Tema
        <select name="tema" value={podaci.tema} onChange={promjena}>
          <option>Upis</option>
          <option>Nastava</option>
          <option>Studentska služba</option>
          <option>Ostalo</option>
        </select>
      </label>

      <label>
        Poruka
        <textarea name="poruka" rows="5" maxLength={500} value={podaci.poruka} onChange={promjena} />
      </label>

      <small>{podaci.poruka.length} / 500 znakova</small>

      {greska && <p className="greska">{greska}</p>}

      <button type="submit" className="dugme">
        Pošalji
      </button>
    </form>
  );
}
