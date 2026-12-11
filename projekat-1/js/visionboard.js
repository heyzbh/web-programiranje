// ======= Vision Board Logic =======

// Odaberi glavni element
const board = document.getElementById("board");
const addNoteBtn = document.getElementById("addNoteBtn");
const addImageBtn = document.getElementById("addImageBtn");
const addQuoteBtn = document.getElementById("addQuoteBtn");
const saveBtn = document.getElementById("saveBtn");
const clearBtn = document.getElementById("clearBtn");

// Boje za ljepljive bilješke
const colors = ["color1", "color2", "color3", "color4", "color5", "color6"];

// Primjeri citata
const sampleQuotes = [
  "“Svaka dovoljno napredna tehnologija jednaka je magiji.” - Arthur C. Clarke",
  "“Prvo riješi problem, onda napiši kod.” - John Johnson",
  "“Bolje je uraditi pa pogriješiti nego ništa ne uraditi.”",
  "“Programiranje nije učenje jezika, nego učenje razmišljanja.”",
  "“Ko rano rani, dvije sreće grabi.” - narodna"
];

// ======= Usluzni program za stvaranje stavki koje se mogu povlaciti i brisati =======
function makeDraggable(el) {
  // Kreiranje delete (X) button
  const delBtn = document.createElement("button");
  delBtn.textContent = "📌";
  delBtn.className = "delete-btn";
  el.appendChild(delBtn);

  // Brisanje elementa na click
  delBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // prevent starting drag
    el.remove();
  });

  // povlacenje (funkcija je u sajt.js)
  pomjerljivo(el);
}

// slucajna pozicija na ploci
function randomX() {
  return Math.random() * Math.max(board.clientWidth - 240, 10) + "px";
}

function randomY() {
  return Math.random() * (board.clientHeight - 200) + "px";
}

// ======= Dodaj Post It =======
addNoteBtn.addEventListener("click", () => {
  const note = document.createElement("div");
  note.className = "note " + colors[Math.floor(Math.random() * colors.length)];
  note.contentEditable = "true";
  note.style.left = randomX();
  note.style.top = randomY();
  note.textContent = "Napiši nešto...";
  note.style.transform = "rotate(" + (Math.random() * 8 - 4) + "deg)";
  makeDraggable(note);
  board.appendChild(note);
});

// ======= Dodaj sliku =======
const slikaInput = document.getElementById("slikaInput");
addImageBtn.addEventListener("click", () => slikaInput.click());

slikaInput.addEventListener("change", () => {
  const reader = new FileReader();
  reader.onload = () => {
    const original = new Image();
    original.onload = () => {
      // smanjim sliku da stane u localStorage
      const c = document.createElement("canvas");
      c.width = 240;
      c.height = (original.height / original.width) * 240;
      c.getContext("2d").drawImage(original, 0, 0, c.width, c.height);

      const div = document.createElement("div");
      div.className = "pinned-img";
      div.style.left = randomX();
      div.style.top = randomY();
      const img = document.createElement("img");
      img.src = c.toDataURL("image/jpeg", 0.8);
      img.alt = "Slika sa Vision Boarda";
      div.appendChild(img);
      makeDraggable(div);
      board.appendChild(div);
      slikaInput.value = "";
    };
    original.src = reader.result;
  };
  reader.readAsDataURL(slikaInput.files[0]);
});

// ======= Dodaj citat =======
addQuoteBtn.addEventListener("click", () => {
  const q = document.createElement("div");
  q.className = "quote";
  q.textContent = sampleQuotes[Math.floor(Math.random() * sampleQuotes.length)];
  q.style.left = randomX();
  q.style.top = randomY();
  q.contentEditable = "true";
  makeDraggable(q);
  board.appendChild(q);
});

// ======= Snimi Visual Board =======
saveBtn.addEventListener("click", saveBoard);

function saveBoard() {
  const items = [];
  document.querySelectorAll("#board > div").forEach((el) => {
    const data = {
      type: el.classList.contains("note")
        ? "note"
        : el.classList.contains("quote")
        ? "quote"
        : "image",
      className: el.className,
      html: el.innerHTML,
      left: el.style.left,
      top: el.style.top,
    };
    items.push(data);
  });
  localStorage.setItem("visionBoardItems", JSON.stringify(items));
  alert("Ploča je snimljena!");
}

// ======= Ucitaj Visual Board =======
function loadBoard() {
  const data = localStorage.getItem("visionBoardItems");
  if (!data) return;
  const items = JSON.parse(data);
  items.forEach((item) => {
    const div = document.createElement("div");
    div.className = item.className;
    div.style.left = item.left;
    div.style.top = item.top;
    div.innerHTML = item.html;
    // stari pin dugmic je snimljen u html, makni ga da ne budu dva
    const stari = div.querySelector(".delete-btn");
    if (stari) stari.remove();
    if (item.type !== "image") div.contentEditable = "true";
    makeDraggable(div);
    board.appendChild(div);
  });
}
loadBoard();

// ======= Ocisti Visual Board =======
clearBtn.addEventListener("click", () => {
  if (confirm("Da li sigurno želite očistiti ploču?")) {
    board.innerHTML = "";
    localStorage.removeItem("visionBoardItems");
  }
});

// ======= Snimi kao PDF i posalji mailom =======
document.getElementById("pdfBtn").addEventListener("click", () => snimiPDF(board, "vision_board"));

document.getElementById("mailBtn").addEventListener("click", () => {
  let tekst = "Moj Vision Board:\n\n";
  document.querySelectorAll("#board .note, #board .quote").forEach((el) => {
    tekst += "- " + el.textContent.replace("📌", "") + "\n";
  });
  posaljiMailom("Moj Vision Board", tekst);
});
