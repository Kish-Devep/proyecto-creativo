import "./css/TablaMultiplicar.css";
import { useState } from "react";

function TablaMultiplicar() {
  const [numero, setNumero] = useState("");
  const [tabla, setTabla] = useState([]);

  const handleMostrarTabla = () => {
    const num = parseInt(numero);
    if (isNaN(num)) return;

    const nuevaTabla = [];
    for (let i = 1; i <= 13; i++) {
      nuevaTabla.push(`${num} x ${i} = ${num * i}`);
    }
    setTabla(nuevaTabla);
  };

  return (
    <div>
      <div className="encabezado">Tabla de Multiplicar</div>
      <div className="cuerpo">
        <p>Ingresa un número para ver su tabla</p>
        <input
          type="number"
          className="input"
          placeholder="Número"
          value={numero}
          onChange={(e) => setNumero(e.target.value)}
        />
        <button className="boton" onClick={handleMostrarTabla}>
          Mostrar Tabla
        </button>
        <ul>
          {tabla.map((linea, index) => (
            <li key={index}>{linea}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TablaMultiplicar;
