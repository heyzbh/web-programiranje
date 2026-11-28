export default function StudentKartica({ ime, prezime, godina, prosjek }) {
  return (
    <div className={prosjek >= 8 ? "student odlikas" : "student"}>
      <h3>
        {ime} {prezime}
      </h3>
      <p>{godina}. godina</p>
      <p>Prosjek: {prosjek}</p>
      {prosjek >= 8 && <span className="znacka">⭐ odlikaš</span>}
    </div>
  );
}
