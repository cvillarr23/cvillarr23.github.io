export const SITE_NAME = 'Conor Villarreal';
export const SITE_URL = 'https://conorvillarreal.com';
export const GITHUB_URL = 'https://github.com/cvillarr23';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/conor-villarreal/';

// Stays null until the live demo ships (cvillarr23/fantasy-project#133).
export const DEMO_URL: string | null = null;
export const DOCS_URL = 'https://fantasy-docs.roo-net.cc';

export interface Repo {
  name: string;
  url: string;
  summary: string;
}

const repo = (name: string, summary: string): Repo => ({
  name,
  url: `${GITHUB_URL}/${name}`,
  summary,
});

// The fantasy project's public repositories.
export const FANTASY_REPOS: Repo[] = [
  repo('fantasy-project', 'Epics, cross-repo planning and the docs site'),
  repo('fantasy-core-pipeline', 'FastAPI control plane, ingestion, solvers and the job launcher'),
  repo('fantasy-browser-worker', 'Node.js bots that act on ESPN and verify each change'),
  repo('fantasy-web-ui', 'React console for lineups, matchups, waivers, trades and draft day'),
  repo('fantasy-infra', 'Helm chart, Kustomize manifests, job catalog, dashboards and alerts'),
];
