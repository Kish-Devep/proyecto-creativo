import { Route, Routes } from "react-router-dom";
import "./App.css";
import Principal from "./pages/Principal";
import Experiencia from "./pages/Experiencia";
import Sumadora from "./pages/Sumadora";
import Traductor from "./pages/Traductor";
import TablaMultiplicar from "./pages/TablaMultiplicar";
import Navbar from "./Navbar";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Principal />} />
        <Route path="/experiencia" element={<Experiencia />} />
        <Route path="/sumadora" element={<Sumadora />} />
        <Route path="/traductor" element={<Traductor />} />
        <Route path="/tabla-multiplicar" element={<TablaMultiplicar />} />
      </Routes>
    </>
  );
}

export default App;
