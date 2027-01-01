// Leaderboard: best streak per player name, saved in this browser
const LB_KEY = 'footballHub.leaderboard';

function lbLoad() {
  try { return JSON.parse(localStorage.getItem(LB_KEY)) || {}; } catch (e) { return {}; }
}

function lbSave(data) {
  try { localStorage.setItem(LB_KEY, JSON.stringify(data)); } catch (e) { /* storage unavailable: keep in memory only */ }
}

// Keep only the highest streak for each name (names are compared ignoring case)
function recordStreak(name, s) {
  if (!name) return;
  const data = lbLoad();
  const key = name.toLowerCase();
  if (!data[key] || data[key].best < s) data[key] = { name: name, best: s };
  lbSave(data);
  renderLeaderboard();
}

function renderLeaderboard() {
  const rows = Object.values(lbLoad()).sort((a, b) => b.best - a.best || a.name.localeCompare(b.name));
  const me = (playerName || '').toLowerCase();
  document.getElementById('lbList').innerHTML = rows.map((r, i) =>
    `<li class='${r.name.toLowerCase() === me ? 'me' : ''}'><span>${i + 1}. ${esc(r.name)}</span><b>${r.best}</b></li>`
  ).join('');
  document.getElementById('lbEmpty').classList.toggle('hidden', rows.length > 0);
}

// Any click on a team button is a pick: record the streak after the pick is handled
document.addEventListener('click', e => {
  if (e.target.classList && e.target.classList.contains('team-btn')) recordStreak(playerName, streak);
});

// Restart asks first whether the player wants to change their name
function askRestart() {
  document.getElementById('restartBox').classList.add('hidden');
  document.getElementById('result').textContent = 'Do you want to change your user name?';
  document.getElementById('changeBox').classList.remove('hidden');
}

// Keep the same name: reset the streak and start a new match
function keepName() {
  streak = 0;
  document.getElementById('streak').textContent = streak;
  document.getElementById('changeBox').classList.add('hidden');
  showRound();
}

// Change name: show the name box again, pre-filled with the current name
function changeName() {
  document.getElementById('changeBox').classList.add('hidden');
  document.getElementById('gameArea').classList.add('hidden');
  document.getElementById('nameBox').classList.remove('hidden');
  const input = document.getElementById('nameInput');
  input.value = playerName;
  document.getElementById('nameMsg').textContent = '';
  input.focus();
}

renderLeaderboard();
