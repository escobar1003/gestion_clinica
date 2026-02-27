import Dashboard from "./Dashboard"
import Portafolio from "./Portafolio"
import Servicios from "./Servicios"
import Soporte from "./Soporte"
import Navbar from "./Navbar"
import ProyectoDetalle from "./ProyectoDetalle"
import { BrowserRouter, Route, Routes } from "react-router-dom"

function App() {
 
  return (
    <div>
      <h1>Mi Aplicación SPA con React Router</h1>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/portafolio" element={<Portafolio />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/soporte" element={<Soporte />} />
          <Route path="/proyecto/:codigo" element={<ProyectoDetalle />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
