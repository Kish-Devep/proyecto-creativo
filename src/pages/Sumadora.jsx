import "./css/Sumadora.css";
import React, { useState } from "react";

function Sumadora() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [suma, setSuma] = useState(0);

  const handleSumar = () => {
    setSuma(Number(num1) + Number(num2));
  };

  return (
    <div>
      <div className="encabezado">Sumadora</div>
      <div className="cuerpo">
        <p>Ingresa dos números para sumarlos</p>
        <input
          type="number"
          placeholder="Número 1"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />
        <input
          type="number"
          placeholder="Número 2"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />
        <button className="boton" onClick={handleSumar}>
          Sumar
        </button>
        <p>
          Resultado: <span className="resultado-numero">{suma}</span>
        </p>
      </div>
      <div className="pie">Vamos a sumar.</div>
    </div>
  );
}

export default Sumadora;
