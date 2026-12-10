/* Season data layer (server only): reads both leagues and builds the one normalized object the site uses
   (/data/season.js and /data/season.json, see app/data). Nothing in the pages is typed by hand: division, phase, standings,
   logos, fixtures, results, scorers, cards, goalkeeper, videos and the next match all come from here.
   Runs on Vercel, regenerated at most every 10 minutes (ISR). Nothing is written to disk and nothing private is kept. */
import 'server-only';
import ROSTER_FILE from './roster.json';
import CRESTS from './crests.json';
const LB_API = 'https://api.ligab.cl/v1', LB_LEAGUE = 27, LB_TEAM = 3250;
const POT_URL = 'https://ligapotrero.netlify.app/', POT_ASSET = 'https://ligapotrero.netlify.app/';
const ME = 'Payasutros';

const get = async (url, type = 'json') => {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 20000);
  try { const r = await fetch(url, {signal: ctl.signal, redirect: 'error', next: {revalidate: 600}, headers: {'user-agent': 'payasutros-site/1.0'}}); if (!r.ok) throw new Error(r.status + ' ' + new URL(url).pathname);
    const body = await r.text(); if (body.length > 5e6) throw new Error('respuesta demasiado grande'); return type === 'json' ? JSON.parse(body) : body; }
  finally { clearTimeout(t); }
};
const lb = (p, filter) => get(LB_API + p + (filter ? '?filter=' + encodeURIComponent(JSON.stringify(filter)) : ''));
/* names: leagues type them in every style ("CD MANKEKE", "CSD Payasutros", "MuÑOZ") */
const SMALL = new Set(['de', 'del', 'la', 'las', 'los', 'y']), KEEP = new Set(['CD', 'CSD', 'FC', 'F.C.', 'SC', 'II', 'III']);
const title = s => s.trim().replace(/\s+/g, ' ').split(' ').map((w, i) => KEEP.has(w.toUpperCase()) ? w.toUpperCase() : SMALL.has(w.toLowerCase()) && i ? w.toLowerCase() : (w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).replace(/'(\p{L})/u, (m, c) => "'" + c.toUpperCase())).join(' ');
const team = s => { s = cap(s); return /payasutros/i.test(s) ? ME : (s === s.toUpperCase() || /\p{Ll}\p{Lu}{2,}/u.test(s) ? title(s) : s); };   // ALL CAPS or broken casing ("MuÑOZ") → title case; keep intended camel case ("PuertoBar")
const person = s => { const w = title(cap(s, 80)).split(' '); return w.length >= 4 ? `${w[0]} ${w[2]}` : w.length === 3 ? `${w[0]} ${w[1]}` : w.join(' '); };
const DIVS = ['Odín', 'Thor', 'Ragnar', 'Tyr', 'Ull'];

/* ═════ the club's squad: reviewed in full once per season in both leagues (everyone inscribed, active or not, the
   "parches" too) and kept in data/roster.json. Inside a season only the list of ids is checked on each run; when someone
   new is inscribed the squad is reviewed again. Names only — the league's player records hold private data that is
   never read or stored. ═════ */
/* the roster reviewed on the club's computer ships with the code (names and league ids only); on the server it is read,
   never written: a squad change is simply reviewed again on each regeneration */
const readRoster = () => ROSTER_FILE || {};
const fold = s => String(s).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
const subseq = (a, b) => { let i = 0; for (const c of b) if (c === a[i]) i++; return i === a.length; };
const lev = (a, b) => { const d = Array.from({length: a.length + 1}, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
/* the same person typed differently by the two leagues ("Matías Espinza" / "Matias Espinoza", "Jose Martinez" / "José
   Martínez"): same first name and a surname that is the other with letters missing or one letter off */
const samePerson = (a, b) => { const [fa, la] = fold(a).split(' '), [fb, lb] = fold(b).split(' ');
  return !!(la && lb && fa === fb && (la === lb || (Math.min(la.length, lb.length) >= 4 && (subseq(la, lb) || subseq(lb, la) || lev(la, lb) <= 1)))); };
/* one spelling for the site, word by word: the fuller word when one is the other with letters missing, else the accented one */
const bestSpelling = (a, b) => { const wa = a.split(' '), wb = b.split(' ');
  return [0, 1].map(i => { const x = wa[i], y = wb[i]; if (!x || !y) return x || y; const fx = fold(x), fy = fold(y);
    if (fx !== fy) return fx.length >= fy.length ? x : y; return /[^\x00-\x7f]/.test(x) ? x : y; }).filter(Boolean).join(' '); };
/* input hygiene: third-party data is untrusted. Numbers are coerced, strings trimmed and capped, logo URLs must be https on
   one of the two leagues' own hosts (anything else is dropped and the page falls back to initials). */
const num = v => Number.isFinite(+v) ? +v : 0;
const LOGO_HOSTS = ['liga-b.nyc3.digitaloceanspaces.com', 'ligapotrero.netlify.app'];
const safeLogo = u => { try { const x = new URL(u); return x.protocol === 'https:' && LOGO_HOSTS.includes(x.hostname) ? x.href : null; } catch { return null; } };
const cap = (s, n = 60) => String(s ?? '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, n);
const divOf = g => { const n = (g || '').replace(/^Divisi[oó]n\s+/i, '').trim(); return DIVS.find(d => d.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase() === n.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()) || n; };
const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'];
const dShort = iso => { const d = new Date(iso); return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`; };

async function ligaB() {
  const tours = await lb(`/leagues/${LB_LEAGUE}/tournaments`, {include: [{relation: 'stages'}]});
  const tour = tours.filter(t => t.isActive).sort((a, b) => b.id - a.id)[0] || tours.sort((a, b) => b.id - a.id)[0];
  const stages = (tour.stages || []).sort((a, b) => a.id - b.id);
  const phases = [];
  for (const [i, st] of stages.entries()) {
    const groups = await lb(`/stages/${st.id}/groups`);
    for (const g of groups) {
      const table = await lb(`/groups/${g.id}/standings`); const pos = table.findIndex(r => r.team.id === LB_TEAM);
      if (pos < 0) continue;
      const days = await lb(`/stages/${st.id}/match-days`, {include: [{relation: 'matches', scope: {include: [{relation: 'homeTeam'}, {relation: 'awayTeam'}, {relation: 'matchSchedule'}]}}]});
      phases.push({phase: i + 1, stage: st.id, group: g.id, division: divOf(g.name), pos: pos + 1, table, days: days.sort((a, b) => new Date(a.date) - new Date(b.date))});
    }
  }
  const cur = phases[phases.length - 1];
  const logos = {};
  const rows = cur.table.map(r => { const n = team(r.team.name); const lg = safeLogo(r.team.teamLogoUrl); if (lg && n !== ME) logos[n] = lg; return [n, num(r.played), num(r.won), num(r.drawn), num(r.lost), num(r.goalsFor), num(r.goalsAgainst), num(r.points)]; });
  const ours = ph => ph.days.flatMap(d => (d.matches || []).filter(m => m.homeTeamId === LB_TEAM || m.awayTeamId === LB_TEAM).map(m => ({d, m})));
  const fx = ours(cur).map(({d, m}) => [d.name, dShort(d.date), team(m.homeTeam.name), team(m.awayTeam.name), m.homeScore == null ? null : num(m.homeScore), m.awayScore == null ? null : num(m.awayScore), cap(m.matchSchedule?.schedule, 5) || null, cap(m.grounds, 30) || null]);
  const played = fx.filter(f => f[4] != null).length, perPhase = cur.days.length;
  const nextIdx = fx.findIndex(f => f[4] == null), nx = nextIdx >= 0 ? ours(cur)[nextIdx] : null;
  const all = phases.flatMap(ph => ours(ph).filter(({m}) => m.homeScore != null).map(({d, m}) => {
    const home = m.homeTeamId === LB_TEAM; return [d.name.replace('Fecha ', 'F'), team(home ? m.awayTeam.name : m.homeTeam.name), home ? 1 : 0, num(home ? m.homeScore : m.awayScore), num(home ? m.awayScore : m.homeScore), num(m.id)];
  }));
  // scorers (tournament) and cards (match events) for our team; only names are kept
  /* PRIVACY: the Liga B API returns each player's email, RUT, phone and birth date inside these objects. We read ONLY
     first/last name, right here, and drop the rest; nothing raw is stored or logged, and /players/{id} is never called. */
  const top = await lb(`/tournaments/${tour.id}/top-scorers`);
  const names = {};
  const scorers = (Array.isArray(top) ? top : []).filter(s => s?.team?.id === LB_TEAM).map(s => { const nm = person(`${s.player?.firstName || ''} ${s.player?.lastName || ''}`); names[s.player?.id] = nm; return [nm, num(s.goals)]; }).sort((a, b) => b[1] - a[1]);
  /* goals counted one by one from each match's events (type "g", our team), so the scorers table is exactly the sum of
     our matches; every match is checked against its scoreline and any goal without a known scorer is reported, not invented */
  /* our registered squad (ids only — the list carries no names and nothing private is read): a goal only counts for a player
     who is inscribed on Payasutros. A goal the league files under us but by someone outside our squad (a rival, a mistake in
     the match sheet) is left without an author and reported, never credited to the wrong person. */
  const ids = (await lb(`/teams/${LB_TEAM}/players`).catch(() => [])).map(x => x && x.playerId).filter(Boolean).sort((a, b) => a - b);
  const R = readRoster(), keep = R.b && R.b.tournament === tour.id && JSON.stringify(R.b.ids) === JSON.stringify(ids);
  let squadB = keep ? R.b : null;
  if (!squadB && ids.length) {   // new season, or someone new inscribed: review the whole squad (names only)
    const full = await lb(`/teams/${LB_TEAM}/players`, {include: [{relation: 'player'}]});
    squadB = {tournament: tour.id, season: (tour.name.match(/(Apertura|Clausura)\s+\d{4}/) || [''])[0], reviewedAt: new Date().toISOString(), ids,
      players: full.map(x => ({id: num(x.playerId), name: person(`${x.player?.firstName || ''} ${x.player?.lastName || ''}`), active: !!x.inRoster, captain: !!x.isCaptain})).filter(x => x.name)};
    /* "parches": players of another club who fill in for us. A player is one when the same name (first name + first surname)
       was inscribed earlier in another club of this tournament AND he joined us after our base squad (the date most of the
       squad was inscribed). Someone with us from the start who merely shares a name with a player elsewhere is not one. */
    const key = p => [fold(p?.firstName || '').split(' ')[0], fold(p?.lastName || '').split(' ')[0]].join(' ');
    const day = x => String(x.lastUpdatedAt || '').slice(0, 10), counts = {}; for (const x of full) counts[day(x)] = (counts[day(x)] || 0) + 1;
    const base = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || '';
    const clubs = new Map(); for (const ph of phases) for (const d of ph.days) for (const m of d.matches || []) { clubs.set(m.homeTeamId, team(m.homeTeam?.name)); clubs.set(m.awayTeamId, team(m.awayTeam?.name)); }
    const elsewhere = [];
    for (const [tid, tn] of clubs) if (tid !== LB_TEAM) for (const x of await lb(`/teams/${tid}/players`, {include: [{relation: 'player'}]}).catch(() => [])) elsewhere.push({team: tn, key: key(x.player), day: day(x)});
    for (const x of full) { const k = key(x.player), mine = day(x), other = elsewhere.find(o => o.key === k && o.day && o.day < mine);
      const pl = squadB.players.find(p => p.id === num(x.playerId)); if (pl && other && mine > base) pl.parche = other.team; }
    console.log(`Plantilla Liga B revisada: ${squadB.players.length} jugadores (${squadB.players.filter(x => !x.active).length} fuera de nómina activa${squadB.players.some(p => p.parche) ? ' · parches: ' + squadB.players.filter(p => p.parche).map(p => `${p.name} (${p.parche})`).join(', ') : ''})`);
  }
  const squad = new Set(ids);
  if (squadB) for (const pl of squadB.players) names[pl.id] = names[pl.id] || pl.name;   // the squad names every scorer, even one the league ranks elsewhere
  const yellow = [], red = [], tally = {}, perMatch = {}, checks = [];
  for (const g of all) {
    const ev = await lb(`/matches/${g[5]}/events`), ours = (Array.isArray(ev) ? ev : []).filter(e => e.teamId === LB_TEAM);
    const goals = ours.filter(e => e.type === 'g'), pm = {};
    for (const e of goals) {
      if (squad.size && !squad.has(e.playerId)) { checks.push(`${g[0]}: un gol registrado a un jugador que no está en la nómina de Payasutros (no se le atribuye)`); continue; }
      const nm = names[e.playerId] || null; if (nm) { pm[nm] = (pm[nm] || 0) + 1; tally[nm] = (tally[nm] || 0) + 1; } }
    perMatch[g[5]] = Object.entries(pm).sort((x, y) => y[1] - x[1]);
    if (goals.length !== g[3]) checks.push(`${g[0]}: ${goals.length} goles en la planilla y ${g[3]} en el marcador`);
    for (const e of ours.filter(e => /^(yc|y|rc|r)$/.test(e.type))) { if (squad.size && !squad.has(e.playerId)) continue;   // cards too: only our squad
      (e.type.startsWith('y') ? yellow : red).push(names[e.playerId] || 'Jugador del plantel'); }
  }
  const scored = Object.entries(tally).sort((x, y) => y[1] - x[1]);
  const gfB = all.reduce((s, g) => s + g[3], 0), unassignedB = Math.max(0, gfB - scored.reduce((s, x) => s + x[1], 0));  return {
    kind: 'div', name: tour.name.replace(/,.*$/, '').replace('Liga B +', 'Liga B+').trim(), season: (tour.name.match(/(Apertura|Clausura)\s+\d{4}/) || [''])[0],
    /* where the season stands: the tournament still running? this phase finished? (a new phase or a new tournament is picked
       up on its own: the newest active tournament and its latest phase are always the ones read) */
    active: !!tour.isActive, phaseDone: perPhase > 0 && played >= perPhase,
    division: cur.division, phase: cur.phase, fechaIn: played + 1, perPhase, venue: [fx[0]?.[7], 'Club Rinconada'].filter(Boolean).join(' · '),
    src: `API de Liga B · ${new Date().toLocaleDateString('es-CL', {day: 'numeric', month: 'short'})}`,
    rows, fx: fx.map(f => f.slice(0, 7)), logos,
    phases: phases.map(p => ({phase: p.phase, division: p.division, pos: p.pos, n: p.table.length})),
    next: nx ? {date: new Date(nx.d.date).toISOString(), time: cap(nx.m.matchSchedule?.schedule, 5) || null, home: team(nx.m.homeTeam.name), away: team(nx.m.awayTeam.name), grounds: cap(nx.m.grounds, 30) || null, fecha: cap(nx.d.name, 20)} : null,
    stats: {m: all.map(a => [...a.slice(0, 5), perMatch[a[5]] || []]), scorers: scored.length ? scored : scorers, unassigned: unassignedB, checks, yellow, red, gk: null},
    squad: squadB
  };
}

async function potrero() {
  const h = await get(POT_URL, 'text');
  let i = h.indexOf('{', h.indexOf('DEFAULT_DATA')), depth = 0, j = i, inS = false, q = '', esc = false;
  for (; j < h.length; j++) { const c = h[j]; if (inS) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === q) inS = false; continue; } if (c === '"' || c === "'") { inS = true; q = c; continue; } if (c === '{') depth++; else if (c === '}') { depth--; if (!depth) break; } }
  const D = JSON.parse(h.slice(i, j + 1));
  const T = Object.fromEntries(D.teams.map(t => [t.id, t])), nm = id => team(T[id]?.name || id);
  /* second source: the league's own YouTube channel uploads every match with the score in the title, often before the
     webpage is updated (the Clausura 2026 semifinals were on YouTube while the page still stopped at Fecha 7). Results
     found there fill whatever the page hasn't published yet; when both have a match and the scores differ, it is reported. */
  const yt = await ligaYoutube(D).catch(e => { console.warn('[YouTube Potrero] ' + e.message); return {list: [], checks: [], videos: [], cups: [], label: ''}; });
  for (const v of yt.list) {
    const m = D.matches.find(x => x.round === v.round && (x.home === v.home && x.away === v.away || x.home === v.away && x.away === v.home));
    const flip = m && m.home !== v.home, hg = flip ? v.ag : v.hg, ag = flip ? v.hg : v.ag;
    if (!m) D.matches.push({round: v.round, home: v.home, away: v.away, hg: v.hg, ag: v.ag, played: true, cup: v.cup, src: 'youtube'});
    else if (!m.played) Object.assign(m, {hg, ag, played: true, cup: v.cup, src: 'youtube'});
    else { if (v.cup) m.cup = v.cup; if (num(m.hg) !== hg || num(m.ag) !== ag) yt.checks.push(`${v.round > 7 ? (v.round === 8 ? 'Semifinal' : 'Final') : 'Fecha ' + v.round} ${nm(m.home)}–${nm(m.away)}: la página dice ${num(m.hg)}-${num(m.ag)} y el video de la liga ${hg}-${ag}`); }
  }
  const logos = Object.fromEntries(D.teams.filter(t => t.logo && !/payasutros/i.test(t.name)).map(t => [nm(t.id), safeLogo(POT_ASSET + encodeURIComponent(t.logo))]).filter(x => x[1]));
  const REG = 7, reg = D.matches.filter(m => m.round <= REG);
  const tab = {}; for (const t of D.teams) tab[t.id] = [nm(t.id), 0, 0, 0, 0, 0, 0, 0];
  for (const m of reg.filter(m => m.played)) {
    const a = tab[m.home], b = tab[m.away]; if (!a || !b) continue;
    a[1]++; b[1]++; a[5] += m.hg; a[6] += m.ag; b[5] += m.ag; b[6] += m.hg;
    if (m.hg > m.ag) { a[2]++; b[4]++; a[7] += 3; } else if (m.hg < m.ag) { b[2]++; a[4]++; b[7] += 3; } else { a[3]++; b[3]++; a[7]++; b[7]++; }
  }
  /* same rule as the league's own page (calculateStandings): with manualStandingsOverride off it shows its hand-written
     official table; on, it counts results. Order: points, goal difference, goals for, then the team list order. */
  const O = D.officialInitialStandings || {};
  if (D.manualStandingsOverride === false) for (const t of D.teams) if (O[t.id]) tab[t.id] = [nm(t.id), num(O[t.id].pj), num(O[t.id].pg), num(O[t.id].pe), num(O[t.id].pp), num(O[t.id].gf), num(O[t.id].gc), num(O[t.id].pts)];
  const rows = Object.values(tab).sort((x, y) => y[7] - x[7] || (y[5] - y[6]) - (x[5] - x[6]) || y[5] - x[5]);
  const me = D.teams.find(t => /payasutros/i.test(t.name));
  const mine = D.matches.filter(m => m.home === me.id || m.away === me.id).sort((a, b) => a.round - b.round);
  /* a fixture as the league publishes it: [fecha, stage, home, away, hg, ag, start "HH:MM" | null, inferred, pitch, day "YYYY-MM-DD" | null].
     The sheet has no day today; if the league ever adds one (date / fecha / day, or per-round dates) it is read, never guessed. */
  const dayOf = m => { const raw = String(m.date || m.fecha || m.day || (D.roundDates && D.roundDates[m.round]) || '').trim();
    let x = raw.match(/^(\d{4})-(\d{2})-(\d{2})/); if (x) return `${x[1]}-${x[2]}-${x[3]}`;
    x = raw.match(/^(\d{1,2})[/-](\d{1,2})(?:[/-](\d{2,4}))?$/); if (x) { const y = x[3] ? (x[3].length === 2 ? '20' + x[3] : x[3]) : String(new Date().getFullYear()); return `${y}-${x[2].padStart(2, '0')}-${x[1].padStart(2, '0')}`; }
    return null; };
  /* "1 PS" / "cancha 2 PS" → "Cancha 1" / "Cancha 2" (PS is the venue code; the venue itself is shown separately) */
  const pitchOf = s => { const x = cap(s, 20).replace(/\s*PS$/i, '').replace(/^cancha\s*/i, '').trim(); return x ? (/^\d+$/.test(x) ? `Cancha ${x}` : x) : null; };
  const start = m => (String(m.time || '').match(/^\s*(\d{1,2}):(\d{2})/) || []).slice(1).map((v, k) => k ? v : v.padStart(2, '0')).join(':') || null;
  const fx = mine.map(m => [`Fecha ${m.round}`, m.round === 8 ? 'Semifinal' : m.round === 9 ? 'Final' : '', nm(m.home), nm(m.away), m.played ? num(m.hg) : null, m.played ? num(m.ag) : null,
    m.played ? null : start(m), false, pitchOf(m.pitch), m.played ? null : dayOf(m)]);
  /* the regular phase is over only when all our REG regular fixtures exist and are played (at the start of a season there are none) */
  const regMine = reg.filter(m => m.home === me.id || m.away === me.id), regDone = regMine.length >= REG && regMine.every(m => m.played);
  /* cup names as the league titles its videos (ORO / PLATA / and the third one, e.g. COBRE); "Oro B" only until it says */
  const third = yt.cups.find(c => !/^(ORO|PLATA)$/.test(c));
  const cups = [{name: 'Copa de Oro', key: 'oro', from: 1, to: 4}, {name: 'Copa de Plata', key: 'plata', from: 5, to: 8}, third ? {name: 'Copa de ' + title(third), key: 'orob', from: 9, to: 12} : {name: 'Oro B', key: 'orob', from: 9, to: 12}];
  /* the cups. What the league publishes always wins; until it does, the semifinal is worked out from the table and the final
     is "if we win" — both marked inferred (field 8 = true): the site says so and never claims home/away for them.
     When our semi is played and won and the other semifinal of the same cup is too, the final's rival is known: field 8 =
     'cruce' (rival certain; home/away, day and time not published yet) */
  const ours = f => f[2] === ME ? [f[4], f[5]] : [f[5], f[4]], lost = f => f && f[4] != null && ours(f)[0] < ours(f)[1], won = f => f && f[4] != null && ours(f)[0] > ours(f)[1];
  if (regDone) {
    const pos = rows.findIndex(r => r[0] === ME) + 1, c = cups.find(c => pos >= c.from && pos <= c.to);
    if (c && !mine.some(m => m.round === 8)) {
      const rp = pos === c.from ? c.to : pos === c.to ? c.from : pos === c.from + 1 ? c.to - 1 : c.from + 1;
      fx.push(['Fecha 8', 'Semifinal', rows[rp - 1][0], ME, null, null, 'Por definir', true, null, null]);
    }
    const semi = fx.find(f => f[0] === 'Fecha 8'), sm = mine.find(m => m.round === 8);
    if (!mine.some(m => m.round === 9) && !lost(semi)) {
      /* the other semifinal of our cup: same cup word in the league's title, or else the two teams the table pairs */
      const pair = c ? [[c.from, c.to], [c.from + 1, c.to - 1]].map(p => p.map(k => rows[k - 1] && rows[k - 1][0])) : [];
      const otherPair = pair.find(p => !p.includes(ME)) || [];
      const os = D.matches.find(m => m.round === 8 && m.home !== me.id && m.away !== me.id && m.played && (sm && sm.cup ? m.cup === sm.cup : otherPair.includes(nm(m.home)) && otherPair.includes(nm(m.away))));
      const w = os && num(os.hg) !== num(os.ag) ? nm(num(os.hg) > num(os.ag) ? os.home : os.away) : null;
      if (won(semi) && w) fx.push(['Fecha 9', 'Final', ME, w, null, null, null, 'cruce', null, null]);
      else fx.push(['Fecha 9', 'Final', ME, 'Ganador semi', null, null, 'Si ganamos', true, null, null]);
      if (os && !w) yt.checks.push(`la otra semifinal terminó ${num(os.hg)}-${num(os.ag)}: falta saber quién pasó (penales)`);
    }
  }
  /* our season in this league is over once the regular phase is done and nothing is left to play (final played or semi lost) */
  const over = regDone && !fx.some(f => f[4] == null) && fx.some(f => f[0] === 'Fecha 9' && f[4] != null || lost(f) && f[0] === 'Fecha 8');
  const season = (h.match(/<title>[^<]*?((?:Apertura|Clausura)\s+\d{4})/i) || h.match(/STORAGE_KEY\s*=\s*"liga\w*?((?:Apertura|Clausura)\d{4})/i) || [])[1] || '';
  const P = me.players.filter(p => p.pj > 0), checks = [...yt.checks];
  const fromYt = mine.filter(m => m.src === 'youtube').map(m => `F${m.round} ${nm(m.home)} ${m.hg}-${m.ag} ${nm(m.away)}`);
  if (fromYt.length) console.log(`[Potrero] desde el canal de la liga (aún no en su página): ${fromYt.join(' · ')}`);
  { const ms = mine.filter(m => m.played), gf = ms.reduce((s, m) => s + num(m.home === me.id ? m.hg : m.ag), 0), pg = P.reduce((s, p) => s + num(p.goals), 0), r = rows.find(x => x[0] === ME) || [];
    if (pg > gf) checks.push(`la planilla suma ${pg} goles de jugadores y el equipo hizo ${gf}`);
    const regMs = ms.filter(m => m.round <= REG); if (D.manualStandingsOverride !== false && r[1] !== regMs.length) checks.push(`la tabla dice ${r[1]} PJ y hay ${regMs.length} resultados`);
    for (const p of P) if (p.pj > ms.length) checks.push(`${person(p.name)} figura con ${p.pj} PJ y el equipo jugó ${ms.length}`); }
  return {
    kind: 'cup', name: 'Liga Potrero F8', season: season.replace(/(Apertura|Clausura)(\d)/, '$1 $2'), regDone, over, regular: REG, venue: 'Colegio Pedro de Valdivia, Peñalolén', src: `Liga Potrero · planilla oficial · ${new Date().toLocaleDateString('es-CL', {day: 'numeric', month: 'short'})}`,
    cups, rows, fx, logos,
    /* every playoff result published so far (any team), for the bracket: [round, home, away, hg, ag] */
    po: D.matches.filter(m => m.round > REG && m.played).map(m => [m.round, nm(m.home), nm(m.away), num(m.hg), num(m.ag)]),
    stats: {
      m: mine.filter(m => m.played).map(m => { const home = m.home === me.id; return [`F${m.round}`, nm(home ? m.away : m.home), home ? 1 : 0, num(home ? m.hg : m.ag), num(home ? m.ag : m.hg)]; }),
      scorers: P.filter(p => p.goals > 0).map(p => [person(p.name), num(p.goals), num(p.pj)]).sort((a, b) => b[1] - a[1] || a[2] - b[2]),
      yellow: P.flatMap(p => Array(Math.min(num(p.yellow), 20)).fill(person(p.name))), red: P.flatMap(p => Array(Math.min(num(p.red), 20)).fill(person(p.name))),
      checks,
      /* goals without a scorer: the ones from matches the league has only on YouTube (its sheet isn't updated yet, so
         nobody can be credited — "pending") are kept apart from real gaps in the sheet (own goals or omissions) */
      ...(() => { const all = Math.max(0, mine.filter(m => m.played).reduce((s, m) => s + num(m.home === me.id ? m.hg : m.ag), 0) - P.reduce((s, p) => s + num(p.goals), 0));
        const yv = mine.filter(m => m.played && m.src === 'youtube'), pend = Math.min(all, yv.reduce((s, m) => s + num(m.home === me.id ? m.hg : m.ag), 0));
        return {unassigned: all - pend, pending: pend, pendingIn: pend ? yv.map(m => m.round === 8 ? 'la semifinal' : m.round === 9 ? 'la final' : 'la fecha ' + m.round).join(' y ') : undefined}; })(),
      gk: (() => { const k = me.players.find(p => p.isGk) || (me.gk && me.players.find(p => fold(p.name) === fold(me.gk.name)));
        return k ? {n: person(k.name), pj: num(k.pj), team: true} : null; })()
    },
    /* our squad as the league's sheet lists it: everyone who has played for us, regulars and "parches" alike (names only) */
    squad: {players: me.players.map(p => ({name: person(p.name), pj: num(p.pj), gk: !!p.isGk})).filter(x => x.name)},
    videos: (() => { const page = (D.youtubeLinks || []).filter(v => /payasutros/i.test(v.title)).map(v => { try { const u = new URL(v.url); return /(^|\.)youtu(\.be|be\.com)$/.test(u.hostname) && u.protocol === 'https:' ? {t: cap(v.title, 90), u: u.href} : null; } catch { return null; } }).filter(Boolean);
      /* plus the league channel's own uploads of our matches the page doesn't link yet (same video id = same video) */
      const vid = u => (u.match(/(?:youtu\.be\/|[?&]v=)([\w-]{11})/) || [])[1], have = new Set(page.map(v => vid(v.u)));
      return [...page, ...yt.videos.filter(v => !have.has(vid(v.u)))]; })()
  };
}

/* ═════ Liga Potrero on YouTube: the public feeds of the league's playlist and channel (no account, no key; YouTube's
   own Atom feeds). Only titles, dates and video ids are read. A title looks like
   "GUERREROS Z (1) VS CSD PAYASUTROS (5) | SEMIFINAL PLATA | CLAUSURA 2026 | LIGA POTRERO FÚTBOL 8 CHILE".
   Only videos of the season the page is showing are used: the season label is the one whose regular-phase videos
   match the page's own results. Team names are matched to the page's team list; a name that can't be matched is ignored. ═════ */
const YT_PLAYLIST = 'PL8-9pmpT-IRnrKk4ZF7XL2sCdIMdyNJrC', YT_CHANNEL = 'UCbU3KXOWtH0-yO1_COPKuKg';
const ENT = {amp: '&', quot: '"', apos: "'", lt: '', gt: ''};
const unxml = s => String(s).replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => e[0] === '#' ? String.fromCodePoint(parseInt(e.slice(e[1] === 'x' ? 2 : 1), e[1] === 'x' ? 16 : 10) || 32) : ENT[e.toLowerCase()] ?? ' ');
async function ligaYoutube(D) {
  const lists = new Set([YT_PLAYLIST]);
  for (const v of D.youtubeLinks || []) { try { const u = new URL(v.url); const l = u.searchParams.get('list'); if (/(^|\.)youtube\.com$/.test(u.hostname) && /^[\w-]{13,64}$/.test(l || '')) lists.add(l); } catch {} }
  const urls = [...lists].map(l => 'https://www.youtube.com/feeds/videos.xml?playlist_id=' + l).concat('https://www.youtube.com/feeds/videos.xml?channel_id=' + YT_CHANNEL);
  const feeds = await Promise.allSettled(urls.map(u => get(u, 'text')));
  if (!feeds.some(f => f.status === 'fulfilled')) throw new Error('feeds no disponibles');
  const seen = new Set(), vids = [];
  for (const f of feeds) if (f.status === 'fulfilled') for (const e of f.value.match(/<entry>[\s\S]*?<\/entry>/g) || []) {
    const id = (e.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/) || [])[1], t = unxml((e.match(/<title>([^<]{1,300})<\/title>/) || [])[1] || '');
    if (id && t && !seen.has(id)) { seen.add(id); vids.push({id, t: cap(t, 200), at: (e.match(/<published>([^<]{10,40})</) || [])[1] || ''}); }
  }
  /* team names: compare without accents, spaces, punctuation or club prefixes ("CSD PAYASUTROS" = "Payasutros",
     "MÚSICA1 FC" = "Música 1"); a near miss (one or two letters, like "NOTTIMGHAM") counts only when it's unambiguous */
  const key = s => fold(s).replace(/\b(csd|cd|fc|f\.c\.|club|sc|cf)\b/g, '').replace(/[^a-z0-9]/g, '');
  const keys = D.teams.map(t => [t.id, key(t.name)]);
  const idOf = s => { const k = key(s); if (!k) return null; const hit = keys.find(x => x[1] === k); if (hit) return hit[0];
    const near = keys.map(x => [x[0], lev(x[1], k)]).filter(x => x[1] <= (k.length >= 8 ? 2 : 1)).sort((a, b) => a[1] - b[1]);
    return near.length && (near.length === 1 || near[0][1] < near[1][1]) ? near[0][0] : null; };
  const RX = /^(.+?)\s*\((\d{1,2})\)\s*VS\.?\s*(.+?)\s*\((\d{1,2})\)\s*\|(.+)$/i;
  const parsed = vids.map(v => { const x = v.t.match(RX); if (!x) return null; const parts = x[5].split('|').map(s => s.trim());
    const stage = parts.join(' | '), label = (stage.match(/\b(APERTURA|CLAUSURA|VERANO|INVIERNO|OTO[ÑN]O|PRIMAVERA)\s+(\d{4})\b/i) || []);
    const fe = stage.match(/\bFECHA\s+(\d{1,2})\b/i), round = /\bSEMI\s*-?\s*FINAL/i.test(stage) ? 8 : /\bFINAL\b/i.test(stage) ? 9 : fe ? +fe[1] : null;
    const cupW = round >= 8 ? ((stage.match(/FINAL\s+(?:DE\s+)?(?:COPA\s+(?:DE\s+)?)?([A-ZÁÉÍÓÚÑ]+)/i) || [])[1] || '').toUpperCase() : '';
    return {v, a: x[1].trim(), ga: +x[2], b: x[3].trim(), gb: +x[4], round, cup: cupW, label: label[0] ? label[1].toUpperCase() + ' ' + label[2] : '', home: idOf(x[1]), away: idOf(x[3])}; }).filter(p => p && p.round && p.label);
  /* which season label is the page's: the one whose regular-round videos agree with the page's played results */
  const votes = {};
  for (const p of parsed) if (p.round <= 7 && p.home && p.away && D.matches.some(m => m.played && m.round === p.round && m.home === p.home && m.away === p.away && num(m.hg) === p.ga && num(m.ag) === p.gb)) votes[p.label] = (votes[p.label] || 0) + 1;
  const label = Object.entries(votes).sort((a, b) => b[1] - a[1])[0]?.[0];
  if (!label) return {list: [], checks: [], videos: [], cups: [], label: ''};
  const cur = parsed.filter(p => p.label === label), checks = [];
  const me = D.teams.find(t => /payasutros/i.test(t.name));
  for (const p of cur) if ((!p.home || !p.away) && (p.home === me.id || p.away === me.id)) checks.push(`video de la liga con un rival que no está en su lista de equipos: "${cap(p.v.t, 90)}"`);
  const list = cur.filter(p => p.home && p.away && p.home !== p.away).map(p => ({round: p.round, home: p.home, away: p.away, hg: p.ga, ag: p.gb, cup: p.cup || null}));
  /* two videos of the same match with different scores: neither is trusted, it's reported */
  const out = [];
  for (const x of list) { const same = out.find(y => y.round === x.round && [y.home, y.away].sort().join() === [x.home, x.away].sort().join());
    if (!same) out.push(x); else if ((same.home === x.home ? [same.hg, same.ag] : [same.ag, same.hg]).join() !== [x.hg, x.ag].join()) { same.bad = true; checks.push(`dos videos de la liga con distinto marcador para el mismo partido (fecha ${x.round})`); } }
  const tn = id => { const t = D.teams.find(x => x.id === id); return t && /payasutros/i.test(t.name) ? 'CSD Payasutros' : team(t ? t.name : ''); };
  const videos = cur.filter(p => p.home && p.away && (p.home === me.id || p.away === me.id)).sort((a, b) => b.v.at.localeCompare(a.v.at))
    .map(p => ({t: cap(`${p.round === 8 ? 'Semifinal' : p.round === 9 ? 'Final' : 'Fecha ' + p.round}: ${tn(p.home)} vs ${tn(p.away)}`, 90), u: 'https://www.youtube.com/watch?v=' + p.v.id}));
  return {list: out.filter(x => !x.bad), checks, videos, cups: [...new Set(cur.map(p => p.cup).filter(Boolean))], label};
}

/* one club squad from both leagues: the same person typed two ways becomes one name, used everywhere on the site
   (scorers, goals per match, cards, goalkeeper). Saved to data/roster.json for the season; season.js gets names only. */
function club(out) {
  const prev = readRoster(), B = (out.b && out.b.squad) || prev.b, Pq = (out.p && out.p.squad) || prev.p;
  const people = [];
  for (const x of (B && B.players) || []) people.push({name: x.name, b: true, p: false, active: x.active, captain: x.captain, parche: x.parche, alias: [x.name]});
  for (const x of (Pq && Pq.players) || []) { const hit = people.find(q => samePerson(q.name, x.name));
    if (hit) { hit.p = true; hit.alias.push(x.name); hit.name = bestSpelling(hit.name, x.name); hit.gk = x.gk; } else people.push({name: x.name, b: false, p: true, gk: x.gk, alias: [x.name]}); }
  const canon = {}; for (const q of people) for (const a of q.alias) canon[a] = q.name;
  const fix = n => canon[n] || n;
  for (const L of [out.b, out.p]) { const s = L && L.stats; if (!s) continue;
    s.scorers = (s.scorers || []).map(r => [fix(r[0]), ...r.slice(1)]);
    s.m = (s.m || []).map(r => Array.isArray(r[5]) ? [...r.slice(0, 5), r[5].map(g => [fix(g[0]), g[1]])] : r);
    s.yellow = (s.yellow || []).map(fix); s.red = (s.red || []).map(fix); if (s.gk) s.gk.n = fix(s.gk.n); }
  const season = (B && B.season) || prev.season || '';
  const pKey = JSON.stringify(((Pq && Pq.players) || []).map(x => x.name).sort());
  const roster = {b: B || prev.b || null, p: {reviewedAt: prev.p && prev.p.key === pKey ? prev.p.reviewedAt : new Date().toISOString()}};
  if (out.b) delete out.b.squad; if (out.p) delete out.p.squad;   // the site gets the merged list below, names only
  out.club = {season, reviewedB: roster.b && roster.b.reviewedAt, reviewedP: roster.p.reviewedAt,
    players: people.map(q => ({name: q.name, b: q.b, p: q.p, ...(q.captain ? {captain: true} : {}), ...(q.gk ? {gk: true} : {}), ...(q.b && q.active === false ? {inactive: true} : {}), ...(q.parche ? {parche: q.parche} : {})}))};
}

/* rival crests: the ones already cleaned of their background on the club's computer are served from /img/crests; a crest
   that is new (a new season or team) is shown as the league publishes it (https, league hosts only) until it is cleaned */
function localCrests(out) {
  for (const L of [out.b, out.p]) for (const [name, url] of Object.entries((L && L.logos) || {})) {
    const m = CRESTS[url]; if (m && m.file && /^[0-9a-f]{12}\.png$/.test(m.file)) L.logos[name] = 'img/crests/' + m.file; }
}

/* one run. A league that can't be read throws: the server then keeps serving the last good copy and tries again later.
   With fallback (only while the site is being built) the copy shipped with the code stands in for it instead. */
export async function buildSeason(fallback) {
  const out = {updated: new Date().toISOString()};
  const [b, p] = await Promise.allSettled([ligaB(), potrero()]);
  if (b.status === 'rejected') console.error('Liga B:', b.reason && b.reason.message);
  if (p.status === 'rejected') console.error('Potrero:', p.reason && p.reason.message);
  if ((b.status === 'rejected' || p.status === 'rejected') && !fallback) throw new Error('una liga no respondió');
  out.b = b.status === 'fulfilled' ? b.value : fallback.b; out.p = p.status === 'fulfilled' ? p.value : fallback.p;
  if (b.status === 'rejected' || p.status === 'rejected') out.updated = fallback.updated;
  club(out);
  localCrests(out);
  for (const [k, L] of [['Liga B', out.b], ['Potrero', out.p]]) for (const c of (L && L.stats && L.stats.checks) || []) console.warn(`[revisión ${k}] ${c}`);
  return out;
}
