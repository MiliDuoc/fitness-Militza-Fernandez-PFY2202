import { Box, CircularProgress, Typography } from "@mui/material"

function EstadoCarga({ mensaje = "Cargando..." }) {
  return (
    <Box sx={{ py: 6, textAlign: "center" }}>
      <CircularProgress size={34} />
      <Typography sx={{ mt: 2 }} color="text.secondary">
        {mensaje}
      </Typography>
    </Box>
  )
}

export default EstadoCarga

