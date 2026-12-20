import {
  siDocker,
  siN8n,
  siNestjs,
  siNextdotjs,
  siPostgresql,
  siPython,
  siReact,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons';

// The tools most of Alex's own code is written with (measured over his repos, 2026-12-20).
// The About section lists them all as "What I use most"; the hero shows the ones marked
// `hero` as logos (six fit one row; Alex's pick, 2026-12-20).
export const primaryTools: { icon: SimpleIcon; hero?: boolean; monochrome?: boolean }[] = [
  { icon: siTypescript, hero: true },
  { icon: siPython, hero: true },
  { icon: siReact },
  // The Next.js brand color is black: follow the theme instead.
  { icon: siNextdotjs, hero: true, monochrome: true },
  { icon: siNestjs, hero: true },
  { icon: siPostgresql, hero: true },
  { icon: siDocker },
  { icon: siN8n, hero: true },
];

export const secondaryTools = [
  'FastAPI',
  'Hono',
  'Electron',
  'Cloudflare Workers',
  'Turborepo',
  'Prisma',
  'Vitest',
  'Playwright',
  'GitHub Actions',
  'Traefik',
  'BigQuery',
  'WordPress',
  'Claude API',
  'MCP',
];
