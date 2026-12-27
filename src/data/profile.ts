// Todo el contenido del portafolio se edita aquí.

export type Project = {
  name: string
  summary: string
  detail: string
  tech: string[]
  url: string
}

export type Job = {
  company: string
  role: string
  period: string
  summary: string
  tech: string[]
}

export type Course = {
  name: string
  school: string
  year: string
}

export const profile = {
  name: 'Luis Carvajal',
  photo: '/luis-carvajal.jpg',
  location: 'Buenos Aires, Argentina',
  headline: 'Full-stack engineer con React, Java, Go y Node.js',
  intro:
    'Construyo interfaces web, microfrontends y APIs. He trabajado en productos de inversión en Ualá y en una plataforma interna de atención al cliente para Claro. También desarrollo Matchpoint, una plataforma para clubes de tenis y pádel.',
  github: 'https://github.com/ishyru27',
  linkedin: 'https://www.linkedin.com/in/luiscarvajal-dev/',
}

const repo = (name: string) => `${profile.github}/${name}`

export const featured = {
  name: 'Matchpoint',
  summary: 'Plataforma para clubes, profesores y jugadores de tenis y pádel',
  detail:
    'Reúne en un solo lugar las reservas de canchas, los torneos, las clases y los pagos con Mercado Pago. Incluye un ranking ELO y un asistente con IA que consulta horarios y reserva por WhatsApp.',
  url: 'https://usematchpoint.com/inicio',
  image: '/matchpoint.jpg',
  imageAlt: 'Página de inicio de Matchpoint: «Encontrá rivales. Gestioná tu club.»',
  parts: [
    {
      name: 'Backend',
      detail: 'API serverless en Go, con pruebas y despliegue automatizados.',
      tech: ['Go', 'AWS Lambda', 'DynamoDB', 'SQS', 'Cognito'],
    },
    {
      name: 'Web',
      detail: 'Paneles separados para el club, el profesor, el jugador y el personal.',
      tech: ['Next.js', 'TypeScript', 'TanStack Query', 'Tailwind CSS'],
    },
    {
      name: 'App móvil',
      detail: 'Búsqueda de rivales por nivel, partidos, chat y ranking.',
      tech: ['React Native', 'Expo', 'TypeScript'],
    },
  ],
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

export const projects: Project[] = [
  {
    name: 'api-pharmacy',
    summary: 'Encuentra la farmacia más cercana a un paciente',
    detail:
      'Recibe la latitud y longitud del paciente y devuelve la farmacia más próxima. También permite dar de alta farmacias.',
    tech: ['Java 11', 'Spring Boot', 'JPA', 'H2', 'OpenAPI'],
    url: repo('api-pharmacy'),
  },
]

export const skills = [
  { area: 'Backend', items: ['Java y Spring Boot', 'Go', 'Node.js y TypeScript', 'NestJS y Express', 'REST y GraphQL'] },
  { area: 'Web y móvil', items: ['React y Next.js', 'Microfrontends', 'Module Federation', 'React Native', 'Android con Kotlin'] },
  { area: 'Nube y despliegue', items: ['AWS Lambda, SQS y Cognito', 'Terraform', 'Docker y OpenShift', 'Jenkins', 'CloudWatch y Grafana'] },
  { area: 'Bases de datos', items: ['PostgreSQL', 'DynamoDB', 'Oracle'] },
]

export const experience: Job[] = [
  {
    company: 'Ualá',
    role: 'Full-stack engineer en Wealth (inversiones)',
    period: 'Septiembre de 2024 a noviembre de 2026',
    summary:
      'Funcionalidades de inversión para la app de clientes y las herramientas internas de soporte. Responsable de la entrega frontend en una arquitectura de microfrontends, en coordinación con los equipos que construyen los servicios en Go sobre AWS.',
    tech: ['React', 'TypeScript', 'Webpack', 'Module Federation'],
  },
  {
    company: 'Weplan Latam',
    role: 'Full-stack developer para Claro',
    period: 'Septiembre de 2021 a septiembre de 2024',
    summary:
      'Desarrollo del Portal Experiencia al Cliente, una plataforma interna de alto uso para los equipos de soporte. Varios módulos sobre microfrontends con despliegue independiente, entre ellos uno de cobertura que apoya las decisiones diarias de soporte.',
    tech: ['React', 'Microfrontends'],
  },
]

export const courses: Course[] = [
  { name: 'Nest: desarrollo backend escalable con Node', school: 'DevTalles', year: '2024' },
  { name: 'Fundamentos de TypeScript', school: 'Platzi', year: '2022' },
  { name: 'Java Full Stack', school: 'Codo a Codo', year: '2020' },
  { name: 'Introducción a bases de datos y SQL', school: 'EducacionIT', year: '2019' },
  { name: 'Programación orientada a objetos', school: 'Codo a Codo', year: '2018' },
  { name: 'Java para no programadores', school: 'EducacionIT', year: '2018' },
]
