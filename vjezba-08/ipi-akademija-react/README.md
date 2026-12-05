# IPI Akademija - React verzija

Vježbe 9 iz Web programiranja. Sajt IPI Akademije napravljen u Reactu (Vite + React Router).
Ima 3 glavne stranice: **Početna**, **Nastava** i **Kontakt**, plus stranicu za svaku novost.

## Pokretanje

```
npm install
npm run dev
```

Otvoriti http://localhost:5173

Build za objavu:

```
npm run build
npm run preview
```

Folder `dist/` se može prevući na Netlify. Fajl `public/_redirects` je tu da refresh na npr. `/kontakt` ne da 404.

## Struktura

```
src/
├── main.jsx            BrowserRouter
├── App.jsx             rute i dijelovi koji su na svakoj stranici
├── data.js             svi podaci (novosti, dokumenti, kalendar, kontakt)
├── index.css           stilovi
├── components/
│   ├── TopBar.jsx      telefon, mail, društvene mreže
│   ├── Navbar.jsx      logo + meni (NavLink), hamburger na mobitelu
│   ├── NovostKartica.jsx
│   ├── Kalendar.jsx    kalendar nastave i ispita
│   ├── KontaktForma.jsx
│   ├── Banner.jsx
│   ├── Partneri.jsx
│   └── Footer.jsx
└── pages/
    ├── Pocetna.jsx
    ├── Novost.jsx      /novosti/:id
    ├── Nastava.jsx
    ├── Kontakt.jsx
    └── NijePronadjeno.jsx   404
```

## Šta je korišteno

- **komponente i props** - npr. `NovostKartica` dobija naslov, sliku, datum...
- **useState** - hamburger meni, mjesec u kalendaru, polja u formi
- **useEffect** - mijenja naslov taba za svaku stranicu
- **React Router** - `Routes`, `Route`, `Link`, `NavLink` (sa `end` za početnu), `useParams` i `useNavigate` na stranici novosti, ruta `*` za 404
- **liste** - `map()` sa `key` za novosti, dokumente, osobe, partnere
- **forma** - kontrolisana polja u jednom objektu, `preventDefault`, provjera da ime/mail/poruka nisu prazni
- **kalendar** - periodi su u `data.js` sa datumima `GGGG-MM-DD`, svaki dan se oboji bojom perioda u kojem je

Novosti su napravljene po uzoru na `ListaNovosti` sa Moodle-a (naslov, slika, tekst, id).
