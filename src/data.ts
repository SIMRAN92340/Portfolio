export const profile = {
  name: 'Simran',
  role: 'Software Developer · Full Stack Developer · AI/ML Enthusiast',
  intro: 'I build software, explore AI, and turn ideas into experiences.',
  email: 'simrandhanda577@gmail.com',
  github: 'https://github.com/YOUR_GITHUB_USERNAME',
  linkedin: 'https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME/',
  resume: '/Simran-Resume.pdf',
}

export const skills = [
  { name: 'Programming', items: ['C++', 'Python', 'Java', 'JavaScript'] },
  { name: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React.js'] },
  { name: 'Backend', items: ['FastAPI', 'Spring Boot', 'Node.js'] },
  { name: 'Database', items: ['MySQL', 'SQLite', 'Firebase'] },
  { name: 'AI / ML', items: ['Machine Learning', 'Deep Learning', 'TensorFlow', 'Keras', 'OpenCV'] },
  { name: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Docker'] },
]

export const projects = [
  {
    name: 'CVInsight',
    type: 'AI · BACKEND',
    text: 'An AI-assisted resume analysis application. The implementation uses FastAPI to extract text from PDF and DOCX files, then sends the content to a Grok-powered analysis layer.',
    stack: ['Python', 'FastAPI', 'Grok API', 'PDFPlumber', 'python-docx'],
    url: 'https://github.com/SIMRAN92340/CVInsight',
    status: 'Repository linked',
    number: '01',
  },
  {
    name: 'Docker Full Stack Application',
    type: 'FULL STACK · DOCKER',
    text: 'A containerized full-stack application with a React + Vite frontend and an Express + Socket.IO backend, using a multi-stage Docker build.',
    stack: ['React', 'Vite', 'Node.js', 'Express', 'Socket.IO', 'Docker'],
    status: 'Repository link to add',
    number: '02',
  },
]

export const education = {
  course: 'B.Tech in Computer Science & Engineering (Artificial Intelligence)',
  school: 'Galgotias University',
  years: '2023 — 2027',
  result: 'CGPA 7.99/10 · Expected graduation 2027',
}
