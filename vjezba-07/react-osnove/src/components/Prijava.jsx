import { useState } from "react";

export default function Prijava() {
  const [prijavljen, setPrijavljen] = useState(false);
  const [poruke, setPoruke] = useState(0);

  return (
    <div>
      {prijavljen ? <p>Dobrodošli nazad! 🎉</p> : <p>Molimo prijavite se.</p>}

      <button onClick={() => setPrijavljen(!prijavljen)}>
        {prijavljen ? "Odjava" : "Prijava"}
      </button>

      {prijavljen && (
        <div>
          <button onClick={() => setPoruke(poruke + 1)}>Nova poruka</button>
          <button onClick={() => setPoruke(0)}>Pročitaj sve</button>
          {poruke > 0 && <p>📬 Imate {poruke} novih poruka</p>}
        </div>
      )}
    </div>
  );
}
