import miImagen from "../img/foto.jpeg";
import "./css/Principal.css";

function Principal() {
  return (
    <div>
      <div className="encabezado">Bienvenido a mi página.</div>
      <div className="cuerpo">
        <p>Mi nombre es: Manuel José Mella Montalvo.</p>
        <p>Vivo en Santo Domingo, Herrara.</p>
        <p>Mi correo electrónico es: elmau634@gmail.com</p>
        <p>En mi tiempo libre me gusta tocar la guitarra.</p>
        <img src={miImagen} alt="Mi foto" className="imagen" />
      </div>
      <div className="pie">© 2024 - 1662</div>
    </div>
  );
}

export default Principal;
