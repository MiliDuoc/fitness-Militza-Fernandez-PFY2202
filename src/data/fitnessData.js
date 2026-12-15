export const entrenamientos = [
  {
    id: "hiit-cardio",
    titulo: "HIIT Cardio",
    duracion: 30,
    categoria: "Cardio",
    nivel: "Intermedio",
    descripcion: "Intervalos de alta intensidad para mejorar resistencia y capacidad cardiovascular."
  },
  {
    id: "fuerza-total",
    titulo: "Fuerza Total",
    duracion: 45,
    categoria: "Fuerza",
    nivel: "Intermedio",
    descripcion: "Rutina de cuerpo completo enfocada en fuerza y control técnico."
  },
  {
    id: "movilidad-activa",
    titulo: "Movilidad Activa",
    duracion: 25,
    categoria: "Movilidad",
    nivel: "Inicial",
    descripcion: "Sesión suave para mejorar movilidad, postura y rango de movimiento."
  },
  {
    id: "core-express",
    titulo: "Core Express",
    duracion: 20,
    categoria: "Core",
    nivel: "Inicial",
    descripcion: "Trabajo breve de zona media para estabilidad y control corporal."
  }
]

export const detallesEntrenamientos = {
  "hiit-cardio": {
    calorias: 320,
    ejercicios: [
      { nombre: "Jumping jacks", series: 4, repeticiones: "40 segundos" },
      { nombre: "Mountain climbers", series: 4, repeticiones: "30 segundos" },
      { nombre: "Burpees", series: 4, repeticiones: "12 repeticiones" }
    ]
  },
  "fuerza-total": {
    calorias: 280,
    ejercicios: [
      { nombre: "Sentadillas", series: 4, repeticiones: "12 repeticiones" },
      { nombre: "Flexiones", series: 3, repeticiones: "10 repeticiones" },
      { nombre: "Zancadas", series: 3, repeticiones: "12 por pierna" }
    ]
  },
  "movilidad-activa": {
    calorias: 120,
    ejercicios: [
      { nombre: "Rotación torácica", series: 3, repeticiones: "10 por lado" },
      { nombre: "Movilidad de cadera", series: 3, repeticiones: "12 repeticiones" },
      { nombre: "Estiramiento dinámico", series: 3, repeticiones: "45 segundos" }
    ]
  },
  "core-express": {
    calorias: 160,
    ejercicios: [
      { nombre: "Plancha", series: 3, repeticiones: "40 segundos" },
      { nombre: "Dead bug", series: 3, repeticiones: "12 por lado" },
      { nombre: "Bird dog", series: 3, repeticiones: "10 por lado" }
    ]
  }
}
