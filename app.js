{
const $ = s => document.querySelector(s), main = $('#main'), nav = $('#nav'), menu = $('#menu');
let st = {}; try { st = JSON.parse(localStorage.getItem('wacc-lernstand') || '{}'); } catch {}
const save = () => { try { localStorage.setItem('wacc-lernstand', JSON.stringify(st)); } catch {} };
const L = LEKTIONEN, key = (l, i) => l.id + '-' + i;
const good = l => l.aufgaben.filter((_, i) => st[key(l, i)] === 'ok').length;
const done = l => l.aufgaben.length > 0 && good(l) === l.aufgaben.length;
const teile = [...new Set(L.map(l => l.teil))];
const cur = () => location.hash.slice(1) || 'start';
const drawNav = () => nav.innerHTML = `<a href="#start"${cur() === 'start' ? ' aria-current="page"' : ''}>Übersicht</a>` + teile.map(t => `<h2>${t}</h2>` + L.map((l, i) => l.teil !== t ? '' : `<a href="#${l.id}" class="${done(l) ? 'done' : ''}"${cur() === l.id ? ' aria-current="page"' : ''}><i>${done(l) ? '✓' : i + 1}</i>${l.kurz || l.titel}</a>`).join('')).join('');
const total = L.reduce((s, l) => s + l.aufgaben.length, 0);
const start = () => { const ok = L.reduce((s, l) => s + good(l), 0), next = L.find(l => l.aufgaben.length && !done(l)) || L[0];
  return START + `<p>${ok ? `Du hast <b>${ok} von ${total}</b> Aufgaben als gekonnt markiert.` : `${L.length} Lektionen mit ${total} Aufgaben. Dein Lernstand wird in diesem Browser gespeichert.`}</p><p><a class="cta" href="#${next.id}">${ok ? 'Weiter mit' : 'Starten mit'}: ${next.titel}</a></p>` +
  teile.map(t => `<h2>${t}</h2><div class="toc">` + L.map((l, i) => l.teil !== t ? '' : `<a href="#${l.id}"><b class="n">${i + 1}</b><span><b>${l.titel}</b><small>${l.info}</small></span><em>${l.aufgaben.length ? good(l) + '/' + l.aufgaben.length : ''}</em></a>`).join('') + '</div>').join(''); };
const task = (l, q, i) => { const k = key(l, i), f = q.felder;
  return `<section class="task" data-k="${k}"><h3>Aufgabe ${i + 1}: ${q.titel}${q.stufe ? `<small>${q.stufe}</small>` : ''}</h3>${q.frage}` +
  (f ? `<div class="try">${f.map((x, j) => `<label for="${k}-f${j}">${x[0]}<input id="${k}-f${j}" inputmode="decimal" autocomplete="off" data-v="${x[1]}" data-t="${x[2] ?? 0.5}"></label>`).join('')}<button class="btn" data-a="check">Prüfen</button><output></output></div>` : '') +
  `<button class="btn p" data-a="sol" aria-expanded="false" aria-controls="${k}-s">Lösung zeigen</button><div class="sol" id="${k}-s" hidden>${q.loesung}<div class="rate"><span>Wie lief es?</span><button class="btn" data-a="ok" aria-pressed="${st[k] === 'ok'}">Konnte ich</button><button class="btn" data-a="re" aria-pressed="${st[k] === 're'}">Nochmals üben</button></div></div></section>`; };
const show = () => { const id = cur(), i = L.findIndex(l => l.id === id), l = L[i];
  if (!l) main.innerHTML = start();
  else { const p = L[i - 1], n = L[i + 1];
    main.innerHTML = `<p class="kick">Lektion ${i + 1} von ${L.length} · ${l.teil}</p><h1>${l.titel}</h1><p class="lead">${l.lead}</p>` +
    (l.ziele ? `<div class="goals"><b>Danach kannst du</b><ul>${l.ziele.map(x => `<li>${x}</li>`).join('')}</ul></div>` : '') + l.theorie +
    (l.aufgaben.length ? `<h2 id="aufgaben-start">Aufgaben</h2><p>Löse zuerst selbst auf Papier oder in Excel und blende erst danach die Lösung ein.</p>` + l.aufgaben.map((q, j) => task(l, q, j)).join('') : '') +
    `<div class="pn">${p ? `<a href="#${p.id}">Zurück: ${p.kurz || p.titel}</a>` : ''}${n ? `<a class="nx" href="#${n.id}">Weiter: ${n.kurz || n.titel}</a>` : `<a class="nx" href="#start">Zur Übersicht</a>`}</div>`;
    if (l.init) l.init(main); }
  drawNav(); nav.classList.remove('open'); menu.setAttribute('aria-expanded', false); scrollTo(0, 0); };
const num = s => parseFloat(s.replace(/['’\s%]|CHF/g, '').replace('−', '-').replace('–', '-').replace(',', '.'));
main.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; const t = b.closest('.task'), w = b.dataset.a;
  if (w === 'sol') { const s = t.querySelector('.sol'); s.hidden = !s.hidden; b.textContent = s.hidden ? 'Lösung zeigen' : 'Lösung ausblenden'; b.setAttribute('aria-expanded', !s.hidden); }
  else if (w === 'check') { const r = [...t.querySelectorAll('.try input')].map(x => { const ok = Math.abs(num(x.value) - x.dataset.v) <= +x.dataset.t + 1e-9; x.style.borderColor = ok ? 'var(--gr)' : 'var(--red)'; return ok; }), o = t.querySelector('output'), all = r.every(Boolean); o.textContent = all ? 'Richtig' : `${r.filter(Boolean).length} von ${r.length} richtig`; o.className = all ? 'ok' : 'no'; }
  else { st[t.dataset.k] = st[t.dataset.k] === w ? undefined : w; save(); t.querySelectorAll('.rate [data-a]').forEach(x => x.setAttribute('aria-pressed', st[t.dataset.k] === x.dataset.a)); drawNav(); } });
main.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.try input')) e.target.closest('.try').querySelector('button').click(); });
menu.onclick = () => menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); } });
addEventListener('hashchange', show); show();
}
