export const entrenamientos = [
  {
    id: "dance-fit",
    titulo: "Dance Fit",
    duracion: 35,
    categoria: "Cardio",
    nivel: "Inicial",
    descripcion: "Rutina dinámica de baile orientada a mejorar resistencia y coordinación."
  },
  {
    id: "power-bands",
    titulo: "Power Bands",
    duracion: 40,
    categoria: "Fuerza",
    nivel: "Intermedio",
    descripcion: "Entrenamiento de fuerza utilizando bandas elásticas y ejercicios funcionales."
  },
  {
    id: "yoga-flow",
    titulo: "Yoga Flow",
    duracion: 30,
    categoria: "Flexibilidad",
    nivel: "Inicial",
    descripcion: "Secuencia de movilidad, equilibrio y respiración para mejorar flexibilidad corporal."
  },
  {
    id: "boxing-fitness",
    titulo: "Boxing Fitness",
    duracion: 25,
    categoria: "Cardio",
    nivel: "Intermedio",
    descripcion: "Sesión inspirada en boxeo para desarrollar resistencia, coordinación y agilidad."
  }
]

export const detallesEntrenamientos = {
  "dance-fit": {
    calorias: 280,
    ejercicios: [
      { nombre: "Paso lateral", series: 4, repeticiones: "45 segundos" },
      { nombre: "Rodillas arriba", series: 4, repeticiones: "40 segundos" },
      { nombre: "Secuencia de baile", series: 3, repeticiones: "2 minutos" }
    ]
  },

  "power-bands": {
    calorias: 260,
    ejercicios: [
      { nombre: "Sentadilla con banda", series: 4, repeticiones: "12 repeticiones" },
      { nombre: "Remo con banda", series: 3, repeticiones: "12 repeticiones" },
      { nombre: "Press de hombros", series: 3, repeticiones: "10 repeticiones" }
    ]
  },

  "yoga-flow": {
    calorias: 140,
    ejercicios: [
      { nombre: "Saludo al sol", series: 3, repeticiones: "5 ciclos" },
      { nombre: "Postura del guerrero", series: 3, repeticiones: "30 segundos por lado" },
      { nombre: "Postura del niño", series: 2, repeticiones: "60 segundos" }
    ]
  },

  "boxing-fitness": {
    calorias: 300,
    ejercicios: [
      { nombre: "Jab y cross", series: 4, repeticiones: "45 segundos" },
      { nombre: "Ganchos alternados", series: 4, repeticiones: "30 segundos" },
      { nombre: "Desplazamiento defensivo", series: 3, repeticiones: "45 segundos" }
    ]
  }
}

