// Team profile pages: ?team=slug shows one club, no parameter shows the directory
const TEAMS = TEAM_ROWS.map(r => ({ s: r[0], name: r[1], l: r[2], abbr: r[3], c1: r[4], c2: r[5], manager: r[6], captain: r[7], stadium: r[8], capacity: r[9], w: r[10], d: r[11], lo: r[12], p: r[13] }));
const LEAGUE_NAMES = { PL: 'Premier League', LL: 'La Liga' };

// Season 2026/27 cards and last 5 results, as provided. Form is shown exactly as given.
const STATS = {
  'bournemouth': { yc: 39, rc: 1, form: 'LLLDL' }, 'arsenal': { yc: 30, rc: 0, form: 'DLWWD' },
  'aston-villa': { yc: 41, rc: 3, form: 'DDWWW' }, 'brentford': { yc: 27, rc: 4, form: 'DDWLD' },
  'brighton': { yc: 43, rc: 2, form: 'WDWWD' }, 'chelsea': { yc: 40, rc: 1, form: 'WWDLW' },
  'coventry': { yc: 21, rc: 2, form: 'WLLDL' }, 'crystal-palace': { yc: 37, rc: 2, form: 'DWWDD' },
  'everton': { yc: 34, rc: 1, form: 'LWLLD' }, 'fulham': { yc: 36, rc: 2, form: 'DDLLL' },
  'hull': { yc: 55, rc: 0, form: 'WWLDL' }, 'ipswich': { yc: 36, rc: 1, form: 'LLLLD' },
  'leeds': { yc: 31, rc: 0, form: 'WDWLW' }, 'liverpool': { yc: 40, rc: 2, form: 'LDWWD' },
  'manchester-city': { yc: 25, rc: 1, form: 'DWWWD' }, 'manchester-united': { yc: 40, rc: 2, form: 'WDLLW' },
  'newcastle': { yc: 45, rc: 3, form: 'WLWWL' }, 'nottingham-forest': { yc: 40, rc: 0, form: 'DDDWL' },
  'sunderland': { yc: 34, rc: 4, form: 'LDLDW' }, 'tottenham': { yc: 37, rc: 1, form: 'DLLWD' },
  'athletic': { yc: 36, rc: 3, form: 'WDWDW' }, 'atletico': { yc: 40, rc: 1, form: 'WLLDW' },
  'barcelona': { yc: 26, rc: 2, form: 'WWWWW' }, 'celta': { yc: 32, rc: 2, form: 'LLLDL' },
  'alaves': { yc: 40, rc: 2, form: 'WWDDW' }, 'deportivo': { yc: 35, rc: 3, form: 'LLWDL' },
  'elche': { yc: 40, rc: 1, form: 'DLLDL' }, 'espanyol': { yc: 49, rc: 2, form: 'WDDDW' },
  'getafe': { yc: 50, rc: 8, form: 'LDLLW' }, 'levante': { yc: 32, rc: 1, form: 'DLLDL' },
  'malaga': { yc: 40, rc: 1, form: 'LLLLL' }, 'osasuna': { yc: 44, rc: 2, form: 'WDWLL' },
  'racing': { yc: 40, rc: 1, form: 'WWLDL' }, 'rayo': { yc: 38, rc: 3, form: 'WWLLW' },
  'betis': { yc: 31, rc: 1, form: 'DLWDL' }, 'real-madrid': { yc: 33, rc: 4, form: 'LWDWW' },
  'real-sociedad': { yc: 37, rc: 3, form: 'LLLWL' }, 'sevilla': { yc: 45, rc: 4, form: 'DWWDW' },
  'valencia': { yc: 40, rc: 3, form: 'WDWDL' }, 'villarreal': { yc: 41, rc: 2, form: 'LWWWW' }
};

// Background pattern per club, based on how the kit is usually described
const PATTERN = {
  'arsenal': 'solid', 'manchester-city': 'solid', 'brighton': 'stripes', 'liverpool': 'solid', 'leeds': 'diagonal',
  'brentford': 'stripes', 'chelsea': 'solid', 'aston-villa': 'stripes', 'newcastle': 'stripes', 'bournemouth': 'stripes',
  'hull': 'stripes', 'tottenham': 'solid', 'nottingham-forest': 'solid', 'everton': 'solid', 'manchester-united': 'solid',
  'sunderland': 'stripes', 'coventry': 'diagonal', 'fulham': 'split', 'crystal-palace': 'diagonal', 'ipswich': 'solid',
  'alaves': 'stripes', 'athletic': 'stripes', 'atletico': 'stripes', 'barcelona': 'stripes', 'celta': 'solid',
  'deportivo': 'solid', 'elche': 'solid', 'espanyol': 'solid', 'getafe': 'solid', 'levante': 'stripes',
  'malaga': 'solid', 'osasuna': 'stripes', 'racing': 'solid', 'rayo': 'stripes', 'betis': 'stripes',
  'real-madrid': 'solid', 'real-sociedad': 'stripes', 'sevilla': 'stripes', 'valencia': 'diagonal', 'villarreal': 'diagonal'
};

function lum(hex) {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
}

function backgroundFor(t) {
  const c1 = t.c1, c2 = t.c2;
  switch (PATTERN[t.s]) {
    case 'stripes': return `repeating-linear-gradient(90deg, ${c1} 0 48px, ${c2} 48px 96px)`;
    case 'diagonal': return `repeating-linear-gradient(135deg, ${c1} 0 36px, ${c2} 36px 72px)`;
    case 'split': return `linear-gradient(90deg, ${c1} 50%, ${c2} 50%)`;
    default: return `linear-gradient(135deg, ${c1} 0%, ${c2} 100%)`;
  }
}

// League position comes from the table order in teams-data.js
const POS = {};
['PL', 'LL'].forEach(lg => TEAMS.filter(t => t.l === lg).forEach((t, i) => { POS[t.s] = i + 1; }));

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function badge(t, size) {
  return `<svg width='${size}' height='${size}' viewBox='0 0 32 32' aria-hidden='true'><circle cx='16' cy='16' r='15' fill='${t.c1}' stroke='${t.c2}' stroke-width='2.5'/><text x='16' y='19.5' text-anchor='middle' font-size='8.5' font-weight='bold' font-family='Arial, sans-serif' fill='${t.c2}' stroke='#0b0f1a' stroke-width='2' paint-order='stroke'>${t.abbr}</text></svg>`;
}

function formHtml(form) {
  const color = { W: '#7fb88a', D: '#e3c565', L: '#d96c5f' };
  return form.split('').map(c => `<span style='display:inline-block;width:26px;height:26px;line-height:26px;text-align:center;border-radius:4px;margin-right:4px;font-weight:bold;color:#0e1713;background:${color[c] || '#999'}'>${c}</span>`).join('');
}

function renderDirectory() {
  return ['PL', 'LL'].map(lg => `
    <h1>${LEAGUE_NAMES[lg]}</h1>
    <div class='dir'>${TEAMS.filter(t => t.l === lg).map(t => `<a href='profile.html?team=${t.s}'>${badge(t, 22)} ${esc(t.name)}</a>`).join('')}</div>`
  ).join('') + `<p class='label'>Season 2026/27. Updated as of January 2027.</p>`;
}

function renderProfile(t) {
  const st = STATS[t.s];
  const cards = st ? `Yellow: <b>${st.yc}</b> &middot; Red: <b>${st.rc}</b>` : `<span class='label'>Not loaded yet.</span>`;
  const form = st ? formHtml(st.form) : `<span class='label'>Not loaded yet.</span>`;
  return `
    <div class='hero'>${badge(t, 96)}<div><h1>${esc(t.name)}</h1><div class='league'>${LEAGUE_NAMES[t.l]} &middot; Season 2026/27</div></div></div>
    <div class='grid'>
      <div class='card'><h2>Standings</h2>
        <div class='stat'>#${POS[t.s]}</div>
        <p>${t.p} points</p>
        <p>${t.w} W &middot; ${t.d} D &middot; ${t.lo} L</p>
      </div>
      <div class='card'><h2>Club</h2>
        <p><span class='label'>Manager</span><br>${esc(t.manager)}</p>
        <p><span class='label'>Captain</span><br>${esc(t.captain)}</p>
      </div>
      <div class='card'><h2>Stadium</h2>
        <p>${esc(t.stadium)}</p>
        <p class='label'>Capacity: ${esc(t.capacity)}</p>
      </div>
      <div class='card'><h2>Last 5 results</h2>
        <p>${form}</p>
      </div>
      <div class='card'><h2>Goals</h2>
        <p class='label'>Scored and conceded this season: not loaded yet.</p>
      </div>
      <div class='card'><h2>Cards</h2>
        <p>${cards}</p>
      </div>
    </div>
    <p><a href='profile.html'>All team profiles</a></p>`;
}

const slug = new URLSearchParams(location.search).get('team');
const team = TEAMS.find(t => t.s === slug);
const content = document.getElementById('content');

if (team) {
  const root = document.documentElement.style;
  root.setProperty('--c1', team.c1);
  root.setProperty('--c2', team.c2);
  document.body.style.backgroundImage = backgroundFor(team);
  // Darker overlay for very light club colors so the text stays readable
  const bright = (lum(team.c1) + lum(team.c2)) / 2 > 0.55;
  const shade = document.createElement('style');
  shade.textContent = `body::before { background: radial-gradient(circle at 20% 10%, rgba(255,255,255,.08), transparent 50%), rgba(0,0,0,${bright ? 0.6 : 0.35}) !important; }`;
  document.head.appendChild(shade);
  document.title = team.name + ' | Football Hub';
  content.innerHTML = renderProfile(team);
} else {
  // All teams page: natural grass with mowing stripes, center circle and halfway line
  document.body.style.backgroundImage = 'radial-gradient(circle at 50% 50%, transparent 0 118px, rgba(255,255,255,.14) 118px 120px, transparent 120px), linear-gradient(90deg, transparent calc(50% - 1px), rgba(255,255,255,.14) calc(50% - 1px) calc(50% + 1px), transparent calc(50% + 1px)), repeating-linear-gradient(90deg, #2e5e34 0 90px, #275330 90px 180px)';
  content.innerHTML = renderDirectory();
}
