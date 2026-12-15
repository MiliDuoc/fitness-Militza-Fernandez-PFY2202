import { delay, graphql, http, HttpResponse } from "msw"
import { detallesEntrenamientos, entrenamientos } from "../data/fitnessData"

export const handlers = [
  http.get("*/api/entrenamientos", async ({ request }) => {
    await delay(250)
    const url = new URL(request.url)

    if (url.searchParams.get("error") === "500") {
      return HttpResponse.json(
        { mensaje: "No fue posible obtener los entrenamientos." },
        { status: 500 }
      )
    }

    return HttpResponse.json(entrenamientos)
  }),

  graphql.query("GetEntrenamientoDetalle", async ({ variables }) => {
    await delay(250)
    const entrenamiento = entrenamientos.find((item) => item.id === variables.id)
    const detalle = detallesEntrenamientos[variables.id]

    if (!entrenamiento || !detalle) {
      return HttpResponse.json({
        errors: [{ message: "Entrenamiento no encontrado." }]
      })
    }

    return HttpResponse.json({
      data: {
        entrenamiento: {
          ...entrenamiento,
          ...detalle
        }
      }
    })
  })
]

