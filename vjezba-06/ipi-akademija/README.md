# IPI Akademija - web stranica

Stranica IPI Akademije koju radimo kroz semestar na predmetu Web programiranje.
Krenuli smo od jednostavnih HTML stranica (vježba 1 i 2), dodali strukturirane elemente i CSS (vježba 3),
kontakt formu (auditorne 6) i na kraju Student Fun Zone sa igrama i alatima (laboratorijske vježbe 7).

## Pokretanje

Ne treba ništa instalirati, samo otvoriti `index.html` u browseru.

Za Bingo PDF i Whiteboard PDF treba internet jer se biblioteke (html2pdf i jsPDF) učitavaju sa CDN-a.
Isto važi za snimanje Kanban ploče kao PNG (html2canvas).

Može se pokrenuti i preko XAMPP-a: folder kopirati u `C:\xampp\htdocs\` i otvoriti
`http://localhost/ipi-akademija/index.html`.

## Struktura

```
ipi-akademija/
├── index.html            O kursevima (početna)
├── popis.html            Popis kurseva
├── raspored.html         Raspored kurseva
├── studentfunzone.html   Student Fun Zone
├── kontakt.html          Kontakt + kontakt forma
├── css/stil.css          stil za cijeli sajt
├── slike/                logo i slike
├── favicon.ico
├── bingo/                Bingo (preuzimanje kao PDF)
├── kviz/                 Kviz (provjera odgovora)
├── whiteboard/           Interaktivni Whiteboard
├── visionboard/          Vision Board
└── kanban/               Kanban ploča
```

Svaka igra/alat ima svoj folder sa svojim `index.html`, `style.css` i `javascript.js`
(kod Kanbana `index1.html`, `style1.css` i `javascript1.js` kako je bilo u postavci).
Sve stranice koriste isti `css/stil.css` za zaglavlje, meni i footer.

## Šta sam promijenio u odnosu na rješenje sa Moodle-a

- nova boja sajta (plava i žuta kao logo umjesto crvene)
- traka na vrhu sa telefonom, mailom i adresom
- meni je ispod loga, ostaje zalijepljen na vrhu kad se skrola (`position: sticky`)
- **Student Fun Zone** ima padajući podmeni (Bingo, Kviz, Whiteboard, Vision Board, Kanban)
- sadržaj je u bijeloj kartici sa zaobljenim ivicama
- na mobitelu se meni slaže jedan ispod drugog (`@media`)

## Funkcije

### Kontakt forma
Polja: ime i prezime, e-mail, telefon, kurs (select), kako ste čuli za nas (radio), poruka i checkbox za saglasnost.
Obavezna polja imaju `required` pa browser sam ne da poslati praznu formu.
Pošto nemamo server, JavaScript samo ispiše poruku zahvale i očisti formu.

### Bingo
Tabela 5x5. Klik na polje ga označi zeleno (kad skupiš potpis).
Dugme **Preuzmi kao PDF** snimi tabelu u PDF pomoću `html2pdf.js`. Dugme se ne vidi u PDF-u (`data-html2canvas-ignore`).

### Kviz
5 pitanja, radio i checkbox. **Provjeri odgovore** izračuna bodove i oboji pitanja zeleno/crveno.
**Pokušaj ponovno** očisti odgovore, rezultat i boje.

### Interaktivni Whiteboard
- crtanje mišem ili prstom po `<canvas>` elementu
- izbor boje (color picker + 6 gotovih boja)
- veličina četke 1-30
- izbor pozadine (bijela, školska ploča, papir, IPI plava)
- **Briši/Piši** prebacuje između gumice i olovke
- **Čista ploča**, **Snimi PNG** (`toDataURL`) i **Snimi PDF** (jsPDF)
- kursor je marker (`marker.png`)

### Vision Board
- dodavanje Post It papirića (random boja i malo nakrivljeni), slika i citata
- sve se može pomjerati mišem (drag), a papirići i citati se mogu uređivati
- pin 📌 se pojavi na hover i briše stavku
- **Snimi** sprema ploču u `localStorage`, pa ostane i kad se stranica osvježi
- **Očisti ploču** briše sve (uz potvrdu)

Ispravio sam grešku iz datog `javascript.js`: kad se ploča učita iz `localStorage`, svaka stavka je dobijala dva pina.

### Kanban ploča
- tri kolone: To Do, In Progress, Done (svaka ima svoju boju)
- **Dodaj zadatak** otvara modal, može se dodati i tipkom Enter
- zadaci se prevlače između kolona (drag & drop)
- ✕ na zadatku ga briše
- pored naslova kolone piše broj zadataka
- ploča se sama pamti u `localStorage`
- **Snimi kao PNG** slika samo ploču (ne cijelu stranicu)
- **Očisti ploču** pita za potvrdu u modalu

## Korišteno

HTML5, CSS3, JavaScript, html2pdf.js, jsPDF, html2canvas, localStorage

---
Web programiranje 2026 - IPI Akademija Tuzla
