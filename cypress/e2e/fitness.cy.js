describe("Fitness MFC - Pruebas E2E", () => {
  beforeEach(() => {
    cy.visit("")
  })

  it("muestra el inicio y navega al listado de entrenamientos", () => {
    cy.contains("Fitness MFC").should("be.visible")
    cy.contains("Ver entrenamientos").click()
    cy.url().should("include", "/entrenamientos")
    cy.contains("Entrenamientos disponibles").should("be.visible")
  })

  it("carga entrenamientos REST y muestra sus datos principales", () => {
    cy.contains("Ver entrenamientos").click()
    cy.contains("HIIT Cardio", { timeout: 10000 }).should("be.visible")
    cy.contains("30 minutos").should("be.visible")
    cy.contains("Cardio").should("be.visible")
  })

  it("abre un entrenamiento y muestra el detalle GraphQL", () => {
    cy.contains("Ver entrenamientos").click()
    cy.contains("HIIT Cardio", { timeout: 10000 }).should("be.visible")
    cy.contains("Ver detalle").first().click()
    cy.url().should("include", "/entrenamiento/hiit-cardio")
    cy.contains("320 calorías estimadas", { timeout: 10000 }).should("be.visible")
    cy.contains("Jumping jacks").should("be.visible")
    cy.contains("Burpees").should("be.visible")
  })

  it("muestra error REST y permite recuperar el listado", () => {
    cy.contains("Ver entrenamientos").click()
    cy.contains("HIIT Cardio", { timeout: 10000 }).should("be.visible")
    cy.contains("Simular error REST").click()
    cy.contains("Actualizar entrenamientos").click()
    cy.contains("No fue posible obtener los entrenamientos.", { timeout: 10000 })
      .should("be.visible")
    cy.contains("Reintentar").click()
    cy.contains("HIIT Cardio", { timeout: 10000 }).should("be.visible")
  })
})
