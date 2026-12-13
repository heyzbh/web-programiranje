# IPI Akademija: Projekat 1

Stranica IPI Akademije Tuzla sa Student Fun Zone dijelom: Bingo, Kviz, Interaktivni Whiteboard,
Vision Board, Kanban ploča i nova stranica Akvarijum.

Projekat je nastavak sajta iz vježbe 6 (`vjezba-06/ipi-akademija`). Stranice iz laboratorijskih
vježbi 7 su prenesene u isti sajt i prilagođene zahtjevima projekta, a Akvarijum je nova stranica.

Izradio: Hazim Tulumović, [www.hazimtulumovic.com](https://www.hazimtulumovic.com)

## Pokretanje

Ne treba ništa instalirati. Dovoljno je otvoriti `index.html` u browseru.

- Za "Snimi kao PNG/PDF" treba internet, jer se html2canvas i jsPDF učitavaju sa CDN-a (kao na vježbama).
- Može i preko XAMPP-a: folder kopirati u `C:\xampp\htdocs\` i otvoriti
  `http://localhost/projekat-1/index.html`, ili preko Live Server ekstenzije u VS Code-u.

## Struktura

```
projekat-1/
├── index.html            O kursevima (jedina index stranica)
├── popis.html            Popis kurseva
├── raspored.html         Raspored kurseva
├── kontakt.html          Kontakt i kontakt forma
├── studentfunzone.html   Student Fun Zone
├── bingo.html            Bingo
├── kviz.html             Kviz
├── whiteboard.html       Interaktivni Whiteboard
├── visionboard.html      Vision Board
├── kanban.html           Kanban ploča
├── akvarijum.html        Akvarijum (nova stranica)
├── css/
│   ├── stil.css          stil za cijeli sajt (zaglavlje, meni, footer, dugmad, pop-up)
│   └── <stranica>.css    stil pojedine stranice
├── js/
│   ├── sajt.js           zajedničke funkcije: PNG, PDF, slanje mailom, povlačenje
│   └── <stranica>.js     kod pojedine stranice
├── slike/                logo, slike kurseva, marker za Whiteboard
└── favicon.ico
```

U odnosu na vježbu 6, igre više nisu u zasebnim folderima (`bingo/index.html`...), nego su
preimenovane (`bingo.html`...), jer projekat smije imati samo jedan `index.html`.

## Funkcije

### Cijeli sajt
- Isto zaglavlje, meni i footer na svih 11 stranica, pa se sve igre otvaraju unutar sajta.
- Meni "Student Fun Zone" ima padajući podmeni sa svih šest stranica. Otvara se mišem,
  a i tipkom Tab (`:focus-within`).
- Pozadina stranice je papir na kockice, a sadržaj je na bijeloj kartici.
- Hover u meniju je kao na stranici ipi-akademija.ba: pozadina linka samo malo potamni.
- Footer je na dnu stranice i kad je sadržaja malo (flexbox na `body`).
- Sa desne strane je jezičak "Izrada sajta": kad se pređe mišem preko njega, izleti kartica
  sa podacima o autoru (CSS `transform: translateX`).
- Na mobitelu se meni slaže jedan ispod drugog.

### Zajedničke funkcije (`js/sajt.js`)
- Snimi kao PNG / PDF: html2canvas napravi sliku ploče, a jsPDF od nje napravi PDF.
- Pošalji mailom: otvara pop-up sa poljem za e-mail i dugmadima "Pošalji" i "Poništi".
  Pop-up je napravljen po modalu "Dodaj zadatak" sa Kanban ploče (iste klase `.modal`,
  `.modal-content`, `.modal-buttons`). "Pošalji" otvara mail program preko `mailto:`, a
  u tekstu maila je sadržaj ploče (zadaci, papirići ili ribe).
- Escape zatvara svaki pop-up.
- Povlačenje: funkcija sa Vision Boarda iz Lab 7, prebačena na pointer evente da radi
  i prstom. Koriste je Vision Board i Akvarijum.

### Bingo i Kviz
- Isti su kao na vježbama. Bingo sada snima PDF preko zajedničke funkcije, umjesto preko
  html2pdf biblioteke.

### Interaktivni Whiteboard
- Kao u Lab 7: boje, četka, pozadine, gumica i čista ploča.
- Novo: "Snimi kao PDF" i "Pošalji mailom".

### Vision Board
- Kao u Lab 7: Post It papirići, citati, pin 📌 za brisanje, "Snimi" u `localStorage` i "Očisti ploču".
- Promijenjeno: slika se bira sa računara i smanji na širinu od 240 px (da stane u
  `localStorage`), a pluta je napravljena CSS-om. Slike iz foldera ne mogu ući u PDF kad se
  sajt otvori direktno sa diska, jer browser to blokira.
- Novo: "Snimi kao PDF" i "Pošalji mailom".

### Kanban ploča
- Kao u Lab 7: dodavanje zadatka u modalu, prevlačenje između kolona, brisanje, brojač,
  `localStorage` i "Očisti ploču" uz potvrdu.
- Novo: "Snimi kao PDF" i "Pošalji mailom".

### Akvarijum
- 7 vrsta riba i morskih životinja: delfin, napuhača, plava riba, tropska riba, ajkula,
  hobotnica i rak.
- 5 dekoracija: trava, biljka, školjka, sidro i dvorac. Na dnu je pijesak.
- Riba i dekoracija se biraju iz padajuće liste i dodaju dugmetom.
- Povlačenje mišem (ili prstom) i brisanje dugmetom x. Dekoracija padne na pijesak kad se pusti.
- Boja vode: color picker i četiri gotove boje.
- Ograničenje: najviše 15 riba, 10 dekoracija i 30 mrvica hrane, da se stranica ne uspori.
- Snimi kao PNG, Snimi kao PDF i Pošalji mailom.

Bonusi:
- Zone: svaka riba ima svoju zonu (površina, sredina, dno). Ako se povuče u drugu zonu,
  vrati se u svoju.
- Plivanje: `setInterval` svakih 50 ms pomjeri ribe lijevo-desno; kod stakla se okrenu.
- Hranjenje: "Nahrani ribe" baci hranu koja tone, a ribe plivaju prema njoj i pojedu je.
- localStorage: pamte se ribe, dekoracije, njihove pozicije i boja vode.

## Korištenje

1. Otvori `index.html` i u meniju izaberi Student Fun Zone.
2. U Akvarijumu izaberi ribu ili dekoraciju, klikni "Dodaj" i povuci je gdje želiš.
3. "Snimi kao PDF" preuzme PDF ploče, a "Pošalji mailom" traži e-mail primaoca.
4. Kanban i Akvarijum se pamte sami, a Vision Board se pamti dugmetom "Snimi".

## Izvori resursa

| Resurs | Izvor | Licenca |
|---|---|---|
| Ribe i dekoracije u Akvarijumu | Unicode emoji (prikazuje ih font operativnog sistema) | emoji su dozvoljeni u postavci projekta |
| Pijesak, voda, pluta, kockice | CSS | vlastito |
| html2canvas 1.4.1 | [html2canvas.hertzen.com](https://html2canvas.hertzen.com) | MIT |
| jsPDF 2.5.1 | [github.com/parallax/jsPDF](https://github.com/parallax/jsPDF) | MIT |
| Logo IPI, slike kurseva, `marker.png` | materijali sa vježbi (Moodle, Web programiranje) | za potrebe predmeta |
| Slika autora | vlastita | vlastito |

## Korišteno

HTML5, CSS3 (Flexbox, Grid, `transition`, `transform`), JavaScript (DOM, Pointer Events,
Drag and Drop, Canvas, FileReader, `setInterval`, `localStorage`), html2canvas, jsPDF.

---
Web programiranje 2026/2027, IPI Akademija Tuzla
