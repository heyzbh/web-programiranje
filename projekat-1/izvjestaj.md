# Web programiranje: Projekat 1

**IPI Akademija Tuzla, Student Fun Zone i Akvarijum**

Student: Hazim Tulumović
Akademska godina: 2026/2027
GitHub: [link na repozitorij]

---

## 1. Zadatak i šta je urađeno

Zadatak je bio proširiti stranicu IPI Akademije sa vježbi. Tri stranice iz laboratorijskih
vježbi 7 (Whiteboard, Vision Board, Kanban) trebalo je prilagoditi novim zahtjevima, napraviti
novu stranicu Akvarijum i sve uklopiti u Student Fun Zone, zajedno sa Bingom i Kvizom.

Urađeno je:

- svih šest stranica otvara se unutar sajta, sa istim zaglavljem, menijem i footerom, preko
  padajućeg podmenija "Student Fun Zone";
- postoji samo jedan `index.html`, a ostale stranice su preimenovane (`bingo.html`, `kanban.html`...);
- Whiteboard, Vision Board, Kanban i Akvarijum imaju "Snimi kao PDF" i "Pošalji mailom";
- Akvarijum ima 7 riba i životinja, 5 dekoracija, pijesak, povlačenje, brisanje, boju vode,
  te "Snimi kao PNG" i "Snimi kao PDF";
- urađeni su bonusi: zone, plivanje, hranjenje i `localStorage`.

Korišteni su samo HTML, CSS i JavaScript, uz html2canvas i jsPDF za izvoz.

> **[SCREENSHOT 1: početna stranica]**

## 2. Arhitektura

### 2.1 Polazna tačka

Krenuo sam od svog sajta iz vježbe 6 (`vjezba-06/ipi-akademija`), na kojem su već bili Bingo,
Kviz, Whiteboard, Vision Board i Kanban, svaki u svom folderu sa svojim `index.html`.
Pošto projekat smije imati samo jedan `index.html`, sve stranice sam stavio u glavni folder i
preimenovao ih, a CSS i JS fajlove premjestio u foldere `css/` i `js/`.

```
projekat-1/
├── index.html, popis.html, raspored.html, kontakt.html, studentfunzone.html
├── bingo.html, kviz.html, whiteboard.html, visionboard.html, kanban.html, akvarijum.html
├── css/stil.css + css/<stranica>.css
├── js/sajt.js + js/<stranica>.js
└── slike/
```

Svaka stranica učitava `stil.css` (zajednički izgled) i svoj CSS. Stranice sa pločama učitavaju
`sajt.js` (zajedničke funkcije) i svoj JS. Skripte imaju `defer`, pa se izvrše kad se HTML učita.

### 2.2 Zajednički kod u `sajt.js`

Funkcije koje trebaju na više stranica napisane su jednom:

| Funkcija | Šta radi | Gdje se koristi |
|---|---|---|
| `snimiPNG(element, ime)` | html2canvas napravi sliku elementa i preuzme je | Kanban, Akvarijum |
| `snimiPDF(element, ime)` | istu sliku stavi u PDF preko jsPDF-a | Bingo, Vision Board, Kanban, Akvarijum |
| `posaljiMailom(naslov, tekst)` | pop-up za e-mail, pa `mailto:` | Whiteboard, Vision Board, Kanban, Akvarijum |
| `pomjerljivo(el, kraj)` | povlačenje elementa mišem ili prstom | Vision Board, Akvarijum |

html2canvas i jsPDF se učitavaju sa CDN-a, kao na vježbama, pa za snimanje treba internet.

## 3. Izgled

Zadržao sam izgled svog sajta iz vježbe 6: tamnoplava gornja traka, logo, plavi meni i
sadržaj na bijeloj kartici. Promijenio sam:

- font: umjesto Verdane sistemski font (Segoe UI na Windowsu, San Francisco na Macu);
- pozadinu: papir na kockice, napravljen sa dva `linear-gradient`;
- meni: hover je kao na stranici ipi-akademija.ba, pozadina linka samo malo potamni;
- podmeni: dobio je Akvarijum, a otvara se i tipkom Tab (`:focus-within`);
- footer: uvijek je na dnu i ima podatke o autoru;
- karticu autora: jezičak sa desne strane, iz kojeg na hover izleti kartica
  (`transform: translateX(...)` i `transition`).

Nove stranice koriste iste boje kao ostatak sajta (`#1d4f91` i `#12345f`).

> **[SCREENSHOT 2: otvoren podmeni Student Fun Zone i kartica autora]**

## 4. Stranice iz Lab 7

### 4.1 Kanban

Kanban je ostao kao na vježbi: dodavanje zadatka kroz modal (i tipkom Enter), prevlačenje
između kolona (HTML5 Drag and Drop), brisanje sa x, brojač i pamćenje u `localStorage`.
Dodao sam "Snimi kao PDF" i "Pošalji mailom". Tekst maila je spisak zadataka po kolonama.

CSS za modal sam prebacio iz Kanbana u `stil.css`, jer ga sada koristi i pop-up za mail.

> **[SCREENSHOT 3: Kanban ploča i modal "Dodaj zadatak"]**

### 4.2 Whiteboard

Crtanje, boje, četka, pozadine, gumica, "Snimi PNG" i "Snimi PDF" su ostali isti kao na vježbi.
Whiteboard je već `<canvas>`, pa mu html2canvas ne treba. Dodao sam "Pošalji mailom".

> **[SCREENSHOT 4: Whiteboard sa crtežom]**

### 4.3 Vision Board

Papirići, citati, pin za brisanje, "Snimi" i "Očisti ploču" su ostali isti. Promijenio sam tri stvari:

1. Povlačenje je prebačeno u `sajt.js` i radi sa pointer eventima (`pointerdown`,
   `pointermove`, `pointerup`), pa radi i na mobitelu. Princip je isti kao na vježbi.
2. Slika se bira sa računara (`<input type="file">` i `FileReader`). Prije dodavanja se
   smanji kroz canvas na širinu od 240 px, da stane u `localStorage`.
3. Pluta je napravljena CSS-om (`radial-gradient`) umjesto slike `pluto.png` od 1,7 MB.

Razlog za 2. i 3.: kad se sajt otvori direktno sa diska (`file://`), browser ne dozvoljava
da se slika iz fajla prenese u canvas, pa PDF ne bi radio.

> **[SCREENSHOT 5: Vision Board sa papirićem, citatom i slikom]**

## 5. Akvarijum

### 5.1 Ribe i dekoracije

Ribe i dekoracije su emoji, što postavka projekta dozvoljava. U `akvarijum.js` su opisane u
dva objekta:

```js
const ribe = {
    delfin: { emoji: "🐬", ime: "Delfin", zona: "povrsina", brzina: 3 },
    hobotnica: { emoji: "🐙", ime: "Hobotnica", zona: "dno", brzina: 1 },
    ...
};
```

Riba i dekoracija se biraju iz `<select>` liste, a dugme "Dodaj" pozove `dodajRibu()` ili
`dodajDekoraciju()`. Funkcija `napravi()` pravi `<div>` sa emojijem i dugmetom x za brisanje.

> **[SCREENSHOT 6: Akvarijum sa ribama i dekoracijama]**

### 5.2 Povlačenje i zone

Za povlačenje se koristi ista funkcija kao na Vision Boardu. Kad se stavka pusti, poziva se
`pusti()`:

- dekoracija padne na pijesak (`top` = visina akvarijuma minus visina dekoracije);
- ako je riba puštena izvan svoje zone, dobije novu visinu unutar zone.

Zone su zadane u procentima visine akvarijuma (npr. sredina od 34 % do 48 %). Pomjeranje nazad
je glatko zbog `transition: top 0.8s` u CSS-u.

### 5.3 Plivanje i hranjenje

`setInterval(plivaj, 50)` svakih 50 ms pomjeri svaku ribu za njenu brzinu u pikselima.
Smjer je spremljen u `data-smjer` (1 ili -1). Kad riba dođe do stakla, smjer se okrene.
Emoji ribe gledaju ulijevo, pa riba koja pliva udesno dobije klasu `desno`
(`transform: scaleX(-1)`).

"Nahrani ribe" doda šest mrvica hrane na vrh akvarijuma. U svakom koraku hrana padne 2 px niže.
Dok ima hrane, ribe plivaju duplo brže prema prvoj mrvici. Kad je mrvica unutar ribe,
riba je pojede (`mrvica.remove()`). Hrana koju niko ne pojede nestane nakon 12 sekundi.

Da neko ne bi dodao stotine riba i usporio stranicu (svaka riba se pomjera 20 puta u sekundi),
postoje ograničenja: najviše 15 riba, 10 dekoracija i 30 mrvica hrane (`MAX_RIBA`,
`MAX_DEKORACIJA`, `MAX_HRANE`). Kad je akvarijum pun, `alert` to javi.

> **[SCREENSHOT 7: hranjenje riba]**

### 5.4 Boja vode i pamćenje

Boja vode se bira color pickerom ili jednim od četiri gotova kružića (kao boje na Whiteboardu).
Preko boje ide prozirni gradijent, pa je voda svjetlija pri vrhu i tamnija pri dnu.

Akvarijum se pamti u `localStorage` kao na Kanbanu: poslije svake promjene se snimi niz
`{ tip, vrsta, left, top, smjer }` i boja vode. Pošto ribe stalno plivaju, akvarijum se
snimi i kad se stranica zatvara (`beforeunload`).

## 6. Snimanje i slanje mailom

- **PNG**: html2canvas "fotografiše" element (`scale: 2` za oštriju sliku), a `toDataURL`
  i link sa `download` atributom ga preuzmu.
- **PDF**: kao na Whiteboardu iz Lab 7, stranica PDF-a je iste veličine kao slika. Slika se
  u PDF stavlja kao JPEG, da fajl bude manji.
- **Mail**: pop-up traži e-mail. Ako adresa nema `@`, javi se poruka. "Pošalji" otvori
  `mailto:` sa naslovom i tekstom. Prilog se preko `mailto:` ne može poslati.

Dugmad x imaju `data-html2canvas-ignore`, pa ih nema na slici.

> **[SCREENSHOT 8: pop-up "Pošalji mailom" i preuzeti PDF akvarijuma]**

## 7. Testiranje

Provjereno je u Chromeu, sa sajtom otvorenim direktno sa diska:

- svih 11 stranica se otvara bez grešaka u konzoli, a svi linkovi u meniju rade;
- povlačenje na Kanbanu, Vision Boardu i u Akvarijumu, te crtanje i gumica na Whiteboardu;
- PNG i PDF se preuzimaju na svim pločama i na Bingu;
- pop-up ne prihvata prazan ili neispravan e-mail, a ispravan otvori mail program sa tekstom;
- u Akvarijumu: riba prevučena u drugu zonu vrati se u svoju, dekoracija padne na pijesak,
  hranu ribe pojedu, a nakon osvježavanja ostaju iste ribe i boja vode;
- izgled na računaru i na mobitelu (Chrome DevTools, širina 390 px).

> **[SCREENSHOT 9: Akvarijum na mobitelu]**

## 8. Zaključak

Projekat ispunjava sve obavezne zahtjeve i bonuse za Akvarijum. Stranice sa vježbi sam
zadržao i prilagodio, a zajedničke stvari (snimanje, mail i povlačenje) izdvojio sam u
`sajt.js`, da se ne ponavljaju na svakoj stranici.
