document.querySelectorAll(".bingo-tabela td").forEach(function (polje) {
    polje.addEventListener("click", function () {
        polje.classList.toggle("oznaceno");
    });
});

document.getElementById("pdfBtn").addEventListener("click", function () {
    snimiPDF(document.getElementById("contentToConvert"), "Bingo");
});
