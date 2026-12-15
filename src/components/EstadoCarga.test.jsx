import { render, screen } from "@testing-library/react"
import EstadoCarga from "./EstadoCarga"

describe("EstadoCarga", () => {
  test("muestra mensaje personalizado", () => {
    render(<EstadoCarga mensaje="Consultando datos..." />)
    expect(screen.getByText("Consultando datos...")).toBeInTheDocument()
  })

  test("usa mensaje por defecto", () => {
    render(<EstadoCarga />)
    expect(screen.getByText("Cargando...")).toBeInTheDocument()
  })
})

