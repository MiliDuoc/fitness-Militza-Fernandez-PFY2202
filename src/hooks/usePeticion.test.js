import { act, renderHook, waitFor } from "@testing-library/react"
import usePeticion from "./usePeticion"

describe("usePeticion", () => {
  test("carga datos correctamente", async () => {
    const funcion = jest.fn().mockResolvedValue(["dato"])
    const { result } = renderHook(() => usePeticion(funcion))
    expect(result.current.cargando).toBe(true)
    await waitFor(() => expect(result.current.cargando).toBe(false))
    expect(result.current.datos).toEqual(["dato"])
    expect(result.current.error).toBeNull()
  })

  test("guarda error de petición", async () => {
    const funcion = jest.fn().mockRejectedValue(new Error("Servicio caído"))
    const { result } = renderHook(() => usePeticion(funcion))
    await waitFor(() => expect(result.current.cargando).toBe(false))
    expect(result.current.error).toBe("Servicio caído")
  })

  test("permite reintentar", async () => {
    const funcion = jest.fn()
      .mockRejectedValueOnce(new Error("Falla"))
      .mockResolvedValueOnce(["recuperado"])
    const { result } = renderHook(() => usePeticion(funcion))
    await waitFor(() => expect(result.current.error).toBe("Falla"))
    act(() => result.current.reintentar())
    await waitFor(() => expect(result.current.datos).toEqual(["recuperado"]))
    expect(funcion).toHaveBeenCalledTimes(2)
  })

  test("ignora AbortError y aborta al desmontar", async () => {
    const funcion = jest.fn((signal) => new Promise((resolve, reject) => {
      signal.addEventListener("abort", () => {
        const error = new Error("Cancelada")
        error.name = "AbortError"
        reject(error)
      })
    }))
    const { result, unmount } = renderHook(() => usePeticion(funcion))
    const signal = funcion.mock.calls[0][0]
    unmount()
    expect(signal.aborted).toBe(true)
    expect(result.current.error).toBeNull()
  })
})

