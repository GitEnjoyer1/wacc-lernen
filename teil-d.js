// Teil 5: Capital Budgeting, Teil 6: Prüfung, Startseite
const zeitl = (vals, o = {}) => { const n = vals.length - 1, X = i => 45 + i * 390 / n; return svg(o.h || 100, linie(30, 50, 450, 50) + vals.map((v, i) => linie(X(i), 43, X(i), 57) + tx(X(i), 76, o.jahre?.[i] ?? i, { a: 'middle', c: 'mut', f: 13 }) + tx(X(i), 32, v, { a: 'middle', w: 700, f: n > 5 ? 12 : 14, c: String(v)[0] === '–' ? 'red' : String(v)[0] === '?' ? 'blue' : 'gr' })).join('') + (o.mal ? o.mal(X) : ''), 'Zeitlinie mit Zahlungen ' + vals.join(', ')); };
const npv = (r, c) => c.reduce((s, x, i) => s + x / (1 + r) ** i, 0);
teil('5 Capital Budgeting',
{ id: 'zeitwert', titel: 'Der Zeitwert des Geldes', kurz: 'Zeitwert', info: 'Warum 100 Franken heute mehr wert sind als 100 Franken in einem Jahr',
  lead: 'Ab hier beginnt der zweite Teil des Moduls (30 % der Prüfung). Alles baut auf einer einzigen Idee auf: Geld heute ist mehr wert als Geld morgen.',
  ziele: ['Beträge auf- und abzinsen', 'den Barwert eines Zahlungsstroms berechnen', 'Angebote mit verschiedenen Zeitpunkten vergleichen'],
  theorie: `
<h2>Die Idee</h2>
<p>Du kannst 100 Franken heute oder in einem Jahr bekommen. Nimmst du sie heute und legst sie zu 5 % an, hast du in einem Jahr 105. Also sind 100 heute gleich viel wert wie 105 in einem Jahr. Oder umgekehrt: 100 in einem Jahr sind heute nur 100 / 1.05 = 95.24 wert.</p>
<p>Der Zinssatz ist dabei wie ein <b>Wechselkurs zwischen heute und später</b>. Franken und Euro darf man nicht direkt addieren. Franken von heute und Franken von übermorgen auch nicht.</p>
<h2>Drei Regeln</h2>
${liste('Nur Beträge <b>vom gleichen Zeitpunkt</b> darf man vergleichen oder zusammenzählen.', 'Um Geld in die <b>Zukunft</b> zu schieben, <b>multipliziert</b> man mit (1 + r) pro Jahr. Das heisst aufzinsen.', 'Um Geld <b>zurück</b> zu schieben, <b>teilt</b> man durch (1 + r) pro Jahr. Das heisst abzinsen oder diskontieren.')}
${formel('Endwert&nbsp; FV = C × (1 + r)<sup>n</sup><br>Barwert PV = C / (1 + r)<sup>n</sup>')}
<p>C ist der Betrag, r der Zinssatz (5 % = 0.05), n die Anzahl Jahre.</p>
${fig(zeitl(['1’000', '1’050', '1’103', '1’158'], { h: 130, mal: X => pfeil(X(0), 96, X(3), 96, 'gr') + tx(240, 90, '× 1.05 pro Jahr', { a: 'middle', c: 'gr', f: 13 }) + pfeil(X(3), 120, X(0), 120, 'or') + tx(240, 114, '÷ 1.05 pro Jahr', { a: 'middle', c: 'or', f: 13 }) }), '1’000 bei 5 %. Nach rechts multiplizieren, nach links teilen.')}
<h3>Zinseszins</h3>
<p>Im zweiten Jahr bekommst du auch Zins auf den Zins. Nach 10 Jahren werden aus 1’000 nicht 1’500, sondern 1’000 × 1.05<sup>10</sup> = <b>1’629</b>.</p>
<h2>Ein Zahlungsstrom</h2>
<p>Zeichne immer zuerst eine <b>Zeitlinie</b>. Zeitpunkt 0 ist heute, 1 ist Ende des ersten Jahres. Dann zinst du jede Zahlung einzeln ab und zählst zusammen.</p>
${fig(zeitl(['heute', '2’000', '3’000', '5’000']), 'Drei Zahlungen, Zinssatz 8 %')}
${tab(['Jahr', 'Rechnung', '>Barwert'], [['1', '2’000 / 1.08', 1852], ['2', '3’000 / 1.08²', 2572], ['3', '5’000 / 1.08³', 3969], { k: 'sum', r: ['Total', '', 8393] }])}
<p>Bedeutung: Wer 8’393 heute zu 8 % anlegt, könnte genau diese drei Zahlungen daraus finanzieren.</p>
<h2>In Excel</h2>
<p>An der Prüfung hast du ein leeres Excel. Die Funktionen auf Deutsch:</p>
${tab(['Funktion', 'Bedeutung', 'Beispiel'], [['BW', 'Barwert', '=BW(5%;10;0;-1629)'], ['ZW', 'Endwert', '=ZW(5%;10;0;-1000)'], ['ZINS', 'Zinssatz', '=ZINS(10;0;-1000;1629)'], ['ZZR', 'Anzahl Perioden', '=ZZR(5%;0;-1000;1629)']])}
${falle('<p>Vorzeichen: Excel denkt in Zahlungsrichtungen. Geld, das du weggibst, ist negativ. Geld, das du bekommst, positiv. Vergisst du das, kommt ein Minus oder #ZAHL! heraus.</p>')}`,
  aufgaben: [
    a('Auf- und abzinsen', `${liste('Du legst 5’000 für 8 Jahre zu 3 % an. Endwert?', 'Du brauchst in 6 Jahren 20’000. Wie viel musst du heute zu 4 % anlegen?')}`,
      `${liste('5’000 × 1.03<sup>8</sup> = <b>6’333.85</b>', '20’000 / 1.04<sup>6</sup> = <b>15’806.29</b>')}<p>Plausibilität: Beim Abzinsen muss das Ergebnis kleiner sein, beim Aufzinsen grösser.</p>`, { stufe: 'einfach', felder: [['Endwert', 6333.85, 1], ['Barwert', 15806.29, 1]] }),
    a('Zwei Angebote', `<p>Für dein Auto bietet Anna 50’000 sofort, Beat 58’000 in 3 Jahren (absolut sicher). Welches Angebot ist besser bei 6 %? Und bei 4 %?</p>`,
      `<p>Bei 6 %: 58’000 / 1.06³ = <b>48’698</b>. Anna ist besser. Bei 4 %: 58’000 / 1.04³ = <b>51’562</b>. Beat ist besser.</p><p>Je höher der Zins, desto weniger zählt Geld in der Zukunft.</p>`, { felder: [['Barwert bei 6 %', 48698, 2], ['Barwert bei 4 %', 51562, 2]] }),
    a('Zahlungsstrom mit Lücke', `<p>Du bekommst 4’000 in einem Jahr und 6’000 in drei Jahren, im zweiten Jahr nichts. Zins 5 %. Wie gross sind Barwert und Endwert (Jahr 3)?</p>`,
      `<p>Barwert: 4’000 / 1.05 + 6’000 / 1.05³ = 3’809.52 + 5’183.03 = <b>8’992.55</b>.</p><p>Endwert: 4’000 × 1.05² + 6’000 = <b>10’410</b>. Oder kürzer: 8’992.55 × 1.05³. Beide Wege müssen zum gleichen Ergebnis führen.</p>`, { felder: [['Barwert', 8992.55, 1], ['Endwert', 10410, 1]] }),
    a('Zinssatz und Dauer gesucht', `${liste('Eine Anlage verdoppelt sich in 7 Jahren. Welcher Jahreszins ist das?', 'Wie lange dauert eine Verdoppelung bei 6 %?')}`,
      `${liste('2 = (1 + r)<sup>7</sup>, also r = 2<sup>1/7</sup> – 1 = <b>10.4 %</b>', 'n = ln(2) / ln(1.06) = <b>11.9 Jahre</b>')}<p>Faustregel zum Prüfen: 72 geteilt durch den Zins ergibt ungefähr die Jahre. 72 / 6 = 12.</p>`, { felder: [['Zins %', 10.41, 0.05], ['Jahre', 11.9, 0.05]] }),
  ] },

{ id: 'renten', titel: 'Renten und Annuitäten', info: 'Regelmässige Zahlungen, ewige Renten und Kreditraten',
  lead: 'Bei 20 gleichen Zahlungen willst du nicht 20 Mal rechnen. Dafür gibt es vier Abkürzungen.',
  ziele: ['ewige Rente, Annuität und wachsende Varianten erkennen', 'eine Kreditrate berechnen', 'mit Monaten statt Jahren rechnen'],
  theorie: `
<h2>Welche Formel wann?</h2>
${tab(['Zahlungen', 'Name', 'Barwert'], [['gleich hoch, für immer', 'Ewige Rente', 'C / r'], ['wachsen mit g, für immer', 'Wachsende ewige Rente', 'C / (r – g)'], ['gleich hoch, N Jahre', 'Annuität', 'C / r × (1 – 1/(1+r)<sup>N</sup>)'], ['wachsen mit g, N Jahre', 'Wachsende Annuität', 'C / (r – g) × (1 – ((1+g)/(1+r))<sup>N</sup>)']])}
<p>Alle vier Formeln setzen voraus, dass die <b>erste Zahlung in einem Jahr</b> kommt, nicht heute. C ist immer diese erste Zahlung.</p>
<h2>Ewige Rente: warum C / r?</h2>
<p>Lege 100’000 zu 5 % an. Du kannst jedes Jahr 5’000 Zins abheben, für immer, ohne das Kapital anzutasten. Also ist eine ewige Zahlung von 5’000 heute 5’000 / 0.05 = 100’000 wert.</p>
<p>Wachsen die Zahlungen, ist die Rente mehr wert: 5’000 im ersten Jahr, danach jedes Jahr 2 % mehr, bei 7 % Zins: 5’000 / (0.07 – 0.02) = 100’000. Die Formel gilt nur, wenn g kleiner ist als r.</p>
<h2>Annuität: eine ewige Rente, die aufhört</h2>
${fig(svg(190, tx(10, 18, 'Ewige Rente, erste Zahlung in einem Jahr', { f: 13, w: 700 }) + [...Array(12)].map((_, i) => `<rect x="${10 + i * 38}" y="28" width="30" height="34" rx="4" fill="var(--grbg)"/>`).join('') + tx(466, 50, '…', { a: 'end', w: 700 }) + tx(10, 88, 'minus eine ewige Rente, die erst nach Jahr 5 beginnt', { f: 13, w: 700 }) + [...Array(12)].map((_, i) => i < 5 ? '' : `<rect x="${10 + i * 38}" y="98" width="30" height="34" rx="4" fill="var(--redbg)"/>`).join('') + tx(466, 120, '…', { a: 'end', w: 700 }) + tx(10, 158, 'ergibt 5 Zahlungen', { f: 13, w: 700 }) + [...Array(5)].map((_, i) => `<rect x="${150 + i * 38}" y="144" width="30" height="34" rx="4" fill="var(--bluebg)"/>`).join(''), 'Annuität als Differenz zweier ewiger Renten'), 'So entsteht die Annuitätenformel: ewige Rente minus der Teil, den man nicht bekommt.')}
<p>Beispiel: 10 Jahre lang 1’000 bei 5 %. Barwert: 1’000 / 0.05 × (1 – 1/1.05<sup>10</sup>) = <b>7’722</b>. Nicht 10’000, weil spätere Zahlungen weniger wert sind.</p>
<ul><li><b>Vorschüssig</b> (erste Zahlung heute): Alles kommt ein Jahr früher, also × (1 + r): 8’108.</li><li><b>Endwert:</b> C / r × ((1+r)<sup>N</sup> – 1) = 12’578. Das hat man nach 10 Jahren Sparen.</li></ul>
<h2>Kreditrate</h2>
<p>Ein Kredit ist eine Annuität aus Sicht der Bank: Sie gibt heute den Barwert und bekommt die Raten. Also stellt man nach C um:</p>
${formel('Rate = Kredit × r / (1 – 1/(1+r)<sup>N</sup>)')}
<p>30’000 zu 6 % über 5 Jahre: Rate <b>7’121.89</b> pro Jahr.</p>
${tab(['Jahr', '>Schuld Anfang', '>Zins 6 %', '>Rückzahlung', '>Schuld Ende'], [['1', '30’000', '1’800', '5’322', '24’678'], ['2', '24’678', '1’481', '5’641', '19’037'], ['3', '19’037', '1’142', '5’980', '13’057'], ['4', '13’057', '783', '6’338', '6’719'], ['5', '6’719', '403', '6’719', '0']])}
<p>Die Rate bleibt gleich, aber der Zinsanteil sinkt und die Rückzahlung steigt. In der Buchhaltung ist nur der <b>Zinsanteil</b> Aufwand.</p>
<h2>Monate statt Jahre</h2>
<p>Bei monatlichen Zahlungen muss auch der Zins monatlich sein und N die Anzahl Monate. 1 % pro Monat sind übers Jahr 1.01<sup>12</sup> – 1 = 12.68 %, also mehr als 12 %.</p>
<h2>In Excel</h2>
<p>Annuität: <b>=BW(5%;10;-1000)</b>. Kreditrate: <b>=RMZ(6%;5;-30000)</b>. Vorschüssig: am Schluss eine 1 für das Argument «Fälligkeit», also <b>=BW(5%;10;-1000;0;1)</b>.</p>
${falle('<p>Beginnt eine Rente erst in Jahr 4, liefert die Formel den Wert für Jahr <b>3</b> (immer ein Jahr vor der ersten Zahlung). Danach musst du noch 3 Jahre abzinsen.</p>')}`,
  aufgaben: [
    a('Stipendium für immer', `<p>Eine Stiftung will jedes Jahr 12’000 Stipendien vergeben, zum ersten Mal in einem Jahr, für immer. Zins 4 %. Wie viel Kapital braucht sie? Wie viel, wenn die erste Vergabe schon heute stattfindet?</p>`,
      `<p>12’000 / 0.04 = <b>300’000</b>. Mit Vergabe heute: zusätzlich 12’000 jetzt, also <b>312’000</b>.</p>`, { stufe: 'einfach', felder: [['Ab nächstem Jahr', 300000], ['Ab heute', 312000]] }),
    a('Lottogewinn', `<p>Du gewinnst 10 Zahlungen zu 40’000, die erste heute. Alternative: 320’000 sofort. Zins 5 %. Was nimmst du?</p>`,
      `<p>Vorschüssige Annuität: 40’000 / 0.05 × (1 – 1/1.05<sup>10</sup>) × 1.05 = <b>324’313</b>. Die Raten sind 4’313 mehr wert als die Sofortzahlung.</p><p>Hättest du die erste Zahlung erst in einem Jahr angenommen, kämen 308’869 heraus und du hättest dich falsch entschieden. Der Zeitpunkt der ersten Zahlung zählt.</p>`, { stufe: 'wichtig', felder: [['Barwert Raten', 324313, 5]] }),
    a('Sparen für später', `<p>Du sparst 20 Jahre lang jeweils Ende Jahr 6’000 und erhältst 7 %. Wie viel hast du am Ende?</p>`,
      `<p>6’000 / 0.07 × (1.07<sup>20</sup> – 1) = <b>245’973</b>. Selbst eingezahlt hast du 120’000, der Rest ist Zins und Zinseszins. Excel: =ZW(7%;20;-6000).</p>`, { felder: [['Endwert', 245973, 5]] }),
    a('Kreditrate und Zinsanteil', `<p>Kredit 90’000, 4 %, 6 gleiche Jahresraten. Wie hoch ist die Rate, und wie viel davon ist im ersten Jahr Rückzahlung?</p>`,
      `<p>Rate: 90’000 × 0.04 / (1 – 1/1.04<sup>6</sup>) = <b>17’168.57</b>. Zins im ersten Jahr: 3’600. Rückzahlung: <b>13’568.57</b>.</p>`, { stufe: 'Prüfungstyp', felder: [['Rate', 17168.57, 1], ['Rückzahlung Jahr 1', 13568.57, 1]] }),
    a('Monatlich', `<p>Autokredit 15’000 über 36 Monate, 0.6 % Zins pro Monat. Monatsrate?</p>`,
      `<p>15’000 × 0.006 / (1 – 1/1.006<sup>36</sup>) = <b>464.53</b>. Der Zins ist schon monatlich und N = 36. Wer 3 Jahre einsetzt, liegt völlig daneben.</p>`, { felder: [['Rate', 464.53, 0.1]] }),
    a('Wachsende Rente', `<p>Eine Firma zahlt nächstes Jahr 3.00 Dividende, die danach jedes Jahr um 2 % wächst. Anleger verlangen 6 %. Was ist die Aktie wert? Und bei 4 % Wachstum?</p>`,
      `<p>3 / (0.06 – 0.02) = <b>75</b>. Bei 4 %: 3 / 0.02 = <b>150</b>. Kleine Änderungen beim Wachstum haben riesige Folgen, darum ist die Formel mit Vorsicht zu geniessen.</p>`, { felder: [['Wert bei 2 %', 75, 0.1], ['Wert bei 4 %', 150, 0.1]] }),
  ] },

{ id: 'npv', titel: 'Lohnt sich die Investition? NPV, IRR, Payback', kurz: 'NPV, IRR, Payback', info: 'Drei Methoden und welche davon am besten ist',
  lead: 'Eine Maschine kostet heute viel und bringt später Geld. Mit dem Zeitwert kannst du jetzt sagen, ob sich das lohnt.',
  ziele: ['den Kapitalwert (NPV) berechnen und deuten', 'den internen Zinssatz (IRR) verstehen', 'Payback rechnen und seine Schwächen nennen'],
  theorie: `
<h2>NPV: der Kapitalwert</h2>
<p>Man zinst alle Zahlungen auf heute ab und zieht die Investition ab. Was übrig bleibt, ist der <b>Wertzuwachs in heutigen Franken</b>.</p>
${formel('NPV = –Investition + C<sub>1</sub>/(1+r) + C<sub>2</sub>/(1+r)² + …')}
${merke('NPV-Regel', '<p>NPV grösser als 0: <b>annehmen</b>. Kleiner als 0: <b>ablehnen</b>.</p>')}
<p>r sind die <b>Kapitalkosten</b>: die Rendite, die man mit einer Anlage von gleichem Risiko sonst bekäme. NPV = 0 heisst nicht «kein Gewinn», sondern «genau so gut wie die Alternative».</p>
${fig(zeitl(['–10’000', '4’000', '4’000', '4’000', '2’000']), 'Projekt Backofen, Kapitalkosten 10 %')}
${tab(['Jahr', '>Zahlung', '>Barwert bei 10 %'], [['0', -10000, -10000], ['1', 4000, 3636], ['2', 4000, 3306], ['3', 4000, 3005], ['4', 2000, 1366], { k: 'sum', r: ['NPV', '', 1313] }])}
<h2>IRR: der interne Zinssatz</h2>
<p>Der IRR ist der Zinssatz, bei dem der NPV <b>genau null</b> ist. Er beantwortet: Welche Rendite bringt das Projekt pro Jahr? Beim Backofen sind es 16.5 %.</p>
${merke('IRR-Regel', '<p>IRR grösser als die Kapitalkosten: annehmen. Funktioniert zuverlässig nur, wenn <b>zuerst gezahlt</b> und danach nur noch eingenommen wird.</p>')}
<p>Verschiebe den Zinssatz und beobachte, wie der NPV sinkt und beim IRR die Nulllinie kreuzt. Diese Kurve heisst <b>NPV-Profil</b>.</p>
${live('np', [['r', 'Kapitalkosten in %', 0, 30, 1, 10]])}
<h3>IRR von Hand</h3>
<ul><li>Eine Zahlung am Ende: r = (Rückfluss / Investition)<sup>1/n</sup> – 1. Beispiel: 8’000 werden in 5 Jahren zu 12’000, das sind 8.4 %.</li><li>Ewige Rente: r = C / Investition + g. Beispiel: 100’000 bringen 7’000 im ersten Jahr und wachsen um 2 %, das sind 9 %.</li><li>Sonst Excel: =IKV(A1:A5).</li></ul>
<h2>Payback: Wann ist das Geld zurück?</h2>
<p>Beim Backofen: Nach 2 Jahren sind 8’000 zurück, es fehlen 2’000 von 4’000 im dritten Jahr. Payback = <b>2.5 Jahre</b>. Einfach, aber mit drei Schwächen:</p>
<ul><li>Es ignoriert den Zeitwert des Geldes.</li><li>Es ignoriert alles, was <b>nach</b> der Rückzahlung kommt.</li><li>Die Grenze («höchstens 3 Jahre») ist willkürlich.</li></ul>
<p>Als schnelle Risikokontrolle für kleine Entscheide ist es trotzdem beliebt.</p>
<h2>In Excel</h2>
${falle('<p>Die Funktion <b>NBW</b> zinst schon den ersten Wert um ein Jahr ab. Die Investition von heute darf also <b>nicht</b> hinein: <b>=NBW(10%;B2:B5)+B1</b>, wobei B1 = –10000 ist. Bei <b>IKV</b> gehört sie hinein: =IKV(B1:B5).</p>')}`,
  init: m => liveInit(m, 'np', w => { const c = [-10000, 4000, 4000, 4000, 2000], v = npv(w.r / 100, c), P = [...Array(31)].map((_, k) => k); return plot({ h: 290, x: [0, 30], y: [-4000, 4000], xt: [0, 10, 20, 30], yt: [-4000, -2000, 0, 2000, 4000], xl: 'Kapitalkosten in %', yl: 'NPV in CHF', label: 'NPV-Profil', mal: (X, Y) => weg(P.map(k => [X(k), Y(npv(k / 100, c))]), 'blue') + punkt(X(16.48), Y(0), 'ink') + tx(X(17), Y(500), 'IRR 16.5 %', { w: 700 }) + punkt(X(w.r), Y(v), v >= 0 ? 'gr' : 'red') }) + `<p>Bei ${w.r} % beträgt der NPV <b>${rd(v)}</b>. ${v >= 0 ? 'Annehmen.' : 'Ablehnen.'}</p>`; }),
  aufgaben: [
    a('NPV von Hand', `<p>Investition 50’000, Rückflüsse 15’000, 20’000, 25’000, 10’000. Kapitalkosten 8 %. NPV? Entscheid? Payback?</p>`,
      `${tab(['Jahr', '>Zahlung', '>Barwert'], [['0', -50000, -50000], ['1', 15000, 13889], ['2', 20000, 17147], ['3', 25000, 19846], ['4', 10000, 7350], { k: 'sum', r: ['NPV', '', 8232] }])}<p><b>Annehmen.</b> Payback: Nach 2 Jahren 35’000, es fehlen 15’000 von 25’000, also <b>2.6 Jahre</b>. (IRR 15.3 %, ebenfalls über 8 %.)</p>`, { stufe: 'Prüfungstyp', felder: [['NPV', 8232, 5], ['Payback', 2.6, 0.01]] }),
    a('Gleiche Rückflüsse', `<p>Eine Kaffeemaschine kostet 80’000 und bringt drei Jahre lang je 30’000. Kapitalkosten 8 %. Der Chef sagt: «90’000 zurück, 80’000 bezahlt, also gut.» Hat er recht?</p>`,
      `<p>Annuität: 30’000 / 0.08 × (1 – 1/1.08³) = 77’313. NPV = <b>–2’687</b>. <b>Ablehnen.</b> Die 10’000 «Gewinn» reichen nicht als Entschädigung dafür, dass das Geld drei Jahre gebunden ist. Mit einer Anlage zu 8 % wäre man besser dran.</p>`, { felder: [['NPV', -2687, 3]] }),
    a('Mit Restwert', `<p>Maschine 120’000, fünf Jahre je 35’000 Rückfluss, am Ende Verkauf für 20’000. Kapitalkosten 9 %. NPV?</p>`,
      `<p>Annuität: 35’000 × 3.88965 = 136’138. Restwert: 20’000 / 1.09<sup>5</sup> = 12’999. Summe 149’136. NPV = <b>29’136</b>. Annehmen.</p><p>Der Restwert ist eine Einnahme im letzten Jahr. <b>Abschreibungen</b> kommen nicht vor, weil sie kein Geld sind.</p>`, { felder: [['NPV', 29136, 10]] }),
    a('IRR ohne Excel', liste('6’000 heute, 9’000 in 4 Jahren', 'Ein Grundstück für 400’000 bringt für immer 18’000 Pacht pro Jahr, erstmals in einem Jahr, mit 1 % Wachstum'),
      liste('(9’000 / 6’000)<sup>1/4</sup> – 1 = <b>10.7 %</b>', '18’000 / 400’000 + 1 % = 4.5 % + 1 % = <b>5.5 %</b>'), { felder: [['1. Prozent', 10.67, 0.05], ['2. Prozent', 5.5, 0.05]] }),
    a('Was bedeutet das?', `<p>Ein Projekt hat bei 7 % Kapitalkosten einen NPV von 0. Ist der IRR höher, tiefer oder gleich 7 %? Bringt das Projekt keinen Gewinn?</p>`,
      `<p>Der IRR ist genau <b>7 %</b>, so ist er definiert. Das Projekt bringt durchaus Gewinn, nämlich 7 % pro Jahr. Es schafft nur keinen <b>zusätzlichen</b> Wert gegenüber einer gleich riskanten Alternative.</p>`),
  ] },

{ id: 'projektwahl', titel: 'Projekte vergleichen und Fallstricke', kurz: 'Projektwahl', info: 'Wo der IRR lügt und was bei knappem Budget gilt',
  lead: 'Bei einem einzelnen Projekt sind sich NPV und IRR meist einig. Bei mehreren nicht mehr. Dann gewinnt der NPV.',
  ziele: ['die drei Fallstricke des IRR erkennen', 'zwischen sich ausschliessenden Projekten wählen', 'knappe Mittel mit dem Rentabilitätsindex verteilen'],
  theorie: `
<h2>Drei Fallen beim IRR</h2>
${tab(['Falle', 'Beispiel', 'Was schiefgeht'], [['Geld kommt zuerst, Kosten später', '+100’000, dann –60’000, –60’000', 'Das ist wie ein Kredit. Ein hoher IRR ist hier <b>schlecht</b>. Die Regel dreht sich um.'], ['Mehrere IRRs', '–10’000, +23’000, –13’200', 'Vorzeichen wechselt zweimal: Sowohl 10 % als auch 20 % ergeben NPV = 0.'], ['Kein IRR', 'NPV ist bei jedem Zins positiv', 'Es gibt keine Nullstelle, also auch keinen Vergleich.']])}
<p>In allen drei Fällen liefert der NPV weiterhin die richtige Antwort.</p>
${fig(plot({ h: 270, x: [0, 30], y: [-150, 50], xt: [0, 10, 20, 30], yt: [-150, -100, -50, 0, 50], xl: 'Kapitalkosten in %', yl: 'NPV in CHF', label: 'NPV-Profil mit zwei Nullstellen bei 10 und 20 Prozent', mal: (X, Y) => weg([...Array(56)].map((_, k) => 2.5 + k / 2).map(k => [k, npv(k / 100, [-10000, 23000, -13200])]).filter(q => q[1] >= -150).map(q => [X(q[0]), Y(q[1])]), 'blue') + punkt(X(10), Y(0)) + punkt(X(20), Y(0)) + tx(X(15), Y(32), 'nur hier lohnend', { a: 'middle', c: 'gr', w: 700 }) }), 'Projekt mit zwei IRRs: Nur zwischen 10 % und 20 % ist der NPV positiv.')}
<h2>Entweder oder: sich ausschliessende Projekte</h2>
<p>Auf ein Grundstück passt entweder ein Kiosk oder ein Restaurant. Kapitalkosten 10 %, beide dauern ein Jahr.</p>
${tab(['', '>Investition', '>Rückfluss', '>IRR', '>NPV'], [['Kiosk', '20’000', '25’000', '25.0 %', '2’727'], ['Restaurant', '60’000', '70’800', '18.0 %', '4’364']])}
<p>Der Kiosk hat den höheren IRR, das Restaurant schafft mehr Wert. <b>Nimm das Restaurant.</b> 25 % auf wenig ist weniger als 18 % auf viel. Der IRR ignoriert die <b>Grösse</b>. Er kann auch wegen unterschiedlicher <b>Zeitpunkte</b> der Zahlungen und unterschiedlicher <b>Risiken</b> falsch führen.</p>
<h3>Der inkrementelle IRR</h3>
<p>Man fragt: Lohnt sich der <b>Aufpreis</b> vom kleinen zum grossen Projekt? Differenz: 40’000 mehr investieren, 45’800 mehr zurück. IRR der Differenz: 14.5 %. Das ist mehr als 10 %, also lohnt sich das grössere Projekt. Bei Kapitalkosten über 14.5 % wäre es umgekehrt. Diese Zahl ist der Schnittpunkt der beiden NPV-Profile.</p>
<h2>Budget knapp: Rentabilitätsindex</h2>
${formel('Rentabilitätsindex = NPV / verbrauchte knappe Ressource')}
<p>Die Ressource kann Geld sein, aber auch Fläche oder Ingenieurstunden. Man sortiert nach Index und nimmt von oben, bis die Ressource aufgebraucht ist.</p>
${falle('<p>Der Index kann danebenliegen, wenn die Projekte das Budget nicht genau ausfüllen oder mehrere Ressourcen knapp sind. Dann prüft man die möglichen Kombinationen und nimmt die mit dem grössten <b>gesamten NPV</b>.</p>')}
${merke('Rangordnung', '<p>Im Zweifel entscheidet immer der <b>NPV</b>. IRR, Payback und Index sind Hilfsmittel.</p>')}`,
  aufgaben: [
    a('Klein gegen gross', `<p>Projekt S: –10’000, nach 1 Jahr +13’000. Projekt L: –50’000, nach 1 Jahr +60’000. Kapitalkosten 8 %. IRR, NPV, Entscheid? Inkrementeller IRR?</p>`,
      `<p>S: IRR 30 %, NPV 13’000/1.08 – 10’000 = <b>2’037</b>. L: IRR 20 %, NPV 60’000/1.08 – 50’000 = <b>5’556</b>. Entscheid: <b>L</b>.</p><p>Inkrementell: –40’000, +47’000, IRR <b>17.5 %</b>. Das liegt über 8 %, bestätigt also L.</p>`, { stufe: 'Prüfungstyp', felder: [['NPV S', 2037, 2], ['NPV L', 5556, 2], ['Inkr. IRR %', 17.5, 0.05]] }),
    a('Vorauszahlung', `<p>Eine Autorin bekommt heute 100’000 Vorschuss und verliert dafür in den nächsten zwei Jahren je 60’000 anderes Einkommen. Der IRR beträgt rund 13.1 %, ihre Kapitalkosten sind 10 %. Annehmen?</p>`,
      `<p>NPV: 100’000 – 60’000/1.1 – 60’000/1.21 = <b>–4’132</b>. <b>Ablehnen</b>, obwohl der IRR über 10 % liegt. Der Vorschuss ist wie ein Kredit zu 13.1 %. Einen Kredit will man möglichst billig.</p>`, { felder: [['NPV', -4132, 3]] }),
    a('Budget von 100', `<p>Budget 100. Projekte (Investition / NPV): A 60 / 24, B 50 / 22.5, C 50 / 19, D 40 / 15. Alle nur ganz oder gar nicht. Welche nimmst du?</p>`,
      `${tab(['Projekt', '>Index'], [['B', '0.450'], ['A', '0.400'], ['C', '0.380'], ['D', '0.375']])}<p>Nach Index käme zuerst B, dann A. Beide zusammen kosten 110 und passen nicht. Kombinationen: A+D = 39, <b>B+C = 41.5</b>, B+D = 37.5. Also <b>B und C</b>.</p><p>Hier siehst du die Grenze des Index: A hat den zweitbesten Wert und fällt trotzdem weg.</p>`, { stufe: 'wichtig', felder: [['Gesamt-NPV', 41.5, 0.05]] }),
    a('Welche Methode hat das Problem?', liste('Ignoriert Zahlungen nach einem bestimmten Zeitpunkt', 'Kann bei wechselnden Vorzeichen mehrere Lösungen haben', 'Funktioniert in allen besprochenen Fällen', 'Braucht eine knappe Ressource als Nenner'),
      liste('<b>Payback</b>', '<b>IRR</b>', '<b>NPV</b>', '<b>Rentabilitätsindex</b>')),
  ] },

{ id: 'risiko', titel: 'Risiko und Rendite', info: 'Erwartete Rendite, Volatilität und Diversifikation',
  lead: 'Bisher waren die Kapitalkosten einfach gegeben. Jetzt fragen wir, woher sie kommen. Die Antwort hat mit Risiko zu tun.',
  ziele: ['erwartete Rendite und Standardabweichung berechnen', 'systematisches und unternehmensspezifisches Risiko trennen', 'erklären, was Diversifikation kann und was nicht'],
  theorie: `
<h2>Erwartete Rendite</h2>
<p>Niemand kennt die Zukunft, aber man kann Szenarien mit Wahrscheinlichkeiten versehen. Der <b>Erwartungswert</b> ist der gewichtete Durchschnitt.</p>
${tab(['Szenario', '>Wahrscheinlichkeit', '>Rendite', '>Beitrag'], [['Schlecht', '20 %', '–20 %', '–4.0 %'], ['Normal', '50 %', '5 %', '2.5 %'], ['Gut', '30 %', '30 %', '9.0 %'], { k: 'sum', r: ['Erwartete Rendite', '', '', '7.5 %'] }])}
<h2>Risiko: wie stark schwankt es?</h2>
<p>Die <b>Varianz</b> misst den durchschnittlichen quadrierten Abstand vom Mittelwert. Die <b>Standardabweichung</b> ist die Wurzel daraus und heisst bei Aktien <b>Volatilität</b>. Sie ist wieder in Prozent und darum leichter zu deuten.</p>
<p>Varianz: 0.2 × (–20 – 7.5)² + 0.5 × (5 – 7.5)² + 0.3 × (30 – 7.5)² = 151.25 + 3.125 + 151.875 = 306.25. Standardabweichung: √306.25 = <b>17.5 %</b>.</p>
<h3>Mit historischen Renditen</h3>
<p>Hat man statt Wahrscheinlichkeiten echte Daten der letzten T Jahre, nimmt man den normalen Durchschnitt und teilt die Quadratsumme durch <b>T – 1</b>.</p>
${bsp('Vier Jahre: 12 %, –4 %, 20 %, 8 %', '<p>Mittel: 36 / 4 = 9 %. Abweichungen: 3, –13, 11, –1. Quadrate: 9 + 169 + 121 + 1 = 300. Varianz: 300 / 3 = 100. Volatilität: <b>10 %</b>.</p>')}
<h2>Diversifikation: nicht alle Eier in einen Korb</h2>
<p>Es gibt zwei Arten von Risiko:</p>
<ul><li><b>Unternehmensspezifisch:</b> Fabrikbrand, Chefin geht, Medikament scheitert. Trifft nur eine Firma. Bei vielen Firmen gleichen sich Glück und Pech aus.</li><li><b>Systematisch:</b> Rezession, Zinserhöhung, Pandemie. Trifft alle gleichzeitig und lässt sich nicht wegstreuen.</li></ul>
${fig(plot({ h: 300, x: [1, 40], y: [0, 50], xt: [1, 10, 20, 30, 40], yt: [0, 20, 40], xl: 'Anzahl verschiedener Aktien', yl: 'Volatilität in %', label: 'Volatilität sinkt mit der Anzahl Aktien bis zum systematischen Risiko', mal: (X, Y) => { const f = n => Math.sqrt(400 + 1200 / n); return `<rect x="${X(1)}" y="${Y(20)}" width="${X(40) - X(1)}" height="${Y(0) - Y(20)}" fill="var(--redbg)"/>` + weg([...Array(40)].map((_, i) => [X(i + 1), Y(f(i + 1))]), 'blue') + tx(X(20), Y(8), 'systematisches Risiko bleibt', { a: 'middle', c: 'red', w: 700 }) + tx(X(11), Y(32), 'spezifisches Risiko verschwindet', { c: 'blue', w: 700 }); } }), 'Schon mit 20 bis 30 verschiedenen Aktien ist das meiste vermeidbare Risiko weg.')}
${merke('Der wichtigste Satz dieser Lektion', '<p>Der Markt bezahlt nur für Risiko, das man <b>nicht vermeiden</b> kann. Unternehmensspezifisches Risiko bringt keine höhere erwartete Rendite, weil man es gratis wegdiversifizieren könnte.</p>')}
<p>Darum hängt die <b>Risikoprämie</b> (Rendite über dem risikolosen Zins) nicht von der Volatilität einer einzelnen Aktie ab, sondern nur von ihrem systematischen Risiko.</p>
<h2>Dominanz und effiziente Portfolios</h2>
<p>Ein Portfolio wird <b>dominiert</b>, wenn es ein anderes gibt mit mindestens gleicher Rendite bei weniger Risiko oder mehr Rendite bei gleichem Risiko. Ein <b>effizientes</b> Portfolio enthält nur noch systematisches Risiko. Das <b>Marktportfolio</b> aus allen Anlagen gilt als effizient.</p>`,
  aufgaben: [
    a('Szenarien', `<p>Rendite –8 % (25 %), 10 % (50 %), 22 % (25 %). Erwartete Rendite und Standardabweichung?</p>`,
      `<p>Erwartung: –2 + 5 + 5.5 = <b>8.5 %</b>. Varianz: 0.25 × 272.25 + 0.5 × 2.25 + 0.25 × 182.25 = 68.06 + 1.13 + 45.56 = 114.75. Standardabweichung: <b>10.7 %</b>.</p>`, { felder: [['Erwartung %', 8.5, 0.05], ['Standardabw. %', 10.71, 0.05]] }),
    a('Historische Daten', `<p>Renditen der letzten vier Jahre: 5 %, 15 %, –8 %, 12 %. Mittelwert und Volatilität?</p>`,
      `<p>Mittel: 24 / 4 = <b>6 %</b>. Quadrate: 1 + 81 + 196 + 36 = 314. Geteilt durch 3: 104.67. Wurzel: <b>10.2 %</b>.</p><p>In Excel: MITTELWERT und STABW.S. Die Version mit S teilt durch T – 1.</p>`, { stufe: 'Prüfungstyp', felder: [['Mittel %', 6, 0.01], ['Volatilität %', 10.23, 0.05]] }),
    a('Welches Risiko?', liste('Die Nationalbank erhöht überraschend den Leitzins', 'Ein Hacker legt den Onlineshop einer Firma lahm', 'Weltweite Rezession', 'Der Konkurrent gewinnt einen Patentstreit gegen unsere Firma'),
      liste('<b>Systematisch</b>', '<b>Unternehmensspezifisch</b>', '<b>Systematisch</b>', '<b>Unternehmensspezifisch</b>')),
    a('Wer wird dominiert?', `${tab(['Portfolio', '>Erwartete Rendite', '>Volatilität'], [['A', '6 %', '10 %'], ['B', '8 %', '10 %'], ['C', '8 %', '15 %'], ['D', '11 %', '20 %']])}<p>Welche werden dominiert?</p>`,
      `<p><b>A</b> wird von B dominiert (gleiche Volatilität, weniger Rendite). <b>C</b> wird von B dominiert (gleiche Rendite, mehr Risiko). Zwischen <b>B und D</b> gibt es keine Dominanz: D bringt mehr, schwankt aber mehr. Das ist Geschmackssache.</p>`),
    a('Versicherung', `<p>Ein Versicherer hat 100’000 Hausratpolicen gegen Diebstahl. Ein anderer versichert 100’000 Häuser in derselben Stadt gegen Erdbeben. Wer kann sein Risiko besser streuen?</p>`,
      `<p>Der <b>Diebstahlversicherer</b>. Diebstähle passieren unabhängig voneinander, die Zahl pro Jahr ist gut vorhersehbar. Ein Erdbeben trifft alle Häuser gleichzeitig. Das ist ein gemeinsames Risiko und bleibt, egal wie viele Policen man hat.</p>`),
  ] },

{ id: 'capm', titel: 'Beta und CAPM', info: 'Welche Rendite ist für welches Risiko fair?',
  lead: 'Zum Schluss schliesst sich der Kreis: Aus dem Risiko einer Investition leiten wir den Zinssatz ab, den man im NPV braucht.',
  ziele: ['Beta deuten und berechnen', 'mit dem CAPM die Kapitalkosten bestimmen', 'das Ergebnis in eine NPV-Rechnung einsetzen'],
  theorie: `
<h2>Beta: wie stark geht eine Aktie mit dem Markt mit?</h2>
<p>Steigt der Gesamtmarkt um 1 %, um wie viel steigt im Schnitt diese Aktie? Diese Zahl heisst <b>Beta (β)</b>. Sie misst das systematische Risiko.</p>
${tab(['Beta', 'Bedeutung', 'Typisch für'], [['0', 'unabhängig vom Markt', 'risikolose Anlage'], ['0.5', 'schwankt halb so stark', 'Lebensmittel, Strom'], ['1', 'schwankt wie der Markt', 'Marktportfolio'], ['1.5', 'schwankt 1.5-mal so stark', 'Luxus, Technologie, Bau']])}
${formel('β = Veränderung der Aktie / Veränderung des Marktes')}
${bsp('Beispiel', '<p>In guten Zeiten bringt der Markt +20 % und die Aktie +32 %. In schlechten Zeiten der Markt –10 % und die Aktie –13 %. Unterschied Aktie: 45, Unterschied Markt: 30. Beta = 45 / 30 = <b>1.5</b>.</p>')}
<p>Mit echten Daten zeichnet man viele Punkte (Marktrendite, Aktienrendite) und legt eine Gerade hinein. Ihre <b>Steigung</b> ist das Beta.</p>
${falle('<p>Hohe Volatilität heisst nicht automatisch hohes Beta. Eine Goldsucherfirma schwankt extrem, aber fast unabhängig vom Markt. Ihr Beta kann klein sein, und damit auch die verlangte Rendite.</p>')}
<h2>CAPM: die faire Rendite</h2>
${formel('r = r<sub>f</sub> + β × (E[R<sub>M</sub>] – r<sub>f</sub>)')}
<p>In Worten: Du bekommst den <b>risikolosen Zins</b> fürs Warten plus eine Entschädigung fürs Risiko. Diese Entschädigung ist die <b>Marktrisikoprämie</b> (Marktrendite minus risikoloser Zins) mal Beta.</p>
${fig(plot({ h: 300, x: [0, 2], y: [0, 14], xt: [0, .5, 1, 1.5, 2], yt: [0, 2, 7, 12], xl: 'Beta', yl: 'Erwartete Rendite in %', label: 'Wertpapiermarktlinie von 2 Prozent bei Beta 0 bis 12 Prozent bei Beta 2', mal: (X, Y) => weg([[X(0), Y(2)], [X(2), Y(12)]], 'blue') + punkt(X(0), Y(2), 'gr') + punkt(X(1), Y(7), 'blue') + tx(X(.06), Y(.7), 'risikolos 2 %', { c: 'gr', w: 700 }) + tx(X(1.05), Y(5.8), 'Markt 7 %', { c: 'blue', w: 700 }) }), 'Beispiel mit risikolosem Zins 2 % und Marktrendite 7 %. Jede fair bewertete Anlage liegt auf dieser Linie.')}
<p>Mit Beta 1.2: 2 % + 1.2 × (7 % – 2 %) = <b>8 %</b>.</p>
<h2>Der Bezug zur Investitionsrechnung</h2>
<p>Diese 8 % sind die Kapitalkosten für Projekte mit gleichem Risiko. Sie kommen als r in die NPV-Formel. Riskantere Projekte brauchen einen höheren Zinssatz, ihre künftigen Zahlungen sind heute also weniger wert.</p>
${formel('Risiko (β) → CAPM → Kapitalkosten r → NPV → Entscheid')}
<p>Das Beta eines Portfolios ist der gewichtete Durchschnitt der einzelnen Betas. 60 % in β 0.8 und 40 % in β 1.4 ergeben 0.48 + 0.56 = 1.04.</p>`,
  aufgaben: [
    a('CAPM anwenden', `<p>Risikoloser Zins 1.5 %, erwartete Marktrendite 6.5 %. Berechne die Kapitalkosten für β = 0.6, 1.0 und 1.4.</p>`,
      `<p>Prämie: 5 %. <b>4.5 %</b>, <b>6.5 %</b>, <b>8.5 %</b>. Bei Beta 1 kommt immer die Marktrendite heraus.</p>`, { stufe: 'einfach', felder: [['β 0.6 (%)', 4.5, 0.01], ['β 1.0 (%)', 6.5, 0.01], ['β 1.4 (%)', 8.5, 0.01]] }),
    a('Marktprämie oder Marktrendite?', `<p>Risikoloser Zins 2 %, <b>Marktrisikoprämie</b> 6 %, β = 1.25. Rendite?</p>`,
      `<p>2 % + 1.25 × 6 % = <b>9.5 %</b>. Achtung: Die Prämie ist schon die Differenz. Wer nochmals 2 % abzieht, bekommt fälschlich 7 %. Lies genau, was gegeben ist.</p>`, { stufe: 'Prüfungstyp', felder: [['Rendite %', 9.5, 0.01]] }),
    a('Beta aus Szenarien', `<p>Aufschwung: Markt +25 %, Aktie +18 %. Abschwung: Markt –15 %, Aktie –6 %. Beta? Wie riskant ist sie im Vergleich zum Markt? Kapitalkosten bei r<sub>f</sub> = 2 % und Marktrendite 7 %?</p>`,
      `<p>β = (18 + 6) / (25 + 15) = 24 / 40 = <b>0.6</b>. Weniger systematisches Risiko als der Markt. Kapitalkosten: 2 + 0.6 × 5 = <b>5 %</b>.</p>`, { felder: [['Beta', 0.6, 0.001], ['Kapitalkosten %', 5, 0.01]] }),
    a('Vom Beta zum Entscheid', `<p>Projekt: heute –200’000, in einem Jahr +90’000, in zwei Jahren +140’000. r<sub>f</sub> = 2 %, Marktprämie 5 %. Lohnt es sich bei β = 0.8? Und bei β = 2.0?</p>`,
      `<p>β 0.8: r = 6 %. NPV = 84’906 + 124’600 – 200’000 = <b>+9’505</b>. Annehmen.</p><p>β 2.0: r = 12 %. NPV = 80’357 + 111’607 – 200’000 = <b>–8’036</b>. Ablehnen. Gleiche Zahlungen, anderes Risiko, anderer Entscheid.</p>`, { stufe: 'wichtig', felder: [['NPV bei β 0.8', 9505, 3], ['NPV bei β 2.0', -8036, 3]] }),
    a('Richtig oder falsch?', liste('Eine Aktie mit Beta 0 hat laut CAPM eine erwartete Rendite von 0 %.', 'Wer mehr unternehmensspezifisches Risiko trägt, wird laut CAPM mit mehr Rendite belohnt.', 'Beta 1 bedeutet, dass die Aktie kein Risiko hat.'),
      liste('<b>Falsch.</b> Sie hat die Rendite der risikolosen Anlage.', '<b>Falsch.</b> Dieses Risiko kann man wegdiversifizieren, es wird nicht bezahlt.', '<b>Falsch.</b> Sie hat das gleiche systematische Risiko wie der Markt.')),
  ] });

teil('6 Prüfung',
{ id: 'training', titel: 'Prüfungstraining gemischt', kurz: 'Prüfungstraining', info: 'Zehn Aufgaben quer durch den Stoff, etwa 70 % Accounting und 30 % Capital Budgeting',
  lead: 'Stell den Wecker auf 80 Minuten, leg deine Zusammenfassung daneben und öffne ein leeres Excel. Genau so wird es an der Prüfung sein.',
  ziele: ['unter Zeitdruck die richtige Methode erkennen', 'Lücken finden und gezielt zurück in die passende Lektion gehen'],
  theorie: `
${merke('Taktik', liste('Zuerst alle Aufgaben überfliegen und mit der leichtesten anfangen.', 'Pro Aufgabe höchstens die angegebene Zeit. Dann weiter.', 'Bei Rechnungen immer die Kontrolle nutzen: Bilanz geht auf, Geldfluss stimmt mit der Bilanz überein, Probe rechnen.', 'Bei Beurteilungen: Wert, Vergleich, Folgerung.'))}
<p>Die Aufgaben sind selbst erfunden und den Aufgabentypen aus dem Kurs nachempfunden. Es sind keine alten Prüfungsfragen. Eine echte frühere Prüfung findest du auf Moodle: <a href="https://moodle.bfh.ch/mod/quiz/view.php?id=2936464" target="_blank" rel="noopener">Zum Üben: WACC-Prüfung 1. Termin FS26</a>. Heb sie dir für die letzten Tage auf.</p>`,
  aufgaben: [
    a('Obligationenrecht', `<p>Beurteile mit Artikel:</p>${liste('Eine AG bucht den erwarteten Gewinn aus einem Auftrag, der erst nächstes Jahr beginnt, schon jetzt als Ertrag.', 'Eine GmbH bewertet ihr Grundstück von 300’000 (Kaufpreis) mit dem Marktwert von 550’000.', 'Eine Einzelfirma mit 320’000 Umsatz führt nur Einnahmen, Ausgaben und die Vermögenslage auf.')}`,
      liste('<b>Verletzt:</b> Vorsicht, Art. 958c Abs. 1 Ziff. 5, dazu die zeitliche Abgrenzung nach Art. 958b.', '<b>Verletzt:</b> Art. 960a Abs. 2. Höchstwert sind die Anschaffungskosten, also 300’000.', '<b>Erlaubt:</b> Art. 957 Abs. 2, weil der Umsatz unter 500’000 liegt.'), { stufe: '6 Min.' }),
    a('Abgrenzungen', `<p>Gib Buchungssatz, Betrag und Wirkung auf den Gewinn an (Stichtag 31.12.).</p>${liste('Darlehensschuld 240’000 zu 3 %, Zinstermin 31. Mai', 'Halbjahresmiete von 15’000 am 1. November im Voraus bezahlt', 'Garantierückstellung soll von 22’000 auf 17’000 sinken', 'Lager stieg von 64’000 auf 71’000 (Handelsware)')}`,
      `${tab(['Nr.', 'Buchungssatz', '>Betrag', 'Gewinn'], [['1', 'Finanzaufwand / PRA', 4200, '–'], ['2', 'ARA / Raumaufwand', 10000, '+'], ['3', 'Rückstellungen / Garantieaufwand', 5000, '+'], ['4', 'Warenbestand / Warenaufwand', 7000, '+']])}<p>1) Juni bis Dezember = 7 Monate. 2) 15’000 / 6 = 2’500, davon Januar bis April = 4 Monate. Zurück zu Lektion 9 und 10, falls es hakt.</p>`, { stufe: '8 Min.', felder: [['Betrag 1', 4200], ['Betrag 2', 10000]] }),
    a('Abschreibung rückwärts', `<p>Eine Anlage wird mit 25 % vom Buchwert abgeschrieben. Ende des zweiten Jahres steht sie mit 101’250 in der Bilanz. Anschaffungswert? Abschreibung im dritten Jahr? Wie hoch wäre sie linear bei 8 Jahren?</p>`,
      `<p>101’250 / 0.75² = <b>180’000</b>. Drittes Jahr: 101’250 × 25 % = <b>25’312.50</b>. Linear: 180’000 / 8 = <b>22’500</b>.</p>`, { stufe: '5 Min.', felder: [['Anschaffungswert', 180000], ['3. Jahr degressiv', 25312.5], ['Linear', 22500]] }),
    a('Geldflussrechnung ergänzen', `<p>Handelsfirma (in 1’000):</p>${tab(['', '>Anfang', '>Ende'], [['Flüssige Mittel', 20, '?'], ['Forderungen LL', 50, 62], ['Warenvorrat', 40, 35], ['Sachanlagen', 140, 175], { k: 'sub', r: ['Verbindlichkeiten LL', 70, 78] }, ['Aktienkapital', 120, 135], ['Gewinnreserven', 60, 71]])}<p>Warenertrag 700, Warenaufwand 460, übriger Baraufwand 190. Sachanlagen für 70 gekauft, für 10 zum Buchwert verkauft. Kapitalerhöhung bar. Berechne Abschreibungen, Gewinn, Dividende, die drei Geldflüsse und den Endbestand. Rechne den operativen Cashflow direkt und indirekt.</p>`,
      `<p>Abschreibungen: 140 + 70 – 10 – 175 = <b>25</b>. Gewinn: 700 – 460 – 190 – 25 = <b>25</b>. Dividende: 60 + 25 – 71 = <b>14</b>.</p>${tab(['Direkt', '>', 'Indirekt', '>'], [['Von Kunden (700 – 12)', 688, 'Gewinn', 25], ['An Lieferanten (460 – 5 – 8)', -447, '+ Abschreibungen', 25], ['Übriger Aufwand', -190, '– Zunahme Forderungen', -12], ['', '', '+ Abnahme Warenvorrat', 5], ['', '', '+ Zunahme VLL', 8], { k: 'sum', r: ['Geschäft', 51, 'Geschäft', 51] }])}<p>Investition: –70 + 10 = <b>–60</b>. Finanzierung: +15 – 14 = <b>+1</b>. Veränderung –8, Endbestand <b>12</b>. Kontrolle: Passiven 284 = Aktiven 12 + 62 + 35 + 175.</p>`, { stufe: '14 Min.', felder: [['Gewinn', 25], ['Geschäft', 51], ['Investition', -60], ['Finanzierung', 1], ['Endbestand', 12]] }),
    a('Gartencenter beurteilen', `<p>Bilanz (in 1’000): flüssige Mittel 8, Forderungen 36, Waren 48, AV 108, VLL 60, Hypothek 90, EK 50. Umsatz 480 (ein Drittel auf Rechnung, 30 Tage netto), Warenaufwand 288, Einkäufe 294 auf Kredit, Gewinn 6. Operativer Cashflow 22, Investitions-Cashflow –30.</p><p>Berechne mit Schlussbeständen Eigenfinanzierungsgrad, LG2, Eigenkapitalrendite, FCF, Kundenfrist, Lagerdauer und Lieferantenfrist. Gib ein Urteil und drei Vorschläge.</p>`,
      `${tab(['Kennzahl', 'Rechnung', '>Wert', 'Urteil'], [['Eigenfinanzierungsgrad', '50 / 200', '25 %', 'eher tief'], ['LG2', '44 / 60', '73.3 %', 'unter 100 %, knapp'], ['Eigenkapitalrendite', '6 / 50', '12 %', 'ordentlich, auch dank Hebel'], ['Free Cashflow', '22 – 30', '–8', 'Investitionen nicht selbst bezahlt'], ['Kundenfrist', '360 × 36 / 160', '81 Tage', 'viel zu lang bei 30 Tagen netto'], ['Lagerdauer', '360 × 48 / 288', '60 Tage', 'mit Branche vergleichen'], ['Lieferantenfrist', '360 × 60 / 294', '73 Tage', 'zahlt vermutlich verspätet']])}<p><b>Urteil:</b> rentabel, aber mit Liquiditätsproblem. <b>Vorschläge:</b> konsequent mahnen und Anzahlungen verlangen, Lager abbauen, Investitionen verschieben oder langfristig finanzieren, vorerst keine Dividende.</p>`, { stufe: '14 Min.', felder: [['LG2 %', 73.3, 0.1], ['FCF', -8], ['Kundenfrist', 81, 0.5], ['Lagerdauer', 60, 0.5]] }),
    a('Nutzschwelle', `<p>Ein Onlineshop verkauft Rucksäcke zu 90. Einkauf 50, Versand 4, Zahlungsgebühr 1. Fixkosten 210’000. Nutzschwelle in Stück und Franken? Umsatz für 15 % Umsatzrendite?</p>`,
      `<p>DB: 90 – 55 = 35, Marge 38.89 %. <b>6’000 Stück</b>, <b>540’000</b>. Mit 15 %: 210’000 / (0.3889 – 0.15) = <b>879’070</b>.</p><p>Probe: 879’070 × 0.3889 = 341’860 DB – 210’000 = 131’860, das sind 15 %.</p>`, { stufe: '7 Min.', felder: [['Stück', 6000], ['CHF', 540000], ['Umsatz bei 15 %', 879070, 100]] }),
    a('Filiale schliessen?', `<p>Filiale Thun (in 1’000): Erlös 400, variable Kosten 260, eigene Fixkosten 110 (fallen bei Schliessung weg), Anteil Hauptsitzkosten 50. Ergebnis –20. Schliessen?</p>`,
      `<p>DB 1: 140. DB 2 nach eigenen Fixkosten: <b>+30</b>. Bei Schliessung fehlen 30, denn die Hauptsitzkosten bleiben. <b>Nicht schliessen</b>, solange keine bessere Nutzung vorhanden ist.</p>`, { stufe: '4 Min.', felder: [['DB 2', 30]] }),
    a('Investition', `<p>Solaranlage 150’000, spart 10 Jahre lang je 22’000. Kapitalkosten 7 %. NPV? Payback? Ab welchem Investitionsbetrag lohnt sie sich nicht mehr?</p>`,
      `<p>Annuität: 22’000 / 0.07 × (1 – 1/1.07<sup>10</sup>) = 154’519. NPV = <b>+4’519</b>. Annehmen. Payback 150’000 / 22’000 = <b>6.8 Jahre</b>. Die Grenze liegt bei <b>154’519</b>, dort ist der NPV null.</p>`, { stufe: '7 Min.', felder: [['NPV', 4519, 3], ['Payback', 6.82, 0.05]] }),
    a('Hypothek', `<p>Darlehen 200’000 zu 5 %, 15 gleiche Jahresraten. Rate? Wie gross ist die Restschuld nach dem ersten Jahr?</p>`,
      `<p>Rate: 200’000 × 0.05 / (1 – 1/1.05<sup>15</sup>) = <b>19’268.46</b>. Zins 10’000, Rückzahlung 9’268.46, Restschuld <b>190’731.54</b>. Excel: =RMZ(5%;15;-200000).</p>`, { stufe: '5 Min.', felder: [['Rate', 19268.46, 1], ['Restschuld', 190731.54, 1]] }),
    a('Risiko und Kapitalkosten', `<p>Aktienrenditen: 14 %, –6 %, 10 %, 6 %. Berechne Mittelwert und Volatilität. Das Beta ist 1.3, r<sub>f</sub> 1 %, Marktrendite 6 %. Welche Rendite verlangt das CAPM?</p>`,
      `<p>Mittel: 24 / 4 = <b>6 %</b>. Quadrate: 64 + 144 + 16 + 0 = 224, geteilt durch 3 = 74.67, Wurzel <b>8.6 %</b>. CAPM: 1 + 1.3 × 5 = <b>7.5 %</b>.</p>`, { stufe: '6 Min.', felder: [['Mittel %', 6, 0.01], ['Volatilität %', 8.64, 0.05], ['CAPM %', 7.5, 0.01]] }),
  ] },

{ id: 'lernplan', titel: 'Lernplan, Spickzettel und Glossar', kurz: 'Lernplan und Glossar', info: 'Zeitplan bis zum 23. Januar, Inhalt der eigenen Zusammenfassung, Fachwörter',
  lead: 'Der Stoff ist gross, aber verteilt auf knapp vier Wochen gut zu schaffen. Hier ein Vorschlag und eine Hilfe zum Nachschlagen.',
  theorie: `
<h2>Vorschlag für den Zeitplan</h2>
${tab(['Zeit', 'Was', 'Aufwand'], [['28. Dez. bis 3. Jan.', 'Lektionen 1 bis 7', 'eine pro Tag'], ['4. bis 9. Jan.', 'Lektionen 8 bis 13', 'eine pro Tag'], ['10. bis 14. Jan.', 'Lektionen 14 bis 20', 'ein bis zwei pro Tag'], ['15. bis 18. Jan.', 'Lektionen 21 bis 26', 'ein bis zwei pro Tag'], ['19. Jan.', 'Prüfungstraining (Lektion 27) mit Wecker', '80 Minuten + Korrektur'], ['20. Jan.', 'Alles mit «Nochmals üben» wiederholen, Zusammenfassung schreiben', '3 Stunden'], ['21. Jan.', 'Übungsprüfung auf Moodle', '90 Minuten + Korrektur'], ['22. Jan.', 'Lücken schliessen, Zusammenfassung drucken, früh ins Bett', '2 Stunden'], ['<b>23. Jan., 10:30</b>', '<b>Prüfung</b>', '']])}
<p>Wenn die Zeit nicht reicht, haben diese Lektionen Vorrang: <b>4, 9, 11, 14, 16, 19, 21 und 23</b>. Das ist meine Einschätzung aufgrund des Übungsmaterials, keine Angabe der Dozenten.</p>
<h2>Was auf deine Zusammenfassung gehört</h2>
<p>Erlaubt sind laut Kursseite 4 Seiten einseitig oder 2 Blätter doppelseitig, ausgedruckt. Die Formelsammlung wird abgegeben, also verschwende keinen Platz für Kennzahlenformeln. Nützlicher sind:</p>
<ul><li>Soll-Haben-Kreuz und die 10 häufigsten Buchungssätze</li><li>OR-Artikel: 957, 957a (Ziff. 1 bis 5), 958b, 958c (Ziff. 1 bis 7), 959, 959a bis c, 960a, 960c, 960e, 961</li><li>Tabelle der vier Abgrenzungsfälle mit Wirkung und Gewinn</li><li>Unterschied VLL, PRA, Rückstellung, Anhang</li><li>Schema der indirekten Geldflussrechnung mit Vorzeichenregel und Herleitung der Investitionen</li><li>Richtwerte: LG2 100 %, LG3 150 %, ADG2 100 %, Verschuldungsfaktor bis 5</li><li>Preisuntergrenze, Engpassregel, Umsatz bei Umsatzrendite</li><li>Excel-Funktionen BW, ZW, RMZ, ZINS, ZZR, NBW, IKV mit Vorzeichen</li><li>Drei IRR-Fallen und die NPV-Regel</li></ul>
<h2>Glossar</h2>
${tab(['Wort', 'Bedeutung'], [['Abschreibung', 'Geplanter Wertverlust einer Anlage, Aufwand ohne Geldfluss'], ['Aktiven', 'Vermögen, linke Bilanzseite'], ['Anhang', 'Erläuterungen zur Jahresrechnung'], ['ARA', 'Aktive Rechnungsabgrenzung, ein Guthaben am Jahresende'], ['Barwert (PV)', 'Heutiger Wert künftiger Zahlungen'], ['Beta', 'Mass für das systematische Risiko'], ['Buchwert', 'Wert in der Buchhaltung nach Abschreibungen'], ['Cashflow', 'Geldfluss, meist aus dem Tagesgeschäft'], ['Covenant', 'Kennzahl, die ein Kreditvertrag vorschreibt'], ['Deckungsbeitrag', 'Erlös minus variable Kosten'], ['Delkredere', 'Wertberichtigung für gefährdete Forderungen'], ['EBIT', 'Gewinn vor Zinsen und Steuern'], ['EBITDA', 'EBIT vor Abschreibungen'], ['Eigenkapital', 'Vermögen minus Schulden, Anteil der Eigentümer'], ['Erfolg', 'Gewinn oder Verlust'], ['FLL / VLL', 'Forderungen / Verbindlichkeiten aus Lieferungen und Leistungen'], ['Free Cashflow', 'Operativer Cashflow nach Investitionen'], ['Imparitätsprinzip', 'Verluste sofort, Gewinne erst bei Realisierung zeigen'], ['Inventar', 'Verzeichnis der gezählten Bestände'], ['IRR', 'Zinssatz, bei dem der NPV null ist'], ['Kapitalkosten', 'Verlangte Rendite für ein bestimmtes Risiko'], ['Leverage', 'Hebelwirkung von Schulden auf die Eigenkapitalrendite'], ['Liquidität', 'Fähigkeit, Rechnungen rechtzeitig zu zahlen'], ['NPV', 'Kapitalwert, Wertzuwachs in heutigen Franken'], ['Nutzschwelle', 'Menge oder Umsatz, bei dem der Gewinn null ist'], ['Passiven', 'Schulden und Eigenkapital, rechte Bilanzseite'], ['PRA', 'Passive Rechnungsabgrenzung, eine Schuld am Jahresende'], ['Rückstellung', 'Schuld mit unsicherer Höhe oder unsicherem Zeitpunkt'], ['Saldo', 'Differenz der beiden Kontoseiten'], ['Stille Reserve', 'Verstecktes Eigenkapital durch zu tiefe Bewertung'], ['URE', 'Unterhalt, Reparaturen, Ersatz'], ['Volatilität', 'Standardabweichung der Renditen']])}`,
  aufgaben: [] });

const START = `<h1>Accounting von null bis zur Prüfung</h1><p class="lead">Kurs zum BFH-Modul WACC. Jede Lektion hat zuerst einen Theorieteil und danach Aufgaben, deren Lösung mit Erklärung du einblenden kannst.</p>
<div class="goals"><b>Die Prüfung</b><ul><li>Samstag, 23. Januar 2027, 10:30 Uhr, 80 Minuten plus 10 Minuten Learnstick</li><li>Zählt 100 % der Note: etwa 70 % Accounting (Lektionen 1 bis 20), 30 % Capital Budgeting (21 bis 26)</li><li>Erlaubt: eigene Zusammenfassung auf Papier, Taschenrechner, leeres Excel. Formelsammlung wird abgegeben.</li></ul><p>Stand der Angaben: Moodle, 28. Dezember 2026. Prüfe kurz vorher, ob sich etwas geändert hat.</p></div>`;
