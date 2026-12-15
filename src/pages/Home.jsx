import { Box, Button, Chip, Stack, Typography } from "@mui/material"
import { Link } from "react-router-dom"

function Home() {
  return (
    <Box
      sx={{
        p: { xs: 3, md: 6 },
        borderRadius: 5,
        color: "white",
        background: "linear-gradient(135deg, #1b5e20 0%, #43a047 60%, #8bc34a 100%)"
      }}
    >
      <Chip label="SEMANA 8 · CALIDAD FRONTEND" sx={{ mb: 2, bgcolor: "white" }} />
      <Typography variant="h2" fontWeight={900} gutterBottom>
        Fitness MFC
      </Typography>
      <Typography variant="h6" sx={{ maxWidth: 720, mb: 3 }}>
        Registra y sigue tus planes de ejercicio con entrenamientos de cardio,
        fuerza, movilidad y core.
      </Typography>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <Button component={Link} to="/entrenamientos" variant="contained" color="secondary">
          Ver entrenamientos
        </Button>
      </Stack>
    </Box>
  )
}

export default Home

