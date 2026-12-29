import type { Content } from './profile'

export const en: Content = {
  profile: {
    name: ['Luis', 'Carvajal', 'Salazar'],
    photo: '/luis-carvajal-cancha.webp',
    location: 'Villa del Parque, Buenos Aires, Argentina',
    headline: 'Full-stack engineer working with React, Java, Go and Node.js',
    intro: [
      'At Ualá I worked on the frontend and backend of investments: MEP dollar, mutual funds and official-rate dollars. I also spent four years on the portal Claro’s support team uses to help its customers.',
      'Today I’m building Matchpoint end to end: API, web and mobile app for tennis and padel clubs.',
    ],
    linkedin: 'https://www.linkedin.com/in/luiscarvajal-dev/',
  },
  featured: {
    name: 'Matchpoint',
    summary: 'A platform for tennis and padel clubs, coaches and players',
    detail:
      'It brings court bookings, tournaments, lessons and Mercado Pago payments together in one place. It includes an ELO ranking and an AI assistant that checks availability and books over WhatsApp.',
    url: 'https://usematchpoint.com/inicio',
    image: '/matchpoint.jpg',
    imageAlt: 'Matchpoint home page',
    web: {
      title: 'Web panel',
      text: 'For working at a computer. Each person signs in with their own account and sees only what they need for their job.',
      shots: [
        { src: '/matchpoint-club.webp', name: 'The club', text: 'Sees every court for the day on one screen: who booked, at what time and what still needs confirming.' },
        { src: '/matchpoint-profesor.webp', name: 'The coach', text: 'Plans lessons, takes attendance and, if it rains, cancels them from the same schedule.' },
        { src: '/matchpoint-jugador.webp', name: 'The player', text: 'Books a court and keeps up with matches, tournaments and results.' },
        { src: '/matchpoint-personal.webp', name: 'The staff', text: 'Know what to clean, in what order, and how much of the shift is done.' },
      ],
    },
    app: {
      title: 'Mobile app',
      text: 'For players, on their phone. They find someone to play with and set up the match without calling the club.',
      shots: [
        { src: '/matchpoint-app-inicio.jpg', name: 'Choose how to play', text: 'With a court already booked, or looking for an opponent to arrange one.' },
        { src: '/matchpoint-app-red.jpg', name: 'Challenge your people', text: 'Friends and rivals with their level, one tap away from a match or a message.' },
        { src: '/matchpoint-app-club.jpg', name: 'Book the court', text: 'Compare surfaces and prices, and book a slot.' },
      ],
    },
  },
  vision: {
    name: 'Tennis Vision',
    summary: 'An Android prototype that analyzes the court with the camera',
    detail:
      'You mark the four corners and the app rebuilds the court in real meters. On top of that, a YOLO model running on the phone itself tracks the ball to count hits and bounces and estimate its speed.',
    tech: ['Kotlin', 'Jetpack Compose', 'CameraX', 'ONNX Runtime', 'YOLO', 'Room'],
    shots: [
      { src: '/swift-vision-1.jpg', caption: 'You mark the corners' },
      { src: '/swift-vision-2.jpg', caption: 'The court is calibrated' },
    ],
    note: 'Screenshots of the app in an emulator, with a drawn test court.',
  },
  about: {
    title: 'My name is Luis Carvajal Salazar',
    lead: 'I’m from Venezuela. I was born in Macuto, right by the beach, and I’ve lived in Argentina since 2017. I have two cats.',
    image: '/luis-tenis.webp',
    story: [
      {
        title: 'Into technology since I was a kid',
        text: [
          'I’ve liked technology since I was little, so I kept studying everything I could about it.',
          'I started with Java and databases, then moved on to the web, the cloud and mobile apps.',
        ],
      },
      {
        title: 'What I do today',
        text: [
          'I build custom software, and I’ve worked for large companies.',
          'For four years I worked on the portal Claro’s agents use: when someone calls with a problem, that’s where they find how to help. At Ualá I worked on investments, both in the app people use and in the tool support uses to assist them. I was there, for example, when Argentina lifted its currency controls.',
          'I’m also creating Matchpoint, a platform for tennis and padel clubs and players. It’s where my work meets the sport I play.',
        ],
      },
    ],
    hobbiesTitle: 'When I close the laptop',
    hobbies: [
      { name: 'Tennis', text: 'I play as an amateur, at an intermediate level. That’s me in the photo.' },
      { name: 'Chess', text: 'Another one-on-one game, but sitting down.' },
      { name: 'Music and sports', text: 'Both keep me company in my free time.' },
    ],
  },
  skills: [
    { area: 'Backend', items: ['Java and Spring Boot', 'Go', 'Node.js and TypeScript', 'NestJS and Express', 'REST and GraphQL'] },
    { area: 'Web and mobile', items: ['React and Next.js', 'Microfrontends', 'Module Federation', 'React Native', 'Android with Kotlin'] },
    { area: 'Cloud and deployment', items: ['AWS Lambda, SQS, SNS and Cognito', 'Terraform', 'Docker and OpenShift', 'Jenkins', 'CloudWatch and Grafana'] },
    { area: 'Databases', items: ['PostgreSQL', 'DynamoDB', 'Oracle'] },
  ],
  experience: [
    {
      company: 'Ualá',
      role: 'Full-stack engineer, Wealth (investments)',
      period: 'October 2024 to November 2026',
      summary:
        'I worked on investments at Ualá, an Argentine fintech, from both sides: the app customers use and the internal tool support uses to run them.',
      points: [
        'Frontend of the internal tool, with modules to operate the MEP dollar, manage mutual funds and track the daily cash position.',
        'Adding and removing investment products in real time.',
        'Backend in Go and Java for the mobile app and the internal tool, with SQS and SNS messaging and Grafana alerts.',
        'Changes to official-rate dollars when Argentina lifted its currency controls, and work on the launch of Plus.',
        'Getting the internal tool ready for other teams to build on.',
      ],
      tech: ['Go', 'Java', 'React', 'TypeScript', 'Module Federation', 'AWS SQS and SNS', 'Grafana'],
    },
    {
      company: 'Weplan Latam',
      role: 'Full-stack developer for Claro',
      period: 'September 2021 to October 2025',
      summary:
        'When you call Claro, one of the region’s largest phone carriers, the agent who answers works with PEC, its customer experience portal. With your ID or customer number they find everything they need to help you. Building that portal was my main job.',
      points: [
        'Coverage map: antennas and signal, from 2G to 5G, for Argentina, Paraguay and Uruguay.',
        'Modules to view the customer’s details, all their lines grouped together and their device, by IMEI.',
        'Next Best Response: gathers information from several microservices and guides the agent through 11 steps to a diagnosis.',
        'Refinancing, inside the account module, where I spent the most time: in 7 steps it offers customers the best option for their debt. Built in Java with Spring Boot.',
        'React frontend with microfrontends: the search page is the main application and loads each module with Webpack and Module Federation.',
        'A GraphQL layer that orchestrates services in Node.js and Java, plus many APIs for internal processes.',
      ],
      tech: ['Java', 'Spring Boot', 'Node.js', 'GraphQL', 'React', 'Webpack', 'Module Federation'],
    },
  ],
  ui: {
    nav: { inicio: 'Home', experiencia: 'Experience', proyectos: 'Projects', 'sobre-mi': 'About me', contacto: 'Contact' },
    navLabel: 'Main',
    settings: 'Language and appearance',
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
    titles: { inicio: 'Luis Carvajal Salazar', 'sobre-mi': 'About me | Luis Carvajal Salazar' },
    experience: 'Experience',
    technologies: 'Technologies',
    contact: 'Let’s talk',
    seeProjects: 'See projects',
    seeExperience: 'See my experience',
    visit: 'Visit usematchpoint.com',
    portraitAlt: 'Luis Carvajal Salazar at a tennis stadium',
    tennisAlt: 'Luis about to hit the ball on a clay court at night',
    webAlt: 'Matchpoint web panel',
    appAlt: 'Matchpoint mobile app',
  },
}
