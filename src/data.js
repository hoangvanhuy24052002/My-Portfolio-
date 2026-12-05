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
    liveLink: null,
    accent: 'java',
  },
  {
    title: 'E-Commerce Website',
    badge: 'In progress',
    description:
      'Full-stack MERN store. The user account REST API is done: registration, JWT-based login and admin-only routes protected by middleware, with Redux Toolkit managing login state on the React front end.',
    contribution: 'Next: product catalogue, shopping cart and order checkout.',
    technologies: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    codeLink: null,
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
    skills: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Security', 'Spring Data JPA / Hibernate', 'REST APIs', 'Maven', 'Node.js', 'Express'],
  },
  {
    category: 'Frontend & Mobile',
    skills: ['React', 'Redux', 'JavaScript', 'HTML5', 'CSS3', 'Thymeleaf', 'Bootstrap', 'Android (Android Studio)'],
  },
  {
    category: 'Databases',
    skills: ['PostgreSQL', 'MySQL', 'H2', 'MongoDB', 'SQLite'],
  },
  {
    category: 'Tools & Practices',
    skills: ['Git & GitHub', 'IntelliJ IDEA', 'VS Code', 'Agile / Scrum'],
  },
];

export const learning = ['JUnit 5', 'Mockito', 'Docker', 'PostgreSQL in production'];
