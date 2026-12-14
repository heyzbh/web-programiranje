const akvarijum = document.getElementById("akvarijum");
const bojaVode = document.getElementById("bojaVode");

// zona u kojoj riba pliva i brzina (piksela po koraku)
const ribe = {
  delfin: { emoji: "🐬", ime: "Delfin", zona: "povrsina", brzina: 3 },
  napuhaca: { emoji: "🐡", ime: "Napuhača", zona: "povrsina", brzina: 1.5 },
  plava: { emoji: "🐟", ime: "Plava riba", zona: "sredina", brzina: 2.5 },
  tropska: { emoji: "🐠", ime: "Tropska riba", zona: "sredina", brzina: 2 },
  ajkula: { emoji: "🦈", ime: "Ajkula", zona: "sredina", brzina: 3.5 },
  hobotnica: { emoji: "🐙", ime: "Hobotnica", zona: "dno", brzina: 1 },
  rak: { emoji: "🦀", ime: "Rak", zona: "dno", brzina: 1 },
};

const dekoracije = {
  trava: { emoji: "🌿", ime: "Trava" },
  biljka: { emoji: "🌱", ime: "Biljka" },
  skoljka: { emoji: "🐚", ime: "Školjka" },
  sidro: { emoji: "⚓", ime: "Sidro" },
  dvorac: { emoji: "🏰", ime: "Dvorac" },
};

// u procentima visine akvarijuma
const zone = {
  povrsina: { min: 4, max: 18 },
  sredina: { min: 34, max: 48 },
  dno: { min: 64, max: 72 },
};

const MAX_RIBA = 15;
const MAX_DEKORACIJA = 10;
const MAX_HRANE = 30;

// pravi ribu ili dekoraciju sa x dugmetom i povlacenjem
function napravi(tip, vrsta) {
  const podaci = tip === "riba" ? ribe[vrsta] : dekoracije[vrsta];

  const el = document.createElement("div");
  el.className = tip;
  el.dataset.vrsta = vrsta;
  el.textContent = podaci.emoji;
  el.title = podaci.ime;

  const obrisi = document.createElement("button");
  obrisi.textContent = "x";
  obrisi.className = "obrisi";
  obrisi.title = "Obriši";
  obrisi.setAttribute("data-html2canvas-ignore", "true");
  obrisi.addEventListener("click", () => {
    el.remove();
    zapamti();
  });
  el.appendChild(obrisi);

  pomjerljivo(el, () => pusti(el));
  akvarijum.appendChild(el);
  return el;
}

function visinaUZoni(vrsta) {
  const zona = zone[ribe[vrsta].zona];
  const procenat = zona.min + Math.random() * (zona.max - zona.min);
  return (akvarijum.clientHeight * procenat) / 100;
}

function naPijesku(el) {
  return akvarijum.clientHeight - el.offsetHeight - 12;
}

function dodajRibu(vrsta) {
  if (document.querySelectorAll(".riba").length >= MAX_RIBA) {
    alert("Akvarijum je pun! Može biti najviše " + MAX_RIBA + " riba.");
    return;
  }
  const el = napravi("riba", vrsta);
  el.dataset.smjer = Math.random() < 0.5 ? 1 : -1;
  el.style.left =
    Math.random() * (akvarijum.clientWidth - el.offsetWidth) + "px";
  el.style.top = visinaUZoni(vrsta) + "px";
  zapamti();
}

function dodajDekoraciju(vrsta) {
  if (document.querySelectorAll(".dekoracija").length >= MAX_DEKORACIJA) {
    alert(
      "Nema više mjesta! Može biti najviše " + MAX_DEKORACIJA + " dekoracija.",
    );
    return;
  }
  const el = napravi("dekoracija", vrsta);
  el.style.left =
    Math.random() * (akvarijum.clientWidth - el.offsetWidth) + "px";
  el.style.top = naPijesku(el) + "px";
  zapamti();
}

// kad se pusti: dekoracija ide na pijesak, riba nazad u svoju zonu
function pusti(el) {
  if (el.classList.contains("dekoracija")) {
    el.style.top = naPijesku(el) + "px";
  } else {
    const zona = zone[ribe[el.dataset.vrsta].zona];
    const procenat = (el.offsetTop / akvarijum.clientHeight) * 100;
    if (procenat < zona.min || procenat > zona.max) {
      el.style.top = visinaUZoni(el.dataset.vrsta) + "px";
    }
  }
  zapamti();
}

// hrana pada, ribe plivaju lijevo desno, ide svakih 50ms
function plivaj() {
  const hrana = document.querySelectorAll(".hrana");

  hrana.forEach((mrvica) => {
    if (mrvica.offsetTop < akvarijum.clientHeight - 45) {
      mrvica.style.top = mrvica.offsetTop + 2 + "px";
    }
  });

  document.querySelectorAll(".riba").forEach((riba) => {
    // ne mrdaj ribu dok je vucem ili je mis na njoj
    if (riba.classList.contains("vuce") || riba.matches(":hover")) return;

    let smjer = Number(riba.dataset.smjer);
    let brzina = ribe[riba.dataset.vrsta].brzina;

    // ako ima hrane sve ribe idu prema prvoj mrvici duplo brze
    if (hrana.length > 0) {
      smjer =
        hrana[0].offsetLeft > riba.offsetLeft + riba.offsetWidth / 2 ? 1 : -1;
      brzina = brzina * 2;
    } else if (Math.random() < 0.005) {
      smjer = -smjer;
    }

    let x = riba.offsetLeft + smjer * brzina;
    // udarila u staklo, okreni je
    if (x < 0 || x > akvarijum.clientWidth - riba.offsetWidth) {
      smjer = -smjer;
      x = riba.offsetLeft;
    }

    riba.style.left = x + "px";
    riba.dataset.smjer = smjer;
    riba.classList.toggle("desno", smjer > 0);

    hrana.forEach((mrvica) => pojedi(riba, mrvica));
  });
}

// ako je mrvica unutar ribe, pojedena je
function pojedi(riba, mrvica) {
  const x = mrvica.offsetLeft;
  const y = mrvica.offsetTop;
  if (
    x > riba.offsetLeft &&
    x < riba.offsetLeft + riba.offsetWidth &&
    y > riba.offsetTop &&
    y < riba.offsetTop + riba.offsetHeight
  ) {
    mrvica.remove();
  }
}

setInterval(plivaj, 50);

document.getElementById("nahraniBtn").addEventListener("click", () => {
  if (document.querySelectorAll(".hrana").length >= MAX_HRANE) return;
  for (let i = 0; i < 6; i++) {
    const mrvica = document.createElement("div");
    mrvica.className = "hrana";
    mrvica.style.left =
      20 + Math.random() * (akvarijum.clientWidth - 40) + "px";
    mrvica.style.top = "5px";
    akvarijum.appendChild(mrvica);
    setTimeout(() => mrvica.remove(), 12000);
  }
});

document.getElementById("dodajRibuBtn").addEventListener("click", () => {
  dodajRibu(document.getElementById("izborRibe").value);
});

document.getElementById("dodajDekoracijuBtn").addEventListener("click", () => {
  dodajDekoraciju(document.getElementById("izborDekoracije").value);
});

function promijeniVodu(boja) {
  akvarijum.style.backgroundColor = boja;
  bojaVode.value = boja;
  zapamti();
}

bojaVode.addEventListener("input", () => promijeniVodu(bojaVode.value));

document.querySelectorAll(".boja").forEach((dugme) => {
  dugme.style.background = dugme.dataset.boja;
  dugme.addEventListener("click", () => promijeniVodu(dugme.dataset.boja));
});

document.getElementById("ocistiBtn").addEventListener("click", () => {
  if (confirm("Da li sigurno želite očistiti akvarijum?")) {
    akvarijum
      .querySelectorAll(".riba, .dekoracija")
      .forEach((el) => el.remove());
    zapamti();
  }
});

document
  .getElementById("pngBtn")
  .addEventListener("click", () => snimiPNG(akvarijum, "akvarijum"));
document
  .getElementById("pdfBtn")
  .addEventListener("click", () => snimiPDF(akvarijum, "akvarijum"));

document.getElementById("mailBtn").addEventListener("click", () => {
  let tekst = "U mom akvarijumu su:\n\n";
  akvarijum
    .querySelectorAll(".riba, .dekoracija")
    .forEach((el) => (tekst += "- " + el.title + "\n"));
  posaljiMailom("Moj akvarijum", tekst);
});

// sve iz akvarijuma ide u localStorage
function zapamti() {
  const stavke = [];
  akvarijum.querySelectorAll(".riba, .dekoracija").forEach((el) => {
    stavke.push({
      tip: el.classList.contains("riba") ? "riba" : "dekoracija",
      vrsta: el.dataset.vrsta,
      left: el.style.left,
      top: el.style.top,
      smjer: el.dataset.smjer,
    });
  });
  localStorage.setItem(
    "akvarijum",
    JSON.stringify({ boja: bojaVode.value, stavke: stavke }),
  );
}

function ucitaj() {
  const podaci = JSON.parse(localStorage.getItem("akvarijum"));

  // prvi put stavim par riba da ne bude prazno
  if (!podaci) {
    ["trava", "dvorac", "skoljka", "biljka"].forEach(dodajDekoraciju);
    [
      "delfin",
      "plava",
      "tropska",
      "tropska",
      "ajkula",
      "hobotnica",
      "rak",
    ].forEach(dodajRibu);
    return;
  }

  akvarijum.style.backgroundColor = podaci.boja;
  bojaVode.value = podaci.boja;
  podaci.stavke.forEach((s) => {
    const el = napravi(s.tip, s.vrsta);
    el.style.left = s.left;
    el.style.top = s.top;
    if (s.smjer) el.dataset.smjer = s.smjer;
  });
}

ucitaj();

// ribe se same pomjeraju pa snimim pozicije i kad se zatvori stranica
window.addEventListener("beforeunload", zapamti);
