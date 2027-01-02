// Links from the standings and the home page to each team's profile
(function () {
  const slugByAbbr = {};
  TEAM_ROWS.forEach(r => { slugByAbbr[r[3]] = r[0]; });

  document.querySelectorAll('table tbody tr').forEach(tr => {
    const club = tr.querySelector('.club');
    if (!club) return;
    const abbr = club.querySelector('text') ? club.querySelector('text').textContent : '';
    const slug = slugByAbbr[abbr];
    if (!slug) return;
    const link = document.createElement('a');
    link.href = 'profile.html?team=' + slug;
    link.className = 'team-link';
    link.innerHTML = club.innerHTML;
    club.innerHTML = '';
    club.appendChild(link);
  });

  const style = document.createElement('style');
  style.textContent = '.team-link { color:inherit; text-decoration:none; } .team-link:hover { color:var(--gold); text-decoration:underline; } .profile-nav { margin:-16px 0 24px; text-align:center; } .profile-nav a { color:var(--gold); }';
  document.head.appendChild(style);

  const sub = document.querySelector('.sub');
  if (sub) {
    const nav = document.createElement('p');
    nav.className = 'profile-nav';
    nav.innerHTML = "<a href='profile.html'>View team profiles for all 40 clubs</a>";
    sub.after(nav);
  }
})();
