// ====== DOM elementi ======
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");
const velicinaTekst = document.getElementById("velicinaTekst");
const pozadina = document.getElementById("pozadina");
const eraserBtn = document.getElementById("eraserBtn");
const clearBtn = document.getElementById("clearBtn");
const saveBtn = document.getElementById("saveBtn");
const pdfBtn = document.getElementById("pdfBtn");
const bojeDugmad = document.querySelectorAll(".boja");

// ====== pocetne postavke ======
let drawing = false;
let currentColor = colorPicker.value;
let isErasing = false;
let bojaPozadine = pozadina.value;

obojiPozadinu();

function obojiPozadinu() {
    ctx.fillStyle = bojaPozadine;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// ====== crtanje ======
function startDraw(e) {
    drawing = true;
    draw(e);
}

function endDraw() {
    drawing = false;
    ctx.beginPath();
}

function draw(e) {
    if (!drawing) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const clientX = e.clientX || e.touches?.[0]?.clientX;
    const clientY = e.clientY || e.touches?.[0]?.clientY;

    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.lineWidth = brushSize.value;
    ctx.lineCap = "round";
    // gumica crta bojom pozadine
    ctx.strokeStyle = isErasing ? bojaPozadine : currentColor;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
}

// mis
canvas.addEventListener("mousedown", startDraw);
canvas.addEventListener("mouseup", endDraw);
canvas.addEventListener("mouseleave", endDraw);
canvas.addEventListener("mousemove", draw);

// mobitel / tablet
canvas.addEventListener("touchstart", startDraw);
canvas.addEventListener("touchmove", (e) => {
    draw(e);
    e.preventDefault();
});
canvas.addEventListener("touchend", endDraw);

// ====== toolbar ======
colorPicker.addEventListener("input", () => {
    currentColor = colorPicker.value;
    isErasing = false;
    eraserBtn.textContent = "Briši";
    eraserBtn.classList.remove("ukljucen");
    bojeDugmad.forEach((b) => b.classList.remove("izabrana"));
});

// gotove boje
bojeDugmad.forEach((dugme) => {
    dugme.style.background = dugme.dataset.boja;

    dugme.addEventListener("click", () => {
        currentColor = dugme.dataset.boja;
        colorPicker.value = dugme.dataset.boja;
        isErasing = false;
        eraserBtn.textContent = "Briši";
        eraserBtn.classList.remove("ukljucen");

        bojeDugmad.forEach((b) => b.classList.remove("izabrana"));
        dugme.classList.add("izabrana");
    });
});

brushSize.addEventListener("input", () => {
    velicinaTekst.textContent = brushSize.value;
});

eraserBtn.addEventListener("click", () => {
    isErasing = !isErasing;
    eraserBtn.textContent = isErasing ? "Piši" : "Briši";
    eraserBtn.classList.toggle("ukljucen");
});

pozadina.addEventListener("change", () => {
    if (confirm("Promjena pozadine briše ploču. Nastaviti?")) {
        bojaPozadine = pozadina.value;
        obojiPozadinu();
    } else {
        pozadina.value = bojaPozadine;
    }
});

clearBtn.addEventListener("click", () => {
    obojiPozadinu();
});

saveBtn.addEventListener("click", () => {
    const image = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = image;
    link.download = "moj_crtez.png";
    link.click();
});

// snimanje u PDF preko jsPDF biblioteke
pdfBtn.addEventListener("click", () => {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation: "landscape", unit: "px", format: [canvas.width, canvas.height] });
    pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, canvas.width, canvas.height);
    pdf.save("moj_crtez.pdf");
});

document.getElementById("mailBtn").addEventListener("click", () => {
    posaljiMailom("Moj crtež", "Zdravo,\n\nšaljem ti crtež sa Whiteboarda.");
});
