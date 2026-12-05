import { kontakt, drustveneMreze } from "../data.js";

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="okvir topbar-unutra">
        <span>
          📞 {kontakt.telefon} &nbsp; ✉ {kontakt.email}
        </span>
        <span>
          {drustveneMreze.map((m) => (
            <a key={m.naziv} href={m.link} target="_blank" rel="noreferrer">
              {m.naziv}
            </a>
          ))}
        </span>
      </div>
    </div>
  );
}
