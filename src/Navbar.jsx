import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav>
      <Link to="/">Inicio</Link>
      <Link to="/sumadora">Sumadora</Link>
      <Link to="/traductor">Traductor</Link>
      <Link to="/tabla-multiplicar">Tabla de Multiplicar</Link>
      <Link to="/experiencia">Experiencia</Link>
    </nav>
  );
}

export default Navbar;
