export interface SkillLine {
  category: string;
  items: string[];
}

export const skills: SkillLine[] = [
  {
    category: 'Frontend',
    items: ['React', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Zod validation', 'Rate limiting'],
  },
  {
    category: 'Database & Auth',
    items: ['MongoDB', 'Mongoose', 'JWT', 'bcrypt', 'Nodemailer'],
  },
  {
    category: 'Tooling & Testing',
    items: ['Git', 'GitHub', 'Vite', 'Jest & Supertest', 'Netlify'],
  },
];
