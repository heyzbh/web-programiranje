import { Link } from "react-router";
import { kontakt } from "../data.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="okvir footer-kolone">
        <div>
          <h4>IPI Akademija</h4>
          <p>Internacionalna poslovno-informaciona akademija Tuzla</p>
        </div>
        <div>
          <h4>Kontakt</h4>
          <p>{kontakt.adresa}</p>
          <p>{kontakt.telefon}</p>
          <p>Radno vrijeme: {kontakt.radnoVrijeme}</p>
        </div>
        <div>
          <h4>Stranice</h4>
          <p><Link to="/">Početna</Link></p>
          <p><Link to="/nastava">Nastava</Link></p>
          <p><Link to="/kontakt">Kontakt</Link></p>
        </div>
      </div>
      <p className="copy">© {new Date().getFullYear()} IPI Akademija - Web programiranje, vježbe 9</p>
    </footer>
  );
}
