import { Box, Button, Checkbox, FormControlLabel, Typography } from "@mui/material"
import { useCallback, useState } from "react"
import EntrenamientoCard from "../components/EntrenamientoCard"
import ErrorPeticion from "../components/ErrorPeticion"
import EstadoCarga from "../components/EstadoCarga"
import usePeticion from "../hooks/usePeticion"
import { obtenerEntrenamientos } from "../services/entrenamientosApi"

function Entrenamientos() {
  const [simularError, setSimularError] = useState(false)
  const [usarError, setUsarError] = useState(false)

  const consultar = useCallback(
    (signal) => obtenerEntrenamientos({ signal, simularError: usarError }),
    [usarError]
  )

  const { datos, cargando, error, reintentar } = usePeticion(consultar)

  const actualizar = () => setUsarError(simularError)

  const recuperar = () => {
    setSimularError(false)
    if (usarError) {
      setUsarError(false)
    } else {
      reintentar()
    }
  }

  return (
    <Box>
      <Typography variant="overline" color="primary" fontWeight={800}>
        PLANES DE EJERCICIO
      </Typography>
      <Typography variant="h3" fontWeight={900} gutterBottom>
        Entrenamientos disponibles
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Selecciona una rutina y consulta sus ejercicios, repeticiones y calorias estimadas.
      </Typography>

      <Box sx={{ display: "flex", gap: 2, alignItems: "center", flexWrap: "wrap", mb: 3 }}>
        <FormControlLabel
          control={
            <Checkbox
              checked={simularError}
              onChange={(evento) => setSimularError(evento.target.checked)}
            />
          }
          label="Simular error REST"
        />
        <Button variant="outlined" onClick={actualizar}>
          Actualizar entrenamientos
        </Button>
      </Box>

      {cargando && <EstadoCarga mensaje="Consultando entrenamientos mediante REST..." />}

      {!cargando && error && (
        <ErrorPeticion mensaje={error} onReintentar={recuperar} />
      )}

      {!cargando && !error && (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
            gap: 2
          }}
        >
          {(datos || []).map((entrenamiento) => (
            <EntrenamientoCard key={entrenamiento.id} entrenamiento={entrenamiento} />
          ))}
        </Box>
      )}
    </Box>
  )
}

export default Entrenamientos

