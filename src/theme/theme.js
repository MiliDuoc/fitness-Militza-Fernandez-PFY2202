import { createTheme } from "@mui/material/styles"

const theme = createTheme({
  palette: {
    primary: { main: "#2e7d32", dark: "#1b5e20" },
    secondary: { main: "#ff9800" },
    background: { default: "#f4f7f4" }
  },
  shape: { borderRadius: 14 },
  typography: { fontFamily: '"Segoe UI", Arial, sans-serif' }
})

export default theme

