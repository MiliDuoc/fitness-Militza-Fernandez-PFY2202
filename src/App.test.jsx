import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import App from "./App"

jest.mock("./routes/AppRoutes", () => () => <div>Contenido fitness</div>)

describe("App", () => {
  test("muestra navegación principal", () => {
    render(<MemoryRouter><App /></MemoryRouter>)
    expect(screen.getByText("Fitness MFC")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Inicio" })).toHaveAttribute("href", "/")
    expect(screen.getByRole("link", { name: "Entrenamientos" })).toHaveAttribute("href", "/entrenamientos")
    expect(screen.getByText("Contenido fitness")).toBeInTheDocument()
  })
})

