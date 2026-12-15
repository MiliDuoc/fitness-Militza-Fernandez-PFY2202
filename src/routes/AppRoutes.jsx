import { Route, Routes } from "react-router-dom"
import EntrenamientoDetalle from "../pages/EntrenamientoDetalle"
import Entrenamientos from "../pages/Entrenamientos"
import Home from "../pages/Home"
import NoEncontrado from "../pages/NoEncontrado"

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/entrenamientos" element={<Entrenamientos />} />
      <Route path="/entrenamiento/:id" element={<EntrenamientoDetalle />} />
      <Route path="*" element={<NoEncontrado />} />
    </Routes>
  )
}

export default AppRoutes

