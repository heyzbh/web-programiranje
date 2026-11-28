import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Kartica from "./components/Kartica.jsx";
import Brojac from "./components/Brojac.jsx";
import Pozdrav from "./components/Pozdrav.jsx";
import StudentKartica from "./components/StudentKartica.jsx";
import Predmeti from "./components/Predmeti.jsx";
import Prijava from "./components/Prijava.jsx";
import Profil from "./components/Profil.jsx";

const studenti = [
  { id: 1, ime: "Amra", prezime: "Hasić", godina: 2, prosjek: 8.4 },
  { id: 2, ime: "Kenan", prezime: "Mehić", godina: 3, prosjek: 9.1 },
  { id: 3, ime: "Lejla", prezime: "Osmanović", godina: 1, prosjek: 7.6 },
  { id: 4, ime: "Tarik", prezime: "Begić", godina: 2, prosjek: 6.9 },
];

export default function App() {
  const odlikasi = studenti.filter((s) => s.prosjek >= 8);

  return (
    <>
      <Header />

      <main className="sadrzaj">
        <Kartica naslov="1. Brojač (useState)">
          <Brojac pocetno={0} />
        </Kartica>

        <Kartica naslov="2. Kontrolisani input">
          <Pozdrav />
        </Kartica>

        <Kartica naslov="3. Studenti (props i liste)">
          <div className="studenti">
            {studenti.map((s) => (
              <StudentKartica
                key={s.id}
                ime={s.ime}
                prezime={s.prezime}
                godina={s.godina}
                prosjek={s.prosjek}
              />
            ))}
          </div>
          <p>
            Odlikaša (prosjek 8 i više): <b>{odlikasi.length}</b> -{" "}
            {odlikasi.map((s) => s.ime).join(", ")}
          </p>
        </Kartica>

        <Kartica naslov="4. Moji predmeti (niz u state-u)">
          <Predmeti />
        </Kartica>

        <Kartica naslov="5. Profil (objekat u state-u)">
          <Profil />
        </Kartica>

        <Kartica naslov="6. Prijava (uslovno renderovanje)">
          <Prijava />
        </Kartica>
      </main>

      <Footer />
    </>
  );
}
