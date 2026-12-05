import type { Project } from '../types/portfolio.ts'

export const projects: Project[] = [

  {
    id: 'hackathon-registration-portal',
    title: 'Hackathon Registration Portal',
    subtitle: 'Full-Stack MERN Authentication & Registration System',
    featured: true,
    year: '2026',
    badge: 'Featured Project',
    description:
      'A full-stack hackathon registration platform built with the MERN stack. Participants can create accounts, verify their email addresses through OTP, log in securely, and submit hackathon registrations with academic details, project information, and team members.',
    techStack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'React Router',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'bcrypt',
      'Nodemailer',
      'Zod',
    ],
    liveUrl: 'https://hackathon-registration-portal-six.vercel.app/',
    githubUrl: 'https://github.com/aadi-devx97/hackathon-registration-portal',
    demoAvailable: true,

    caseStudy: {
      overview:
        'The Hackathon Registration Portal is a full-stack MERN application designed to manage the complete participant registration journey. It includes account creation, email verification, secure authentication, hackathon registration, and a participant dashboard.',

      problemStatement:
        'Hackathon registration requires more than a simple form. Participants need to verify their email addresses, submit academic and project details, register team members, and receive confirmation. The application brings these workflows together while protecting participant data.',

      architecture: {
        frontend: [
          'React application built using Vite',
          'Tailwind CSS for responsive user interface styling',
          'React Router for navigation between application pages',
          'Dynamic team-member fields and participant registration forms',
          'Frontend validation and backend API integration',
        ],

        backend: [
          'Node.js and Express.js REST API',
          'Structured routes, controllers, and service layers',
          'Authentication endpoints for signup, OTP verification, resend OTP, and login',
          'Hackathon registration endpoints for submitting and retrieving entries',
          'Nodemailer integration for OTP and confirmation emails',
        ],

        database: [
          'MongoDB database with Mongoose',
          'User and hackathon registration data managed through backend models',
          'Participant registration retrieval through authenticated endpoints',
        ],

        security: [
          'Password hashing using bcrypt',
          'Six-digit email OTP verification with hashed storage',
          'OTP expiration after 10 minutes and resend functionality',
          'JWT-based authentication and protected routes',
          'Zod backend validation',
          'Rate limiting on authentication and OTP endpoints',
          'Duplicate-registration prevention',
        ],
      },

      keyHighlights: [
        'Email OTP verification with hashed storage, expiration, and resend functionality',
        'JWT-based authentication with protected application routes',
        'Dynamic team-member registration with academic and project details',
        'Automated registration confirmation emails using Nodemailer',
        'Backend input validation using Zod',
        'Rate limiting and duplicate-registration prevention',
        'Participant dashboard displaying registration details',
      ],

      futureImprovements: [
        'Administrator dashboard for managing hackathon registrations',
        'Advanced registration analytics and reporting',
        'Expanded automated testing for complete registration workflows',
      ],
    },
  },

  {
    id: 'productivity-dashboard-v2',
    title: 'Productivity Dashboard V2',
    subtitle: 'Full-Stack MERN Task & Workflow System',
    featured: false,
    year: 'Around August 2026',
    badge: 'Full Stack App',
    description:
      'A full-stack MERN productivity dashboard with JWT authentication, bcrypt password hashing, user-scoped task management, search and filtering, productivity statistics, mission tracking, a calendar widget, and persistent dark/light themes. Includes 26 automated backend tests using Jest and Supertest.',
    techStack: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Mongoose',
      'JWT',
      'bcrypt',
      'React Router',
      'Context API',
    ],
    liveUrl: 'https://productivity-dashboard-x.netlify.app/',
    githubUrl: 'https://github.com/aadi-devx97/productivity-dashboard',
    demoAvailable: true,
  },
  {
    id: 'notes-app',
    title: 'Authenticated Notes App',
    subtitle: 'Full-Stack Note Management with MongoDB & JWT',
    featured: false,
    year: 'April 2026',
    badge: 'Full-Stack App',
    description:
      'A full-stack authenticated notes application built with Node.js, Express, MongoDB Atlas, and modular JavaScript. Features bcrypt password hashing, protected API endpoints, real-time note search, timestamps, and live character counting.',
    techStack: [
      'JavaScript (ES6+)',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Mongoose',
      'JWT',
      'bcrypt',
      'HTML5/CSS3',
    ],
    liveUrl: 'https://notes-app-x97.netlify.app/',
    githubUrl: 'https://github.com/aadi-devx97/notes-app',
    demoAvailable: true,
  },
  
  {
    id: 'weather-app',
    title: 'Modern Weather App',
    subtitle: 'Live Forecast & Geolocation Application',
    featured: false,
    year: 'Jan 2026',
    badge: 'Frontend API App',
    description:
      'A real-time meteorological application powered by the OpenWeatherMap API. Features city-based searching, browser geolocation lookup, dynamic weather-based backgrounds, temperature unit conversion (°C / °F), and local storage caching.',
    techStack: [
      'JavaScript (ES6+)',
      'OpenWeatherMap API',
      'HTML5',
      'CSS3',
      'Geolocation API',
    ],
    githubUrl: 'https://github.com/aadi-devx97/weather-app',
    liveUrl: 'https://weather-app-x97.netlify.app/',
    demoAvailable: true,
  },
]

/**
 * Helper to retrieve the active featured project.
 * Falls back to the first project in the list if none has `featured: true`.
 */
export function getFeaturedProject(): Project {
  return projects.find((p) => p.featured) || projects[0]
}

/**
 * Helper to retrieve non-featured projects for the grid display.
 */
export function getOtherProjects(): Project[] {
  return projects.filter((p) => !p.featured)
}
