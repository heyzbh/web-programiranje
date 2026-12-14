const board = document.getElementById("board");
const addNoteBtn = document.getElementById("addNoteBtn");
const addImageBtn = document.getElementById("addImageBtn");
const addQuoteBtn = document.getElementById("addQuoteBtn");
const saveBtn = document.getElementById("saveBtn");
const clearBtn = document.getElementById("clearBtn");

const colors = ["color1", "color2", "color3", "color4", "color5", "color6"];

const sampleQuotes = [
  "“Svaka dovoljno napredna tehnologija jednaka je magiji.” - Arthur C. Clarke",
  "“Prvo riješi problem, onda napiši kod.” - John Johnson",
  "“Bolje je uraditi pa pogriješiti nego ništa ne uraditi.”",
  "“Programiranje nije učenje jezika, nego učenje razmišljanja.”",
  "“Ko rano rani, dvije sreće grabi.” - narodna"
];

// svaki element dobije pin za brisanje i moze se vuci
function makeDraggable(el) {
  const delBtn = document.createElement("button");
  delBtn.textContent = "📌";
  delBtn.className = "delete-btn";
  el.appendChild(delBtn);

  delBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    el.remove();
  });

  pomjerljivo(el);
}

function randomX() {
  return Math.random() * Math.max(board.clientWidth - 240, 10) + "px";
}

function randomY() {
  return Math.random() * (board.clientHeight - 200) + "px";
}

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

const slikaInput = document.getElementById("slikaInput");
addImageBtn.addEventListener("click", () => slikaInput.click());

slikaInput.addEventListener("change", () => {
  // citam sliku kao base64 da se moze snimiti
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

saveBtn.addEventListener("click", saveBoard);

// snimam html i poziciju svakog elementa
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

clearBtn.addEventListener("click", () => {
  if (confirm("Da li sigurno želite očistiti ploču?")) {
    board.innerHTML = "";
    localStorage.removeItem("visionBoardItems");
  }
});

document.getElementById("pdfBtn").addEventListener("click", () => snimiPDF(board, "vision_board"));

document.getElementById("mailBtn").addEventListener("click", () => {
  let tekst = "Moj Vision Board:\n\n";
  document.querySelectorAll("#board .note, #board .quote").forEach((el) => {
    tekst += "- " + el.textContent.replace("📌", "") + "\n";
  });
  posaljiMailom("Moj Vision Board", tekst);
});
