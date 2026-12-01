import { useEffect } from "react";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import { ConsentimientoProvider } from "./lib/consentimiento.jsx";
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import CookieBanner from "./components/layout/CookieBanner.jsx";
import BarraAcciones from "./components/layout/BarraAcciones.jsx";
import Home from "./pages/Home.jsx";
import CartaPagina from "./pages/CartaPagina.jsx";
import { Cookies, NoEncontrada, Privacidad } from "./pages/Legal.jsx";

function ArribaAlCambiarDeRuta() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// HashRouter: GitHub Pages no sabe redirigir rutas de una SPA,
// así las URLs quedan tipo /#/carta y funcionan siempre (también por QR).
export default function App() {
  return (
    <HashRouter>
      <ConsentimientoProvider>
        <ArribaAlCambiarDeRuta />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/carta" element={<CartaPagina />} />
            <Route path="/privacidad" element={<Privacidad />} />
            <Route path="/cookies" element={<Cookies />} />
            <Route path="*" element={<NoEncontrada />} />
          </Routes>
        </main>
        <Footer />
        <BarraAcciones />
        <CookieBanner />
      </ConsentimientoProvider>
    </HashRouter>
  );
}
