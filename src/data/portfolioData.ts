export interface NavItem {
  label: string
  href: string
  id: string
}

export interface SkillItem {
  name: string
  tag?: string
}

export interface SkillCategory {
  id: string
  title: string
  shortLabel: string
  subtitle: string
  accent: 'violet' | 'blue' | 'purple' | 'cyan' | 'indigo'
  skills: SkillItem[]
}

export interface ExperienceItem {
  id: string
  company: string
  role: string
  period: string
  category: string
  highlight?: string
  achievements: string[]
  technologies: string[]
}

export interface ProjectItem {
  id: string
  title: string
  tagline: string
  description: string[]
  technologies: string[]
  architectureType: 'interview' | 'resume'
  githubUrl?: string
  liveDemoUrl?: string
}

export interface CertificationItem {
  id: string
  issuer: string
  title: string
  domain: string
  accent: string
}

export const PERSONAL_INFO = {
  name: 'RAJKUMAR S',
  displayHeading: 'RAJKUMAR S.',
  subtitle: 'AI/ML Engineer & Computer Vision Developer.',
  roleLine: 'AI/ML Engineer | Computer Vision | Deep Learning',
  location: 'Chennai, Tamil Nadu, India',
  email: 'raj1265065@gmail.com',
  phone: '7550283607',
  linkedin: 'https://linkedin.com/in/rajkumar-s-6b1a8236a',
  photoUrl: `${import.meta.env.BASE_URL}rajkumar-photo.jpg`,
  resumeUrl: `${import.meta.env.BASE_URL}Rajkumar_S_Resume.pdf`,
  resumeFileName: 'Rajkumar_S_Resume.pdf',
  summary:
    'AI/ML Engineer with hands-on experience in Computer Vision, Object Detection, Deep Learning, and NLP. Skilled in building end-to-end AI applications using YOLO, Python, TensorFlow, and modern web frameworks. Experienced in developing predictive models, agentic workflows, and practical computer vision solutions.',
} as const

export const EDUCATION = {
  institution: 'DMI Engineering College',
  location: 'Chennai, Tamil Nadu',
  degree: 'B.E. Artificial Intelligence and Machine Learning',
  cgpa: '7/10',
  expectedGraduation: '2027',
} as const

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Certifications', href: '#certifications', id: 'certifications' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai-ml',
    title: 'AI / ML & Computer Vision',
    shortLabel: 'AI / ML',
    subtitle: 'Vision pipelines, deep learning architectures, NLP & agentic LLM workflows',
    accent: 'violet',
    skills: [
      { name: 'Machine Learning' },
      { name: 'Deep Learning' },
      { name: 'Computer Vision' },
      { name: 'YOLO' },
      { name: 'Object Detection' },
      { name: 'NLP' },
      { name: 'LLM' },
      { name: 'RAG' },
      { name: 'OpenCV' },
      { name: 'TensorFlow' },
      { name: 'Scikit-learn' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    shortLabel: 'Programming',
    subtitle: 'Core languages and backend application foundations',
    accent: 'blue',
    skills: [{ name: 'Python' }, { name: 'C' }, { name: 'Django' }],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    shortLabel: 'Data Analytics',
    subtitle: 'Exploratory analysis, business intelligence & visual storytelling',
    accent: 'cyan',
    skills: [
      { name: 'Power BI' },
      { name: 'Microsoft Excel' },
      { name: 'Data Analysis' },
      { name: 'Data Visualization' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    shortLabel: 'Databases',
    subtitle: 'Relational, document & cloud data warehousing systems',
    accent: 'purple',
    skills: [
      { name: 'MySQL' },
      { name: 'MongoDB' },
      { name: 'Snowflake' },
      { name: 'Oracle' },
    ],
  },
  {
    id: 'dev-tools',
    title: 'Development & Tools',
    shortLabel: 'Dev & Tools',
    subtitle: 'Modern web interfaces, APIs, containerization & annotation tooling',
    accent: 'indigo',
    skills: [
      { name: 'React' },
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'FastAPI' },
      { name: 'Flask' },
      { name: 'Git' },
      { name: 'Docker' },
      { name: 'Supabase' },
      { name: 'WebSocket' },
      { name: 'LabelImg' },
    ],
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'lifo',
    company: 'Lifo Technologies Pvt Ltd',
    role: 'ML Intern',
    period: 'October 2026',
    category: 'Computer Vision',
    highlight: '8,000+ Images Annotated · Real-Time YOLO Pipelines',
    achievements: [
      'Audited and labeled 8000+ images for object detection datasets, ensuring high-quality annotations.',
      'Trained and optimized YOLO-based deep learning models for real-time object detection pipelines.',
      'Applied Python, OpenCV, and deep learning frameworks for model training, evaluation, and deployment.',
    ],
    technologies: ['Python', 'YOLO', 'OpenCV', 'Object Detection', 'Deep Learning'],
  },
  {
    id: 'thiranex',
    company: 'Thiranex Skill Development and Future Tech',
    role: 'Web Development Intern',
    period: 'June 2026',
    category: 'Full-Stack Web',
    highlight: 'Responsive UI & RESTful Backend Integration',
    achievements: [
      'Built responsive web applications using HTML, CSS, JavaScript, and React.',
      'Worked with REST APIs, Flask/FastAPI, MySQL/MongoDB, Git, and basic deployment workflows.',
    ],
    technologies: ['React', 'JavaScript', 'HTML', 'CSS', 'FastAPI', 'Flask', 'MySQL', 'MongoDB', 'Git'],
  },
  {
    id: 'systemtron',
    company: 'Systemtron',
    role: 'Python Programming Intern',
    period: 'June 2026',
    category: 'Python & Data',
    highlight: 'OOP Architecture & Data Visualization',
    achievements: [
      'Developed Python scripts and mini-applications using data structures, OOP, file handling, and exception handling.',
      'Used Pandas and Matplotlib for data processing and visualization.',
    ],
    technologies: ['Python', 'OOP', 'Pandas', 'Matplotlib', 'Data Processing'],
  },
  {
    id: 'stax-tech',
    company: 'Stax Tech Pvt Ltd',
    role: 'AI/ML Intern',
    period: 'July 2025',
    category: 'Predictive Modeling',
    highlight: 'Feature Engineering & ML Evaluation',
    achievements: [
      'Worked on AI/ML projects involving data analysis, model development, and predictive modeling.',
      'Applied Python, scikit-learn, and TensorFlow for preprocessing, feature engineering, and model evaluation.',
    ],
    technologies: ['Python', 'Scikit-learn', 'TensorFlow', 'Data Analysis', 'Predictive Modeling'],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-interview-platform',
    title: 'AI-Based Interview Platform',
    tagline: 'Automated Candidate Assessment & NLP Evaluation Engine',
    description: [
      'Developed an AI-powered platform to automate initial candidate assessment using NLP techniques.',
      'Analyzed candidate responses and generated performance scores based on relevance and communication quality.',
      'Built an interactive interface for online interviews and automated evaluation reports.',
    ],
    technologies: ['Python', 'NLP', 'Machine Learning', 'FastAPI', 'React', 'TypeScript'],
    architectureType: 'interview',
  },
  {
    id: 'agentic-resume-screening',
    title: 'Agentic Resume Screening App',
    tagline: 'LLM-Driven Candidate Extraction & Agentic Matching Workflow',
    description: [
      'Developed an AI-driven resume screening application to automate candidate profile analysis and shortlisting.',
      'Used NLP and LLMs to extract skills, education, experience, and relevant information from resumes.',
      'Designed an agentic workflow to compare candidate profiles with job requirements and generate relevance-based insights.',
    ],
    technologies: ['Python', 'NLP', 'LLM', 'Machine Learning'],
    architectureType: 'resume',
  },
]

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ey-microsoft',
    issuer: 'EY & Microsoft',
    title: 'AI Skills Passport',
    domain: 'Artificial Intelligence',
    accent: 'from-violet-500/20 to-sky-500/20',
  },
  {
    id: 'edunet',
    issuer: 'Edunet',
    title: 'Full Stack Web Development',
    domain: 'Web Engineering',
    accent: 'from-blue-500/20 to-indigo-500/20',
  },
  {
    id: 'linkedin-learning',
    issuer: 'LinkedIn Learning',
    title: 'AI/ML Foundation',
    domain: 'Machine Learning',
    accent: 'from-sky-500/20 to-violet-500/20',
  },
  {
    id: 'ibm',
    issuer: 'IBM',
    title: 'Introduction to AI',
    domain: 'AI Fundamentals',
    accent: 'from-purple-500/20 to-blue-500/20',
  },
]
