export default function Footer() {
  const godina = new Date().getFullYear();

  return (
    <footer className="footer">
      © {godina} Web programiranje - IPI Akademija Tuzla
    </footer>
  );
}
