// All personal content lives here, so updating the site only means editing this file.

export const profile = {
  name: 'Hoang Van Huy',
  shortName: 'Huy',
  role: 'Java Developer',
  tagline:
    'Computer Science graduate from Douglas College (Canada) who enjoys building secure, well-structured backend applications with Java and Spring Boot.',
  email: 'hoangvanhuy2405@gmail.com',
  phone: '+84 827 240 502',
  phoneHref: 'tel:+84827240502',
  location: 'Vietnam · open to on-site, hybrid and remote roles',
  github: 'https://github.com/hoangvanhuy24052002',
  linkedin: 'https://www.linkedin.com/in/vhuyh2405',
  resume: '/Hoang_Van_Huy_CV.pdf',
  siteCode: 'https://github.com/hoangvanhuy24052002/My-Portfolio-',
};

export const projects = [
  {
    title: 'Spring Boot Banking App',
    badge: 'Featured · Team project',
    description:
      'Online banking web app with checking, savings, credit card and loan accounts, money transfers and an admin dashboard. Secured with Spring Security using BCrypt password hashing and ADMIN/USER role-based access.',
    contribution:
      'I built the user profile pages, the transaction pages for bank and credit card accounts, loan transactions end to end, and the admin dashboard actions.',
    technologies: ['Java 17', 'Spring Boot 3', 'Spring Security', 'Spring Data JPA', 'Thymeleaf', 'H2'],
    codeLink: 'https://github.com/hoangvanhuy24052002/spring-boot-banking-app',
    liveLink: 'https://sb-banking-app-tau.vercel.app',
    accent: 'java',
  },
  {
    title: 'Job Application Tracker',
    badge: 'Featured · Full-stack project',
    description:
      'Web app for keeping a job hunt in one place: a drag-and-drop board by hiring stage, interview notes, search, and a summary with your interview rate. Live on Vercel with a Neon PostgreSQL database.',
    contribution:
      'Spring Boot REST API secured with BCrypt and expiring JWTs, with every query scoped to the logged-in user. Flyway migrations, per-field validation errors and Swagger docs. Tested with JUnit 5, Mockito and Testcontainers, with CI on GitHub Actions and a Docker image.',
    technologies: ['Java 21', 'Spring Boot 3', 'Spring Security', 'JWT', 'PostgreSQL', 'Flyway', 'JavaScript', 'Docker', 'Testcontainers'],
    codeLink: 'https://github.com/hoangvanhuy24052002/Job-tracker',
    liveLink: 'https://jobtracker-free.vercel.app',
    accent: 'java',
  },
  {
    title: 'Cinema Booking System',
    badge: 'Featured · Concurrency & testing',
    description:
      'Movie-ticket web app: browse a week of showtimes, pick seats on a live seat map, reserve and cancel. Admins schedule showtimes and manage every booking. Two people can never get the same seat, even when they click at the same moment.',
    contribution:
      'Seat reservations lock the seat rows in PostgreSQL (SELECT … FOR UPDATE, always in the same order, so overlapping requests queue up without deadlocks). A Postgres exclusion constraint blocks overlapping showtimes in a hall. A Testcontainers test sends 20 parallel requests for one seat and checks exactly one wins; with the lock removed, all 20 do. JWT with USER/ADMIN roles, Flyway, Docker and GitHub Actions.',
    technologies: ['Java 21', 'Spring Boot 3', 'Spring Data JPA', 'PostgreSQL', 'Transactions & locking', 'JWT', 'JUnit 5', 'Mockito', 'Testcontainers', 'Docker'],
    codeLink: 'https://github.com/hoangvanhuy24052002/Booking-system',
    liveLink: 'https://marquee-booking.vercel.app',
    accent: 'java',
  },
  {
    title: 'Sit&Chill Café Ordering App',
    badge: 'Featured · Full-stack + mobile',
    description:
      'Order-ahead pickup for a Vietnamese café in Burnaby, BC: a 33-item menu with sizes and options, cart, checkout, live order status with pickup numbers, and a staff board for the baristas. A website plus an iOS/Android app, in English, French and Vietnamese, with a dark "Night Chill" mode.',
    contribution:
      'Prices and BC taxes (GST/PST) are calculated on the server, never trusted from the browser. Supabase PostgreSQL with row-level security on every table, Stripe payments in test mode, daily pickup numbers in Pacific time, and WCAG AA colour contrast checked by tests. One monorepo shared by the Next.js site and the Expo app, tested with Vitest, pgTAP and Playwright.',
    technologies: ['TypeScript', 'Next.js', 'React', 'React Native (Expo)', 'Supabase', 'PostgreSQL', 'Stripe', 'Tailwind CSS', 'Vitest', 'Playwright'],
    codeLink: null,
    liveLink: 'https://sit-and-chill.vercel.app',
    accent: 'web',
  },
  {
    title: 'ShopHub E-Commerce Store',
    badge: 'Full-stack project',
    description:
      'Full-stack MERN store with product search, category filters, reviews, a persistent cart, a 3-step checkout with PayPal sandbox payments, and order history.',
    contribution:
      'Secured with JWT authentication, bcrypt password hashing and admin-only routes. Prices are recalculated on the server, and an admin dashboard manages products, orders and users.',
    technologies: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB', 'JWT', 'PayPal'],
    codeLink: 'https://github.com/hoangvanhuy24052002/E-commerce-Project',
    liveLink: null,
    accent: 'web',
  },
  {
    title: 'Task Manager',
    badge: 'Personal project',
    description:
      'Lightweight task board in plain JavaScript. Add tasks with due dates and categories, mark them complete, filter by category or status, and keep everything saved in localStorage.',
    contribution: null,
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'localStorage'],
    codeLink: 'https://github.com/hoangvanhuy24052002/task-manger',
    liveLink: null,
    accent: 'js',
  },
];

export const skillGroups = [
  {
    category: 'Backend',
    skills: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Security', 'JWT', 'Spring Data JPA / Hibernate', 'Transactions & locking', 'Flyway', 'REST APIs', 'Maven', 'Node.js', 'Express', 'Stripe payments'],
  },
  {
    category: 'Frontend & Mobile',
    skills: ['React', 'Next.js', 'TypeScript', 'React Native (Expo)', 'Redux', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Thymeleaf', 'Bootstrap', 'Android (Android Studio)'],
  },
  {
    category: 'Databases',
    skills: ['PostgreSQL', 'Supabase', 'MySQL', 'H2', 'MongoDB', 'SQLite'],
  },
  {
    category: 'Tools & Practices',
    skills: ['Git & GitHub', 'GitHub Actions', 'Docker', 'JUnit 5', 'Mockito', 'Testcontainers', 'Vitest', 'Playwright', 'Accessibility (WCAG)', 'Swagger / OpenAPI', 'IntelliJ IDEA', 'VS Code', 'Agile / Scrum'],
  },
];

export const learning = ['Cloud deployment (Vercel, Render)', 'PostgreSQL in production'];
