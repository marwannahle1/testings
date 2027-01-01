// Standings rows: [team, W, D, L, Pts, badge abbreviation, primary color, secondary color]
const PL = [
  ['Arsenal',12,5,1,41,'ARS','#EF0107','#FFFFFF'],['Manchester City',10,5,3,35,'MCI','#6CABDD','#1C2C5B'],
  ['Brighton & Hove Albion',10,4,4,34,'BHA','#0057B8','#FFFFFF'],['Liverpool',9,6,3,33,'LIV','#C8102E','#F6EB61'],
  ['Leeds United',8,6,4,30,'LEE','#FFCD00','#1D428A'],['Brentford',7,8,3,29,'BRE','#E30613','#FFFFFF'],
  ['Chelsea',9,2,7,29,'CHE','#034694','#DBA111'],['Aston Villa',7,7,4,28,'AVL','#670E36','#95BFE5'],
  ['Newcastle United',7,5,6,26,'NEW','#241F20','#FFFFFF'],['AFC Bournemouth',7,5,6,26,'BOU','#DA291C','#000000'],
  ['Hull City',6,7,5,25,'HUL','#F5A12D','#000000'],['Tottenham Hotspur',6,6,6,24,'TOT','#132257','#FFFFFF'],
  ['Nottingham Forest',4,7,7,19,'NFO','#DD0000','#FFFFFF'],['Everton',4,7,7,19,'EVE','#003399','#FFFFFF'],
  ['Manchester United',4,5,9,17,'MUN','#DA291C','#FBE122'],['Sunderland',4,5,9,17,'SUN','#EB172B','#FFFFFF'],
  ['Coventry City',5,1,12,16,'COV','#59CBE8','#FFFFFF'],['Fulham',2,7,9,13,'FUL','#000000','#FFFFFF'],
  ['Crystal Palace',3,4,11,13,'CRY','#1B458F','#C4122E'],['Ipswich Town',3,4,11,13,'IPS','#3A64A3','#FFFFFF']
];
const LL = [
  ['Barcelona',17,0,1,51,'FCB','#A50044','#004D98'],['Real Madrid',14,1,3,43,'RMA','#FFFFFF','#00529F'],
  ['Atletico Madrid',12,2,4,38,'ATM','#CB3524','#FFFFFF'],['Real Betis',9,4,4,31,'BET','#0BB363','#FFFFFF'],
  ['Sevilla',8,5,4,29,'SEV','#D4021D','#FFFFFF'],['Athletic Bilbao',7,6,4,27,'ATH','#EE2523','#FFFFFF'],
  ['Villarreal',8,3,6,27,'VIL','#FFE667','#005187'],['Real Sociedad',8,1,9,25,'RSO','#0067B1','#FFFFFF'],
  ['Alaves',6,6,5,24,'ALA','#1B4F9C','#FFFFFF'],['Espanyol',5,6,6,21,'ESP','#1E3F8C','#FFFFFF'],
  ['Rayo Vallecano',6,3,8,21,'RVA','#DA291C','#FFFFFF'],['Racing Santander',6,3,8,21,'RAC','#0E7A3E','#FFFFFF'],
  ['Deportivo',4,7,6,19,'DEP','#0062B8','#FFFFFF'],['Osasuna',5,4,8,19,'OSA','#D91A21','#0A346F'],
  ['Valencia',4,5,8,17,'VAL','#F1A328','#000000'],['Getafe',4,4,9,16,'GET','#005999','#FFFFFF'],
  ['Celta Vigo',2,8,7,14,'CEL','#8AC3EE','#FFFFFF'],['Levante',2,7,8,13,'LEV','#B3001B','#0A2E6C'],
  ['Elche',2,6,9,12,'ELC','#00A650','#FFFFFF'],['Malaga',0,5,12,5,'MAL','#6BAEDD','#FFFFFF']
];

// Each team: formation, tactic, starting XI in line order (GK, defenders, midfield, attack), bench
const TEAMS = [
  { name: 'Barcelona', formation: '4-3-3', tactic: 'High press, high line',
    xi: [['GK','Szcz\u0119sny',6.8],['RB','Kound\u00e9',7.4],['CB','Cubars\u00ed',7.1],['CB','Ara\u00fajo',7.2],['LB','Balde',6.8],
         ['CM','Pedri',7.8],['CM','De Jong',7.0],['CM','Gavi',6.8],['RW','Raphinha',8.1],['ST','Lewandowski',7.6],['LW','Yamal',8.2]],
    bench: [['Cancelo',6.9],['Olmo',7.0]] },
  { name: 'Real Madrid', formation: '4-3-3', tactic: 'Balanced',
    xi: [['GK','Courtois',7.0],['RB','Carvajal',7.0],['CB','R\u00fcdiger',7.0],['CB','Milit\u00e3o',6.9],['LB','Alaba',6.8],
         ['CM','Valverde',7.5],['CM','Tchouam\u00e9ni',7.0],['CM','Bellingham',7.3],['RW','Vin\u00edcius',7.4],['ST','Mbapp\u00e9',7.8],['LW','Rodrygo',6.4]],
    bench: [['Lunin',6.8],['Camavinga',6.8]] },
  { name: 'Manchester City', formation: '4-3-3', tactic: 'High press, high line',
    xi: [['GK','Ederson',6.8],['RB','Nunes',7.0],['CB','Stones',6.4],['CB','Dias',7.0],['LB','Gvardiol',7.2],
         ['CM','Rodri',7.6],['CM','Kova\u010di\u0107',7.0],['CM','Bernardo Silva',7.1],['RW','Doku',7.4],['ST','Haaland',7.9],['LW','Foden',6.6]],
    bench: [['Akanji',6.8],['Grealish',6.2]] },
  { name: 'Arsenal', formation: '4-3-3', tactic: 'Balanced',
    xi: [['GK','Raya',7.2],['RB','White',6.9],['CB','Saliba',7.3],['CB','Gabriel',7.4],['LB','Timber',7.0],
         ['CM','Rice',7.3],['CM','\u00d8degaard',7.4],['CM','Havertz',6.8],['RW','Saka',7.6],['ST','Jesus',6.6],['LW','Martinelli',7.0]],
    bench: [['Ramsdale',6.5],['Trossard',6.7]] },
  { name: 'Chelsea', formation: '4-2-3-1', tactic: 'Mid block, possession',
    xi: [['GK','S\u00e1nchez',6.8],['RB','James',6.8],['CB','Colwill',6.9],['CB','Disasi',6.4],['LB','Cucurella',6.9],
         ['DM','Caicedo',7.0],['CM','Fern\u00e1ndez',7.1],['LW','Madueke',6.5],['AM','Palmer',7.4],['RW','Neto',6.3],['ST','Jackson',6.6]],
    bench: [['Chalobah',6.6],['Gusto',6.3]] },
  { name: 'Manchester United', formation: '4-2-3-1', tactic: 'Low block, counter-attack',
    xi: [['GK','Onana',6.6],['RB','Dalot',6.7],['CB','Mart\u00ednez',6.5],['CB','Lindel\u00f6f',6.0],['LB','Shaw',6.4],
         ['DM','Casemiro',6.2],['CM','Mainoo',6.9],['LW','Garnacho',6.6],['AM','Fernandes',7.0],['RW','Mount',6.0],['ST','H\u00f8jlund',6.1]],
    bench: [['Rashford',6.2],['Zirkzee',6.4]] },
  { name: 'Liverpool', formation: '4-3-3', tactic: 'High press, high line',
    xi: [['GK','Alisson',6.9],['RB','Bradley',6.9],['CB','Van Dijk',7.3],['CB','Konat\u00e9',7.0],['LB','Robertson',7.2],
         ['CM','Mac Allister',7.4],['CM','Szoboszlai',7.5],['CM','Gravenberch',7.0],['RW','Salah',7.9],['ST','Isak',7.3],['LW','D\u00edaz',7.4]],
    bench: [['Gakpo',6.9],['Elliott',6.6]] },
  { name: 'Tottenham Hotspur', formation: '4-2-3-1', tactic: 'Mid block, possession',
    xi: [['GK','Vicario',6.8],['RB','Porro',7.0],['CB','Romero',6.9],['CB','Van de Ven',7.1],['LB','Udogie',6.8],
         ['DM','Bentancur',6.9],['CM','Sarr',6.7],['LW','Kudus',7.0],['AM','Maddison',7.3],['RW','Son',7.0],['ST','Solanke',6.9]],
    bench: [['Kulusevski',6.8],['Gray',6.5]] },
  { name: 'Newcastle United', formation: '4-2-3-1', tactic: 'Low block, counter-attack',
    xi: [['GK','Pope',6.9],['RB','Trippier',7.0],['CB','Sch\u00e4r',6.9],['CB','Botman',7.0],['LB','Hall',6.7],
         ['DM','Joelinton',6.9],['CM','Tonali',7.2],['LW','Gordon',7.2],['AM','Barnes',6.9],['RW','Murphy',6.7],['ST','Wissa',6.5]],
    bench: [['Burn',6.7],['Almir\u00f3n',6.6]] },
  { name: 'Aston Villa', formation: '4-2-3-1', tactic: 'Mid block, possession',
    xi: [['GK','Mart\u00ednez',7.1],['RB','Cash',6.9],['CB','Konsa',7.0],['CB','Torres',6.8],['LB','Digne',6.9],
         ['DM','McGinn',6.9],['CM','Kamara',7.0],['LW','Rogers',7.0],['AM','Buend\u00eda',7.0],['RW','Diaby',6.9],['ST','Watkins',7.0]],
    bench: [['Bailey',6.8],['Duran',6.9]] },
  { name: 'Brighton & Hove Albion', formation: '4-2-3-1', tactic: 'High press, high line',
    xi: [['GK','Verbruggen',6.8],['RB','Veltman',6.7],['CB','Dunk',6.8],['CB','Van Hecke',6.9],['LB','Estupi\u00f1\u00e1n',7.0],
         ['DM','Baleba',7.0],['CM','Hinshelwood',6.7],['LW','Mitoma',7.3],['AM','Gilmour',6.9],['RW','Minteh',6.9],['ST','Ferguson',6.9]],
    bench: [['Gross',6.9],['Welbeck',6.6]] },
  { name: 'Atletico Madrid', formation: '4-4-2', tactic: 'Low block, counter-attack',
    xi: [['GK','Oblak',7.0],['RB','Molina',6.9],['CB','Savi\u0107',7.0],['CB','Hermoso',6.9],['LB','Llorente',7.0],
         ['RM','Baena',6.8],['CM','Koke',7.1],['CM','De Paul',6.9],['LM','Lino',6.7],['ST','Griezmann',7.3],['ST','\u00c1lvarez',7.2]],
    bench: [['S\u00f8rloth',6.9],['Barrios',6.8]] },
  { name: 'Sevilla', formation: '4-2-3-1', tactic: 'Mid block, possession',
    xi: [['GK','Nyland',6.7],['RB','Navas',6.9],['CB','Bad\u00e9',6.8],['CB','Azpilicueta',6.6],['LB','Acu\u00f1a',7.0],
         ['DM','Sow',6.6],['CM','Gudelj',6.7],['LW','Ocampos',6.9],['AM','Ejuke',6.7],['RW','Romero',7.0],['ST','En-Nesyri',6.8]],
    bench: [['Lukebakio',6.9],['Marc\u00e3o',6.6]] },
  { name: 'Real Betis', formation: '4-2-3-1', tactic: 'Mid block, possession',
    xi: [['GK','Rui Silva',6.9],['RB','Sabaly',6.7],['CB','Natan',6.9],['CB','Bartra',6.7],['LB','Beller\u00edn',6.7],
         ['DM','Carvalho',6.7],['CM','Fornals',6.9],['LW','Cucho',6.9],['AM','Isco',6.9],['RW','Ezzalzouli',6.9],['ST','Antony',6.6]],
    bench: [['Cardoso',6.7],['Roque',6.6]] },
  { name: 'Athletic Bilbao', formation: '4-2-3-1', tactic: 'High press, high line',
    xi: [['GK','Sim\u00f3n',7.0],['RB','Yuri',6.9],['CB','Vivian',7.0],['CB','Unai N\u00fa\u00f1ez',6.9],['LB','Prados',6.7],
         ['DM','Vesga',6.8],['CM','Jauregizar',7.0],['LW','Nico Williams',8.0],['AM','Sancet',7.0],['RW','Berenguer',6.8],['ST','Guruzeta',7.0]],
    bench: [['Galarreta',6.9],['Gorosabel',6.6]] },
  { name: 'Villarreal', formation: '4-4-2', tactic: 'Mid block, possession',
    xi: [['GK','Jorgensen',6.7],['RB','Foyth',6.7],['CB','Albiol',6.8],['CB','Pau Torres',7.0],['LB','Pedraza',6.9],
         ['RM','Moleiro',6.8],['CM','Parejo',6.9],['CM','Capoue',6.7],['LM','P\u00e9p\u00e9',6.7],['ST','Gerard Moreno',7.0],['ST','Danjuma',6.9]],
    bench: [['Alc\u00e1cer',6.5],['Terrats',6.4]] }
];

TEAMS.forEach(t => {
  const all = t.xi.map(p => p[2]).concat(t.bench.map(p => p[1]));
  t.value = all.reduce((s, r) => s + r, 0) / all.length;
  t.count = all.length;
});

const DRAW_CHANCE = 0.22;
let playerName = '';
let streak = 0;
let current = [];
let locked = false;

function esc(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// Club badge: a round crest drawn in the club's colors with its abbreviation
function badge(abbr, c1, c2) {
  return `<svg width='26' height='26' viewBox='0 0 32 32' aria-hidden='true'><circle cx='16' cy='16' r='15' fill='${c1}' stroke='${c2}' stroke-width='2.5'/><text x='16' y='19.5' text-anchor='middle' font-size='8.5' font-weight='bold' font-family='Arial, sans-serif' fill='${c2}' stroke='#0b0f1a' stroke-width='2' paint-order='stroke'>${abbr}</text></svg>`;
}

function renderTable(id, rows) {
  document.getElementById(id).innerHTML = rows.map((r, i) =>
    `<tr class='${i === 0 ? 'lead' : ''}'><td>${i + 1}</td><td class='tl'><span class='club'>${badge(r[5], r[6], r[7])}${esc(r[0])}</span></td><td>${r[1] + r[2] + r[3]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><b>${r[4]}</b></td></tr>`
  ).join('');
}

function randomPair() {
  const i = Math.floor(Math.random() * TEAMS.length);
  let j = Math.floor(Math.random() * (TEAMS.length - 1));
  if (j >= i) j++;
  return [TEAMS[i], TEAMS[j]];
}

// Probabilities for team a, team b and a draw. Draw is fixed; the rest is split by the average gap (capped 30%-70%).
function probs(a, b) {
  const r = Math.min(0.7, Math.max(0.3, 0.5 + 0.6 * (a.value - b.value)));
  return { a: (1 - DRAW_CHANCE) * r, b: (1 - DRAW_CHANCE) * (1 - r), d: DRAW_CHANCE };
}

// Rows for the pitch: attack at top, GK at bottom, built from the formation and XI order
function pitchRows(team) {
  const counts = team.formation.split('-').map(Number);
  const rows = [[team.xi[0]]];
  let idx = 1;
  counts.forEach(c => { rows.push(team.xi.slice(idx, idx + c)); idx += c; });
  return rows.reverse();
}

function renderCard(el, team, index) {
  const rows = pitchRows(team).map(r =>
    `<div class='row'>${r.map(p => `<div class='player'>${p[1]}<small>${p[2].toFixed(1)}</small></div>`).join('')}</div>`
  ).join('');
  const bench = team.bench.map(p => `<li>${p[0]} \u2013 ${p[1].toFixed(1)}</li>`).join('');
  el.innerHTML = `
    <button class='team-btn' id='btn${index}' onclick='pick(${index})'>${team.name}</button>
    <div class='meta'>Formation: <b>${team.formation}</b> &nbsp;|&nbsp; Tactic: <b>${team.tactic}</b></div>
    <div class='prob' id='prob${index}'></div>
    <div class='avg'>Average: ${team.value.toFixed(2)} (${team.count} players)</div>
    <div class='pitch'>${rows}</div>
    <details><summary>Bench</summary><ul class='bench'>${bench}</ul></details>`;
}

function showRound() {
  current = randomPair();
  locked = false;
  const p = probs(current[0], current[1]);
  renderCard(document.getElementById('cardA'), current[0], 0);
  renderCard(document.getElementById('cardB'), current[1], 1);
  document.getElementById('prob0').textContent = `Win probability: ${Math.round(p.a * 100)}%`;
  document.getElementById('prob1').textContent = `Win probability: ${Math.round(p.b * 100)}%`;
  document.getElementById('drawProb').textContent = `Draw: ${Math.round(p.d * 100)}%`;
  document.getElementById('result').textContent = 'Who will win?';
  document.getElementById('restartBox').classList.add('hidden');
  document.getElementById('nextBox').classList.add('hidden');
}

function pick(index) {
  if (locked) return;
  locked = true;
  const p = probs(current[0], current[1]);
  const roll = Math.random();
  let outcome;
  if (roll < p.a) outcome = 0;
  else if (roll < p.a + p.d) outcome = 'draw';
  else outcome = 1;

  document.getElementById('btn0').disabled = true;
  document.getElementById('btn1').disabled = true;

  const result = document.getElementById('result');
  const who = esc(playerName);
  if (outcome === 'draw') {
    result.innerHTML = `<span class='draw-txt'>Draw!</span> ${who}, your streak stays at <b>${streak}</b>.`;
    document.getElementById('nextBox').classList.remove('hidden');
  } else if (outcome === index) {
    streak++;
    document.getElementById('streak').textContent = streak;
    result.innerHTML = `<span class='correct'>Correct, ${who}!</span> ${esc(current[outcome].name)} won.`;
    document.getElementById('nextBox').classList.remove('hidden');
  } else {
    result.innerHTML = `<span class='wrong'>Wrong, ${who}!</span> ${esc(current[outcome].name)} won. Your streak was ${streak}.<br>Do you want to restart?`;
    document.getElementById('restartBox').classList.remove('hidden');
  }
}

function nextRound() { showRound(); }

function restart() {
  streak = 0;
  document.getElementById('streak').textContent = streak;
  showRound();
}

function noRestart() {
  document.getElementById('result').innerHTML = `Game over, ${esc(playerName)}. Your final streak was <b>${streak}</b>. Refresh the page to play again.`;
  document.getElementById('restartBox').classList.add('hidden');
  document.getElementById('nextBox').classList.add('hidden');
}

// Player must enter a name before the game starts
function startGame() {
  const name = document.getElementById('nameInput').value.trim();
  if (!name) {
    document.getElementById('nameMsg').textContent = 'Please enter your name to play.';
    return;
  }
  playerName = name.slice(0, 20);
  document.getElementById('playerLabel').textContent = playerName;
  document.getElementById('nameBox').classList.add('hidden');
  document.getElementById('gameArea').classList.remove('hidden');
  streak = 0;
  document.getElementById('streak').textContent = streak;
  showRound();
}

document.getElementById('nameInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') startGame();
});

// Floating glowing orbs and sparkles for the background
(function addLife() {
  const colors = ['rgba(251,225,34,.45)', 'rgba(46,204,113,.4)', 'rgba(218,41,28,.35)', 'rgba(34,211,238,.35)', 'rgba(168,85,247,.35)'];
  for (let i = 0; i < 12; i++) {
    const o = document.createElement('div');
    o.className = 'orb';
    const size = 120 + Math.random() * 200;
    o.style.cssText = `width:${size}px;height:${size}px;left:${Math.random() * 100}%;background:${colors[i % colors.length]};animation-duration:${22 + Math.random() * 20}s;animation-delay:${-Math.random() * 30}s`;
    document.body.appendChild(o);
  }
  for (let i = 0; i < 30; i++) {
    const s = document.createElement('div');
    s.className = 'spark';
    s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${-Math.random() * 3}s;animation-duration:${2 + Math.random() * 3}s`;
    document.body.appendChild(s);
  }
})();

renderTable('pl', PL);
renderTable('ll', LL);
