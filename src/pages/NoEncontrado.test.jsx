import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import NoEncontrado from "./NoEncontrado"

describe("NoEncontrado", () => {
  test("muestra 404 y enlace al inicio", () => {
    render(<MemoryRouter><NoEncontrado /></MemoryRouter>)
    expect(screen.getByText("404")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /volver al inicio/i })).toHaveAttribute("href", "/")
  })
})

