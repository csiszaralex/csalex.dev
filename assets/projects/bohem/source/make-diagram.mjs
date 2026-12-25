// Source of the Bohém Birtok operations diagram (operations.png, operations-dark.png).
// One layout, two palettes: writes operations-light.svg and operations-dark.svg next
// to this file. Render them to the PNGs with scripts/render-svg.mjs.
//
//   node assets/projects/bohem/source/make-diagram.mjs
//
// Redrawn on 2026-12-26 from the earlier PNGs, whose source was lost. No counts that go
// stale (number of workflows): the site and the CV leave them out on purpose.
import { writeFileSync } from 'node:fs';
import path from 'node:path';

// The same slate palette as the infrastructure diagram, so the two sit well together.
const palettes = {
  light: {
    bg: '#f8fafc', box: '#ffffff', text: '#0f172a', muted: '#475569', arrow: '#64748b',
    blue: '#2563eb', purple: '#7c3aed', orange: '#d97706',
    crm: '#0f766e', crmFill: '#ecfdf5', footer: '#f1f5f9', footerBorder: '#e2e8f0',
  },
  dark: {
    bg: '#0b1220', box: '#111a2e', text: '#e2e8f0', muted: '#94a3b8', arrow: '#94a3b8',
    blue: '#60a5fa', purple: '#a78bfa', orange: '#fbbf24',
    crm: '#2dd4bf', crmFill: '#0d2a2a', footer: '#0f1a2e', footerBorder: '#1e293b',
  },
};

// kind: automated (blue), ai (purple), human (orange)
const lanes = [
  {
    label: 'EMAIL',
    steps: [
      ['automated', 'Incoming email', 'Inbox checked on a', 'schedule, threads kept'],
      ['ai', 'AI pre-filter', 'Spam, vendors, newsletters', 'set aside; guests kept'],
      ['ai', 'AI reply draft', 'Grounded in venue facts,', 'prices and terms'],
      ['human', 'Human approval', 'Staff edit or approve,', 'then it is sent'],
    ],
  },
  {
    label: 'INQUIRIES',
    steps: [
      ['automated', 'Lead forms', 'Website and ad forms, live', 'with hourly catch-up'],
      ['automated', 'Lead intake', 'Match or create the person,', 'value estimated from prices'],
      ['automated', 'Templated first email', 'A template, not AI,', 'for the common cases'],
      ['automated', 'Event record', 'Inquiry becomes an event', 'when the offer is booked'],
    ],
  },
  {
    label: 'DEPOSITS',
    steps: [
      ['human', 'Deposit request', 'Issued at the invoicing', 'provider on a staff tick'],
      ['automated', 'Matching', 'Request linked to guest', 'and booking'],
      ['automated', 'Payment detected', 'Invoicing records polled', 'every 30 minutes'],
      ['automated', 'Deposit invoice', 'Issued after payment,', 'confirmation email sent'],
    ],
  },
  {
    label: 'ADS',
    steps: [
      ['automated', 'Ad platform metrics', 'Spend, reach, clicks', 'and leads per ad'],
      ['automated', 'Add CRM outcomes', 'Inquiries, bookings and', 'paid bookings per ad'],
      ['automated', 'Daily ad report', 'Every morning, shown', 'in the staff app'],
    ],
  },
];

const title = 'Bohém Birtok Operations';
const subtitle =
  'Back-office automation for a lakeside restaurant and event venue: n8n workflows around a self-hosted CRM';
const footer =
  'Self-hosted on Docker · scheduled and webhook-triggered n8n workflows · error handler and heartbeat monitoring';
const crmItems = ['People', 'Inquiries', 'Events and bookings', 'Invoices', 'Tasks', 'Ad results'];
const staffLines = ['the daily surface', 'on top of the CRM:', 'approvals, tasks,', 'deposits, ad report'];

// Layout in a 2000 x 1250 design space, rendered at 2560 x 1600.
const columnX = [94, 469, 844, 1219];
const laneY = [234, 453, 672, 891];
const box = { w: 296, h: 133 };
const crm = { x: 1657, y: 234, w: 249, h: 789 };

const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function svg(p) {
  const color = { automated: p.blue, ai: p.purple, human: p.orange };
  const out = [];
  const add = (s) => out.push(s);

  add(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1250" width="2560" height="1600" font-family="'Segoe UI', Helvetica, Arial, sans-serif">`);
  add(`<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${p.arrow}"/></marker></defs>`);
  add(`<rect width="2000" height="1250" fill="${p.bg}"/>`);

  add(`<text x="94" y="102" font-size="46" font-weight="700" fill="${p.text}">${esc(title)}</text>`);
  add(`<text x="94" y="147" font-size="23" fill="${p.muted}">${esc(subtitle)}</text>`);

  // Legend
  [['automated', 'Automated'], ['ai', 'AI step (Claude)'], ['human', 'Human step']].forEach(([kind, text], i) => {
    const y = 72 + i * 35;
    add(`<rect x="1329" y="${y}" width="21" height="21" rx="4" fill="none" stroke="${color[kind]}" stroke-width="3"/>`);
    add(`<text x="1362" y="${y + 18}" font-size="20" fill="${p.text}">${esc(text)}</text>`);
  });

  lanes.forEach((lane, li) => {
    const y = laneY[li];
    add(`<text x="94" y="${y - 17}" font-size="19" font-weight="700" letter-spacing="2" fill="${p.muted}">${lane.label}</text>`);
    lane.steps.forEach(([kind, head, line1, line2], si) => {
      const x = columnX[si];
      const c = color[kind];
      add(`<rect x="${x}" y="${y}" width="${box.w}" height="${box.h}" rx="9" fill="${p.box}" stroke="${c}" stroke-width="3"/>`);
      add(`<rect x="${x}" y="${y}" width="9" height="${box.h}" rx="3" fill="${c}"/>`);
      add(`<text x="${x + 28}" y="${y + 45}" font-size="24" font-weight="700" fill="${p.text}">${esc(head)}</text>`);
      add(`<text x="${x + 28}" y="${y + 80}" font-size="18.5" fill="${p.muted}">${esc(line1)}</text>`);
      add(`<text x="${x + 28}" y="${y + 107}" font-size="18.5" fill="${p.muted}">${esc(line2)}</text>`);
      // Arrow to the next step, or from the last step to the CRM
      const fromX = x + box.w + 6;
      const toX = si < lane.steps.length - 1 ? columnX[si + 1] - 6 : crm.x - 6;
      add(`<line x1="${fromX}" y1="${y + 66}" x2="${toX}" y2="${y + 66}" stroke="${p.arrow}" stroke-width="3" marker-end="url(#arrow)"/>`);
    });
  });

  // Twenty CRM column
  add(`<rect x="${crm.x}" y="${crm.y}" width="${crm.w}" height="${crm.h}" rx="16" fill="${p.crmFill}" stroke="${p.crm}" stroke-width="4"/>`);
  add(`<text x="1684" y="290" font-size="32" font-weight="700" fill="${p.text}">Twenty CRM</text>`);
  add(`<text x="1684" y="322" font-size="18.5" fill="${p.muted}">self-hosted, the single</text>`);
  add(`<text x="1684" y="348" font-size="18.5" fill="${p.muted}">source of truth</text>`);
  crmItems.forEach((item, i) => {
    add(`<text x="1684" y="${414 + i * 36}" font-size="21" fill="${p.text}">· ${esc(item)}</text>`);
  });

  // Staff web app, inside the CRM column
  add(`<rect x="1675" y="672" width="212" height="257" rx="10" fill="${p.box}" stroke="${p.orange}" stroke-width="3"/>`);
  add(`<text x="1693" y="719" font-size="23" font-weight="700" fill="${p.text}">Staff web app</text>`);
  staffLines.forEach((line, i) => {
    add(`<text x="1693" y="${760 + i * 31}" font-size="18" fill="${p.muted}">${esc(line)}</text>`);
  });
  add(`<text x="1693" y="903" font-size="16" fill="${p.muted}">React · TypeScript</text>`);

  // Footer
  add(`<rect x="94" y="1125" width="1812" height="75" rx="12" fill="${p.footer}" stroke="${p.footerBorder}" stroke-width="2"/>`);
  add(`<text x="125" y="1171" font-size="21" fill="${p.text}">${esc(footer)}</text>`);

  add('</svg>');
  return out.join('\n') + '\n';
}

for (const [name, palette] of Object.entries(palettes)) {
  const file = path.join(import.meta.dirname, `operations-${name}.svg`);
  writeFileSync(file, svg(palette));
  console.log(`wrote ${path.relative(process.cwd(), file)}`);
}
