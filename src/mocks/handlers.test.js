/** @jest-environment node */
import { setupServer } from "msw/node"
import { handlers } from "./handlers"

const server = setupServer(...handlers)
beforeAll(() => server.listen({ onUnhandledRequest: "error" }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe("MSW Fitness", () => {
  test("REST lista entrenamientos", async () => {
    const respuesta = await fetch("http://localhost/api/entrenamientos")
    const datos = await respuesta.json()
    expect(respuesta.status).toBe(200)
    expect(datos).toHaveLength(4)
    expect(datos[0].titulo).toBe("HIIT Cardio")
  })

  test("REST responde 500 simulado", async () => {
    const respuesta = await fetch("http://localhost/api/entrenamientos?error=500")
    const datos = await respuesta.json()
    expect(respuesta.status).toBe(500)
    expect(datos.mensaje).toBe("No fue posible obtener los entrenamientos.")
  })

  test("GraphQL entrega ejercicios y calorías", async () => {
    const respuesta = await fetch("http://localhost/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `query GetEntrenamientoDetalle($id: String!) {
          entrenamiento(id: $id) { titulo calorias ejercicios { nombre series repeticiones } }
        }`,
        variables: { id: "hiit-cardio" }
      })
    })
    const resultado = await respuesta.json()
    expect(resultado.data.entrenamiento.calorias).toBe(320)
    expect(resultado.data.entrenamiento.ejercicios[0].nombre).toBe("Jumping jacks")
  })

  test("GraphQL informa entrenamiento inexistente", async () => {
    const respuesta = await fetch("http://localhost/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `query GetEntrenamientoDetalle($id: String!) {
          entrenamiento(id: $id) { titulo }
        }`,
        variables: { id: "no-existe" }
      })
    })
    const resultado = await respuesta.json()
    expect(resultado.errors[0].message).toBe("Entrenamiento no encontrado.")
  })
})
