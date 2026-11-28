// children = sve sto stavimo izmedju <Kartica> i </Kartica>
export default function Kartica({ naslov, children }) {
  return (
    <section className="kartica">
      <h2>{naslov}</h2>
      {children}
    </section>
  );
}
