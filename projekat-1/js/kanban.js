// Dodaj zadatak
const modal = document.getElementById("taskModal");
const taskInput = document.getElementById("taskInput");

document.getElementById("addTaskBtn").addEventListener("click", () => {
    modal.style.display = "block";
    taskInput.value = "";
    taskInput.focus();
});

// Handle modal buttons
document.getElementById("modalAdd").addEventListener("click", () => {
    let text = taskInput.value.trim();
    if (text === "") return;

    const task = createTask(text);
    document.querySelector('[data-status="todo"] .taskList').appendChild(task);

    modal.style.display = "none";
    osvjezi();
});

// Enter u inputu isto doda zadatak
taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        document.getElementById("modalAdd").click();
    }
});

document.getElementById("modalCancel").addEventListener("click", () => {
    modal.style.display = "none";
});


// Kreiraj novi zadatak
function createTask(text) {
    const task = document.createElement("div");
    task.classList.add("task");

    const tekst = document.createElement("span");
    tekst.textContent = text;
    task.appendChild(tekst);

    const obrisi = document.createElement("button");
    obrisi.textContent = "x";
    obrisi.className = "obrisi";
    obrisi.title = "Obriši zadatak";
    obrisi.addEventListener("click", () => {
        task.remove();
        osvjezi();
    });
    task.appendChild(obrisi);

    task.draggable = true;

    task.addEventListener("dragstart", () => {
        task.classList.add("dragging");
    });

    task.addEventListener("dragend", () => {
        task.classList.remove("dragging");
        osvjezi();
    });

    return task;
}

// Handle Drag & Drop
document.querySelectorAll(".taskList").forEach(list => {
    list.addEventListener("dragover", e => {
        e.preventDefault();
        const dragging = document.querySelector(".dragging");
        list.appendChild(dragging);
    });
});

// Ocisti plocu
const clearModal = document.getElementById("clearModal");

document.getElementById("clearBoardBtn").addEventListener("click", () => {
    clearModal.style.display = "block";
});

// “DA - Ocisti plocu” button
document.getElementById("clearYes").addEventListener("click", () => {
    document.querySelectorAll(".taskList").forEach(list => list.innerHTML = "");
    clearModal.style.display = "none";
    osvjezi();
});

// “NE - Cancel” button
document.getElementById("clearNo").addEventListener("click", () => {
    clearModal.style.display = "none";
});

// Zatvori van modala
window.addEventListener("click", e => {
    if (e.target === clearModal) {
        clearModal.style.display = "none";
    }
});

// Snimi plocu kao PNG ili PDF
const ploca = document.getElementById("ploca");
document.getElementById("saveBoardBtn").addEventListener("click", () => snimiPNG(ploca, "kanban_board"));
document.getElementById("pdfBtn").addEventListener("click", () => snimiPDF(ploca, "kanban_board"));

// Posalji mailom
document.getElementById("mailBtn").addEventListener("click", () => {
    let tekst = "Moja Kanban ploča:\n";
    document.querySelectorAll(".column").forEach(kolona => {
        tekst += "\n" + kolona.querySelector("h3").firstChild.textContent.trim() + ":\n";
        kolona.querySelectorAll(".task span").forEach(z => tekst += "- " + z.textContent + "\n");
    });
    posaljiMailom("Kanban ploča", tekst);
});

window.addEventListener("click", e => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

// ===== moje dodatno: brojac zadataka i pamcenje u localStorage =====
function osvjezi() {
    const podaci = {};

    document.querySelectorAll(".column").forEach(kolona => {
        const status = kolona.dataset.status;
        const zadaci = kolona.querySelectorAll(".task span");

        kolona.querySelector(".broj").textContent = zadaci.length;

        podaci[status] = [];
        zadaci.forEach(z => podaci[status].push(z.textContent));
    });

    localStorage.setItem("kanbanPloca", JSON.stringify(podaci));
}

function ucitaj() {
    let podaci = JSON.parse(localStorage.getItem("kanbanPloca"));

    // prvi put kad se otvori stavim par primjera
    if (!podaci) {
        podaci = {
            todo: ["Uraditi Vision Board", "Napisati README za projekat"],
            progress: ["Kanban ploča za Student Fun Zone"],
            done: ["Interaktivni Whiteboard", "Kontakt forma"]
        };
    }

    for (const status in podaci) {
        const lista = document.querySelector('[data-status="' + status + '"] .taskList');
        podaci[status].forEach(tekst => lista.appendChild(createTask(tekst)));
    }

    osvjezi();
}

ucitaj();
