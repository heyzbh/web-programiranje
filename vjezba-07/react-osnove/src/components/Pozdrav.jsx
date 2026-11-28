import { useState } from "react";

export default function Pozdrav() {
  const [ime, setIme] = useState("");

  return (
    <div>
      <input
        value={ime}
        onChange={(e) => setIme(e.target.value)}
        placeholder="Upiši svoje ime"
      />
      <button onClick={() => setIme("")}>Očisti</button>

      <p>Zdravo, {ime || "nepoznati"}! 👋</p>
      <p>Broj slova: {ime.length}</p>
    </div>
  );
}
