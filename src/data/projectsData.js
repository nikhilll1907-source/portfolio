/**
 * Editable Project Showcase Array
 * -----------------------------------------------------------------------------
 * Add, remove, or update projects here.
 * "Trello – Modern Project Management" is populated from verified inspection
 * of the live Vercel deployment and its public GitHub repositories.
 */

export const projectsData = [
  {
    id: 'trello-project-management',
    title: 'Trello – Modern Project Management',
    subtitle: 'Trellis Workspace',
    status: 'Deployed · Full-Stack & AI',
    summary:
      'A full-stack collaborative project-management workspace (branded in-app as Trellis Workspace) featuring JWT authentication, organization workspaces, member invitations, project boards with issue cards and comments, WebSocket-powered board chat, and integrated AI board assistance built with LangGraph and LangChain.',
    highlights: [
      'Protected auth flow with signup, login, email verification, and password reset',
      'Organization workspaces, member invitations, project boards, issue modals, and comments',
      'Real-time board messaging powered by WebSockets (ws)',
      'AI board assistant and actions panel orchestrated with LangGraph & MongoDB checkpoints',
    ],
    stack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'React Router',
      'Node.js',
      'Express',
      'MongoDB',
      'WebSockets',
      'LangGraph',
    ],
    accent: 'blue',
    layout: 'hero',
    previewLabel: 'Trellis Workspace — Authenticated App Preview (Live app opens sign-in)',
    previewStyle: 'kanban',
    githubUrl: 'https://github.com/nikhilll1907-source/trello-frontend',
    backendGithubUrl: 'https://github.com/nikhilll1907-source/trello-backend',
    liveUrl: 'https://trello-frontend-mu.vercel.app/',
    isPlaceholder: false,
  },
  // {
  //   id: 'project-slot-backend-ai',
  //   title: 'AI & Backend Project Slot',
  //   status: 'Placeholder · Upcoming Slot',
  //   summary:
  //     'Reserved slot for your next backend service or LLM-powered application — document the API architecture, data modeling decisions, and prompt/agent workflow once ready.',
  //   stack: ['Backend', 'REST APIs', 'LLMs'],
  //   accent: 'purple',
  //   layout: 'half',
  //   previewLabel: 'Screenshot Placeholder — 16:10',
  //   previewStyle: 'matrix',
  //   githubUrl: '',
  //   liveUrl: '',
  //   isPlaceholder: true,
  // },
  // {
  //   id: 'project-slot-java-dsa',
  //   title: 'Java & DSA Project Slot',
  //   status: 'Placeholder · Upcoming Slot',
  //   summary:
  //     'Reserved slot for a Java-based utility, system design prototype, or algorithmic showcase to complement your ongoing LeetCode problem-solving work.',
  //   stack: ['Java', 'DSA', 'System Design'],
  //   accent: 'blue',
  //   layout: 'half',
  //   previewLabel: 'Screenshot Placeholder — 16:10',
  //   previewStyle: 'nodes',
  //   githubUrl: '',
  //   liveUrl: '',
  //   isPlaceholder: true,
  // },
]
