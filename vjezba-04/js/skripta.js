// Filtriranje filmova preko select dropdown menija

const selectDekada = document.getElementById("dekada");
const filmovi = document.querySelectorAll(".film");
const brojFilmova = document.getElementById("broj-filmova");

function filtrirajFilmove() {
    const izabrano = selectDekada.value;
    let prikazano = 0;

    filmovi.forEach(function (film) {
        if (izabrano === "sve" || film.dataset.dekada === izabrano) {
            film.classList.remove("sakriven");
            prikazano++;
        } else {
            film.classList.add("sakriven");
        }
    });

    brojFilmova.textContent = "Prikazano filmova: " + prikazano;
}

selectDekada.addEventListener("change", filtrirajFilmove);
filtrirajFilmove();

// kad se klikne link u meniju, zatvori sidebar i hamburger meni
document.querySelectorAll(".sidebar a, .nav-linkovi a").forEach(function (link) {
    link.addEventListener("click", function () {
        document.getElementById("sidebar-toggle").checked = false;
        document.getElementById("nav-toggle").checked = false;
    });
});
