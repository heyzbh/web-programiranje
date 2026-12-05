// svi podaci sajta na jednom mjestu

export const kontakt = {
  adresa: "Kulina bana br. 2 (Skver), 75000 Tuzla",
  telefon: "+387 35 258 454",
  email: "info@ipi-akademija.ba",
  radnoVrijeme: "08:00 - 21:00 h",
};

export const drustveneMreze = [
  { naziv: "Moodle", link: "http://ipi-nastava.ba/moodle/login/index.php" },
  { naziv: "Facebook", link: "https://www.facebook.com/ipiakademija/" },
  { naziv: "Instagram", link: "https://www.instagram.com/ipi_akademija/" },
  { naziv: "YouTube", link: "https://www.youtube.com/channel/UCK0FwOGEVWpRoYuXt038edw" },
];

export const korisniLinkovi = [
  { naziv: "Agencija za razvoj visokog obrazovanja i osiguranje kvaliteta", link: "http://hea.gov.ba" },
  { naziv: "European Higher Education Area and Bologna Process", link: "http://www.ehea.info/" },
  { naziv: "Centar za informiranje i priznavanje dokumenata", link: "http://www.cip.gov.ba/" },
];

// kao ListaNovosti sa moodla: naslov, slika, tekst, id
export const novosti = [
  {
    id: 101,
    naslov: "Obavijest o odbrani završnog rada",
    slika: "/images/novost-1.png",
    datum: "24.11.2026",
    kratko: "Kapetanović Dženita, 02.12.2026. u 09:00 sati.",
    tekst: "Obavještavamo studente i zainteresovane da će kandidatkinja Kapetanović Dženita braniti završni rad 02.12.2026. godine u 09:00 sati u prostorijama IPI Akademije. Odbrana je javna.",
  },
  {
    id: 202,
    naslov: "Obavijest o odbrani završnog rada",
    slika: "/images/novost-2.png",
    datum: "16.11.2026",
    kratko: "Đedović Medina, 23.11.2026. u 15:30 sati.",
    tekst: "Kandidatkinja Đedović Medina braniće završni rad 23.11.2026. godine u 15:30 sati. Odbrana je javna i svi zainteresovani su dobrodošli.",
  },
  {
    id: 303,
    naslov: "Obavijest o odbrani završnog rada",
    slika: "/images/novost-3.png",
    datum: "12.11.2026",
    kratko: "Klopić Ena, 19.11.2026. u 15:30 sati.",
    tekst: "Kandidatkinja Klopić Ena braniće završni rad 19.11.2026. godine u 15:30 sati u prostorijama IPI Akademije.",
  },
  {
    id: 404,
    naslov: "Obavijest o odbrani završnog rada",
    slika: "/images/novost-4.png",
    datum: "11.11.2026",
    kratko: "Jurišić Mia, 18.11.2026. u 16:15 sati.",
    tekst: "Kandidatkinja Jurišić Mia braniće završni rad 18.11.2026. godine u 16:15 sati. Odbrana je javna.",
  },
];

export const dokumenti = [
  { id: 1, naziv: "Apsolventsko-imatrikulanski rok - oktobar 2026", link: "https://ipi-akademija.ba/file/apsolventsko-imatrikulanski-rok-okt-26/411" },
  { id: 2, naziv: "Plan realizacije nastave, ak. 2026/27. godina", link: "https://ipi-akademija.ba/file/plan-realizacije-nastave-ak-2026-27/406" },
  { id: 3, naziv: "Raspored 2026/2027 zimski semestar", link: "https://ipi-akademija.ba/file/raspored-2026-2027-zimski-semestar-zadnji/405" },
  { id: 4, naziv: "Kalendar organizacije nastave i ispita ak. 2026./2027.", link: "https://ipi-akademija.ba/file/kalendar-nastave-2026-2027/401" },
  { id: 5, naziv: "Odluka o izbornim predmetima u ak. 2026/27.", link: "https://ipi-akademija.ba/file/odluka-222-2026-o-izbornim-predmetima-u-ak-2026-27/242" },
];

// periodi za kalendar, datumi kao "GGGG-MM-DD" pa se mogu porediti kao tekst
export const periodi = [
  { naziv: "Aprilski rok", boja: "#b7e4c7", od: "2027-04-12", do: "2027-04-24" },
  { naziv: "Nastava", boja: "#bcd0f7", od: "2026-10-01", do: "2027-01-13" },
  { naziv: "Završni ispiti", boja: "#fcd5a5", od: "2027-01-18", do: "2027-01-30" },
  { naziv: "Popravni ispiti", boja: "#f5b7b1", od: "2027-02-01", do: "2027-02-13" },
  { naziv: "Nastava", boja: "#bcd0f7", od: "2027-02-15", do: "2027-05-29" },
  { naziv: "Završni ispiti", boja: "#fcd5a5", od: "2027-06-07", do: "2027-06-19" },
  { naziv: "Popravni ispiti", boja: "#f5b7b1", od: "2027-06-21", do: "2027-07-03" },
  { naziv: "Septembarski rok", boja: "#b7e4c7", od: "2027-08-23", do: "2027-09-18" },
];

export const osobe = [
  { id: 1, uloga: "Direktor", ime: "Dr. sc. Anida Zahirović Suhonjić", email: "direktor@ipi-akademija.ba" },
  { id: 2, uloga: "Studentska služba", ime: "Emina Šarić, dipl.oec.", email: "studentska@ipi-akademija.ba" },
  { id: 3, uloga: "Biblioteka", ime: "Indira Hadžić", email: "info@ipi-akademija.ba" },
];

export const partneri = [1, 2, 3, 4, 5, 6, 7].map((broj) => ({
  id: broj,
  slika: "/images/partner-" + broj + ".jpg",
}));
