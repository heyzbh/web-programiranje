import { useState } from "react";

export default function Brojac({ pocetno = 0 }) {
  const [broj, setBroj] = useState(pocetno);
  const [korak, setKorak] = useState(1);

  return (
    <div>
      <p className="veliki-broj">{broj}</p>

      <button onClick={() => setBroj(broj - korak)}>- {korak}</button>
      <button onClick={() => setBroj(0)}>Reset</button>
      <button onClick={() => setBroj(broj + korak)}>+ {korak}</button>

      <p>
        Korak:{" "}
        <select value={korak} onChange={(e) => setKorak(Number(e.target.value))}>
          <option value={1}>1</option>
          <option value={5}>5</option>
          <option value={10}>10</option>
        </select>
      </p>

      {broj < 0 && <p className="upozorenje">Broj je negativan!</p>}
    </div>
  );
}
