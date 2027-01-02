// Team profile pages: ?team=slug shows one club, no parameter shows the directory
const TEAMS = TEAM_ROWS.map(r => ({ s: r[0], name: r[1], l: r[2], abbr: r[3], c1: r[4], c2: r[5], manager: r[6], captain: r[7], stadium: r[8], capacity: r[9], w: r[10], d: r[11], lo: r[12], p: r[13] }));
const LEAGUE_NAMES = { PL: 'Premier League', LL: 'La Liga' };

// League position comes from the table order in teams-data.js
const POS = {};
['PL', 'LL'].forEach(lg => TEAMS.filter(t => t.l === lg).forEach((t, i) => { POS[t.s] = i + 1; }));

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function badge(t, size) {
  return `<svg width='${size}' height='${size}' viewBox='0 0 32 32' aria-hidden='true'><circle cx='16' cy='16' r='15' fill='${t.c1}' stroke='${t.c2}' stroke-width='2.5'/><text x='16' y='19.5' text-anchor='middle' font-size='8.5' font-weight='bold' font-family='Arial, sans-serif' fill='${t.c2}' stroke='#0b0f1a' stroke-width='2' paint-order='stroke'>${t.abbr}</text></svg>`;
}

function renderDirectory() {
  return ['PL', 'LL'].map(lg => `
    <h1>${LEAGUE_NAMES[lg]}</h1>
    <div class='dir'>${TEAMS.filter(t => t.l === lg).map(t => `<a href='profile.html?team=${t.s}'>${badge(t, 22)} ${esc(t.name)}</a>`).join('')}</div>`
  ).join('') + `<p class='label'>Season 2026/27. Updated as of January 2027.</p>`;
}

function renderProfile(t) {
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
        <p class='label'>Not loaded yet.</p>
      </div>
      <div class='card'><h2>Goals</h2>
        <p class='label'>Scored and conceded this season: not loaded yet.</p>
      </div>
      <div class='card'><h2>Cards</h2>
        <p class='label'>Yellow and red cards this season: not loaded yet.</p>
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
  document.title = team.name + ' | Football Hub';
  content.innerHTML = renderProfile(team);
} else {
  content.innerHTML = renderDirectory();
}
