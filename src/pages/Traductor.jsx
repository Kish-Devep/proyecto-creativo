import "./css/Traductor.css";
import { useState } from "react";

function numeroALetras(num) {
  const unidades = [
    "",
    "uno",
    "dos",
    "tres",
    "cuatro",
    "cinco",
    "seis",
    "siete",
    "ocho",
    "nueve",
    "diez",
    "once",
    "doce",
    "trece",
    "catorce",
    "quince",
    "dieciséis",
    "diecisiete",
    "dieciocho",
    "diecinueve",
  ];
  const decenas = [
    "",
    "",
    "veinte",
    "treinta",
    "cuarenta",
    "cincuenta",
    "sesenta",
    "setenta",
    "ochenta",
    "noventa",
  ];
  const centenas = [
    "",
    "ciento",
    "doscientos",
    "trescientos",
    "cuatrocientos",
    "quinientos",
    "seiscientos",
    "setecientos",
    "ochocientos",
    "novecientos",
  ];

  if (num === 1000) return "mil";
  if (num === 100) return "cien";
  if (num >= 100)
    return (
      centenas[Math.floor(num / 100)] +
      (num % 100 !== 0 ? " " + numeroALetras(num % 100) : "")
    );
  if (num >= 21 && num <= 29) return "veinti" + unidades[num - 20];
  if (num >= 20)
    return (
      decenas[Math.floor(num / 10)] +
      (num % 10 !== 0 ? " y " + unidades[num % 10] : "")
    );
  return unidades[num];
}

function Traductor() {
  const [numero, setNumero] = useState("");
  const [resultado, setResultado] = useState("");

  const handleTraducir = () => {
    const num = parseInt(numero);
    if (isNaN(num) || num < 1 || num > 1000) {
      setResultado("Ingresa un número válido entre 1 y 1000");
    } else {
      setResultado(numeroALetras(num));
    }
  };

  return (
    <div>
      <div className="encabezado">Traductor de Números a Letras</div>
      <div className="cuerpo">
        <p>Ingresa un número del 1 al 1000</p>
        <input
          type="number"
          placeholder="Número"
          value={numero}
          onChange={(e) => setNumero(e.target.value)}
        />
        <button className="boton" onClick={handleTraducir}>
          Traducir
        </button>
        <p>
          Resultado: <span className="resultado-numero">{resultado}</span>
        </p>
      </div>
    </div>
  );
}

export default Traductor;
