export interface Project {
  title: string;
  href: string;
  summary: string;
  tags: string[];
}

// One entry per project card on the home page, newest first.
export const projects: Project[] = [
  {
    title: 'Devbox',
    href: '/projects/devbox',
    summary:
      'A self-hosted development environment for running coding agents in parallel: browser terminals, agent status, messages between sessions and a shared Chrome.',
    tags: ['Python', 'Kubernetes', 'Docker', 'Zellij', 'Claude Code'],
  },
  {
    title: 'Fantasy',
    href: '/projects/fantasy',
    summary:
      'A system that runs an ESPN fantasy football team: it picks lineups, claims waivers, scores trades and drafts, then verifies every change against ESPN.',
    tags: ['Python', 'Node.js', 'React', 'Kubernetes', 'RabbitMQ'],
  },
];
