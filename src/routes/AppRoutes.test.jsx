import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import AppRoutes from "./AppRoutes"

jest.mock("../pages/Home", () => () => <div>HOME REAL RUTA</div>)
jest.mock("../pages/Entrenamientos", () => () => <div>LISTADO RUTA</div>)
jest.mock("../pages/EntrenamientoDetalle", () => () => <div>DETALLE RUTA</div>)
jest.mock("../pages/NoEncontrado", () => () => <div>404 RUTA</div>)

function ruta(path) {
  return render(<MemoryRouter initialEntries={[path]}><AppRoutes /></MemoryRouter>)
}

describe("AppRoutes", () => {
  test("ruta inicio", () => { ruta("/"); expect(screen.getByText("HOME REAL RUTA")).toBeInTheDocument() })
  test("ruta listado", () => { ruta("/entrenamientos"); expect(screen.getByText("LISTADO RUTA")).toBeInTheDocument() })
  test("ruta detalle", () => { ruta("/entrenamiento/dance-fit"); expect(screen.getByText("DETALLE RUTA")).toBeInTheDocument() })
  test("ruta no encontrada", () => { ruta("/otra"); expect(screen.getByText("404 RUTA")).toBeInTheDocument() })
})


