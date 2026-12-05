import { useState } from "react";
import { Link, NavLink } from "react-router";

export default function Navbar() {
  const [otvoren, setOtvoren] = useState(false);

  // kad se klikne link, zatvori meni na mobitelu
  function zatvori() {
    setOtvoren(false);
  }

  return (
    <header className="navbar">
      <div className="okvir navbar-unutra">
        <Link to="/" onClick={zatvori}>
          <img src="/images/logo.png" alt="IPI Akademija" className="logo" />
        </Link>

        <button className="hamburger" onClick={() => setOtvoren(!otvoren)}>
          {otvoren ? "✕" : "☰"}
        </button>

        <nav className={otvoren ? "meni otvoren" : "meni"}>
          <NavLink to="/" end onClick={zatvori}>
            Početna
          </NavLink>
          <NavLink to="/nastava" onClick={zatvori}>
            Nastava
          </NavLink>
          <NavLink to="/kontakt" onClick={zatvori}>
            Kontakt
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
