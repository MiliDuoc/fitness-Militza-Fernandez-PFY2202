import { BASE_URL } from "./baseUrl"

export async function obtenerEntrenamientos({ signal, simularError = false } = {}) {
  const url = simularError
    ? `${BASE_URL}api/entrenamientos?error=500`
    : `${BASE_URL}api/entrenamientos`

  try {
    const respuesta = await fetch(url, { signal })

    if (!respuesta.ok) {
      let mensaje = "No fue posible obtener los entrenamientos."

      try {
        const datos = await respuesta.json()
        mensaje = datos.mensaje || mensaje
      } catch {
        // Se conserva el mensaje por defecto.
      }

      throw new Error(mensaje)
    }

    return await respuesta.json()
  } catch (error) {
    if (error.name === "AbortError") {
      throw error
    }

    if (error.message === "No fue posible obtener los entrenamientos.") {
      throw error
    }

    throw new Error("No fue posible conectar con el servicio de entrenamientos.")
  }
}

