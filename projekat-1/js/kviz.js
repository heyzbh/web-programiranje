const total = 5;

// tacni odgovori za svako pitanje
const answers = {
    q1: ["a"],
    q2: ["a", "b", "c"],
    q3: ["b"],
    q4: ["a", "b", "d"],
    q5: ["b"]
};

function checkAnswers() {
    let score = 0;

    for (let i = 1; i <= total; i++) {
        const inputs = document.querySelectorAll(`input[name="q${i}"]`);

        // uzmi samo oznacene i vrati njihove value ("a", "b"...)
        const selected = Array.from(inputs)
            .filter(input => input.checked)
            .map(input => input.value);

        const tacno = answers[`q${i}`];

        // tacno je samo ako je oznaceno isto toliko odgovora i svi su na listi tacnih
        const pogodio = selected.length === tacno.length &&
                        selected.every(val => tacno.includes(val));

        if (pogodio) {
            score++;
        }

        // oboji red pitanja zeleno ili crveno
        const red = inputs[0].closest("tr");
        red.classList.remove("tacno", "netacno");
        red.classList.add(pogodio ? "tacno" : "netacno");
    }

    const rezultat = document.getElementById("result");
    rezultat.textContent = `Osvojili ste ${score} od ${total} poena!`;
    rezultat.className = score === total ? "sve-tacno" : "";
}

// Pokusaj ponovno: obrisi odgovore, rezultat i boje, pa se vrati na vrh
function tryAgain() {
    document.getElementById("kviz").reset();

    const rezultat = document.getElementById("result");
    rezultat.textContent = "";
    rezultat.className = "";

    document.querySelectorAll("tr").forEach(red => red.classList.remove("tacno", "netacno"));

    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("provjeriBtn").addEventListener("click", checkAnswers);
document.getElementById("ponovoBtn").addEventListener("click", tryAgain);
