import { Routes, Route } from "react-router";
import TopBar from "./components/TopBar.jsx";
import Navbar from "./components/Navbar.jsx";
import Banner from "./components/Banner.jsx";
import Partneri from "./components/Partneri.jsx";
import Footer from "./components/Footer.jsx";
import Pocetna from "./pages/Pocetna.jsx";
import Novost from "./pages/Novost.jsx";
import Nastava from "./pages/Nastava.jsx";
import Kontakt from "./pages/Kontakt.jsx";
import NijePronadjeno from "./pages/NijePronadjeno.jsx";

export default function App() {
  return (
    <>
      <TopBar />
      <Navbar />

      <main className="glavni">
        <Routes>
          <Route path="/" element={<Pocetna />} />
          <Route path="/novosti/:id" element={<Novost />} />
          <Route path="/nastava" element={<Nastava />} />
          <Route path="/kontakt" element={<Kontakt />} />
          <Route path="*" element={<NijePronadjeno />} />
        </Routes>
      </main>

      <Banner />
      <Partneri />
      <Footer />
    </>
  );
}
