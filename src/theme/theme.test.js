import theme from "./theme"

describe("theme", () => {
  test("usa paleta fitness", () => {
    expect(theme.palette.primary.main).toBe("#2e7d32")
    expect(theme.palette.secondary.main).toBe("#ff9800")
    expect(theme.shape.borderRadius).toBe(14)
  })
})

