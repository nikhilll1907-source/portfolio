import { projectsData } from './projectsData'

/**
 * Central portfolio content & configuration for Nikhil Kumar.
 * Update remaining placeholders (photo, email, resumeUrl) whenever ready.
 */

export const personalInfo = {
  name: 'Nikhil Kumar',
  brandLabel: 'Nikhil Kumar',
  monogram: 'NK',
  role: 'Student Developer',
  tagline: 'DSA-Focused Developer | Java | Backend Engineering | AI-Powered Applications',
  institution: 'NIT Patna',
  locationPlaceholder: 'Patna, India',
  headlineTop: 'Solving Problems.',
  headlineBottom: 'Building Intelligent Systems.',
  intro: "Hi, I'm Nikhil Kumar.",
  bioShort:
    "I'm Nikhil Kumar, a developer passionate about Data Structures and Algorithms, backend engineering and building AI-powered applications.",
  availabilityText: 'NIT Patna · Open to learning & collaborations',
  profileImageUrl: '', // Optional: import a local photo or set a path in /public
  profileImageAlt: 'Profile image placeholder for Nikhil Kumar',
  email: 'nikhilll1907@gmail.com',
  emailIsPlaceholder: false,
  social: {
    github: {
      label: 'GitHub',
      url: 'https://github.com/nikhilll1907-source',
      handle: 'github.com/nikhilll1907-source',
      isPlaceholder: false,
    },
    leetcode: {
      label: 'LeetCode',
      url: 'https://leetcode.com/u/Nikhil_kumar26/',
      handle: 'leetcode.com/u/Nikhil_kumar26',
      isPlaceholder: false,
    },
    linkedin: {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/nikhil-kumar-01868038a/',
      handle: 'linkedin.com/in/nikhil-kumar-01868038a',
      isPlaceholder: false,
    },
  },
  leetcodeUsername: 'Nikhil_kumar26',
  resumeUrl: '', // Placeholder — add '/resume.pdf' inside public/ or an external link
  resumeIsPlaceholder: true,
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'leetcode', label: 'LeetCode' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

export const heroInterests = [
  'Java & DSA',
  'Backend Engineering',
  'AI-Powered Applications',
  'System Design & LLMs',
]

export const aboutContent = {
  eyebrow: 'About',
  heading: 'Algorithmic rigor, practical systems.',
  aboutMe: {
    title: 'About Me',
    paragraphs: [
      "I'm Nikhil Kumar, a B.Tech undergrad at NIT Patna building full-stack web apps, backend APIs, and AI-assisted tools—grounded in Java and Data Structures & Algorithms.",
      'I focus on turning complex workflows into responsive, reliable software—from realtime WebSocket communication and Node.js services to interactive React interfaces.',
    ],
    tags: ['NIT Patna', 'Java & Node.js', 'React & JavaScript', 'Open to Internships'],
  },
  education: {
    title: 'EDUCATION · IN PROGRESS',
    institution: 'NIT Patna',
    subtitle: 'B.Tech, Mechanical Engineering (Expected 2029)',
    noteLabel: 'FOCUS & COURSEWORK',
    note:
      'Undergraduate coursework alongside self-directed software engineering, data structures, and full-stack projects.',
  },
  languages: {
    title: 'Core Languages',
    subtitle: 'Java leads my DSA & problem-solving work, supported by complementary tools.',
    primary: 'Java',
    items: [
      { name: 'Java', role: 'Primary · DSA' },
      { name: 'MySQL', role: 'Databases' },
      { name: 'JavaScript', role: 'Web / Backend' },
      { name: 'Python', role: 'Additional' },
    ],
  },
  interests: {
    title: 'Main Focus Areas',
    items: [
      {
        label: 'DSA & Problem Solving',
        detail: 'Consistent algorithmic practice in Java across DP, trees, and graphs.',
        accent: 'purple',
      },
      {
        label: 'Backend Engineering',
        detail: 'Designing REST APIs, database schemas, and dependable server logic.',
        accent: 'blue',
      },
      {
        label: 'AI-Powered Applications',
        detail: 'Building practical apps powered by LLMs, context, and agentic workflows.',
        accent: 'purple',
      },
      {
        label: 'System Design',
        detail: 'Learning how scalable software components fit together cleanly.',
        accent: 'blue',
      },
    ],
  },
  philosophy: {
    title: 'Developer Philosophy',
    quote: 'Strong fundamentals make every system easier to build.',
    description:
      'Whether solving a hard algorithmic problem in Java or architecting an AI-assisted backend workflow, I prioritize clear logic, thoughtful trade-offs, and steady execution over shortcuts.',
  },
  personalInterests: {
    title: 'Beyond Code',
    description:
      'This slot is ready for your personal interests outside software — customize it with the books, sports, hobbies, or topics you enjoy.',
    items: [
      'Problem Solving',
      'Software Architecture',
      'Reading About AI',
      'Placeholder Hobby',
    ],
  },
}

export const skillCategories = [
  {
    id: 'dsa-programming',
    title: 'DSA & Programming',
    statusLabel: 'Core Focus',
    description: 'Primary problem-solving stack centered on Java and core algorithmic patterns.',
    accent: 'purple',
    items: [
      { name: 'Java', iconKey: 'java', mode: 'core' },
      { name: 'Data Structures', iconKey: 'structures', mode: 'core' },
      { name: 'Algorithms', iconKey: 'algorithms', mode: 'core' },
      { name: 'Problem Solving', iconKey: 'solving', mode: 'core' },
      { name: 'Dynamic Programming', iconKey: 'dp', mode: 'core' },
      { name: 'Trees', iconKey: 'trees', mode: 'core' },
      { name: 'Graphs', iconKey: 'graphs', mode: 'core' },
    ],
  },
  {
    id: 'backend-ai',
    title: 'Backend & AI',
    statusLabel: 'Building & Exploring',
    description: 'Server-side engineering foundations paired with modern LLM-powered application workflows.',
    accent: 'blue',
    items: [
      { name: 'Node.js & Express', iconKey: 'backend', mode: 'core' },
      { name: 'REST APIs', iconKey: 'api', mode: 'core' },
      { name: 'MongoDB', iconKey: 'database', mode: 'core' },
      { name: 'RAG', iconKey: 'llm', mode: 'exploring' },
      { name: 'AI Applications', iconKey: 'ai', mode: 'exploring' },
      { name: 'LangGraph Agents', iconKey: 'ai', mode: 'exploring' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    statusLabel: 'Used in Projects',
    description: 'UI technologies used to build responsive interfaces for full-stack applications.',
    accent: 'purple',
    items: [
      { name: 'React', iconKey: 'react', mode: 'core' },
      { name: 'JavaScript', iconKey: 'javascript', mode: 'core' },
      { name: 'HTML', iconKey: 'html', mode: 'core' },
      { name: 'CSS', iconKey: 'css', mode: 'core' },
      { name: 'Tailwind CSS', iconKey: 'tailwind', mode: 'core' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    statusLabel: 'Daily Workflow',
    description: 'Essential tooling for version control, code organization, and collaboration.',
    accent: 'blue',
    items: [
      { name: 'Git', iconKey: 'git', mode: 'core' },
      { name: 'GitHub', iconKey: 'github', mode: 'core' },
      { name: 'VS Code', iconKey: 'vscode', mode: 'core' },
      { name: 'IntelliJ IDEA', iconKey: 'intellij', mode: 'core' },
      { name: 'Postman', iconKey: 'postman', mode: 'core' },
      { name: 'MongoDB Compass', iconKey: 'compass', mode: 'core' },
      { name: 'Docker', iconKey: 'docker', mode: 'core' },
      { name: 'Vercel', iconKey: 'vercel', mode: 'core' },
      { name: 'Render', iconKey: 'render', mode: 'core' },
    ],
  },
]

export const backendAiFocus = {
  eyebrow: 'Engineering Focus',
  heading: 'Backend systems & AI-powered applications.',
  description:
    'Key engineering areas I am actively studying, practicing, and exploring through coursework and personal builds.',
  backend: {
    title: 'Backend & Data Systems',
    badge: 'Core',
    summary:
      'Focused on designing clean server-side logic, structured APIs, and dependable data layers that power real software.',
    topics: [
      'API Design & Auth',
      'Relational & NoSQL',
      'Caching & Queues',
      'Realtime (WebSockets)',
      'System Reliability',
      'Schema Modeling',
    ],
  },
  ai: {
    title: 'Applied AI & LLM Systems',
    badge: 'Shipping',
    summary:
      'Applied AI and LLM workflows for retrieval, tool use, structured outputs, and reliable context-aware experiences.',
    topics: [
      'RAG & Retrieval',
      'Tool / Function Calling',
      'Structured Outputs',
      'Evals & Guardrails',
      'Context & Memory',
      'Streaming UX',
    ],
  },
}

export const journeySteps = [
  {
    stage: 'Stage 01',
    title: 'Programming foundations',
    description:
      'Establishing core logic, control flow, modular functions, and structured ways of approaching problems.',
    focus: ['Foundations', 'Clean Logic', 'CS Basics'],
    accent: 'purple',
  },
  {
    stage: 'Stage 02',
    title: 'Java and DSA',
    description:
      'Using Java as my primary language to master object-oriented fundamentals and core data structures.',
    focus: ['Java', 'Arrays & Lists', 'Trees & Graphs'],
    accent: 'blue',
  },
  {
    stage: 'Stage 03',
    title: 'Algorithmic problem-solving',
    description:
      'Sharpening pattern recognition, time-space optimization, and contest consistency through regular practice on LeetCode.',
    focus: ['Dynamic Programming', 'Greedy & Graphs', 'LeetCode'],
    accent: 'purple',
  },
  {
    stage: 'Stage 04',
    title: 'Frontend development',
    description:
      'Learning responsive UI development with HTML, CSS, JavaScript, React, and Tailwind CSS to bring applications to life.',
    focus: ['React', 'JavaScript', 'Tailwind CSS'],
    accent: 'blue',
  },
  {
    stage: 'Stage 05',
    title: 'Backend engineering',
    description:
      'Focusing on REST APIs, database concepts, authentication, data management, and scalable backend architecture.',
    focus: ['REST APIs', 'Databases', 'System Design'],
    accent: 'purple',
  },
  {
    stage: 'Stage 06',
    title: 'AI-powered application development',
    description:
      'Exploring LLM integration, prompt engineering, conversational AI, memory/context management, and agentic workflows.',
    focus: ['LLMs', 'AI Agents', 'Agentic Workflows'],
    accent: 'blue',
  },
]

export { projectsData }
