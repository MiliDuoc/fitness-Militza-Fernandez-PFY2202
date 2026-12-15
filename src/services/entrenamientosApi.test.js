jest.mock("./baseUrl", () => ({ BASE_URL: "/" }))
import { obtenerEntrenamientos } from "./entrenamientosApi"

describe("obtenerEntrenamientos", () => {
  afterEach(() => jest.restoreAllMocks())

  test("devuelve entrenamientos en respuesta exitosa", async () => {
    const datos = [{ id: "hiit-cardio" }]
    globalThis.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue(datos)
    })
    await expect(obtenerEntrenamientos()).resolves.toEqual(datos)
    expect(fetch).toHaveBeenCalledWith("/api/entrenamientos", { signal: undefined })
  })

  test("usa endpoint de error simulado", async () => {
    globalThis.fetch = jest.fn().mockResolvedValue({ ok: true, json: jest.fn().mockResolvedValue([]) })
    await obtenerEntrenamientos({ simularError: true })
    expect(fetch).toHaveBeenCalledWith("/api/entrenamientos?error=500", { signal: undefined })
  })

  test("propaga mensaje HTTP esperado", async () => {
    globalThis.fetch = jest.fn().mockResolvedValue({
      ok: false,
      json: jest.fn().mockResolvedValue({ mensaje: "No fue posible obtener los entrenamientos." })
    })
    await expect(obtenerEntrenamientos()).rejects.toThrow("No fue posible obtener los entrenamientos.")
  })

  test("mantiene mensaje por defecto sin JSON vÃ¡lido", async () => {
    globalThis.fetch = jest.fn().mockResolvedValue({
      ok: false,
      json: jest.fn().mockRejectedValue(new Error("JSON invÃ¡lido"))
    })
    await expect(obtenerEntrenamientos()).rejects.toThrow("No fue posible obtener los entrenamientos.")
  })

  test("transforma error de red", async () => {
    globalThis.fetch = jest.fn().mockRejectedValue(new Error("Network error"))
    await expect(obtenerEntrenamientos()).rejects.toThrow(
      "No fue posible conectar con el servicio de entrenamientos."
    )
  })

  test("propaga AbortError", async () => {
    const error = new Error("Cancelada")
    error.name = "AbortError"
    globalThis.fetch = jest.fn().mockRejectedValue(error)
    await expect(obtenerEntrenamientos()).rejects.toMatchObject({ name: "AbortError" })
  })
})

