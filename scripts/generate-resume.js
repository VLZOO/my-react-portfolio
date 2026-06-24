import PDFDocument from 'pdfkit';
import { createWriteStream, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const pdfPath = join(__dirname, '..', 'public', 'resume.pdf');
const profilePath = join(__dirname, '..', 'public', 'images', 'profile.png');
mkdirSync(join(__dirname, '..', 'public'), { recursive: true });

// ---- Layout constants ----
const M = 48; // page margin
const PW = 595.28; // A4 width
const RIGHT = PW - M; // right content edge
const CW = PW - M * 2; // content width
const BOTTOM = 798; // lowest y content may reach before a page break

// ---- Palette (refined, résumé-appropriate — a restrained nod to the site's rose) ----
const ink = '#1F2937';
const muted = '#6B7280';
const accent = '#BE123C'; // rose-700
const accentSoft = '#FFF1F2'; // rose-50
const line = '#E5E7EB';
const dotEmpty = '#E5E7EB';

const doc = new PDFDocument({
  margin: M,
  size: 'A4',
  bufferPages: true, // needed to paint footers after all content is laid out
  info: { Title: 'Resume — Vahidreza', Author: 'Vahidreza' },
});

const stream = createWriteStream(pdfPath);
doc.pipe(stream);

let y = M;

// ---- Helpers ----
function ensureSpace(needed) {
  if (y + needed > BOTTOM) {
    doc.addPage();
    y = M;
  }
}

function sectionTitle(label) {
  ensureSpace(46);
  doc.font('Helvetica-Bold').fontSize(11).fillColor(accent);
  doc.text(label.toUpperCase(), M, y, { characterSpacing: 1.4 });
  y += 17;
  doc.strokeColor(line).lineWidth(0.8).moveTo(M, y).lineTo(RIGHT, y).stroke();
  y += 13;
}

// Five-dot proficiency indicator (résumé-style, replaces the site's progress bars)
function drawDots(x, cy, level) {
  const max = 5;
  const filled = Math.max(1, Math.round((level / 100) * max));
  for (let i = 0; i < max; i++) {
    doc.circle(x + i * 9 + 2.3, cy, 2.3);
    doc.fillColor(i < filled ? accent : dotEmpty).fill();
  }
}

// Wrapping row of filled "pill" chips. Returns the y below the last row.
function drawPills(items, startY, { bg = accentSoft, fg = accent } = {}) {
  const h = 16;
  const gapX = 5;
  const gapY = 5;
  let px = M;
  let py = startY;
  doc.fontSize(8.5).font('Helvetica');
  items.forEach((label) => {
    const w = doc.widthOfString(label) + 16;
    if (px + w > RIGHT) {
      px = M;
      py += h + gapY;
    }
    doc.fillColor(bg).roundedRect(px, py, w, h, 4).fill();
    doc.fillColor(fg).text(label, px + 8, py + 4.2);
    px += w + gapX;
  });
  return py + h;
}

// ---- Header ----
// Circular profile photo (right side, page 1) with an accent ring.
const photoR = 40;
const photoCx = RIGHT - photoR;
const photoCy = M + photoR;
doc.save();
doc.circle(photoCx, photoCy, photoR).clip();
doc.image(profilePath, photoCx - photoR, photoCy - photoR, {
  cover: [photoR * 2, photoR * 2],
  align: 'center',
  valign: 'center',
});
doc.restore();
doc.circle(photoCx, photoCy, photoR).lineWidth(2).strokeColor(accent).stroke();

// Header text — kept clear of the photo on the right.
const headW = photoCx - photoR - M - 16;

doc.font('Helvetica-Bold').fontSize(27).fillColor(ink);
doc.text('Vahidreza', M, y, { width: headW });
y += 33;

doc.font('Helvetica').fontSize(10.5).fillColor(accent);
doc.text('Full Stack Developer  ·  Web & Backend  ·  DevOps & Infrastructure  ·  Bot Development', M, y, {
  width: headW,
});
y += 31;

doc.font('Helvetica').fontSize(9).fillColor(muted);
doc.text('Yazd, Iran    ·    vahidrezazare1388@gmail.com    ·    github.com/VLZOO    ·    guns.lol/vlzo', M, y, {
  width: CW,
});
y += 16;

// Keep the rule below whichever is taller: header text or the photo.
y = Math.max(y, photoCy + photoR + 14);

doc.strokeColor(accent).lineWidth(1.4).moveTo(M, y).lineTo(RIGHT, y).stroke();
y += 20;

// ---- Summary ----
sectionTitle('Summary');
doc.font('Helvetica').fontSize(9.5).fillColor(ink);
const summary =
  'Software developer with 3+ years of experience across web development, API design, mobile apps, ' +
  'Telegram & Discord bots, and server/network infrastructure. Focused on writing maintainable code, ' +
  'solving complex problems, and shipping practical, performant software.';
doc.text(summary, M, y, { width: CW, lineGap: 3.5 });
y += doc.heightOfString(summary, { width: CW, lineGap: 3.5 }) + 16;

// ---- Skills (two balanced columns, dot ratings) ----
const skillGroups = [
  {
    category: 'Programming Languages',
    skills: [
      { name: 'JavaScript', level: 85 },
      { name: 'TypeScript', level: 75 },
      { name: 'PHP', level: 80 },
      { name: 'Python', level: 75 },
      { name: 'Java', level: 20 },
    ],
  },
  {
    category: 'Front-End',
    skills: [
      { name: 'React.js', level: 85 },
      { name: 'Next.js', level: 80 },
      { name: 'HTML5', level: 95 },
      { name: 'CSS3 / Tailwind', level: 85 },
      { name: 'Responsive Design', level: 90 },
    ],
  },
  {
    category: 'Back-End',
    skills: [
      { name: 'Node.js / Express', level: 85 },
      { name: 'PHP / Laravel', level: 75 },
      { name: 'Django', level: 70 },
      { name: 'REST APIs', level: 85 },
      { name: 'Auth Systems', level: 80 },
    ],
  },
  {
    category: 'Database',
    skills: [
      { name: 'MySQL', level: 85 },
      { name: 'Database Design', level: 80 },
      { name: 'Query Optimization', level: 70 },
    ],
  },
  {
    category: 'DevOps & Infrastructure',
    skills: [
      { name: 'Linux Servers', level: 80 },
      { name: 'Docker', level: 75 },
      { name: 'Nginx / Apache', level: 75 },
      { name: 'Cloudflare / Proxy', level: 85 },
      { name: 'DNS / Networking', level: 80 },
    ],
  },
  {
    category: 'Security',
    skills: [
      { name: 'Web Security', level: 75 },
      { name: 'Server Hardening', level: 70 },
      { name: 'WAF / Mitigation', level: 75 },
      { name: 'Access Control', level: 80 },
    ],
  },
];

sectionTitle('Technical Skills');

const COL_GAP = 28;
const colW = (CW - COL_GAP) / 2;
const colX = [M, M + colW + COL_GAP];
const leftGroups = [skillGroups[0], skillGroups[1], skillGroups[2]];
const rightGroups = [skillGroups[3], skillGroups[4], skillGroups[5]];

function renderSkillColumn(groups, x, startY) {
  let cy = startY;
  groups.forEach((group, gi) => {
    if (gi > 0) cy += 7;
    doc.font('Helvetica-Bold').fontSize(10).fillColor(ink);
    doc.text(group.category, x, cy);
    cy += 15;
    group.skills.forEach((skill) => {
      doc.font('Helvetica').fontSize(9).fillColor(muted);
      doc.text(skill.name, x + 4, cy, { width: colW - 60, ellipsis: true });
      drawDots(x + colW - 47, cy + 4.5, skill.level);
      cy += 13.5;
    });
  });
  return cy;
}

const leftEnd = renderSkillColumn(leftGroups, colX[0], y);
const rightEnd = renderSkillColumn(rightGroups, colX[1], y);
y = Math.max(leftEnd, rightEnd) + 18;

// ---- Experience ----
const experiences = [
  {
    period: '2026 — Present',
    role: 'Full Stack Developer — MegaMC Website',
    company: 'megamc.ir',
    description:
      'Designed and built a complete responsive website with a PHP backend and HTML/CSS/Tailwind frontend. ' +
      'Modular architecture for managing sections, with a focus on UX, responsiveness, and performance.',
    tags: ['PHP', 'Tailwind CSS', 'HTML5', 'Responsive Design'],
  },
  {
    period: '2025 — 2026',
    role: 'Network Traffic Analyzer / Anti-DDoS Tool',
    company: 'Personal Project',
    description:
      'Network monitoring and traffic-analysis tool in Python. Inspects packets across TCP, UDP, HTTP, and HTTPS, ' +
      'detects flooding and attack patterns, logs threats, raises alerts, and blocks malicious IPs.',
    tags: ['Python', 'Network Security', 'Packet Analysis', 'DDoS Protection'],
  },
  {
    period: '2024 — 2025',
    role: 'Mini Web Application Firewall (WAF)',
    company: 'Personal Project',
    description:
      'Lightweight WAF that inspects incoming requests, detects and blocks SQL Injection and XSS, ' +
      'rate-limits suspicious IPs, and logs dangerous requests for later analysis.',
    tags: ['Security', 'WAF', 'Reverse Proxy', 'Attack Prevention'],
  },
  {
    period: '2023 — 2024',
    role: 'Multi-Purpose Discord Bot',
    company: 'Freelance Project',
    description:
      'Discord bot featuring store / buy-sell systems, ticket management, and moderation tools built for large servers.',
    tags: ['JavaScript', 'Discord.js', 'MongoDB', 'Economy System'],
  },
  {
    period: '2022 — 2023',
    role: 'WordPress Plugin — Site Optimization',
    company: 'First Project',
    description:
      'WordPress plugin for performance and database optimization: table cleanup, data compression, ' +
      'and page load-speed improvements.',
    tags: ['PHP', 'WordPress', 'MySQL', 'Optimization'],
  },
];

sectionTitle('Experience');

experiences.forEach((exp) => {
  ensureSpace(96);

  // Role (left) + period (right, same baseline)
  const roleW = CW - 96;
  doc.font('Helvetica-Bold').fontSize(11).fillColor(ink);
  doc.text(exp.role, M, y, { width: roleW });
  const roleH = doc.heightOfString(exp.role, { width: roleW });
  doc.font('Helvetica').fontSize(9).fillColor(muted);
  doc.text(exp.period, RIGHT - 96, y + 1, { width: 96, align: 'right' });
  y += roleH + 2;

  // Company
  doc.font('Helvetica-Oblique').fontSize(9.5).fillColor(accent);
  doc.text(exp.company, M, y);
  y += 14;

  // Description
  doc.font('Helvetica').fontSize(9).fillColor(muted);
  doc.text(exp.description, M, y, { width: CW, lineGap: 3 });
  y += doc.heightOfString(exp.description, { width: CW, lineGap: 3 }) + 7;

  // Tags
  y = drawPills(exp.tags, y) + 16;
});

// ---- Other Skills ----
sectionTitle('Other Skills');
const otherSkills = [
  'Discord Bot Development',
  'Telegram Bot Development',
  'Minecraft Plugin Development',
  'Desktop Tools',
  'Mobile (Python / Kivy)',
  'Git & Version Control',
  'Linux Environment',
  'API Integration',
  'System Administration',
];
y = drawPills(otherSkills, y, { bg: '#F3F4F6', fg: ink }) + 10;

// ---- Footers (painted on every buffered page) ----
const range = doc.bufferedPageRange();
for (let i = 0; i < range.count; i++) {
  doc.switchToPage(range.start + i);
  doc.strokeColor(line).lineWidth(0.6).moveTo(M, 812).lineTo(RIGHT, 812).stroke();
  doc.font('Helvetica').fontSize(8).fillColor(muted);
  doc.text('Vahidreza  ·  Full Stack Developer  ·  vahidrezazare1388@gmail.com', M, 818, {
    width: CW - 40,
  });
  doc.text(`Page ${i + 1} of ${range.count}`, RIGHT - 80, 818, { width: 80, align: 'right' });
}

doc.end();

stream.on('finish', () => {
  console.log('Resume PDF generated successfully at:', pdfPath);
});
