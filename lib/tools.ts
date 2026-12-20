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
// The hero shows them as logos, the About section as the "What I use most" group.
export const primaryTools: { icon: SimpleIcon; monochrome?: boolean }[] = [
  { icon: siTypescript },
  { icon: siPython },
  { icon: siReact },
  // The Next.js brand color is black: follow the theme instead.
  { icon: siNextdotjs, monochrome: true },
  { icon: siNestjs },
  { icon: siPostgresql },
  { icon: siDocker },
  { icon: siN8n },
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
