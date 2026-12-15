import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import EntrenamientoCard from "./EntrenamientoCard"

const entrenamiento = {
  id: "hiit-cardio",
  titulo: "HIIT Cardio",
  duracion: 30,
  categoria: "Cardio",
  nivel: "Intermedio",
  descripcion: "Rutina intensa"
}

describe("EntrenamientoCard", () => {
  test("muestra los datos principales y enlace al detalle", () => {
    render(
      <MemoryRouter>
        <EntrenamientoCard entrenamiento={entrenamiento} />
      </MemoryRouter>
    )

    expect(screen.getByText("HIIT Cardio")).toBeInTheDocument()
    expect(screen.getByText("Cardio")).toBeInTheDocument()
    expect(screen.getByText("Duración: 30 minutos")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /ver detalle/i }))
      .toHaveAttribute("href", "/entrenamiento/hiit-cardio")
  })
})
