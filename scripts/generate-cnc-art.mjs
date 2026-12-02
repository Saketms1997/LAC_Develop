// Generates illustrated SVG artwork for the CNC stone showcase into public/images/cnc/.
// These are stand-ins: replace any of them with real photos/videos (see src/data/cnc.js).
// Usage: node scripts/generate-cnc-art.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images', 'cnc');
mkdirSync(OUT, { recursive: true });

const W = 800;
const H = 1000;

const svg = (body, { bg1 = '#2b251d', bg2 = '#0d0b08', glow = '#c29d42' } = {}, defs = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
  <radialGradient id="bg" cx="50%" cy="42%" r="75%"><stop offset="0" stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></radialGradient>
  <radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${glow}" stop-opacity=".38"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient>
  <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ead58f"/><stop offset=".5" stop-color="#b8913a"/><stop offset="1" stop-color="#7a5c1e"/></linearGradient>
  <filter id="vein" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="turbulence" baseFrequency="0.006 0.014" numOctaves="4" seed="7"/>
    <feColorMatrix type="matrix" values="0 0 0 0 .36  0 0 0 0 .31  0 0 0 0 .25  -9 0 0 0 1.5"/>
  </filter>
  <filter id="soft"><feGaussianBlur stdDeviation="14"/></filter>
  <filter id="relief" x="-10%" y="-10%" width="120%" height="120%">
    <feDropShadow dx="5" dy="7" stdDeviation="4" flood-color="#000" flood-opacity=".55"/>
  </filter>
  ${defs}
</defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<ellipse cx="400" cy="470" rx="420" ry="420" fill="url(#glow)"/>
${body}
<rect width="${W}" height="${H}" fill="none" stroke="#c29d42" stroke-opacity=".25" stroke-width="2"/>
</svg>
`;

const stone = (id, a, b) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const veins = (clip, op = 0.55) => `<rect width="${W}" height="${H}" filter="url(#vein)" opacity="${op}" clip-path="url(#${clip})" style="mix-blend-mode:multiply"/>`;
const floor = (y = 880) => `<ellipse cx="400" cy="${y}" rx="300" ry="26" fill="#000" opacity=".55" filter="url(#soft)"/>`;

const files = {};

/* 1. Jali (carved lattice screen) ------------------------------------------------ */
{
  const x0 = 150, y0 = 150, w = 500, h = 700, cell = 100;
  let holes = '';
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 5; c++) {
      const cx = x0 + c * cell + cell / 2, cy = y0 + 50 + r * cell + cell / 2;
      holes += `<g transform="translate(${cx} ${cy})"><rect x="-30" y="-30" width="60" height="60" rx="4" transform="rotate(45)" fill="url(#lit)"/><rect x="-30" y="-30" width="60" height="60" rx="4" fill="url(#lit)"/><circle r="9" fill="#2b1a0a"/></g>`;
      if (c < 4 && r < 5) holes += `<circle cx="${cx + cell / 2}" cy="${cy + cell / 2}" r="11" fill="url(#lit)"/>`;
    }
  }
  const panel = `M${x0} ${y0 + 90} Q${x0} ${y0} ${x0 + 120} ${y0 + 8} Q${x0 + w / 2} ${y0 - 70} ${x0 + w - 120} ${y0 + 8} Q${x0 + w} ${y0} ${x0 + w} ${y0 + 90} L${x0 + w} ${y0 + h} L${x0} ${y0 + h} Z`;
  files['jali-screen'] = svg(
    `${floor(880)}
<path d="${panel}" fill="url(#st)"/>${veins('pc', 0.4)}
<g clip-path="url(#pc)">${holes}</g>
<path d="${panel}" fill="none" stroke="url(#gold)" stroke-width="6"/>
<path d="${panel}" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2" transform="translate(-4 -4)"/>`,
    { bg1: '#3a2a16', glow: '#ff9d2e' },
    `${stone('st', '#f1e8d6', '#c9bba0')}<linearGradient id="lit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd27a"/><stop offset="1" stop-color="#c2641a"/></linearGradient><clipPath id="pc"><path d="${panel}"/></clipPath>`,
  );
}

/* 2. 3D wave wall panel ---------------------------------------------------------- */
{
  const x0 = 130, x1 = 670, y0 = 130, y1 = 870, bw = 30;
  let bands = '';
  const n = Math.ceil((x1 - x0) / bw) + 4;
  for (let i = -2; i < n; i++) {
    let left = '', right = '';
    for (let y = y0 - 20; y <= y1 + 20; y += 20) {
      const off = 34 * Math.sin(y / 85) + 14 * Math.sin(y / 33 + 1);
      left += `${x0 + i * bw + off},${y} `;
    }
    for (let y = y1 + 20; y >= y0 - 20; y -= 20) {
      const off = 34 * Math.sin(y / 85) + 14 * Math.sin(y / 33 + 1);
      right += `${x0 + i * bw + bw + off},${y} `;
    }
    bands += `<polygon points="${left}${right}" fill="url(#ridge)"/>`;
  }
  files['wave-3d-panel'] = svg(
    `${floor(900)}
<rect x="${x0 - 14}" y="${y0 - 14}" width="${x1 - x0 + 28}" height="${y1 - y0 + 28}" rx="10" fill="#1a1611"/>
<g clip-path="url(#wc)">${bands}<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="url(#shade)"/></g>
<rect x="${x0 - 14}" y="${y0 - 14}" width="${x1 - x0 + 28}" height="${y1 - y0 + 28}" rx="10" fill="none" stroke="url(#gold)" stroke-width="4"/>`,
    { bg1: '#34302a', glow: '#e8dcc2' },
    `<linearGradient id="ridge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8e8672"/><stop offset=".45" stop-color="#fbf5e8"/><stop offset=".6" stop-color="#e6dcc6"/><stop offset="1" stop-color="#6f6755"/></linearGradient>
<linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
<clipPath id="wc"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="4"/></clipPath>`,
  );
}

/* 3. Fluted columns ------------------------------------------------------------- */
{
  const col = (cx, scale, op) => {
    const sw = 250 * scale, top = 330, bot = 780;
    let flutes = '';
    for (let i = 0; i < 9; i++) {
      const fx = cx - sw / 2 + (i + 0.5) * (sw / 9);
      flutes += `<rect x="${fx - 7 * scale}" y="${top}" width="${14 * scale}" height="${bot - top}" rx="${7 * scale}" fill="#000" opacity=".16"/><rect x="${fx + 5 * scale}" y="${top}" width="${3 * scale}" height="${bot - top}" fill="#fff" opacity=".28"/>`;
    }
    return `<g opacity="${op}">
<rect x="${cx - sw / 2 - 30 * scale}" y="${bot}" width="${sw + 60 * scale}" height="${34 * scale}" rx="${14 * scale}" fill="url(#cs)"/>
<rect x="${cx - sw / 2 - 12 * scale}" y="${bot + 34 * scale}" width="${sw + 24 * scale}" height="${46 * scale}" fill="url(#cs)"/>
<rect x="${cx - sw / 2}" y="${top}" width="${sw}" height="${bot - top}" fill="url(#cyl)"/>${flutes}
<path d="M${cx - sw / 2 - 20 * scale} ${top} L${cx - sw / 2} ${top - 40 * scale} L${cx + sw / 2} ${top - 40 * scale} L${cx + sw / 2 + 20 * scale} ${top} Z" fill="url(#cs)"/>
<circle cx="${cx - sw / 2 - 26 * scale}" cy="${top - 56 * scale}" r="${34 * scale}" fill="url(#cs)"/><circle cx="${cx + sw / 2 + 26 * scale}" cy="${top - 56 * scale}" r="${34 * scale}" fill="url(#cs)"/>
<circle cx="${cx - sw / 2 - 26 * scale}" cy="${top - 56 * scale}" r="${16 * scale}" fill="none" stroke="#6f6249" stroke-width="${4 * scale}"/><circle cx="${cx + sw / 2 + 26 * scale}" cy="${top - 56 * scale}" r="${16 * scale}" fill="none" stroke="#6f6249" stroke-width="${4 * scale}"/>
<rect x="${cx - sw / 2 - 40 * scale}" y="${top - 100 * scale}" width="${sw + 80 * scale}" height="${46 * scale}" rx="${6 * scale}" fill="url(#cs)"/>
</g>`;
  };
  files['fluted-columns'] = svg(
    `${floor(905)}${col(190, 0.62, 0.55)}${col(610, 0.62, 0.55)}${col(400, 1, 1)}`,
    { bg1: '#3b342b', glow: '#d9c9a4' },
    `${stone('cs', '#f5eddc', '#bfb094')}<linearGradient id="cyl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9d917a"/><stop offset=".35" stop-color="#f7f0e0"/><stop offset=".7" stop-color="#d8cdb5"/><stop offset="1" stop-color="#7b705c"/></linearGradient>`,
  );
}

/* 4. Waterjet floor medallion --------------------------------------------------- */
{
  let petals = '', inner = '', ticks = '';
  for (let i = 0; i < 16; i++) {
    const a = (i * 360) / 16;
    petals += `<ellipse cx="400" cy="${500 - 150}" rx="38" ry="124" transform="rotate(${a} 400 500)" fill="${i % 2 ? '#14110d' : 'url(#gold)'}" stroke="#f5eddc" stroke-width="3"/>`;
    inner += `<ellipse cx="400" cy="${500 - 78}" rx="20" ry="52" transform="rotate(${a + 11.25} 400 500)" fill="${i % 2 ? '#f5eddc' : '#8a8f78'}"/>`;
    ticks += `<rect x="394" y="${500 - 262}" width="12" height="26" rx="3" transform="rotate(${a} 400 500)" fill="${i % 2 ? '#d4ae56' : '#f5eddc'}"/>`;
  }
  const corner = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0 Q70 10 80 80 Q20 70 0 0Z" fill="#14110d"/><circle cx="34" cy="34" r="10" fill="url(#gold)"/></g>`;
  files['waterjet-medallion'] = svg(
    `${floor(900)}
<g transform="translate(0 0)"><rect x="95" y="195" width="610" height="610" rx="8" fill="url(#st)"/>${veins('mc', 0.35)}
<rect x="95" y="195" width="610" height="610" rx="8" fill="none" stroke="#14110d" stroke-width="10"/>
<rect x="111" y="211" width="578" height="578" rx="4" fill="none" stroke="url(#gold)" stroke-width="3"/>
${corner(115, 215, 0)}${corner(685, 215, 90)}${corner(685, 785, 180)}${corner(115, 785, -90)}
<circle cx="400" cy="500" r="270" fill="#14110d"/>${ticks}
<circle cx="400" cy="500" r="226" fill="#f1e8d6"/><circle cx="400" cy="500" r="226" fill="none" stroke="url(#gold)" stroke-width="6"/>
${petals}<circle cx="400" cy="500" r="104" fill="#14110d"/>${inner}
<circle cx="400" cy="500" r="46" fill="url(#gold)"/><circle cx="400" cy="500" r="46" fill="none" stroke="#f5eddc" stroke-width="4"/><circle cx="400" cy="500" r="18" fill="#14110d"/></g>`,
    { bg1: '#2d2820', glow: '#d4ae56' },
    `${stone('st', '#f3ebda', '#cdbfa3')}<clipPath id="mc"><rect x="95" y="195" width="610" height="610" rx="8"/></clipPath>`,
  );
}

/* 5. Carved temple (mandir) ----------------------------------------------------- */
{
  let tiers = '';
  for (let i = 0; i < 7; i++) {
    const wdt = 230 - i * 28, y = 330 - i * 34;
    tiers += `<path d="M${400 - wdt / 2} ${y} L${400 - wdt / 2 + 8} ${y - 34} L${400 + wdt / 2 - 8} ${y - 34} L${400 + wdt / 2} ${y} Z" fill="url(#sd)" stroke="#8a5f3a" stroke-width="2"/><rect x="${400 - wdt / 2 + 22}" y="${y - 22}" width="${wdt - 44}" height="5" rx="2" fill="#8a5f3a" opacity=".6"/>`;
  }
  const pillar = (x) => `<rect x="${x}" y="470" width="46" height="330" fill="url(#pil)"/><rect x="${x - 8}" y="456" width="62" height="20" rx="4" fill="url(#sd)"/><rect x="${x - 8}" y="790" width="62" height="24" rx="4" fill="url(#sd)"/>${[0, 1, 2, 3, 4, 5].map((k) => `<rect x="${x + 14}" y="${500 + k * 48}" width="18" height="22" rx="9" fill="#8a5f3a" opacity=".5"/>`).join('')}`;
  const dome = (cx, y) => `<ellipse cx="${cx}" cy="${y}" rx="44" ry="40" fill="url(#sd)" stroke="#8a5f3a" stroke-width="2"/><rect x="${cx - 4}" y="${y - 62}" width="8" height="26" fill="url(#gold)"/><rect x="${cx - 52}" y="${y}" width="104" height="14" fill="url(#sd)"/><rect x="${cx - 44}" y="${y + 14}" width="14" height="110" fill="url(#pil)"/><rect x="${cx + 30}" y="${y + 14}" width="14" height="110" fill="url(#pil)"/>`;
  files['stone-temple'] = svg(
    `<rect y="560" width="800" height="440" fill="#120e0a" opacity=".6"/>${floor(880)}
${dome(150, 540)}${dome(650, 540)}
<rect x="170" y="330" width="460" height="470" fill="url(#sd)"/>
<path d="M170 330 L400 120 L630 330 Z" fill="url(#sd)" stroke="#8a5f3a" stroke-width="3"/>${tiers}
<rect x="394" y="40" width="12" height="80" fill="url(#gold)"/><circle cx="400" cy="36" r="14" fill="url(#gold)"/>
${pillar(205)}${pillar(549)}${pillar(300)}${pillar(455)}
<path d="M338 800 L338 560 Q338 470 400 440 Q462 470 462 560 L462 800 Z" fill="#150f09"/>
<path d="M338 800 L338 560 Q338 470 400 440 Q462 470 462 560 L462 800" fill="none" stroke="url(#gold)" stroke-width="6"/>
<path d="M356 800 L356 566 Q356 492 400 468 Q444 492 444 566 L444 800 Z" fill="#ffb347" opacity=".22"/>
<rect x="150" y="814" width="500" height="22" fill="url(#sd)"/><rect x="120" y="836" width="560" height="22" fill="url(#sd)"/><rect x="90" y="858" width="620" height="24" fill="url(#sd)"/>`,
    { bg1: '#4a2a1a', bg2: '#120a06', glow: '#ff8a3c' },
    `${stone('sd', '#ecd2ae', '#b98f66')}<linearGradient id="pil" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a77c55"/><stop offset=".4" stop-color="#f0d9b8"/><stop offset="1" stop-color="#8d6643"/></linearGradient>`,
  );
}

/* 6. Tiered fountain ------------------------------------------------------------ */
{
  const bowl = (cy, rx, ry, depth) => `<path d="M${400 - rx} ${cy} Q${400 - rx + 10} ${cy + depth} 400 ${cy + depth + 20} Q${400 + rx - 10} ${cy + depth} ${400 + rx} ${cy} Z" fill="url(#fs)"/><ellipse cx="400" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#fs)" stroke="#fff" stroke-opacity=".5" stroke-width="3"/><ellipse cx="400" cy="${cy + 2}" rx="${rx - 14}" ry="${ry - 6}" fill="url(#wt)"/>`;
  let drops = '';
  const fall = (rx, cy, tgtRx, tgtY) => {
    for (let i = -4; i <= 4; i++) {
      const sx = 400 + i * (rx / 4.6);
      drops += `<path d="M${sx} ${cy} Q${sx + i * 4} ${cy + 40} ${sx + i * 3} ${tgtY}" stroke="#d9f3fb" stroke-opacity=".7" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    }
  };
  fall(150, 560, 150, 700);
  fall(230, 700, 300, 800);
  files['carved-fountain'] = svg(
    `${floor(890)}
<ellipse cx="400" cy="810" rx="330" ry="64" fill="url(#fs)"/><ellipse cx="400" cy="806" rx="304" ry="52" fill="url(#wt)"/><path d="M70 810 L90 860 Q400 940 710 860 L730 810" fill="url(#fs)"/>
<rect x="380" y="640" width="40" height="170" fill="url(#cylf)"/>
${bowl(700, 230, 40, 40)}
<rect x="385" y="470" width="30" height="110" fill="url(#cylf)"/>
${bowl(560, 150, 28, 34)}
<rect x="390" y="330" width="20" height="90" fill="url(#cylf)"/>
${bowl(420, 84, 18, 22)}
<ellipse cx="400" cy="318" rx="26" ry="30" fill="url(#fs)"/><path d="M400 150 Q400 230 392 310 M400 150 Q440 230 430 310 M400 150 Q360 230 370 310" stroke="#d9f3fb" stroke-opacity=".85" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="400" cy="146" r="9" fill="#d9f3fb"/>
${drops}`,
    { bg1: '#26323a', bg2: '#0a0f12', glow: '#7fd0ea' },
    `${stone('fs', '#efece4', '#a9a597')}<linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd8ee"/><stop offset="1" stop-color="#2a7f9c"/></linearGradient><linearGradient id="cylf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8c8879"/><stop offset=".4" stop-color="#f4f1e8"/><stop offset="1" stop-color="#7a7668"/></linearGradient>`,
  );
}

/* 7. Stone vessel basin --------------------------------------------------------- */
{
  files['stone-basin'] = svg(
    `<g opacity=".5">${Array.from({ length: 9 }, (_, i) => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="620" stroke="#c29d42" stroke-opacity=".12"/>`).join('')}${Array.from({ length: 7 }, (_, i) => `<line x1="0" y1="${i * 100}" x2="800" y2="${i * 100}" stroke="#c29d42" stroke-opacity=".12"/>`).join('')}</g>
<rect x="60" y="620" width="680" height="70" rx="6" fill="url(#top)"/>${veins('tc', 0.5)}
<rect x="80" y="690" width="640" height="170" fill="#16120d"/><rect x="100" y="706" width="290" height="136" rx="6" fill="none" stroke="#c29d42" stroke-opacity=".5" stroke-width="3"/><rect x="410" y="706" width="290" height="136" rx="6" fill="none" stroke="#c29d42" stroke-opacity=".5" stroke-width="3"/>
<ellipse cx="400" cy="618" rx="190" ry="22" fill="#000" opacity=".5" filter="url(#soft)"/>
<path d="M205 440 Q205 625 400 640 Q595 625 595 440 Z" fill="url(#bowl)"/>
<path d="M205 440 Q205 625 400 640 Q595 625 595 440" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>
<clipPath id="bc"><path d="M205 440 Q205 625 400 640 Q595 625 595 440 Z"/></clipPath>${veins('bc', 0.45)}
<ellipse cx="400" cy="440" rx="195" ry="46" fill="url(#bowl)" stroke="#fff" stroke-opacity=".6" stroke-width="3"/>
<ellipse cx="400" cy="444" rx="168" ry="34" fill="url(#inner)"/><ellipse cx="400" cy="454" rx="22" ry="8" fill="#0d0b08"/>
<path d="M400 622 L400 300 Q400 232 462 232 L520 232" fill="none" stroke="url(#gold)" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M400 622 L400 300 Q400 232 462 232 L520 232" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="translate(-5 -3)"/>
<rect x="370" y="598" width="60" height="26" rx="8" fill="url(#gold)"/><circle cx="400" cy="214" r="0"/>
<path d="M520 232 L520 262" stroke="url(#gold)" stroke-width="22" stroke-linecap="round"/>
<path d="M520 270 Q522 340 516 400" stroke="#d9f3fb" stroke-opacity=".8" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    { bg1: '#2a2620', glow: '#e8dcc2' },
    `${stone('top', '#262019', '#0e0b08')}<linearGradient id="bowl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf6ea"/><stop offset="1" stop-color="#b8ab90"/></linearGradient><linearGradient id="inner" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8d826d"/><stop offset="1" stop-color="#d9ceb6"/></linearGradient><clipPath id="tc"><rect x="60" y="620" width="680" height="70" rx="6"/></clipPath>`,
  );
}

/* 8. Relief mural (lotus) ------------------------------------------------------- */
{
  let petals = '';
  for (const [n, r, ry, rot] of [[12, 190, 76, 0], [10, 140, 62, 18], [8, 92, 50, 0], [6, 52, 36, 30]]) {
    for (let i = 0; i < n; i++) {
      const a = (i * 360) / n + rot;
      petals += `<ellipse cx="400" cy="${520 - r}" rx="${ry * 0.52}" ry="${ry}" transform="rotate(${a} 400 520)" fill="url(#rs)" stroke="#8d8068" stroke-width="2"/><path d="M400 ${520 - r - ry + 12} L400 ${520 - r + ry - 12}" transform="rotate(${a} 400 520)" stroke="#8d8068" stroke-width="2" opacity=".6"/>`;
    }
  }
  const vine = (dir) => {
    const s = dir;
    let leaves = '';
    for (let i = 0; i < 6; i++) {
      const y = 250 + i * 100;
      leaves += `<path d="M${400 + s * 214} ${y} q${s * 40} -42 ${s * 78} -6 q${-s * 38} 40 ${-s * 78} 6Z" fill="url(#rs)" stroke="#8d8068" stroke-width="2"/>`;
    }
    return `<path d="M${400 + s * 214} 190 C${400 + s * 300} 330 ${400 + s * 150} 470 ${400 + s * 250} 620 S${400 + s * 190} 790 ${400 + s * 214} 850" fill="none" stroke="#e9dfca" stroke-width="9" stroke-linecap="round"/>${leaves}`;
  };
  files['relief-mural'] = svg(
    `${floor(905)}
<rect x="90" y="130" width="620" height="740" rx="10" fill="url(#rs)"/>${veins('rc', 0.35)}
<rect x="90" y="130" width="620" height="740" rx="10" fill="none" stroke="url(#gold)" stroke-width="5"/>
<rect x="116" y="156" width="568" height="688" rx="4" fill="none" stroke="#8d8068" stroke-width="3"/>
<g filter="url(#relief)">${vine(1)}${vine(-1)}${petals}<circle cx="400" cy="520" r="24" fill="url(#gold)" stroke="#8d8068" stroke-width="2"/></g>`,
    { bg1: '#35302a', glow: '#eadfc8' },
    `${stone('rs', '#f6eedd', '#cbbd9f')}<clipPath id="rc"><rect x="90" y="130" width="620" height="740" rx="10"/></clipPath>`,
  );
}

/* 9. CNC machine carving (process shot) ----------------------------------------- */
{
  let dust = '';
  for (let i = 0; i < 26; i++) {
    const a = (i * 137.5) % 360, d = 18 + ((i * 53) % 90);
    dust += `<circle cx="${400 + Math.cos((a * Math.PI) / 180) * d}" cy="${600 - Math.abs(Math.sin((a * Math.PI) / 180)) * d * 1.2}" r="${1.5 + (i % 4)}" fill="#f1e8d6" opacity="${0.35 + (i % 5) * 0.12}"/>`;
  }
  files['cnc-carving'] = svg(
    `<rect x="40" y="740" width="720" height="150" rx="10" fill="#1c1813"/><rect x="40" y="740" width="720" height="14" fill="url(#gold)"/>
${Array.from({ length: 12 }, (_, i) => `<rect x="${70 + i * 60}" y="770" width="40" height="8" rx="2" fill="#2e2820"/>`).join('')}
<rect x="130" y="610" width="540" height="140" rx="6" fill="url(#st)"/>${veins('sl', 0.45)}
<g clip-path="url(#sl)" fill="none" stroke="#6d6247" stroke-linecap="round">
  <path d="M140 680 C200 620 240 740 300 680 S400 620 430 680" stroke-width="9"/>
  <path d="M140 680 C200 620 240 740 300 680 S400 620 430 680" stroke="#fff" stroke-opacity=".5" stroke-width="2" transform="translate(-3 -3)"/>
  <path d="M470 650 q30 -30 60 0 t60 0 t60 0" stroke-width="7" stroke-dasharray="1 18"/>
  <path d="M470 700 q30 -30 60 0 t60 0 t60 0" stroke-width="7" stroke-dasharray="1 18"/>
</g>
<rect x="130" y="610" width="540" height="140" rx="6" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>
<rect x="60" y="250" width="70" height="500" rx="8" fill="#26211a"/><rect x="670" y="250" width="70" height="500" rx="8" fill="#26211a"/>
<rect x="60" y="250" width="70" height="10" fill="url(#gold)"/><rect x="670" y="250" width="70" height="10" fill="url(#gold)"/>
<rect x="50" y="300" width="700" height="64" rx="10" fill="url(#beam)"/><rect x="50" y="300" width="700" height="10" rx="5" fill="#fff" opacity=".18"/>
<rect x="335" y="270" width="130" height="130" rx="12" fill="#2d2720" stroke="url(#gold)" stroke-width="4"/>
<rect x="362" y="400" width="76" height="150" rx="10" fill="url(#spin)"/><rect x="362" y="420" width="76" height="8" fill="#14110d" opacity=".6"/><rect x="362" y="448" width="76" height="8" fill="#14110d" opacity=".6"/>
<rect x="382" y="550" width="36" height="22" fill="#9a9488"/><path d="M388 572 L412 572 L402 604 L398 604 Z" fill="url(#gold)"/>
<ellipse cx="400" cy="610" rx="46" ry="9" fill="#000" opacity=".4"/>
${dust}
<circle cx="400" cy="606" r="34" fill="#ffd27a" opacity=".16" filter="url(#soft)"/>
<circle cx="372" cy="334" r="7" fill="#7be08a"/><circle cx="398" cy="334" r="7" fill="#ffb347"/>`,
    { bg1: '#2c2a28', glow: '#ffb347' },
    `${stone('st', '#f1e8d6', '#c9bba0')}<linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4238"/><stop offset="1" stop-color="#241f19"/></linearGradient><linearGradient id="spin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#58514a"/><stop offset=".4" stop-color="#b8b2a6"/><stop offset="1" stop-color="#3a342d"/></linearGradient><clipPath id="sl"><rect x="130" y="610" width="540" height="140" rx="6"/></clipPath>`,
  );
}

for (const [name, content] of Object.entries(files)) {
  writeFileSync(join(OUT, `${name}.svg`), content);
}
console.log(`Wrote ${Object.keys(files).length} files to ${OUT}`);
