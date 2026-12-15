import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import Home from "./Home"

describe("Home", () => {
  test("muestra portada y enlace a entrenamientos", () => {
    render(<MemoryRouter><Home /></MemoryRouter>)
    expect(screen.getByText("Fitness MFC")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /ver entrenamientos/i }))
      .toHaveAttribute("href", "/entrenamientos")
  })
})

