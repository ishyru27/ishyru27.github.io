export type Job = {
  company: string
  role: string
  period: string
  summary: string
  points?: string[]
  tech: string[]
}

export const profile = {
  name: ['Luis', 'Carvajal', 'Salazar'],
  photo: '/luis-carvajal-cancha.webp',
  location: 'Villa del Parque, Ciudad Autónoma de Buenos Aires, Argentina',
  headline: 'Full-stack engineer con React, Java, Go y Node.js',
  intro: [
    'En Ualá trabajé en el frontend y el backend de inversiones: dólar MEP, fondos comunes y dólar oficial. También trabajé cuatro años en el portal con el que el soporte de Claro atiende a sus clientes.',
    'Hoy construyo Matchpoint de punta a punta: API, web y app móvil para clubes de tenis y pádel.',
  ],
  linkedin: 'https://www.linkedin.com/in/luiscarvajal-dev/',
}

export const featured = {
  name: 'Matchpoint',
  summary: 'Plataforma para clubes, profesores y jugadores de tenis y pádel',
  detail:
    'Reúne en un solo lugar las reservas de canchas, los torneos, las clases y los pagos con Mercado Pago. Incluye un ranking ELO y un asistente con IA que consulta horarios y reserva por WhatsApp.',
  url: 'https://usematchpoint.com/inicio',
  image: '/matchpoint.jpg',
  imageAlt: 'Página de inicio de Matchpoint: «Encontrá rivales. Gestioná tu club.»',
  web: {
    title: 'Panel web',
    text: 'Para trabajar desde la computadora. Cada persona entra con su cuenta y ve solo lo que necesita para su tarea.',
    shots: [
      { src: '/matchpoint-club.webp', name: 'El club', text: 'Ve todas las canchas del día en una pantalla: quién reservó, a qué hora y qué falta confirmar.' },
      { src: '/matchpoint-profesor.webp', name: 'El profesor', text: 'Organiza sus clases, toma asistencia y, si llueve, las suspende desde la misma agenda.' },
      { src: '/matchpoint-jugador.webp', name: 'El jugador', text: 'Reserva una cancha y sigue sus partidos, sus torneos y sus resultados.' },
      { src: '/matchpoint-personal.webp', name: 'El personal', text: 'Sabe qué limpiar, en qué orden y cuánto lleva hecho del turno.' },
    ],
  },
  app: {
    title: 'App móvil',
    text: 'Para el jugador, en el teléfono. Encuentra con quién jugar y organiza el partido sin llamar al club.',
    shots: [
      { src: '/matchpoint-app-inicio.jpg', name: 'Elige cómo jugar', text: 'Con una cancha ya reservada o buscando rival para coordinar.' },
      { src: '/matchpoint-app-red.jpg', name: 'Desafía a su gente', text: 'Amigos y rivales con su nivel, a un toque de un partido o un mensaje.' },
      { src: '/matchpoint-app-club.jpg', name: 'Reserva la cancha', text: 'Compara superficies y precios, y reserva su turno.' },
    ],
  },
}

export const vision = {
  name: 'Tennis Vision',
  summary: 'Prototipo de Android que analiza la cancha con la cámara',
  detail:
    'Se marcan las cuatro esquinas y la app reconstruye la cancha en metros reales. Sobre esa base, un modelo YOLO que corre en el propio teléfono sigue la pelota para contar golpes y piques y estimar la velocidad.',
  tech: ['Kotlin', 'Jetpack Compose', 'CameraX', 'ONNX Runtime', 'YOLO', 'Room'],
  shots: [
    { src: '/swift-vision-1.jpg', caption: 'Se marcan las esquinas' },
    { src: '/swift-vision-2.jpg', caption: 'La cancha queda calibrada' },
  ],
  note: 'Capturas de la app en un emulador, con una cancha de prueba dibujada.',
}

export const about = {
  title: 'Me llamo Luis Carvajal Salazar',
  lead: 'Soy de Venezuela. Nací en Macuto, frente a la playita, y desde 2017 vivo en Argentina. Tengo dos gatos.',
  image: '/luis-tenis.webp',
  story: [
    {
      title: 'La tecnología, desde pequeño',
      text: [
        'Desde pequeño me gustó la tecnología, así que me fui estudiando todo lo referente a ella.',
        'Empecé con Java y las bases de datos, y seguí con la web, la nube y las apps móviles.',
      ],
    },
    {
      title: 'Lo que hago hoy',
      text: [
        'Desarrollo software a medida y he trabajado para grandes empresas.',
        'Durante cuatro años trabajé en el portal que usan los asesores de Claro: cuando alguien llama con un problema, ahí encuentran cómo ayudarlo. En Ualá trabajé en inversiones: en la app que usa la gente y en la herramienta con la que soporte la acompaña. Me tocó, por ejemplo, el levantamiento del cepo al dólar oficial.',
        'También estoy creando Matchpoint, una plataforma para clubes y jugadores de tenis y pádel. Ahí se juntan mi trabajo y el deporte que juego.',
      ],
    },
  ],
  hobbiesTitle: 'Cuando cierro la computadora',
  hobbies: [
    { name: 'Tenis', text: 'Juego como amateur, a nivel intermedio. El de la foto soy yo.' },
    { name: 'Ajedrez', text: 'Otro juego de uno contra uno, pero sentado.' },
    { name: 'Música y deporte', text: 'Los dos me acompañan en el tiempo libre.' },
  ],
}

export const skills = [
  { area: 'Backend', items: ['Java y Spring Boot', 'Go', 'Node.js y TypeScript', 'NestJS y Express', 'REST y GraphQL'] },
  { area: 'Web y móvil', items: ['React y Next.js', 'Microfrontends', 'Module Federation', 'React Native', 'Android con Kotlin'] },
  { area: 'Nube y despliegue', items: ['AWS Lambda, SQS, SNS y Cognito', 'Terraform', 'Docker y OpenShift', 'Jenkins', 'CloudWatch y Grafana'] },
  { area: 'Bases de datos', items: ['PostgreSQL', 'DynamoDB', 'Oracle'] },
]

export const experience: Job[] = [
  {
    company: 'Ualá',
    role: 'Full-stack engineer en Wealth (inversiones)',
    period: 'Octubre de 2024 a noviembre de 2026',
    summary:
      'Trabajé en las inversiones de Ualá desde los dos lados: la app que usan los clientes y la herramienta interna con la que soporte las opera.',
    points: [
      'Frontend de la herramienta interna, con módulos para operar el dólar MEP, administrar fondos comunes de inversión y seguir la posición monetaria del día.',
      'Alta y baja de productos de inversión en tiempo real.',
      'Backend en Go y Java para la app móvil y para la herramienta interna, con mensajería en SQS y SNS y alertas en Grafana.',
      'Cambios en dólar oficial por el levantamiento del cepo, y colaboración en el lanzamiento de Plus.',
      'Preparación de la herramienta interna para que otros equipos pudieran sumarse.',
    ],
    tech: ['Go', 'Java', 'React', 'TypeScript', 'Module Federation', 'AWS SQS y SNS', 'Grafana'],
  },
  {
    company: 'Weplan Latam',
    role: 'Full-stack developer para Claro',
    period: 'Septiembre de 2021 a octubre de 2025',
    summary:
      'Cuando llamas a Claro, el asesor que te atiende trabaja con PEC, el Portal Experiencia al Cliente. Con tu documento o tu número de cliente encuentra todo lo que necesita para ayudarte. Construir ese portal fue mi trabajo principal.',
    points: [
      'Web de cobertura: un mapa de antenas y señal, de 2G a 5G, para Argentina, Paraguay y Uruguay.',
      'Módulos para ver los datos del cliente, todas sus líneas agrupadas y su equipo, a partir del IMEI.',
      'Next Best Response: reúne la información de varios microservicios y guía al asesor en 11 pasos hasta un diagnóstico.',
      'Refinanciación, dentro del módulo de cuenta, a la que más tiempo le dediqué: en 7 pasos ofrece al cliente la mejor opción según su deuda. Hecha en Java con Spring Boot.',
      'Frontend en React con microfrontends: el buscador es la aplicación principal y carga cada módulo con Webpack y Module Federation.',
      'Una capa de GraphQL que orquesta los servicios en Node.js y Java, además de muchas API para procesos internos.',
    ],
    tech: ['Java', 'Spring Boot', 'Node.js', 'GraphQL', 'React', 'Webpack', 'Module Federation'],
  },
]

export const ui = {
  nav: { inicio: 'Inicio', experiencia: 'Experiencia', proyectos: 'Proyectos', 'sobre-mi': 'Sobre mí', contacto: 'Contacto' },
  navLabel: 'Principal',
  settings: 'Idioma y apariencia',
  toDark: 'Cambiar a modo oscuro',
  toLight: 'Cambiar a modo claro',
  titles: { inicio: 'Luis Carvajal Salazar', 'sobre-mi': 'Sobre mí | Luis Carvajal Salazar' },
  experience: 'Experiencia',
  technologies: 'Tecnologías',
  contact: 'Hablemos',
  seeProjects: 'Ver proyectos',
  seeExperience: 'Ver mi experiencia',
  visit: 'Visitar usematchpoint.com',
  portraitAlt: 'Luis Carvajal Salazar en un estadio de tenis',
  tennisAlt: 'Luis por pegarle a la pelota en una cancha de polvo de ladrillo, de noche',
  webAlt: 'Panel web de Matchpoint',
  appAlt: 'App móvil de Matchpoint',
}

export const es = { profile, featured, vision, about, skills, experience, ui }
export type Content = typeof es
