import { useState } from "react";

export default function Predmeti() {
  const [predmeti, setPredmeti] = useState([
    { id: 1, naziv: "Web programiranje", polozen: false },
    { id: 2, naziv: "Baze podataka", polozen: true },
    { id: 3, naziv: "OOP", polozen: false },
  ]);
  const [novi, setNovi] = useState("");

  function dodaj() {
    if (novi.trim() === "") return;
    // uvijek novi niz, ne push!
    setPredmeti([...predmeti, { id: Date.now(), naziv: novi, polozen: false }]);
    setNovi("");
  }

  function obrisi(id) {
    setPredmeti(predmeti.filter((p) => p.id !== id));
  }

  function promijeni(id) {
    setPredmeti(
      predmeti.map((p) => (p.id === id ? { ...p, polozen: !p.polozen } : p))
    );
  }

  const polozeno = predmeti.filter((p) => p.polozen).length;

  return (
    <div>
      <input
        value={novi}
        onChange={(e) => setNovi(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && dodaj()}
        placeholder="Novi predmet"
      />
      <button onClick={dodaj}>Dodaj</button>

      {predmeti.length === 0 ? (
        <p>Nema predmeta. Dodaj neki!</p>
      ) : (
        <ul className="predmeti">
          {predmeti.map((p) => (
            <li key={p.id} className={p.polozen ? "polozen" : ""}>
              <label>
                <input
                  type="checkbox"
                  checked={p.polozen}
                  onChange={() => promijeni(p.id)}
                />
                {p.naziv}
              </label>
              <button className="mali" onClick={() => obrisi(p.id)}>
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      <p>
        Položeno {polozeno} od {predmeti.length}
      </p>
    </div>
  );
}
