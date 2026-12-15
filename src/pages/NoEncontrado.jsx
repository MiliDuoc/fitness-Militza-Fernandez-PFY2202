import { Box, Button, Typography } from "@mui/material"
import { Link } from "react-router-dom"

function NoEncontrado() {
  return (
    <Box sx={{ py: 8, textAlign: "center" }}>
      <Typography variant="h2" fontWeight={900}>404</Typography>
      <Typography sx={{ mb: 3 }}>La página solicitada no existe.</Typography>
      <Button component={Link} to="/" variant="contained">Volver al inicio</Button>
    </Box>
  )
}

export default NoEncontrado

