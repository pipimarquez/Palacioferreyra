import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Header } from "./components/Header";
import { Menu } from "./components/Menu";
import { Comprar } from "./pages/Comprar";
import { Confirmacion } from "./pages/Confirmacion";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const showDemo = location.pathname !== "/";

  return (
    <div className="app-shell">
      <ScrollToTop />
      {showDemo && (
        <div className="demo-banner">Demo · login y compra de mentira · sin pagos reales</div>
      )}
      <Header onOpenMenu={() => setMenuOpen(true)} />
      <Menu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/comprar" element={<Comprar />} />
        <Route path="/confirmacion" element={<Confirmacion />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
