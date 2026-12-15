import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import Entrenamientos from "./Entrenamientos"
import { obtenerEntrenamientos } from "../services/entrenamientosApi"

jest.mock("../services/entrenamientosApi", () => ({
  obtenerEntrenamientos: jest.fn()
}))

const lista = [
  {
    id: "hiit-cardio",
    titulo: "HIIT Cardio",
    duracion: 30,
    categoria: "Cardio",
    nivel: "Intermedio",
    descripcion: "Rutina intensa"
  }
]

function renderizar() {
  return render(<MemoryRouter><Entrenamientos /></MemoryRouter>)
}

describe("Entrenamientos", () => {
  beforeEach(() => jest.clearAllMocks())

  test("muestra carga y luego el listado", async () => {
    obtenerEntrenamientos.mockResolvedValue(lista)
    renderizar()
    expect(screen.getByText(/consultando entrenamientos/i)).toBeInTheDocument()
    expect(await screen.findByText("HIIT Cardio")).toBeInTheDocument()
  })

  test("permite simular error y recuperar", async () => {
    obtenerEntrenamientos
      .mockResolvedValueOnce(lista)
      .mockRejectedValueOnce(new Error("No fue posible obtener los entrenamientos."))
      .mockResolvedValueOnce(lista)

    renderizar()
    expect(await screen.findByText("HIIT Cardio")).toBeInTheDocument()

    fireEvent.click(screen.getByRole("checkbox", { name: /simular error rest/i }))
    fireEvent.click(screen.getByRole("button", { name: /actualizar entrenamientos/i }))

    expect(await screen.findByText("No fue posible obtener los entrenamientos.")).toBeInTheDocument()

    fireEvent.click(screen.getByRole("button", { name: /reintentar/i }))
    await waitFor(() => expect(obtenerEntrenamientos).toHaveBeenCalledTimes(3))
    expect(await screen.findByText("HIIT Cardio")).toBeInTheDocument()
  })

  test("actualiza sin error cuando la casilla está desmarcada", async () => {
    obtenerEntrenamientos.mockResolvedValue(lista)
    renderizar()
    expect(await screen.findByText("HIIT Cardio")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: /actualizar entrenamientos/i }))
    await waitFor(() => expect(obtenerEntrenamientos).toHaveBeenCalledTimes(1))
  })
})
