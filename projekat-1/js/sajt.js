// zajednicko za vise stranica: snimanje, mail i povlacenje
function snimiPNG(element, ime) {
    html2canvas(element, { scale: 2 }).then((canvas) => {
        const link = document.createElement("a");
        link.download = ime + ".png";
        link.href = canvas.toDataURL("image/png");
        link.click();
    });
}

function snimiPDF(element, ime) {
    html2canvas(element, { scale: 2 }).then((canvas) => {
        const { jsPDF } = window.jspdf;
        // pdf iste velicine kao slika, landscape ako je sira nego visa
        const orijentacija = canvas.width > canvas.height ? "landscape" : "portrait";
        const pdf = new jsPDF({ orientation: orijentacija, unit: "px", format: [canvas.width, canvas.height] });
        pdf.addImage(canvas.toDataURL("image/jpeg", 0.9), "JPEG", 0, 0, canvas.width, canvas.height);
        pdf.save(ime + ".pdf");
    });
}

// modal pravim u js-u da ga ne kopiram u svaki html
function posaljiMailom(naslov, tekst) {
    const modal = document.createElement("div");
    modal.className = "modal";
    modal.innerHTML = `
        <div class="modal-content">
            <h3>Pošalji mailom</h3>
            <input type="email" placeholder="Unesite e-mail...">
            <div class="modal-buttons">
                <button class="posalji">Pošalji</button>
                <button class="ponisti">Poništi</button>
            </div>
        </div>`;
    document.body.appendChild(modal);
    modal.style.display = "block";

    const input = modal.querySelector("input");
    input.focus();

    modal.querySelector(".posalji").addEventListener("click", () => {
        if (!input.value.includes("@")) {
            alert("Unesite ispravan e-mail.");
            return;
        }
        window.location.href = "mailto:" + input.value + "?subject=" + encodeURIComponent(naslov) + "&body=" + encodeURIComponent(tekst);
        modal.remove();
    });

    modal.querySelector(".ponisti").addEventListener("click", () => {
        modal.remove();
    });

    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            modal.querySelector(".posalji").click();
        }
    });
}

// godina u footeru, da je ne moram mijenjati svake godine
const godina = document.getElementById("godina");
if (godina) godina.textContent = new Date().getFullYear();

// escape zatvara modal
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        document.querySelectorAll(".modal").forEach((modal) => (modal.style.display = "none"));
    }
});

// pointer eventi rade i za mis i za prst, kraj() se pozove kad se pusti
function pomjerljivo(el, kraj) {
    let offsetX, offsetY;

    el.addEventListener("pointerdown", (e) => {
        if (e.target.tagName === "BUTTON") return;
        // koliko je mis udaljen od ugla elementa, da ne skoci
        offsetX = e.clientX - el.offsetLeft;
        offsetY = e.clientY - el.offsetTop;
        el.classList.add("vuce");
        document.addEventListener("pointermove", drag);
        document.addEventListener("pointerup", dragEnd);
    });

    function drag(e) {
        const ploca = el.parentElement;
        let x = e.clientX - offsetX;
        let y = e.clientY - offsetY;

        // da ne izadje van ploce
        if (x < 0) x = 0;
        if (y < 0) y = 0;
        if (x > ploca.clientWidth - el.offsetWidth) x = ploca.clientWidth - el.offsetWidth;
        if (y > ploca.clientHeight - el.offsetHeight) y = ploca.clientHeight - el.offsetHeight;

        el.style.left = x + "px";
        el.style.top = y + "px";
    }

    function dragEnd() {
        document.removeEventListener("pointermove", drag);
        document.removeEventListener("pointerup", dragEnd);
        el.classList.remove("vuce");
        if (kraj) kraj();
    }
}
