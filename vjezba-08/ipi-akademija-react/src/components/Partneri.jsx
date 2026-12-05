import { partneri } from "../data.js";

export default function Partneri() {
  return (
    <section className="partneri okvir">
      <h2>Naši partneri</h2>
      <div className="partneri-red">
        {partneri.map((p) => (
          <img key={p.id} src={p.slika} alt={"Partner " + p.id} />
        ))}
      </div>
    </section>
  );
}
