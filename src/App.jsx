import { AppBar, Box, Button, Container, Toolbar, Typography } from "@mui/material"
import { Link } from "react-router-dom"
import AppRoutes from "./routes/AppRoutes"

function App() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f4f7f4" }}>
      <AppBar position="static" elevation={0} sx={{ bgcolor: "#1b5e20" }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
            <Typography
              component={Link}
              to="/"
              variant="h6"
              sx={{ color: "white", textDecoration: "none", fontWeight: 900 }}
            >
              Fitness MFC
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              <Button component={Link} to="/" sx={{ color: "white" }}>
                Inicio
              </Button>
              <Button
                component={Link}
                to="/entrenamientos"
                variant="outlined"
                sx={{ color: "white", borderColor: "rgba(255,255,255,.7)" }}
              >
                Entrenamientos
              </Button>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        <AppRoutes />
      </Container>
    </Box>
  )
}

export default App

