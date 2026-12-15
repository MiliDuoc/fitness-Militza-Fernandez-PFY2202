import { fireEvent, render, screen } from "@testing-library/react"
import ErrorPeticion from "./ErrorPeticion"

describe("ErrorPeticion", () => {
  test("muestra mensaje sin botón cuando no hay reintento", () => {
    render(<ErrorPeticion mensaje="Error de prueba" />)
    expect(screen.getByText("Error de prueba")).toBeInTheDocument()
    expect(screen.queryByRole("button", { name: /reintentar/i })).not.toBeInTheDocument()
  })

  test("ejecuta el reintento", () => {
    const onReintentar = jest.fn()
    render(<ErrorPeticion mensaje="Error" onReintentar={onReintentar} />)
    fireEvent.click(screen.getByRole("button", { name: /reintentar/i }))
    expect(onReintentar).toHaveBeenCalledTimes(1)
  })
})

