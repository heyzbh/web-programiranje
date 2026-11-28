import { useState } from "react";

export default function Profil() {
  const [student, setStudent] = useState({
    ime: "Amar",
    smjer: "Informatika",
    godina: 2,
  });

  return (
    <div>
      <p>
        <b>{student.ime}</b>, {student.smjer}, {student.godina}. godina
      </p>

      <input
        value={student.ime}
        onChange={(e) => setStudent({ ...student, ime: e.target.value })}
      />
      <select
        value={student.smjer}
        onChange={(e) => setStudent({ ...student, smjer: e.target.value })}
      >
        <option>Informatika</option>
        <option>Ekonomija</option>
        <option>Komunikologija</option>
      </select>
      <button
        onClick={() => setStudent({ ...student, godina: student.godina + 1 })}
      >
        Sljedeća godina
      </button>
    </div>
  );
}
