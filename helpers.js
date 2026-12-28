// Hilfsfunktionen, mit denen die Lektionen (teil-*.js) aufgebaut werden.
const LEKTIONEN = [];
const teil = (name, ...l) => l.forEach(x => LEKTIONEN.push({ teil: name, ...x }));
// Zahlen im Schweizer Format: 12'500
const z = n => typeof n !== 'number' ? n : (n < 0 ? '–' : '') + String(Math.abs(n)).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, '’');
// Zeile: ['Text', Zahl] oder ['Text', Zahl, 'klasse'] oder 'Zwischentitel'
const zeile = r => typeof r === 'string' ? `<p class="h"><span>${r}</span></p>` : `<p class="${r[2] || ''}"><span>${r[0]}</span><span>${z(r[1])}</span></p>`;
// T-Konto
const kto = (name, soll, haben, [s, h] = ['Soll', 'Haben']) => `<div class="kto"><b>${name}</b><div><div><small>${s}</small>${soll.map(zeile).join('')}</div><div><small>${h}</small>${haben.map(zeile).join('')}</div></div></div>`;
const konten = (...k) => `<div class="konten">${k.join('')}</div>`;
// Bilanz und Erfolgsrechnung in Kontoform
const zwei = (kl, l, r) => (titel, a, b) => `<div class="bil ${kl}"><b>${titel}</b><div><div class="s"><b>${l}</b>${a.map(zeile).join('')}</div><div class="s"><b>${r}</b>${b.map(zeile).join('')}</div></div></div>`;
const bilanz = zwei('', 'Aktiven', 'Passiven'), er = zwei('er', 'Aufwand', 'Ertrag');
// Tabelle: Kopf mit '>' vorne = Zahlenspalte; Zeilenklasse via {k:'sum', r:[...]}
const tab = (kopf, zeilen) => { const n = kopf.map(k => k[0] === '>'); return `<div class="scroll"><table><thead><tr>${kopf.map((k, i) => `<th${n[i] ? ' class="n"' : ''}>${n[i] ? k.slice(1) : k}</th>`).join('')}</tr></thead><tbody>${zeilen.map(q => { const r = q.r || q; return `<tr class="${q.k || ''}">${r.map((c, i) => `<td${n[i] ? ' class="n"' : ''}>${z(c)}</td>`).join('')}</tr>`; }).join('')}</tbody></table></div>`; };
// Buchungssätze: [Text, Soll, Haben, Betrag]
const bs = (...r) => tab(['Geschäftsfall', 'Soll', 'Haben', '>Betrag'], r);
const merke = (t, h) => `<div class="box"><b>${t}</b>${h}</div>`;
const falle = h => `<div class="box falle"><b>Typischer Fehler</b>${h}</div>`;
const bsp = (t, h) => `<div class="box bsp"><b>${t}</b>${h}</div>`;
const pruef = h => `<div class="box pruef"><b>Für die Prüfung</b>${h}</div>`;
const formel = h => `<div class="f">${h}</div>`;
const fig = (svg, cap) => `<figure>${svg}${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
// Aufgabe: a('Titel', 'Frage', 'Lösung', {stufe, felder:[['Label', Wert, Toleranz]]})
const a = (titel, frage, loesung, o = {}) => ({ titel, frage, loesung, ...o });
// Zeichnungen: Breite 480, damit die Schrift auch auf dem Handy lesbar bleibt
const svg = (h, body, label) => `<svg viewBox="0 0 480 ${h}" role="img" aria-label="${label}">${body}</svg>`;
const tx = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.f || 14}" text-anchor="${o.a || 'start'}"${o.w ? ` font-weight="${o.w}"` : ''}${o.c ? ` style="fill:var(--${o.c})"` : ''}>${s}</text>`;
const kasten = (x, y, w, h, farbe, zeilen, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 8}" fill="var(--${farbe})"/>` + zeilen.map((t, i) => tx(x + w / 2, y + h / 2 + 5 + (i - (zeilen.length - 1) / 2) * 18, t, { a: 'middle', w: i ? 0 : 700, c: o.c, f: o.f })).join('');
const linie = (x1, y1, x2, y2, c = 'ink', o = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--${c})" stroke-width="2" ${o}/>`;
const pfeil = (x1, y1, x2, y2, c = 'ink') => { const w = Math.atan2(y2 - y1, x2 - x1), p = (d, s) => `${(x2 - d * Math.cos(w) - s * Math.sin(w)).toFixed(1)},${(y2 - d * Math.sin(w) + s * Math.cos(w)).toFixed(1)}`; return linie(x1, y1, +(x2 - 8 * Math.cos(w)).toFixed(1), +(y2 - 8 * Math.sin(w)).toFixed(1), c) + `<polygon points="${x2},${y2} ${p(10, 5)} ${p(10, -5)}" fill="var(--${c})"/>`; };
// Diagramm: x/y = [min, max], xt/yt = Achsenwerte, mal(X, Y) zeichnet den Inhalt
const plot = ({ h = 300, x, y, xt, yt, xl, yl, fx = z, fy = z, mal, label }) => {
  const l = 62, r = 448, o = 30, u = h - 46, X = v => +(l + (v - x[0]) / (x[1] - x[0]) * (r - l)).toFixed(1), Y = v => +(u - (v - y[0]) / (y[1] - y[0]) * (u - o)).toFixed(1);
  return svg(h, yt.map(v => `<line x1="${l}" x2="${r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--${v === 0 ? 'mut' : 'line'})"/>` + tx(l - 8, Y(v) + 5, fy(v), { a: 'end', f: 13, c: 'mut' })).join('') + xt.map(v => tx(X(v), u + 20, fx(v), { a: 'middle', f: 13, c: 'mut' })).join('') + tx(4, 16, yl, { f: 13, c: 'mut' }) + tx(r, h - 6, xl, { a: 'end', f: 13, c: 'mut' }) + mal(X, Y), label);
};
const weg = (p, c, o = '') => `<polyline points="${p.map(q => q.join(',')).join(' ')}" fill="none" stroke="var(--${c})" stroke-width="3" stroke-linejoin="round" ${o}/>`;
const punkt = (x, y, c = 'ink') => `<circle cx="${x}" cy="${y}" r="6" fill="var(--${c})" stroke="var(--bg)" stroke-width="2"/>`;
const liste = (...x) => `<ol>${x.map(t => `<li>${t}</li>`).join('')}</ol>`;
// Schieberegler: live('id', [['k','Name',min,max,schritt,start]]) in die Theorie, liveInit(main,'id',werte => html) in init
const live = (id, regler) => `<div class="live" id="${id}"><div class="rg">${regler.map(([k, n, a, b, s, v]) => `<label>${n}<output></output><input type="range" data-k="${k}" min="${a}" max="${b}" step="${s}" value="${v}"></label>`).join('')}</div><div class="bild"></div></div>`;
const liveInit = (main, id, f) => { const e = main.querySelector('#' + id), i = [...e.querySelectorAll('input')], go = () => { const w = {}; i.forEach(x => { w[x.dataset.k] = +x.value; x.previousElementSibling.textContent = z(+x.value); }); e.querySelector('.bild').innerHTML = f(w); }; e.addEventListener('input', go); go(); };
const rd = (n, k = 0) => z(+n.toFixed(k));
