// nemamo server pa samo pokazem poruku da je poslano
const forma = document.getElementById("kontakt-forma");

forma.addEventListener("submit", function (e) {
    e.preventDefault();
    const ime = document.getElementById("ime").value;
    document.getElementById("poruka-poslana").textContent = "Hvala " + ime + ", vaša poruka je poslana! Javit ćemo vam se uskoro.";
    forma.reset();
});
