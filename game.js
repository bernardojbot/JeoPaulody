const $ = s => document.querySelector(s);
const KEY = 'jeopaulody-state';
let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
S = S || { players: [], scores: {}, used: {}, started: false };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const show = id => { document.querySelectorAll('.screen').forEach(s => s.classList.remove('active')); $('#' + id).classList.add('active'); };

// Sons sintetizados (originais, sem direitos de autor)
let ac;
function tone(notes, type = 'sawtooth') {
  ac = ac || new (window.AudioContext || window.webkitAudioContext)();
  let t = ac.currentTime;
  notes.forEach(([f, d]) => {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(.15, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d); t += d * .8;
  });
}
const FANFARE = [[392,.25],[392,.25],[392,.25],[523,.6],[440,.25],[523,.25],[659,.9],[784,.4],[784,.4],[1047,1.6]];
const OK = [[659,.15],[880,.15],[1175,.4]], KO = [[220,.3],[165,.6]];

// Jogadores
function renderPlayers() {
  $('#plist').innerHTML = '';
  S.players.forEach((p, i) => {
    const li = document.createElement('li');
    li.textContent = p; const x = document.createElement('b'); x.textContent = '✕';
    x.onclick = () => { S.players.splice(i, 1); delete S.scores[p]; save(); renderPlayers(); };
    li.appendChild(x); $('#plist').appendChild(li);
  });
  $('#go').disabled = !S.players.length;
}
$('#addForm').onsubmit = e => {
  e.preventDefault();
  const n = $('#name').value.trim();
  if (n && !S.players.includes(n)) { S.players.push(n); S.scores[n] = 0; save(); renderPlayers(); }
  $('#name').value = '';
};

// Quadro
function renderScores() {
  $('#scores').innerHTML = S.players.map(p =>
    `<div class="score"><span>${p}</span><strong class="${S.scores[p] < 0 ? 'neg' : ''}">$${S.scores[p]}</strong></div>`).join('');
}
function renderBoard() {
  renderScores();
  const g = $('#grid'); g.innerHTML = '';
  CATEGORIES.forEach(c => { const d = document.createElement('div'); d.className = 'cat'; d.textContent = c.name; g.appendChild(d); });
  VALUES.forEach((v, r) => CATEGORIES.forEach((c, ci) => {
    const d = document.createElement('div'), k = ci + '-' + r;
    d.className = 'cell' + (S.used[k] ? ' used' : ''); d.textContent = '$' + v;
    d.onclick = () => openCard(ci, r); g.appendChild(d);
  }));
}

// Cartão da pergunta
let cur;
function openCard(c, r) {
  cur = { c, r, locked: [], sel: null, revealed: false };
  const clue = CATEGORIES[c].clues[r];
  $('#cardCat').textContent = CATEGORIES[c].name; $('#cardVal').textContent = '$' + VALUES[r];
  $('#clue').textContent = clue.q; $('#answer').textContent = clue.a; $('#answer').hidden = true;
  renderChooser(); show('card');
}
function renderChooser() {
  const ch = $('#chooser'); ch.innerHTML = '';
  S.players.forEach(p => {
    const b = document.createElement('button');
    b.textContent = p; b.disabled = cur.locked.includes(p);
    if (cur.sel === p) b.classList.add('sel');
    b.onclick = () => { cur.sel = p; renderChooser(); }; ch.appendChild(b);
  });
}
function closeCard(markUsed) {
  if (markUsed) S.used[cur.c + '-' + cur.r] = 1;
  save(); renderBoard(); show('board');
}
$('#reveal').onclick = () => { $('#answer').hidden = false; cur.revealed = true; };
$('#right').onclick = () => {
  if (!cur.sel) { $('#chooser').animate([{transform:'scale(1)'},{transform:'scale(1.1)'},{transform:'scale(1)'}], 300); return; }
  S.scores[cur.sel] += VALUES[cur.r]; tone(OK, 'triangle'); closeCard(true);
};
$('#wrong').onclick = () => {
  if (!cur.sel) { $('#chooser').animate([{transform:'scale(1)'},{transform:'scale(1.1)'},{transform:'scale(1)'}], 300); return; }
  S.scores[cur.sel] -= VALUES[cur.r]; cur.locked.push(cur.sel); cur.sel = null; tone(KO);
  save(); renderChooser();
  if (cur.locked.length === S.players.length) { $('#reveal').click(); }
};
$('#back').onclick = () => closeCard(cur.revealed);

// Fluxo geral
$('#start').onclick = () => { tone(FANFARE); setTimeout(() => show('setup'), 400); renderPlayers(); };
$('#go').onclick = () => { S.started = true; save(); renderBoard(); show('board'); };
$('#reset').onclick = () => {
  if (confirm('Reiniciar o jogo todo (jogadores, pontos e quadro)?')) {
    try { localStorage.removeItem(KEY); } catch (e) {}
    location.reload();
  }
};
renderPlayers();
if (S.started) { renderBoard(); show('board'); }
