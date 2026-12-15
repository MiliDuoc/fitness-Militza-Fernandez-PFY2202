import { Alert, AlertTitle, Box, Button, Card, CardContent, Chip, Stack, Typography } from "@mui/material"
import { gql } from "@apollo/client"
import { useQuery } from "@apollo/client/react"
import { Link, useParams } from "react-router-dom"
import EstadoCarga from "../components/EstadoCarga"

export const GET_ENTRENAMIENTO_DETALLE = gql`
  query GetEntrenamientoDetalle($id: String!) {
    entrenamiento(id: $id) {
      id
      titulo
      duracion
      categoria
      nivel
      descripcion
      calorias
      ejercicios {
        nombre
        series
        repeticiones
      }
    }
  }
`

function EntrenamientoDetalle() {
  const { id } = useParams()
  const { data, loading, error, refetch } = useQuery(GET_ENTRENAMIENTO_DETALLE, {
    variables: { id },
    fetchPolicy: "network-only"
  })

  if (loading) {
    return <EstadoCarga mensaje="Consultando detalle mediante GraphQL..." />
  }

  if (error || !data?.entrenamiento) {
    return (
      <Alert severity="error">
        <AlertTitle>No pudimos cargar el entrenamiento</AlertTitle>
        <Typography sx={{ mb: 1 }}>{error?.message || "Entrenamiento no encontrado."}</Typography>
        <Button color="inherit" onClick={() => refetch()}>
          Reintentar consulta
        </Button>
      </Alert>
    )
  }

  const entrenamiento = data.entrenamiento

  return (
    <Box>
      <Button component={Link} to="/entrenamientos" sx={{ mb: 2 }}>
        ← Volver a entrenamientos
      </Button>

      <Card variant="outlined" sx={{ borderRadius: 4, mb: 3 }}>
        <CardContent>
          <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: "wrap" }}>
            <Chip label={entrenamiento.categoria} color="primary" />
            <Chip label={entrenamiento.nivel} variant="outlined" />
          </Stack>
          <Typography variant="h3" fontWeight={900} gutterBottom>
            {entrenamiento.titulo}
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            {entrenamiento.descripcion}
          </Typography>
          <Typography fontWeight={700}>
            {entrenamiento.duracion} minutos · {entrenamiento.calorias} calorias estimadas
          </Typography>
        </CardContent>
      </Card>

      <Typography variant="h4" fontWeight={900} gutterBottom>
        Ejercicios
      </Typography>

      <Box sx={{ display: "grid", gap: 2 }}>
        {entrenamiento.ejercicios.map((ejercicio) => (
          <Card key={ejercicio.nombre} variant="outlined">
            <CardContent>
              <Typography variant="h6" fontWeight={800}>
                {ejercicio.nombre}
              </Typography>
              <Typography color="text.secondary">
                {ejercicio.series} series · {ejercicio.repeticiones}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  )
}

export default EntrenamientoDetalle

