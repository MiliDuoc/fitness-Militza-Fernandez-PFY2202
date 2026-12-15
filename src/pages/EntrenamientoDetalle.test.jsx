import { fireEvent, render, screen } from "@testing-library/react"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import { useQuery } from "@apollo/client/react"
import EntrenamientoDetalle from "./EntrenamientoDetalle"

jest.mock("@apollo/client/react", () => ({
  useQuery: jest.fn()
}))

function renderizar() {
  return render(
    <MemoryRouter initialEntries={["/entrenamiento/hiit-cardio"]}>
      <Routes>
        <Route path="/entrenamiento/:id" element={<EntrenamientoDetalle />} />
      </Routes>
    </MemoryRouter>
  )
}

describe("EntrenamientoDetalle", () => {
  test("muestra estado de carga", () => {
    useQuery.mockReturnValue({ loading: true, data: undefined, error: undefined, refetch: jest.fn() })
    renderizar()
    expect(screen.getByText(/consultando detalle mediante graphql/i)).toBeInTheDocument()
  })

  test("muestra error y permite reintentar", () => {
    const refetch = jest.fn()
    useQuery.mockReturnValue({
      loading: false,
      data: undefined,
      error: new Error("GraphQL sin respuesta"),
      refetch
    })
    renderizar()
    expect(screen.getByText("GraphQL sin respuesta")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: /reintentar consulta/i }))
    expect(refetch).toHaveBeenCalledTimes(1)
  })

  test("muestra mensaje si no hay entrenamiento", () => {
    useQuery.mockReturnValue({ loading: false, data: {}, error: undefined, refetch: jest.fn() })
    renderizar()
    expect(screen.getByText("Entrenamiento no encontrado.")).toBeInTheDocument()
  })

  test("muestra detalle, ejercicios y calorías", () => {
    useQuery.mockReturnValue({
      loading: false,
      error: undefined,
      refetch: jest.fn(),
      data: {
        entrenamiento: {
          id: "hiit-cardio",
          titulo: "HIIT Cardio",
          duracion: 30,
          categoria: "Cardio",
          nivel: "Intermedio",
          descripcion: "Rutina intensa",
          calorias: 320,
          ejercicios: [
            { nombre: "Jumping jacks", series: 4, repeticiones: "40 segundos" },
            { nombre: "Burpees", series: 4, repeticiones: "12 repeticiones" }
          ]
        }
      }
    })
    renderizar()
    expect(screen.getByText("HIIT Cardio")).toBeInTheDocument()
    expect(screen.getByText(/320 calorías estimadas/i)).toBeInTheDocument()
    expect(screen.getByText("Jumping jacks")).toBeInTheDocument()
    expect(screen.getByText("Burpees")).toBeInTheDocument()
  })
})
