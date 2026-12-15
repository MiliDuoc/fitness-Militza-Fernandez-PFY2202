import { Button, Card, CardActions, CardContent, Chip, Stack, Typography } from "@mui/material"
import { Link } from "react-router-dom"

function EntrenamientoCard({ entrenamiento }) {
  return (
    <Card variant="outlined" sx={{ height: "100%", borderRadius: 3 }}>
      <CardContent>
        <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: "wrap" }}>
          <Chip label={entrenamiento.categoria} color="primary" size="small" />
          <Chip label={entrenamiento.nivel} variant="outlined" size="small" />
        </Stack>

        <Typography variant="h5" fontWeight={800} gutterBottom>
          {entrenamiento.titulo}
        </Typography>

        <Typography color="text.secondary" sx={{ mb: 2 }}>
          {entrenamiento.descripcion}
        </Typography>

        <Typography fontWeight={700}>
          Duración: {entrenamiento.duracion} minutos
        </Typography>
      </CardContent>

      <CardActions>
        <Button
          component={Link}
          to={`/entrenamiento/${entrenamiento.id}`}
          variant="contained"
        >
          Ver detalle
        </Button>
      </CardActions>
    </Card>
  )
}

export default EntrenamientoCard

