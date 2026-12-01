import { useLocation, useNavigate } from "react-router-dom";

// Con HashRouter (GitHub Pages) no se pueden usar anclas #seccion,
// así que se hace scroll por id. Si no estamos en la home, primero vuelve.
export default function useIrA() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (id) => {
    const scroll = () =>
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (pathname !== "/") {
      navigate("/");
      setTimeout(scroll, 120);
    } else {
      scroll();
    }
  };
}
