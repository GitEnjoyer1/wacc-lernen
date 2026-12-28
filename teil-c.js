// Teil 3: Geldfluss und Kennzahlen, Teil 4: Kosten
teil('3 Geldfluss und Analyse',
{ id: 'geldfluss', titel: 'Geldflussrechnung verstehen', kurz: 'Geldfluss verstehen', info: 'Drei Bereiche, direkte und indirekte Methode',
  lead: 'Firmen gehen selten am Verlust zugrunde, sondern am leeren Konto. Die Geldflussrechnung zeigt, woher das Geld kam und wohin es ging.',
  ziele: ['Vorgänge den drei Bereichen zuordnen', 'erklären, warum Gewinn und Cashflow verschieden sind', 'den operativen Cashflow direkt und indirekt berechnen'],
  theorie: `
<h2>Ein Topf mit drei Rohren</h2>
<p>Betrachtet wird der Topf der <b>flüssigen Mittel</b>: Kasse, Bank und sehr kurzfristige Geldanlagen. Alles, was hinein- oder hinausfliesst, gehört zu genau einem von drei Bereichen.</p>
${fig(svg(250, kasten(165, 95, 150, 75, 'bluebg', ['Flüssige Mittel', 'Kasse und Bank'], { c: 'blue' }) + kasten(5, 5, 150, 70, 'grbg', ['Geschäftstätigkeit', 'Kunden zahlen, wir', 'zahlen Löhne, Ware'], { f: 13, c: 'gr' }) + kasten(325, 5, 150, 70, 'orbg', ['Investitionstätigkeit', 'Anlagen kaufen', 'oder verkaufen'], { f: 13, c: 'or' }) + kasten(145, 200, 190, 46, 'yebg', ['Finanzierungstätigkeit', 'Darlehen, Aktien, Dividenden'], { f: 13 }) + pfeil(110, 77, 175, 100, 'gr') + pfeil(305, 100, 370, 77, 'or') + pfeil(225, 198, 225, 172) + pfeil(255, 172, 255, 198), 'Topf der flüssigen Mittel mit drei Zuflüssen und Abflüssen'), 'Gesund ist meist: Das Geschäft bringt Geld, Investitionen kosten Geld.')}
<ul><li><b>Geschäftstätigkeit</b> (operativer Cashflow): das normale Tagesgeschäft, auch Zinsen und Steuern.</li><li><b>Investitionstätigkeit:</b> Kauf und Verkauf von Anlagevermögen.</li><li><b>Finanzierungstätigkeit:</b> Geld von oder an Kapitalgeber. Darlehen aufnehmen und zurückzahlen, Aktien ausgeben, Dividenden zahlen.</li></ul>
${falle('<p>Schulden bei Lieferanten (VLL) sind <b>keine</b> Finanzierungstätigkeit. Sie gehören zum Tagesgeschäft.</p>')}
<h2>Warum Gewinn nicht gleich Cashflow ist</h2>
<p>Erinnere dich an die Veloblitz AG aus Lektion 5: Gewinn 3, aber das Bankkonto stieg von 80 auf 91, also um 11 (in 1’000). Woher kommt der Unterschied?</p>
<h3>Direkte Methode: Zahlungen zusammenzählen</h3>
${tab(['Direkt (in 1’000)', '>'], [['Zahlungen von Kunden', 100], ['– Zahlungen an Lieferanten', -45], ['– Löhne', -30], ['– Miete', -12], ['– Zinsen', -2], { k: 'sum', r: ['Operativer Cashflow', 11] }])}
<h3>Indirekte Methode: Gewinn korrigieren</h3>
<p>Man startet beim Gewinn und macht alles rückgängig, was kein Geld war.</p>
${tab(['Indirekt (in 1’000)', '>', 'Warum'], [['Gewinn', 3, ''], ['+ Abschreibungen', 8, 'War Aufwand, aber kein Geld floss'], ['– Zunahme Forderungen', -10, 'Verkauft, aber noch nicht bezahlt'], ['+ Abnahme Warenbestand', 5, 'Alte Ware verkauft, dafür floss jetzt kein Geld'], ['+ Zunahme Verbindlichkeiten LL', 5, 'Eingekauft, aber noch nicht bezahlt'], { k: 'sum', r: ['Operativer Cashflow', 11, 'Gleiches Ergebnis'] }])}
${merke('Die eine Regel für alle Vorzeichen', '<p><b>Aktivum steigt: Geld sinkt (–).</b> Aktivum sinkt: Geld steigt (+).<br><b>Passivum steigt: Geld steigt (+).</b> Passivum sinkt: Geld sinkt (–).</p><p>Logisch: Mehr Ware im Lager heisst, Geld steckt in Ware. Mehr offene Lieferantenrechnungen heisst, das Geld ist noch bei uns.</p>')}
<h2>Free Cashflow</h2>
${formel('Free Cashflow = operativer Cashflow + Cashflow aus Investitionstätigkeit')}
<p>Der Investitions-Cashflow ist meist negativ, darum ist der Free Cashflow (FCF) kleiner als der operative. Er zeigt, was für Schuldenabbau und Dividenden übrig bleibt. Ist er negativ, braucht die Firma frisches Geld.</p>
<h2>Was nie in der Geldflussrechnung steht</h2>
<p>Vorgänge ohne Geld: Abschreibungen (sie erscheinen nur als Korrektur bei der indirekten Methode), Bildung von Rückstellungen, eine Kapitalerhöhung durch <b>Sacheinlage</b> (jemand bringt ein Haus statt Geld), Umwandlung von Schulden in Aktien.</p>
${pruef('<p>Eine Geldflussrechnung ist nach OR nur für grössere Unternehmen Pflicht (Art. 961). Art. 961b verlangt die Gliederung in die drei Bereiche. Bank- und Kontokorrentschulden gehören zur Finanzierung.</p>')}`,
  aufgaben: [
    a('Welcher Bereich?', `<p>Geschäft, Investition, Finanzierung oder gar nicht?</p>${liste('Kauf einer Lagerhalle', 'Überweisung der Löhne', 'Auszahlung einer Dividende', 'Aufnahme eines Bankdarlehens', 'Zahlung an einen Warenlieferanten', 'Verkauf eines alten Fahrzeugs', 'Abschreibung auf Maschinen', 'Aktionärin bringt ein Patent statt Geld ein')}`,
      liste('<b>Investition</b>', '<b>Geschäft</b>', '<b>Finanzierung</b>', '<b>Finanzierung</b>', '<b>Geschäft</b>', '<b>Investition</b>, mit dem ganzen Verkaufspreis', '<b>Gar nicht.</b> Kein Geld.', '<b>Gar nicht.</b> Sacheinlage ohne Geld. Sie gehört in den Anhang.')),
    a('Gewinn, Cashflow, flüssige Mittel', `<p>Notiere für jeden Fall +, – oder 0 bei Gewinn, operativem Cashflow und flüssigen Mitteln.</p>${liste('Stromrechnung sofort per Bank bezahlt', 'Bildung einer Rückstellung', 'Dienstleistung auf Rechnung erbracht', 'Kunde bezahlt alte Rechnung', 'Kauf eines Lieferwagens per Bank', 'Darlehen zurückbezahlt', 'Verkauf einer Maschine zum Buchwert gegen bar')}`,
      `${tab(['Nr.', 'Gewinn', 'Op. Cashflow', 'Flüssige Mittel'], [['1', '–', '–', '–'], ['2', '–', '0', '0'], ['3', '+', '0', '0'], ['4', '0', '+', '+'], ['5', '0', '0', '–'], ['6', '0', '0', '–'], ['7', '0', '0', '+']])}<p>Der operative Cashflow ändert sich nur bei Geld <b>aus dem Tagesgeschäft</b>. Bei 5 bis 7 fliesst zwar Geld, aber in anderen Bereichen.</p>`, { stufe: 'Prüfungstyp' }),
    a('Zahlungen direkt berechnen', `<p>Umsatz 500 (alles auf Rechnung), Forderungen +14. Warenaufwand 300, Warenbestand +10, Verbindlichkeiten LL +6. Wie viel haben Kunden bezahlt, und wie viel bekamen die Lieferanten?</p>`,
      `<p><b>Von Kunden:</b> 500 – 14 = <b>486</b>. 14 stehen noch aus.</p><p><b>An Lieferanten:</b> Einkäufe = 300 + 10 = 310 (es wurde mehr gekauft als verbraucht). Davon 6 noch nicht bezahlt: 310 – 6 = <b>304</b>.</p>`, { felder: [['Von Kunden', 486], ['An Lieferanten', 304]] }),
    a('Indirekter Cashflow', `<p>Gewinn 42, Abschreibungen 25, Rückstellungen +5, Forderungen –8, Vorräte +12, VLL –4. Operativer Cashflow? Wie hoch ist der FCF bei Investitionen von 60 und einem Anlagenverkauf von 7?</p>`,
      `<p>42 + 25 + 5 + 8 – 12 – 4 = <b>64</b>.</p><p>Investitions-Cashflow: –60 + 7 = –53. FCF: 64 – 53 = <b>11</b>.</p>`, { felder: [['Op. Cashflow', 64], ['FCF', 11]] }),
    a('Richtig oder falsch?', liste('Höhere Abschreibungen erhöhen den operativen Cashflow.', 'Eine Firma mit Verlust kann einen positiven Cashflow haben.', 'Mehr Umsatz führt immer zu mehr Cashflow.', 'Die direkte und die indirekte Methode ergeben denselben operativen Cashflow.'),
      liste('<b>Falsch.</b> Der Gewinn sinkt um den gleichen Betrag, um den man korrigiert. Es bleibt gleich (Steuereffekte ausgeklammert).', '<b>Richtig.</b> Zum Beispiel bei hohen Abschreibungen.', '<b>Falsch.</b> Zahlen die Kunden nicht, wachsen nur die Forderungen.', '<b>Richtig.</b> Nur der Rechenweg ist anders.')),
  ] },

{ id: 'geldfluss2', titel: 'Eine ganze Geldflussrechnung erstellen', kurz: 'Geldflussrechnung erstellen', info: 'Schritt für Schritt aus zwei Bilanzen und einer Erfolgsrechnung',
  lead: 'Das ist eine der grössten Aufgaben, die an der Prüfung kommen können. Mit einem festen Ablauf ist sie gut machbar.',
  ziele: ['Investitionen aus der Veränderung des Anlagevermögens herleiten', 'Buchgewinne richtig behandeln', 'eine vollständige Geldflussrechnung erstellen und kontrollieren'],
  theorie: `
<h2>Der Ablauf</h2>
${liste('<b>Zielgrösse:</b> Veränderung der flüssigen Mittel ausrechnen. Dort musst du ankommen.', '<b>Differenzen</b> aller Bilanzpositionen notieren.', '<b>Geschäftstätigkeit</b> indirekt: Gewinn, nicht geldwirksame Posten, Veränderungen von UV und kurzfristigem FK.', '<b>Investitionen</b> über das Anlagenkonto herleiten.', '<b>Finanzierung:</b> Darlehen, Aktienkapital, Dividende.', '<b>Kontrolle:</b> Die Summe der drei Bereiche ist gleich der Zielgrösse.')}
<h2>Beispiel: Nordwind AG (in 1’000)</h2>
${tab(['Aktiven', '>Anfang', '>Ende', '>Diff.'], [['Flüssige Mittel', 40, 54, 14], ['Forderungen LL', 90, 105, 15], ['Vorräte', 60, 52, -8], ['Sachanlagen', 200, 245, 45], { k: 'sum', r: ['Total', 390, 456, 66] }])}
${tab(['Passiven', '>Anfang', '>Ende', '>Diff.'], [['Verbindlichkeiten LL', 70, 82, 12], ['Rückstellungen', 10, 14, 4], ['Darlehen', 100, 130, 30], ['Aktienkapital', 150, 160, 10], ['Reserven und Gewinn', 60, 70, 10], { k: 'sum', r: ['Total', 390, 456, 66] }])}
<p><b>Erfolgsrechnung:</b> Umsatz 800, Warenaufwand 480, Personal 190, übriger Aufwand 70, Abschreibungen 30, Zinsen 5, Buchgewinn aus Anlagenverkauf 3, Steuern 6. Gewinn <b>22</b>.</p>
<p><b>Zusatzangabe:</b> Eine Maschine mit Buchwert 5 wurde für 8 verkauft.</p>
<h3>Investitionen herleiten</h3>
<p>Der Kauf steht nirgends direkt. Man findet ihn über das Konto:</p>
${kto('Sachanlagen', [['Anfang', 200], ['Käufe (gesucht)', 80, 'sal']], [['Abschreibungen', 30], ['Verkauf zum Buchwert', 5], ['Ende', 245]])}
${formel('Käufe = Endbestand – Anfangsbestand + Abschreibungen + Buchwert der Verkäufe')}
<p>245 – 200 + 30 + 5 = <b>80</b>.</p>
<h3>Dividende herleiten</h3>
<p>Reserven und Gewinn: 60 + Gewinn 22 – Dividende = 70. Die Dividende beträgt <b>12</b>.</p>
<h3>Der Buchgewinn</h3>
<p>Der Verkauf brachte 8 Geld. Diese 8 gehören ganz zur Investitionstätigkeit. Im Gewinn stecken aber bereits 3 davon. Damit sie nicht doppelt zählen, <b>zieht man den Buchgewinn in der Geschäftstätigkeit ab</b>. Einen Buchverlust würde man addieren.</p>
<h2>Das Ergebnis</h2>
${tab(['Geldflussrechnung Nordwind AG', '>', '>'], [['Gewinn', 22, ''], ['+ Abschreibungen', 30, ''], ['+ Zunahme Rückstellungen', 4, ''], ['– Buchgewinn aus Verkauf', -3, ''], ['– Zunahme Forderungen', -15, ''], ['+ Abnahme Vorräte', 8, ''], ['+ Zunahme VLL', 12, ''], { k: 'sub', r: ['Geschäftstätigkeit', '', 58] }, ['– Kauf Sachanlagen', -80, ''], ['+ Verkauf Maschine (Verkaufspreis)', 8, ''], { k: 'sub', r: ['Investitionstätigkeit', '', -72] }, ['+ Aufnahme Darlehen', 30, ''], ['+ Erhöhung Aktienkapital', 10, ''], ['– Dividende', -12, ''], { k: 'sub', r: ['Finanzierungstätigkeit', '', 28] }, { k: 'sum', r: ['Zunahme flüssige Mittel', '', 14] }])}
<p>58 – 72 + 28 = 14. Das stimmt mit der Bilanz überein (von 40 auf 54).</p>
<h3>Was sagt uns das?</h3>
<p>Das Geschäft läuft gut (+58), aber die Investitionen waren grösser. Der Free Cashflow ist –14, die Lücke wurde mit Darlehen und neuem Aktienkapital gefüllt. Bei einer wachsenden Firma ist das normal. Über viele Jahre darf es nicht so bleiben.</p>
${falle('<p>Den Verkauf mit dem <b>Buchwert</b> statt dem Verkaufspreis eintragen. In die Investitionstätigkeit gehört das Geld, das wirklich kam. In die Herleitung der Käufe gehört dagegen der Buchwert.</p>')}`,
  aufgaben: [
    a('Investition herleiten', `<p>Sachanlagen Anfang 320, Ende 355. Abschreibungen 48. Verkauft wurde ein Lastwagen mit Buchwert 12 für 9. Wie hoch waren die Käufe? Wie hoch ist der Cashflow aus Investitionstätigkeit? Was passiert mit dem Buchverlust?</p>`,
      `<p>Käufe: 355 – 320 + 48 + 12 = <b>95</b>. Investitions-Cashflow: –95 + 9 = <b>–86</b>.</p><p>Der Buchverlust von 3 hat den Gewinn gesenkt, ohne dass Geld floss. Er wird in der Geschäftstätigkeit <b>addiert</b>.</p>`, { felder: [['Käufe', 95], ['Investitions-Cashflow', -86]] }),
    a('Komplette Geldflussrechnung', `<p>Angaben der Supra AG in 1’000:</p>${tab(['', '>Anfang', '>Ende'], [['Flüssige Mittel', 25, 22], ['Forderungen LL', 70, 82], ['Vorräte', 55, 49], ['Sachanlagen', 150, 178], { k: 'sum', r: ['Total', 300, 331] }, ['Verbindlichkeiten LL', 60, 73], ['Hypothek', 90, 80], ['Aktienkapital', 100, 120], ['Reserven und Gewinn', 50, 58], { k: 'sum', r: ['Total', 300, 331] }])}<p>Gewinn 18, Abschreibungen 22. Eine Anlage wurde zum Buchwert von 6 bar verkauft. Kapitalerhöhung bar. Erstelle die Geldflussrechnung.</p>`,
      `<p>Käufe: 178 – 150 + 22 + 6 = 56. Dividende: 50 + 18 – 58 = 10.</p>${tab(['', '>', '>'], [['Gewinn', 18, ''], ['+ Abschreibungen', 22, ''], ['– Zunahme Forderungen', -12, ''], ['+ Abnahme Vorräte', 6, ''], ['+ Zunahme VLL', 13, ''], { k: 'sub', r: ['Geschäftstätigkeit', '', 47] }, ['– Käufe', -56, ''], ['+ Verkauf', 6, ''], { k: 'sub', r: ['Investitionstätigkeit', '', -50] }, ['– Rückzahlung Hypothek', -10, ''], ['+ Kapitalerhöhung', 20, ''], ['– Dividende', -10, ''], { k: 'sub', r: ['Finanzierungstätigkeit', '', 0] }, { k: 'sum', r: ['Abnahme flüssige Mittel', '', -3] }])}<p>Kontrolle: 22 – 25 = –3. Stimmt.</p>`, { stufe: 'Prüfungstyp', felder: [['Geschäft', 47], ['Investition', -50], ['Finanzierung', 0]] }),
    a('Geldflussrechnung beurteilen', `<p>Drei Firmen (in Mio.). Was für eine Situation steckt dahinter?</p>${tab(['Firma', '>Geschäft', '>Investition', '>Finanzierung'], [['A', 40, -15, -20], ['B', -12, -30, 50], ['C', -18, 25, -5]])}`,
      liste('<b>A ist reif und gesund.</b> Das Geschäft bezahlt Investitionen, Schuldenabbau und Dividenden. FCF +25.', '<b>B ist im Aufbau</b>, zum Beispiel ein Start-up. Verbrennt Geld und investiert, Kapitalgeber zahlen. Riskant, wenn der operative Cashflow nicht bald positiv wird.', '<b>C ist in Not.</b> Das Tagesgeschäft kostet Geld, und sie verkauft Anlagen, um zu überleben. Der positive FCF von +7 täuscht.')),
    a('Rückstellung und Buchgewinn', `<p>Gewinn 30 (darin: Buchgewinn 6 aus einem Liegenschaftsverkauf für 50, Bildung einer Prozessrückstellung 9, Abschreibungen 14). Keine weiteren Veränderungen. Operativer Cashflow? Investitions-Cashflow, wenn sonst nichts gekauft wurde?</p>`,
      `<p>30 – 6 + 9 + 14 = <b>47</b>. Investition: <b>+50</b>, der volle Verkaufspreis.</p>`, { felder: [['Op. Cashflow', 47], ['Investition', 50]] }),
  ] },

{ id: 'plan', titel: 'Plan-Geldflussrechnung', kurz: 'Geldfluss planen', info: 'Finanzlücken früh erkennen',
  lead: 'Bisher haben wir zurückgeschaut. Jetzt schauen wir nach vorn: Reicht das Geld im nächsten Jahr?',
  ziele: ['eine einfache Plan-Geldflussrechnung aufstellen', 'eine Finanzierungslücke berechnen', 'Massnahmen vorschlagen'],
  theorie: `
<h2>Wozu planen?</h2>
<p>Wer erst im März merkt, dass im April die Löhne nicht bezahlt werden können, bekommt keinen günstigen Kredit mehr. Wer es im Dezember weiss, schon eher. Banken verlangen darum oft eine Plan-Geldflussrechnung.</p>
<h2>Aufbau</h2>
<p>Gleiche drei Bereiche, dazu Anfangsbestand und eine <b>Mindestliquidität</b>, die man als Sicherheit immer behalten will.</p>
${tab(['Plan (in 1’000)', '>Q1', '>Q2', '>Q3', '>Q4'], [['Operativer Cashflow', -20, 10, 45, 60], ['Investitionen', -50, -10, 0, -5], { k: 'sub', r: ['Free Cashflow', -70, 0, 45, 55] }, ['Anfangsbestand', 40, -30, -30, 15], { k: 'sum', r: ['Endbestand ohne Kredit', -30, -30, 15, 70] }])}
<p>Übers ganze Jahr sieht alles gut aus: Der Free Cashflow ist +30. Trotzdem fehlt in Q1 und Q2 Geld. Will die Firma immer mindestens 10 haben, braucht sie in Q1 einen Kredit von <b>40</b>.</p>
${formel('Kreditbedarf = Mindestliquidität – tiefster Bestand ohne Kredit')}
${fig(plot({ h: 270, x: [0, 4], y: [-40, 80], xt: [0, 1, 2, 3, 4], yt: [-40, 0, 40, 80], xl: 'Ende Quartal', yl: 'Flüssige Mittel in 1’000', label: 'Verlauf der flüssigen Mittel ohne und mit Kredit', mal: (X, Y) => weg([40, -30, -30, 15, 70].map((v, i) => [X(i), Y(v)]), 'red') + weg([[X(0), Y(40)], [X(1), Y(10)], [X(2), Y(10)], [X(3), Y(55)], [X(4), Y(70)]], 'gr') + tx(X(1.5), Y(-22), 'ohne Kredit', { a: 'middle', c: 'red', w: 700 }) + tx(X(1.5), Y(18), 'mit Kredit', { a: 'middle', c: 'gr', w: 700 }) }), 'Mit Kredit von 40 in Q1, zurückbezahlt in Q4. Ohne Zinsen gerechnet.')}
<h2>Vom Umsatz zur Zahlung</h2>
<p>Kunden zahlen oft verspätet. Zahlen 60 % sofort und 40 % im Folgemonat, dann ist der Geldeingang im Februar: 60 % des Februar-Umsatzes + 40 % des Januar-Umsatzes.</p>
<h2>Was tun bei einer Lücke?</h2>
<ul><li><b>Betrieb:</b> Kunden schneller zahlen lassen (Skonto, Anzahlungen, Mahnen), Lager abbauen, längere Zahlungsfristen bei Lieferanten aushandeln.</li><li><b>Investition:</b> verschieben, leasen statt kaufen, nicht benötigte Anlagen verkaufen.</li><li><b>Finanzierung:</b> Kontokorrentkredit, Darlehen, neues Eigenkapital, weniger Dividende.</li></ul>
${merke('Goldene Regel', '<p>Kurzfristige Lücken deckt man mit kurzfristigen Krediten. Eine Maschine, die 10 Jahre läuft, finanziert man langfristig.</p>')}
<h2>Wie viel Schulden verträgt eine Firma?</h2>
<p>Man überlegt, wie viel Geld jedes Jahr sicher für Rückzahlungen frei ist, und wie viele Jahre die Bank Zeit gibt. Beispiel: Operativer Cashflow 120, nötige Ersatzinvestitionen 40, Dividende 20. Frei sind 60. Bei 5 Jahren Rückzahlungsfrist verträgt die Firma etwa 300 verzinsliche Schulden.</p>`,
  aufgaben: [
    a('Kunden zahlen verspätet', `<p>Umsätze: Dezember 80, Januar 100, Februar 150, März 120. 60 % werden sofort bezahlt, 40 % im Folgemonat. Geldeingänge im Januar, Februar und März? Forderungen Ende März?</p>`,
      `<p>Januar: 60 + 32 = <b>92</b>. Februar: 90 + 40 = <b>130</b>. März: 72 + 60 = <b>132</b>. Ende März offen: 40 % × 120 = <b>48</b>.</p>`, { felder: [['Januar', 92], ['Februar', 130], ['März', 132], ['Forderungen', 48]] }),
    a('Kreditbedarf', `<p>Anfangsbestand 25. Geplante Free Cashflows: Q1 –15, Q2 –40, Q3 +20, Q4 +50. Mindestliquidität 15. Wie gross ist der Kreditbedarf, und wann lässt er sich vollständig zurückzahlen?</p>`,
      `<p>Bestände ohne Kredit: 10, –30, –10, 40. Tiefster Punkt: –30 in Q2. Bedarf: 15 – (–30) = <b>45</b>.</p><p>Schon in Q1 fehlen 5 zur Mindestliquidität, in Q2 weitere 40. Ende Q4: 40 vorhanden ohne Kredit. Nach vollständiger Rückzahlung blieben 40, das liegt über 15. Also Rückzahlung in <b>Q4</b>.</p>`, { stufe: 'wichtig', felder: [['Kreditbedarf', 45]] }),
    a('Plan fürs ganze Jahr', `<p>Planzahlen: Gewinn 60, Abschreibungen 35, Forderungen +18, Vorräte +10, VLL +8. Investitionen 140, Dividende 20, Rückzahlung Darlehen 15. Flüssige Mittel Anfang 50, Mindestbestand 30. Wie viel neues Darlehen braucht es?</p>`,
      `<p>Operativ: 60 + 35 – 18 – 10 + 8 = <b>75</b>. Investition –140. Finanzierung vor Neugeld: –35. Summe: –100. Bestand: 50 – 100 = –50. Nötig: 30 + 50 = <b>80</b>.</p><p>Weil eine Investition die Ursache ist, passt ein langfristiges Darlehen oder Eigenkapital.</p>`, { stufe: 'Prüfungstyp', felder: [['Op. Cashflow', 75], ['Neues Darlehen', 80]] }),
    a('Massnahmen', `<p>Einem Weinhändler fehlen jeden Herbst 60’000, weil er vor Weihnachten das Lager füllt. Nenne drei passende Massnahmen und eine unpassende.</p>`,
      `<p><b>Passend:</b> saisonaler Kontokorrentkredit, längere Zahlungsfristen bei den Winzern, Vorbestellungen mit Anzahlung, Lieferung in Etappen.</p><p><b>Unpassend:</b> ein festes Darlehen über 10 Jahre. Die Lücke dauert nur ein paar Monate, man würde das ganze Jahr Zinsen zahlen. Ebenso unpassend: Regale oder den Lieferwagen verkaufen, die man für das Geschäft braucht.</p>`),
  ] },

{ id: 'bilanzkennzahlen', titel: 'Bilanzkennzahlen: Ist die Firma stabil?', kurz: 'Bilanzkennzahlen', info: 'Liquidität, Finanzierung und Anlagedeckung',
  lead: 'Eine Bilanz mit 40 Zahlen sagt wenig. Setzt man sie ins Verhältnis, sieht man in Minuten, ob eine Firma stabil ist.',
  ziele: ['Liquiditätsgrade, Finanzierungsgrade und Anlagedeckungsgrade rechnen', 'Werte mit Richtgrössen beurteilen', 'aus Kennzahlen zurück auf die Bilanz schliessen'],
  theorie: `
<h2>Das magische Dreieck</h2>
<p>Jede Firma jongliert drei Ziele, die sich gegenseitig stören: <b>Liquidität</b> (zahlungsfähig sein), <b>Sicherheit</b> (stabil finanziert sein) und <b>Rentabilität</b> (Gewinn machen). Viel Geld auf dem Konto ist liquide, bringt aber keinen Gewinn. Viele Schulden können die Rendite heben, senken aber die Sicherheit.</p>
${bilanz('Berghof AG (in 1’000)', ['Umlaufvermögen 200', ['Flüssige Mittel', 30], ['Forderungen', 90], ['Vorräte', 80], 'Anlagevermögen', ['Anlagen', 300], ['Total', 500, 't']], [['Kurzfristiges FK', 100], ['Langfristiges FK', 200], ['Eigenkapital', 200], ['Total', 500, 't']])}
<h2>1. Liquidität: Können wir die nächsten Rechnungen zahlen?</h2>
${tab(['Kennzahl', 'Formel', '>Berghof', 'Richtwert'], [['Liquiditätsgrad 1', 'Flüssige Mittel / kurzfr. FK', '30 %', 'kaum aussagekräftig'], ['Liquiditätsgrad 2', '(Flüssige Mittel + Forderungen) / kurzfr. FK', '120 %', 'etwa 100 %'], ['Liquiditätsgrad 3', 'Umlaufvermögen / kurzfr. FK', '200 %', 'etwa 150 %']])}
<p>Grad 2 ist der wichtigste: Reicht das Geld plus das, was Kunden bald zahlen, für die kurzfristigen Schulden? Vorräte lässt man weg, weil man sie zuerst verkaufen müsste.</p>
<h2>2. Finanzierung: Wie viel gehört uns?</h2>
${tab(['Kennzahl', 'Formel', '>Berghof'], [['Eigenfinanzierungsgrad', 'EK / Gesamtkapital', '40 %'], ['Fremdfinanzierungsgrad', 'FK / Gesamtkapital', '60 %'], ['Finanzierungsverhältnis', 'FK / EK', '150 %'], ['Selbstfinanzierungsgrad', 'Gewinnreserven / EK', '–'], ['Gearing', '(Finanzschulden – flüssige Mittel) / EK', '–']])}
<p>Eigenkapital ist das Polster für Verluste. Je dicker, desto sicherer schläft die Bank. Ein Wert um 30 bis 50 % gilt oft als solid, hängt aber stark von der Branche ab. Der Selbstfinanzierungsgrad zeigt, wie viel Eigenkapital aus zurückbehaltenen Gewinnen stammt. Ein junges Unternehmen hat naturgemäss einen tiefen Wert.</p>
<h2>3. Anlagedeckung: Passt die Finanzierung zur Nutzungsdauer?</h2>
<p>Die <b>goldene Bilanzregel</b>: Was lange bleibt, soll mit Kapital finanziert sein, das lange bleibt.</p>
${fig(svg(215, tx(125, 16, 'Aktiven', { a: 'middle', c: 'mut' }) + tx(355, 16, 'Passiven', { a: 'middle', c: 'mut' }) + kasten(30, 26, 190, 70, 'soft', ['Umlaufvermögen 200'], { rx: 0 }) + kasten(30, 98, 190, 108, 'bluebg', ['Anlagevermögen 300'], { rx: 0 }) + kasten(260, 26, 190, 34, 'soft', ['kurzfr. FK 100'], { rx: 0 }) + kasten(260, 62, 190, 71, 'orbg', ['langfr. FK 200'], { rx: 0 }) + kasten(260, 135, 190, 71, 'orbg', ['EK 200'], { rx: 0 }) + linie(220, 98, 260, 62, 'gr', 'stroke-dasharray="5 4"') + linie(220, 206, 260, 206, 'gr', 'stroke-dasharray="5 4"'), 'Langfristiges Kapital von 400 deckt Anlagevermögen von 300'), 'Langfristiges Kapital 400 deckt Anlagen von 300: Anlagedeckungsgrad 2 = 133 %.')}
${tab(['Kennzahl', 'Formel', '>Berghof', 'Richtwert'], [['Anlagedeckungsgrad 1', 'EK / AV', '66.7 %', ''], ['Anlagedeckungsgrad 2', '(EK + langfr. FK) / AV', '133.3 %', 'mindestens 100 %'], ['Intensität AV', 'AV / Gesamtvermögen', '60 %', 'branchenabhängig'], ['Anlageabnutzungsgrad', 'Wertberichtigung / Anschaffungswert', '–', 'hoch = alte Anlagen']])}
<p>Der Anlagedeckungsgrad 3 zählt im Nenner noch das langfristig gebundene Umlaufvermögen dazu, zum Beispiel ein Mindestlager. Eine hohe Anlageintensität bedeutet hohe Fixkosten (Abschreibungen, Zinsen) und wenig Flexibilität.</p>
${merke('Gut zu wissen', '<p>Liegt Liquiditätsgrad 3 über 100 %, dann auch Anlagedeckungsgrad 2. Denn wenn das UV grösser ist als das kurzfristige FK, muss das langfristige Kapital grösser sein als das AV.</p>')}
<h2>Rückwärts rechnen</h2>
<p>Beliebte Knobelaufgabe: Kennzahlen gegeben, Bilanz gesucht. Trick: Fang bei der Kennzahl an, bei der ein <b>Frankenbetrag</b> bekannt ist. Ist der Betrag der Vorräte bekannt, hilft die Differenz: Liquiditätsgrad 3 minus Liquiditätsgrad 2 = Vorräte / kurzfristiges FK.</p>
${falle('<p>Zahlen nennen reicht nicht. Eine Beurteilung sagt: Wert, Vergleich (Richtwert, Branche, Vorjahr), Folgerung. «LG2 80 %, unter dem Richtwert von 100 %. Die Firma könnte Mühe haben, die kurzfristigen Schulden pünktlich zu zahlen.»</p>')}`,
  aufgaben: [
    a('Kennzahlen rechnen', `<p>Flüssige Mittel 12, Forderungen 48, Vorräte 90, AV 250. Kurzfristiges FK 80, langfristiges FK 170, EK 150. Berechne LG2, LG3, Eigenfinanzierungsgrad und ADG2 in Prozent. Beurteile kurz.</p>`,
      `<p>LG2: 60 / 80 = <b>75 %</b>. LG3: 150 / 80 = <b>187.5 %</b>. EFG: 150 / 400 = <b>37.5 %</b>. ADG2: 320 / 250 = <b>128 %</b>.</p><p><b>Beurteilung:</b> Langfristig ist die Firma solid finanziert, die goldene Bilanzregel ist erfüllt. Kurzfristig ist sie knapp: LG2 liegt unter 100 %, LG3 aber hoch. Es steckt also sehr viel Geld im Lager. Ansatzpunkt: Lager abbauen.</p>`, { felder: [['LG2 %', 75, 0.1], ['LG3 %', 187.5, 0.1], ['EFG %', 37.5, 0.1], ['ADG2 %', 128, 0.1]] }),
    a('Bilanz aus Kennzahlen', `<p>LG2 110 %, LG3 180 %, Intensität des AV 55 %, Eigenfinanzierungsgrad 35 %, Vorräte 140. Berechne Gesamtvermögen, Eigenkapital und ADG2.</p>`,
      `${liste('LG3 – LG2 = 70 % = Vorräte / kurzfr. FK. Kurzfr. FK = 140 / 0.7 = <b>200</b>.', 'UV = 180 % × 200 = <b>360</b>.', 'UV ist 45 % vom Total (100 – 55). Total = 360 / 0.45 = <b>800</b>. AV = 440.', 'EK = 35 % × 800 = <b>280</b>. Langfr. FK = 800 – 200 – 280 = 320.', 'ADG2 = (280 + 320) / 440 = <b>136.4 %</b>.')}`, { stufe: 'Prüfungstyp', felder: [['Gesamtvermögen', 800], ['Eigenkapital', 280], ['ADG2 %', 136.4, 0.2]] }),
    a('Richtig oder falsch? Begründe.', liste('Eigen- und Fremdfinanzierungsgrad ergeben zusammen immer 100 %.', 'Liegt Liquiditätsgrad 3 über 100 %, ist auch Anlagedeckungsgrad 1 über 100 %.', 'Ein sehr hoher Liquiditätsgrad 1 ist immer ein gutes Zeichen.', 'Ein tiefer Selbstfinanzierungsgrad beweist schlechte Ertragskraft.', 'Bezahlt eine Firma Lieferantenschulden per Bank, bleibt LG2 immer gleich.'),
      liste('<b>Richtig.</b> Zusammen sind sie das ganze Kapital.', '<b>Falsch.</b> Es gilt für ADG <b>2</b>. ADG 1 lässt das langfristige FK weg.', '<b>Falsch.</b> Zu viel Geld auf dem Konto bringt kaum Ertrag und drückt die Rentabilität.', '<b>Falsch.</b> Die Firma kann jung sein oder viel ausschütten.', '<b>Falsch.</b> Zähler und Nenner sinken um denselben Betrag. War LG2 unter 100 %, sinkt er. War er darüber, steigt er. Beispiel: 80/100 = 80 %, nach Zahlung von 20: 60/80 = 75 %.'), { stufe: 'Prüfungstyp' }),
    a('Wirkung von Entscheiden', `<p>Wie verändert sich der Eigenfinanzierungsgrad (steigt, sinkt, gleich)?</p>${liste('Darlehen zurückzahlen', 'Ware auf Kredit einkaufen', 'Kapitalerhöhung bar', 'Dividende auszahlen')}`,
      liste('<b>Steigt.</b> EK gleich, Gesamtkapital kleiner.', '<b>Sinkt.</b> Gesamtkapital grösser, EK gleich.', '<b>Steigt.</b>', '<b>Sinkt.</b> EK wird kleiner.')),
  ] },

{ id: 'rendite', titel: 'Rentabilität und Leverage', info: 'Lohnt sich das Kapital? Und was bewirken Schulden?',
  lead: '100’000 Gewinn klingt gut. Mit 500’000 Kapital ist es hervorragend, mit 50 Millionen miserabel. Rentabilität setzt Gewinn und Kapital ins Verhältnis.',
  ziele: ['Eigen- und Gesamtkapitalrendite berechnen', 'die Rendite nach Du Pont zerlegen', 'den Leverage-Effekt erklären und rechnen'],
  theorie: `
<h2>Zwei Renditen, zwei Fragen</h2>
${formel('Eigenkapitalrendite = Gewinn / Ø Eigenkapital<br>Gesamtkapitalrendite = EBIT / Ø Gesamtkapital')}
<ul><li><b>Eigenkapitalrendite (ROE):</b> Was bringt den Eigentümern ihr Einsatz?</li><li><b>Gesamtkapitalrendite (ROI):</b> Wie gut arbeitet die Firma mit dem ganzen Kapital, egal von wem es kommt? Darum nimmt man EBIT, also den Gewinn <b>vor</b> Zinsen.</li></ul>
<p>Ø heisst Durchschnitt: (Anfang + Ende) / 2. Der Gewinn entsteht übers ganze Jahr, also vergleicht man ihn mit dem durchschnittlichen Kapital. Sind in der Aufgabe nur Schlusswerte gegeben, nimm diese.</p>
<h2>Margen: Was bleibt vom Umsatz?</h2>
${tab(['Kennzahl', 'Formel'], [['Bruttogewinnquote (Handelsmarge)', 'Bruttogewinn / Umsatz'], ['Bruttogewinnsatz (Zuschlag)', 'Bruttogewinn / Warenaufwand'], ['EBITDA-Marge', 'EBITDA / Umsatz'], ['EBIT-Marge', 'EBIT / Umsatz'], ['Umsatzrentabilität', 'Reingewinn / Umsatz']])}
${falle('<p>Quote und Satz verwechseln. Einkauf 60, Verkauf 100: Die <b>Quote</b> ist 40 / 100 = 40 %, der <b>Satz</b> ist 40 / 60 = 66.7 %.</p>')}
<h2>Du Pont: Woher kommt die Rendite?</h2>
${formel('Gesamtkapitalrendite = EBIT-Marge × Kapitalumschlag<br>EBIT / GK = (EBIT / Umsatz) × (Umsatz / GK)')}
<p>Eine Firma kann viel pro Verkauf verdienen (Uhrenboutique) oder wenig pro Verkauf, dafür sehr oft verkaufen (Discounter). Beides kann zur gleichen Rendite führen.</p>
${tab(['', '>EBIT-Marge', '>Kapitalumschlag', '>Gesamtkapitalrendite'], [['Uhrenboutique', '20 %', '0.5', '10 %'], ['Discounter', '2.5 %', '4.0', '10 %']])}
<h2>Der Leverage-Effekt</h2>
<p>Leverage heisst Hebel. Angenommen, die Firma verdient 8 % auf jedem Franken, und die Bank verlangt nur 5 % Zins. Dann bleiben auf jedem geliehenen Franken 3 % Extragewinn für die Eigentümer. Mehr Schulden bedeuten mehr Eigenkapitalrendite.</p>
${formel('R<sub>EK</sub> = R<sub>GK</sub> + FK / EK × (R<sub>GK</sub> – Zinssatz)')}
<p>Aber der Hebel wirkt <b>in beide Richtungen</b>. Verdient die Firma nur 3 %, zahlt aber 5 % Zins, verlieren die Eigentümer auf jedem geliehenen Franken.</p>
${live('lev', [['fk', 'Fremdkapital in %', 0, 90, 5, 50], ['gk', 'Gesamtkapitalrendite in %', 0, 15, 1, 8], ['i', 'Zinssatz in %', 0, 10, 1, 5]])}
<p>Probiere aus: Setze die Gesamtkapitalrendite auf 3 % und erhöhe die Schulden. Genau das passiert in einer Krise. (Steuern sind hier weggelassen.)</p>
${pruef('<p>Typische Aufgabe: Die Preise sinken um 3 %, was passiert mit der Eigenkapitalrendite? Rechne neu: Umsatz sinkt, Kosten bleiben, EBIT fällt stark, Zinsen bleiben. So siehst du, wie empfindlich eine verschuldete Firma ist.</p>')}`,
  init: m => liveInit(m, 'lev', w => { const ek = 1000 - w.fk * 10, fk = w.fk * 10, eb = w.gk * 10, zi = fk * w.i / 100, r = (eb - zi) / ek * 100;
    const P = p => w.gk + p / (100 - p) * (w.gk - w.i), pts = Array.from({ length: 19 }, (_, k) => k * 5), v = pts.map(P), lo = Math.min(-10, Math.floor(Math.max(-60, Math.min(...v)) / 10) * 10), hi = Math.max(20, Math.ceil(Math.min(60, Math.max(...v)) / 10) * 10), c = r >= w.gk ? 'gr' : 'red';
    return plot({ h: 280, x: [0, 90], y: [lo, hi], xt: [0, 30, 60, 90], yt: [...new Set([lo, 0, hi / 2, hi])], xl: 'Fremdkapital in % des Gesamtkapitals', yl: 'Eigenkapitalrendite in %', label: 'Eigenkapitalrendite je nach Verschuldung', mal: (X, Y) => weg(pts.filter(p => P(p) >= lo && P(p) <= hi).map(p => [X(p), Y(P(p))]), c) + (r >= lo && r <= hi ? punkt(X(w.fk), Y(r), c) : '') }) +
      `<p>Kapital 1’000, davon FK ${z(fk)}. EBIT ${rd(eb)} – Zins ${rd(zi, 1)} = Gewinn ${rd(eb - zi, 1)}. Geteilt durch EK ${z(ek)}: <b>Eigenkapitalrendite ${rd(r, 1)} %</b></p>`; }),
  aufgaben: [
    a('Renditen berechnen', `<p>Gewinn 45, Steuern 9, Zinsaufwand 16. Eigenkapital Anfang 280, Ende 320. Gesamtkapital Anfang 660, Ende 740. Umsatz 1’400. Berechne ROE, ROI, EBIT-Marge und Kapitalumschlag.</p>`,
      `<p>EBIT: 45 + 9 + 16 = 70. Ø EK 300, Ø GK 700.</p><p>ROE: 45 / 300 = <b>15 %</b>. ROI: 70 / 700 = <b>10 %</b>. EBIT-Marge: 70 / 1’400 = <b>5 %</b>. Umschlag: 1’400 / 700 = <b>2.0</b>. Kontrolle: 5 % × 2 = 10 %.</p>`, { felder: [['ROE %', 15, 0.05], ['ROI %', 10, 0.05], ['EBIT-Marge %', 5, 0.05], ['Umschlag', 2, 0.01]] }),
    a('Puzzle mit vielen Kennzahlen', `<p>AV 600, Intensität des AV 60 %, Fremdfinanzierungsgrad 50 %, LG1 20 %, LG3 160 %, Gewinn 40, Steuern 8, Zinsen 12, EBIT-Marge 4 %, Warenaufwand 900. Gesucht: Eigenkapital, kurzfristiges FK, flüssige Mittel, Umsatz, Bruttogewinnquote, Eigenkapitalrendite.</p>`,
      `${liste('Gesamtvermögen: 600 / 0.6 = 1’000. EK = 50 % = <b>500</b>.', 'UV = 400. Kurzfr. FK = 400 / 1.6 = <b>250</b>.', 'Flüssige Mittel = 20 % × 250 = <b>50</b>.', 'EBIT = 40 + 8 + 12 = 60. Umsatz = 60 / 0.04 = <b>1’500</b>.', 'Bruttogewinn = 600. Quote = 600 / 1’500 = <b>40 %</b>.', 'Eigenkapitalrendite = 40 / 500 = <b>8 %</b>.')}`, { stufe: 'Prüfungstyp', felder: [['Eigenkapital', 500], ['Kurzfr. FK', 250], ['Flüssige Mittel', 50], ['Umsatz', 1500], ['BG-Quote %', 40, 0.1], ['ROE %', 8, 0.1]] }),
    a('Leverage rechnen', `<p>Gesamtkapital 2’000, EBIT 180, Zinssatz 4 %. Vergleiche die Eigenkapitalrendite bei FK 500 und FK 1’500 (ohne Steuern). Was passiert, wenn das EBIT auf 50 fällt?</p>`,
      `${tab(['', '>FK 500', '>FK 1’500'], [['EBIT 180 minus Zins', '180 – 20 = 160', '180 – 60 = 120'], ['Eigenkapitalrendite', '160 / 1’500 = 10.7 %', '120 / 500 = 24.0 %'], ['EBIT 50 minus Zins', '50 – 20 = 30', '50 – 60 = –10'], ['Eigenkapitalrendite', '30 / 1’500 = 2.0 %', '–10 / 500 = –2.0 %']])}<p>Bei 9 % Gesamtkapitalrendite hilft der Hebel, weil 9 % über dem Zins von 4 % liegt. Bei 2.5 % schadet er.</p>`, { stufe: 'wichtig', felder: [['ROE % bei FK 500', 10.7, 0.1], ['ROE % bei FK 1’500', 24, 0.1]] }),
    a('Preissenkung um 3 %', `<p>Umsatz 1’000, Kosten vor Zinsen 940, Zinsen 15, EK 150, GK 500. Der Markt drückt die Preise um 3 %, Mengen und Kosten bleiben gleich. Eigenkapitalrendite vorher und nachher (ohne Steuern)?</p>`,
      `<p>Vorher: EBIT 60, Gewinn 45, ROE <b>30 %</b>. Nachher: Umsatz 970, EBIT 30, Gewinn 15, ROE <b>10 %</b>.</p><p>3 % weniger Preis halbiert das EBIT und drittelt die Eigenkapitalrendite. Der Zins bleibt, egal wie es läuft.</p>`, { felder: [['Vorher %', 30, 0.1], ['Nachher %', 10, 0.1]] }),
    a('Dividende und Rendite', `<p>Eine Firma schüttet eine Zusatzdividende aus Reserven aus. Steigt oder sinkt die Eigenkapitalrendite, wenn der Gewinn gleich bleibt? Ist das gut?</p>`,
      `<p>Das Eigenkapital wird kleiner, also <b>steigt</b> die Eigenkapitalrendite. Besser arbeitet die Firma deswegen nicht. Der Eigenfinanzierungsgrad und die Liquidität sinken, das Risiko nimmt zu. Darum nie eine Kennzahl allein beurteilen.</p>`),
  ] },

{ id: 'cashkennzahlen', titel: 'Fristen, Cashflow und Börse', kurz: 'Weitere Kennzahlen', info: 'Zahlungsfristen, Schuldenlast, Covenants und Aktienkennzahlen',
  lead: 'Die letzten drei Kennzahlengruppen: Wie schnell dreht sich das Geld, wie gut trägt der Cashflow die Schulden, und ist die Aktie teuer?',
  ziele: ['Debitoren-, Kreditoren- und Lagerfristen berechnen', 'Verschuldungsfaktor und Zinsdeckung beurteilen', 'P/E, EV/EBITDA und Co. erklären'],
  theorie: `
<h2>1. Wie schnell dreht sich das Geld?</h2>
${tab(['', 'Umschlag', 'Frist in Tagen'], [['Kunden', 'Kreditverkäufe / Ø Forderungen LL', '360 / Umschlag'], ['Lager', 'Warenaufwand / Ø Warenlager', '360 / Umschlag'], ['Lieferanten', 'Krediteinkäufe / Ø Verbindl. LL', '360 / Umschlag']])}
${bsp('Beispiel', '<p>Kreditverkäufe 720, Ø Forderungen 80: Umschlag 9, Frist <b>40 Tage</b>. Warenaufwand 480, Ø Lager 60: Umschlag 8, Lagerdauer <b>45 Tage</b>. Einkäufe 480, Ø VLL 48: Umschlag 10, Frist <b>36 Tage</b>.</p>')}
${fig(svg(150, kasten(10, 20, 190, 36, 'bluebg', ['Lager 45 Tage'], { rx: 0 }) + kasten(202, 20, 168, 36, 'grbg', ['Kunde 40 Tage'], { rx: 0 }) + kasten(10, 62, 152, 36, 'orbg', ['Lieferant 36 Tage'], { rx: 0 }) + linie(162, 112, 370, 112, 'red') + linie(162, 104, 162, 120, 'red') + linie(370, 104, 370, 120, 'red') + tx(266, 138, '49 Tage selbst finanzieren', { a: 'middle', w: 700, c: 'red' }), 'Zeitstrahl: Lagerdauer plus Kundenfrist minus Lieferantenfrist ergibt 49 Tage'), 'Vom Einkauf bis zum Geldeingang vergehen 85 Tage. Der Lieferant wartet 36 davon, den Rest überbrückt die Firma selbst.')}
<p>Steht auf den Rechnungen «30 Tage netto» und die Kunden zahlen nach 50 Tagen, ist das Mahnwesen schlecht. Achte in Aufgaben darauf, welcher Teil des Umsatzes <b>auf Kredit</b> verkauft wird. Barverkäufe zählen nicht.</p>
<h2>2. Trägt der Cashflow die Schulden?</h2>
${formel('Effektivverschuldung = Fremdkapital – flüssige Mittel – Forderungen<br>Verschuldungsfaktor = Effektivverschuldung / operativer Cashflow')}
<p>Der <b>Verschuldungsfaktor</b> sagt, wie viele Jahre es dauern würde, alle Schulden aus dem operativen Cashflow zurückzuzahlen. 1 bis 3 ist sehr gut, 4 bis 5 genügend, über 5 kritisch. Manche Banken rechnen strenger mit dem nachhaltigen Free Cashflow. Dann sind höhere Werte normal.</p>
${tab(['Kennzahl', 'Formel', 'Sagt aus'], [['Zinsdeckungsfaktor', 'Op. Cashflow vor Zinsen / Zinsausgaben', 'Wie oft könnte man die Zinsen bezahlen?'], ['Zinsdeckungskoeffizient', 'EBIT / Zinsausgaben', 'dasselbe, vom Gewinn her'], ['Cashflow-Marge', 'Op. Cashflow / Umsatz', 'Geld pro Umsatzfranken'], ['Cashflow-Investitionsverhältnis', 'Op. Cashflow / Nettoinvestitionen', 'ab 100 % zahlt das Geschäft die Investitionen selbst'], ['Reinvestment-Faktor', 'Nettoinvestitionen / op. Cashflow', 'Kehrwert davon'], ['Free-Cashflow-Quote', 'FCF / op. Cashflow', 'Was bleibt nach Investitionen?'], ['Wachstumsquote', 'Bruttoinvestitionen / Abschreibungen', 'über 100 % = Firma wächst'], ['Cash Burn Rate', 'Flüssige Mittel / negativer op. Cashflow', 'So lange reicht das Geld noch']])}
<p><b>Financial Covenants</b> sind Kennzahlen, die eine Bank im Kreditvertrag festschreibt, etwa «Eigenfinanzierungsgrad mindestens 35 %». Wird eine verletzt (Default), kann die Bank den Kredit kündigen, mehr Zins oder zusätzliche Sicherheiten verlangen.</p>
<h2>3. Börse: Ist die Aktie teuer?</h2>
${tab(['Kennzahl', 'Formel', 'Beispiel'], [['Börsenkapitalisierung', 'Anzahl Aktien × Kurs', '2 Mio. × 84 = 168 Mio.'], ['Gewinn je Aktie (EPS)', 'Gewinn / Anzahl Aktien', '12 Mio. / 2 Mio. = 6.00'], ['Kurs-Gewinn-Verhältnis (P/E)', 'Kurs / EPS', '84 / 6 = 14'], ['PEG', 'P/E / Gewinnwachstum in %', '14 / 7 = 2.0'], ['Gewinnrendite', 'EPS / Kurs', '7.1 %'], ['Dividendenrendite', 'Dividende / Kurs', '2.10 / 84 = 2.5 %'], ['Ausschüttungsquote (Payout)', 'Dividende / EPS', '2.10 / 6 = 35 %'], ['Buchwert je Aktie', 'EK / Anzahl Aktien', '96 Mio. / 2 Mio. = 48'], ['Price Book Ratio', 'Kurs / Buchwert je Aktie', '84 / 48 = 1.75'], ['Enterprise Value (EV)', 'Börsenkap. + Finanzschulden – flüssige Mittel', '168 + 40 – 16 = 192 Mio.'], ['EV / EBITDA', 'EV / EBITDA', '192 / 24 = 8.0']])}
<p>P/E 14 heisst: Man zahlt den 14-fachen Jahresgewinn. Eine hohe Zahl bedeutet entweder «teuer» oder «die Anleger erwarten starkes Wachstum». Price Book Ratio über 1 zeigt, dass die Börse mehr sieht als die Bilanz, etwa stille Reserven, Marke oder Know-how.</p>
<p>Die <b>Gesamtertragsrendite</b> zählt Dividende und Kursveränderung zusammen: (Dividende ± Kursdifferenz) / Kurs.</p>
<h2>Grenzen der Analyse</h2>
<p>Bilanzen sind Momentaufnahmen und schauen zurück. Stille Reserven verzerren. Branchen sind verschieden. Qualität von Leuten, Produkten und Führung sieht man nicht. Kennzahlen stellen gute Fragen, sie geben selten allein die Antwort.</p>
${pruef('<p>Die Formelsammlung mit all diesen Formeln bekommst du an der Prüfung. Auswendig lernen musst du sie nicht. Üben musst du, die richtigen Zahlen zu finden und das Ergebnis in zwei Sätzen zu beurteilen.</p>')}`,
  aufgaben: [
    a('Fristen', `<p>Umsatz 1’200, davon 75 % auf Kredit. Ø Forderungen 125. Warenaufwand 700, Lager Anfang 90, Ende 110. VLL Anfang 78, Ende 82. Alle Einkäufe auf Kredit. Berechne die drei Fristen.</p>`,
      `<p><b>Kunden:</b> 900 / 125 = 7.2. 360 / 7.2 = <b>50 Tage</b>.</p><p><b>Lager:</b> Ø 100, Umschlag 7. 360 / 7 = <b>51.4 Tage</b>.</p><p><b>Lieferanten:</b> Einkäufe = 700 + 20 Lagerzunahme = 720. Ø 80, Umschlag 9, <b>40 Tage</b>.</p><p>Häufige Fallen: Barverkäufe nicht abgezogen und bei den Einkäufen die Lagerzunahme vergessen.</p>`, { stufe: 'Prüfungstyp', felder: [['Kunden', 50, 0.1], ['Lager', 51.4, 0.1], ['Lieferanten', 40, 0.1]] }),
    a('Covenants prüfen', `<p>Die Bank verlangt: Eigenfinanzierungsgrad mind. 35 %, LG2 mind. 100 %, Verschuldungsfaktor höchstens 4, Zinsdeckungsfaktor mind. 6.</p><p>Flüssige Mittel 20, Forderungen 60, Vorräte 70, AV 250, EK 150, ADG2 120 %, Umsatz 600, Cashflow-Marge 8 % (Cashflow nach Zinsen), Zinsausgaben 12. Welche werden eingehalten?</p>`,
      `<p>Gesamtkapital 400. Langfristiges Kapital = 120 % × 250 = 300, also kurzfr. FK 100. FK total 250. Cashflow = 48.</p>${tab(['Kennzahl', 'Rechnung', '>Wert', 'Eingehalten?'], [['Eigenfinanzierungsgrad', '150 / 400', '37.5 %', 'ja'], ['LG2', '80 / 100', '80 %', '<b>nein</b>'], ['Verschuldungsfaktor', '(250 – 20 – 60) / 48', '3.5', 'ja'], ['Zinsdeckungsfaktor', '(48 + 12) / 12', '5.0', '<b>nein</b>']])}<p>Zwei Verletzungen: Die Bank darf kündigen, neu verhandeln, den Zins erhöhen oder Sicherheiten verlangen. Beim Zinsdeckungsfaktor muss man die Zinsen zum Cashflow zurückrechnen, weil «vor Zinsen» verlangt ist.</p>`, { stufe: 'Prüfungstyp', felder: [['EFG %', 37.5, 0.1], ['LG2 %', 80, 0.1], ['Verschuldungsfaktor', 3.54, 0.06], ['Zinsdeckungsfaktor', 5, 0.05]] }),
    a('Schuldenlast im Zeitverlauf', `<p>Jahr 1: FK 400, flüssige Mittel 30, Forderungen 90, Cashflow 80. Jahr 3: FK 520, flüssige Mittel 10, Forderungen 130, Cashflow 50. Verschuldungsfaktor? Was ist passiert?</p>`,
      `<p>Jahr 1: 280 / 80 = <b>3.5</b>. Jahr 3: 380 / 50 = <b>7.6</b>.</p><p>Doppelter Effekt: Die Schulden steigen und gleichzeitig sinkt die Kraft, sie zurückzuzahlen. Typisch für eine Krise. Der Faktor reagiert darum früher und stärker als der Eigenfinanzierungsgrad.</p>`, { felder: [['Jahr 1', 3.5, 0.05], ['Jahr 3', 7.6, 0.05]] }),
    a('Aktie beurteilen', `<p>Kurs 150, Gewinn 40 Mio., 5 Mio. Aktien, Dividende 3.20, EK 250 Mio., Finanzschulden 120 Mio., flüssige Mittel 70 Mio., EBITDA 100 Mio. Berechne EPS, P/E, Payout Ratio, Price Book Ratio und EV/EBITDA.</p>`,
      `<p>EPS 40 / 5 = <b>8</b>. P/E 150 / 8 = <b>18.75</b>. Payout 3.20 / 8 = <b>40 %</b>. Buchwert je Aktie 50, P/B <b>3.0</b>. EV = 750 + 120 – 70 = 800, geteilt durch 100 = <b>8.0</b>.</p>`, { felder: [['EPS', 8, 0.01], ['P/E', 18.75, 0.05], ['Payout %', 40, 0.1], ['P/B', 3, 0.01], ['EV/EBITDA', 8, 0.05]] }),
    a('Start-up', `<p>Ein Start-up hat 900’000 auf dem Konto und verliert im operativen Geschäft 600’000 pro Jahr. Wie lange reicht das Geld?</p>`,
      `<p>Cash Burn Rate: 900’000 / 600’000 = 1.5 Jahre, also <b>18 Monate</b>. Neue Investoren muss es deutlich vorher finden.</p>`, { felder: [['Monate', 18, 0.1]] }),
  ] });

const bep = (p, v, f, max, step, o = {}) => plot({ x: [0, max], y: [0, max * p], xt: [0, max / 4, max / 2, max * 3 / 4, max], yt: [0, max * p / 4, max * p / 2, max * p * 3 / 4, max * p], xl: 'Menge in Stück', yl: 'CHF', fy: n => rd(n), fx: n => rd(n), label: 'Break-even-Diagramm', mal: (X, Y) => { const n = f / (p - v), top = max * p, xe = Math.min(max, (top - f) / v); return weg([[X(0), Y(f)], [X(max), Y(f)]], 'mut', 'stroke-dasharray="6 5"') + weg([[X(0), Y(f)], [X(xe), Y(f + v * xe)]], 'red') + weg([[X(0), Y(0)], [X(max), Y(top)]], 'gr') + (p > v && n <= max ? linie(X(n), Y(n * p), X(n), Y(0), 'blue', 'stroke-dasharray="3 4"') + punkt(X(n), Y(n * p), 'blue') : '') + (o.t === false ? '' : tx(X(max * .8) - 8, Y(top * .8) - 4, 'Erlös', { a: 'end', c: 'gr', w: 700 }) + tx(X(max * .02), Y(Math.min(f + v * max * .28, top * .95)) - 8, 'Gesamtkosten', { c: 'red', w: 700 }) + tx(X(max * .98), Y(f) + 17, 'Fixkosten', { a: 'end', c: 'mut' })); } });
teil('4 Kosten und Entscheide',
{ id: 'nutzschwelle', titel: 'Fixe und variable Kosten, Nutzschwelle', kurz: 'Nutzschwelle', info: 'Ab wie vielen Stück verdient man Geld?',
  lead: 'Ab hier rechnen wir für uns selbst, nicht für die Bank. Die wichtigste Frage: Wie viel müssen wir verkaufen, damit es sich lohnt?',
  ziele: ['Kosten in fix und variabel teilen', 'Nutzschwelle nach Menge und Wert berechnen', 'Mindestumsatz für ein Gewinnziel oder eine Umsatzrendite bestimmen'],
  theorie: `
<h2>Zwei Sorten Kosten</h2>
<ul><li><b>Variable Kosten</b> hängen von der Menge ab. Doppelt so viele Kaffees brauchen doppelt so viele Bohnen.</li><li><b>Fixe Kosten</b> bleiben gleich, egal wie viel verkauft wird. Miete, Monatslöhne, Versicherung.</li></ul>
<p>Fixe Kosten sind nur innerhalb eines Bereichs fix. Braucht es eine zweite Maschine, springen sie hoch: <b>sprungfixe Kosten</b>. Variable Kosten können pro Stück auch sinken (degressiv, Mengenrabatt) oder steigen (progressiv, Überstunden).</p>
${falle('<p>Fixkosten und <b>Gemeinkosten</b> sind nicht dasselbe. Fix oder variabel fragt: Hängt es von der Menge ab? Einzel- oder Gemeinkosten fragt: Kann ich es einem Produkt direkt zuordnen? Der Strom einer Maschine kann Gemeinkosten und trotzdem variabel sein.</p>')}
<h2>Der Deckungsbeitrag</h2>
${formel('Deckungsbeitrag (DB) = Nettoerlös – variable Kosten')}
<p>Omars Kaffeewagen: Ein Kaffee kostet 5.00, Bohnen, Milch und Becher 1.50. Jeder Kaffee bringt <b>3.50 Deckungsbeitrag</b>. Diese 3.50 helfen, die Fixkosten zu decken. Sind sie gedeckt, ist jeder weitere Deckungsbeitrag Gewinn.</p>
<h2>Die Nutzschwelle (Break-even)</h2>
${formel('Menge = Fixkosten / DB pro Stück<br>Umsatz = Fixkosten / DB-Marge&nbsp;&nbsp;(DB-Marge = DB / Erlös)')}
<p>Fixkosten 4’200 im Monat: 4’200 / 3.50 = <b>1’200 Kaffees</b>. In Franken: DB-Marge 3.50 / 5 = 70 %, also 4’200 / 0.7 = <b>6’000 Umsatz</b>. Kontrolle: 1’200 × 5 = 6’000.</p>
${live('be', [['p', 'Preis', 3, 8, .5, 5], ['v', 'Variable Kosten je Stück', .5, 3, .25, 1.5], ['f', 'Fixkosten', 1000, 6000, 200, 4200], ['m', 'Verkaufte Menge', 0, 2400, 100, 1600]])}
<p>Links vom Punkt liegt die Kostenlinie über der Erlöslinie: Verlust. Rechts davon: Gewinn. Der senkrechte Abstand zwischen den Linien ist der Erfolg.</p>
<h2>Mit Gewinnziel</h2>
${formel('Menge = (Fixkosten + Zielgewinn) / DB pro Stück')}
<p>Omar möchte 2’800 verdienen: (4’200 + 2’800) / 3.50 = <b>2’000 Kaffees</b>.</p>
<h3>Wenn der Gewinn in Prozent vom Umsatz gegeben ist</h3>
<p>«10 % Umsatzrendite» heisst: Von jedem Umsatzfranken gehen 10 Rappen direkt an den Gewinn. Von 70 Rappen Deckungsbeitrag bleiben also 60 für die Fixkosten.</p>
${formel('Umsatz = Fixkosten / (DB-Marge – Umsatzrendite)')}
<p>4’200 / (0.70 – 0.10) = <b>7’000</b>. Probe: DB 4’900 – 4’200 = 700, das sind genau 10 % von 7’000.</p>
<h3>Preis senken, mehr verkaufen</h3>
<p>Frage: Wir verkaufen 10 % mehr. Wie weit darf der Preis sinken, damit der gesamte DB gleich bleibt? Bei 2’000 Kaffees ist der DB 7’000. Verteilt auf 2’200 Stück sind das 3.18 pro Stück. Neuer Preis: 3.18 + 1.50 = 4.68. Das sind <b>6.4 % weniger</b>.</p>`,
  init: m => liveInit(m, 'be', w => { const db = w.p - w.v, n = w.f / db, e = w.m * db - w.f; return bep(w.p, w.v, w.f, 2400) + `<p>DB pro Stück <b>${db.toFixed(2)}</b>. ${db > 0 ? `Nutzschwelle bei <b>${z(Math.ceil(n - 1e-9))} Stück</b>.` : 'Ohne positiven Deckungsbeitrag gibt es keine Nutzschwelle.'} Bei ${z(w.m)} Stück: <b>${e >= 0 ? 'Gewinn' : 'Verlust'} ${rd(Math.abs(e))}</b>.</p>`; }),
  aufgaben: [
    a('Fix oder variabel?', `<p>Ordne zu (Bäckerei):</p>${liste('Mehl', 'Ladenmiete', 'Monatslohn der Filialleiterin', 'Papiertüten', 'Zusätzliche Verkäuferin, sobald mehr als 500 Kunden pro Tag kommen', 'Kreditkartengebühr 1 % vom Verkauf')}`,
      liste('<b>Variabel</b>', '<b>Fix</b>', '<b>Fix</b>', '<b>Variabel</b>', '<b>Sprungfix</b>', '<b>Variabel</b>, hängt am Umsatz'), { stufe: 'einfach' }),
    a('Alles rund um die Nutzschwelle', `<p>Plan für einen Rucksack: 20’000 Stück, Nettoerlös 800’000, Warenkosten 480’000, Fixkosten 360’000. Der Plan zeigt also 40’000 Verlust. Berechne:</p>${liste('Nutzschwelle in Stück', 'Nutzschwelle in CHF', 'Menge für 60’000 Gewinn', 'Umsatz für eine Umsatzrendite von 10 %', 'Ausgehend von Frage 3: Es werden 20 % mehr verkauft. Um wie viel Prozent darf der Preis sinken, wenn der Gesamt-DB gleich bleibt?')}`,
      `<p>Pro Stück: Preis 40, variabel 24, <b>DB 16</b>, DB-Marge 40 %.</p>${liste('360’000 / 16 = <b>22’500 Stück</b>', '360’000 / 0.4 = <b>900’000</b>', '420’000 / 16 = <b>26’250 Stück</b>', '360’000 / (0.4 – 0.1) = <b>1’200’000</b>. Probe: DB 480’000 – 360’000 = 120’000 = 10 %.', 'Neue Menge 31’500. DB pro Stück: 420’000 / 31’500 = 13.33. Preis: 24 + 13.33 = 37.33. Senkung: 2.67 / 40 = <b>6.67 %</b>.')}`, { stufe: 'Prüfungstyp', felder: [['1. Stück', 22500], ['2. CHF', 900000], ['3. Stück', 26250], ['4. CHF', 1200000], ['5. Prozent', 6.67, 0.05]] }),
    a('Diagramm lesen', `<p>Im Diagramm steht: Fixkosten 120’000, der Erlös beträgt bei 10’000 Stück 500’000, die Gesamtkosten betragen bei 10’000 Stück 420’000.</p>${fig(bep(50, 30, 120000, 10000))}<p>Bestimme Preis, variable Stückkosten, Nutzschwelle in Stück, Erfolg bei einem Umsatz von 200’000 und bei 9’000 Stück.</p>`,
      `<p>Preis 500’000 / 10’000 = <b>50</b>. Variable Kosten (420’000 – 120’000) / 10’000 = <b>30</b>. DB 20.</p><p>Nutzschwelle 120’000 / 20 = <b>6’000 Stück</b> oder 300’000 CHF. Der DB beträgt dort genau 120’000, gleich viel wie die Fixkosten.</p><p>Umsatz 200’000 = 4’000 Stück: DB 80’000, <b>Verlust 40’000</b>. 9’000 Stück: DB 180’000, <b>Gewinn 60’000</b>.</p>`, { stufe: 'Prüfungstyp', felder: [['Nutzschwelle', 6000], ['Erfolg bei 200’000', -40000], ['Erfolg bei 9’000 Stück', 60000]] }),
    a('Miete steigt', `<p>Fixkosten 90’000, Preis 25, variable Kosten 10. Die Fixkosten steigen um 15’000. Wie viele Stück mehr braucht es? Oder um wie viel müsste der Preis bei 6’000 Stück steigen?</p>`,
      `<p>15’000 / 15 = <b>1’000 Stück mehr</b>. (Alte Schwelle 6’000, neue 7’000.) Oder Preis +15’000 / 6’000 = <b>+2.50</b>.</p>`, { felder: [['Mehr Stück', 1000], ['Preiserhöhung', 2.5, 0.01]] }),
  ] },

{ id: 'entscheide', titel: 'Entscheiden mit dem Deckungsbeitrag', kurz: 'DB-Entscheide', info: 'Sortiment, Zusatzauftrag, Engpass, selber machen oder kaufen',
  lead: 'Ein Produkt macht Verlust, also streichen? Nicht so schnell. Mit dem Deckungsbeitrag findest du die richtige Antwort.',
  ziele: ['eine ein- und mehrstufige DB-Rechnung erstellen', 'Sortiments- und Zusatzaufträge beurteilen', 'Engpässe und Make-or-buy berechnen'],
  theorie: `
<h2>Vollkosten gegen Teilkosten</h2>
<p>Bei der <b>Vollkostenrechnung</b> verteilt man auch die Fixkosten auf die Produkte, oft nach einem willkürlichen Schlüssel. Das kann bei Entscheiden in die Irre führen. Die <b>Teilkostenrechnung</b> ordnet nur die variablen Kosten zu und lässt die Fixkosten als Block stehen.</p>
<h2>Entscheid 1: Produkt streichen?</h2>
${tab(['Vollkosten (in 1’000)', '>A', '>B', '>C', '>Total'], [['Nettoerlös', 8000, 5000, 4000, 17000], ['– Variable Kosten', -5000, -3600, -2200, -10800], ['– Fixkosten (verteilt)', -2400, -1500, -1200, -5100], { k: 'sum', r: ['Erfolg', 600, -100, 600, 1100] }])}
<p>B macht 100 Verlust. Streicht man B, sollte der Gewinn auf 1’200 steigen, oder? Rechnen wir mit Teilkosten nach:</p>
${tab(['Teilkosten', '>A', '>B', '>C', '>Total', '>ohne B'], [['Deckungsbeitrag', 3000, 1400, 1800, 6200, 4800], ['– Fixkosten', '', '', '', -5100, -5100], { k: 'sum', r: ['Erfolg', '', '', '', 1100, -300] }])}
<p>Ohne B entsteht ein <b>Verlust von 300</b>. Die Fixkosten von B verschwinden nämlich nicht, sie müssen von A und C getragen werden. B trägt 1’400 an die gemeinsamen Fixkosten bei.</p>
${merke('Regel', '<p>Solange der Deckungsbeitrag positiv ist und keine Fixkosten wegfallen, behält man das Produkt.</p>')}
<h2>Mehrstufig: Manche Fixkosten fallen doch weg</h2>
<p>Hat ein Produkt eine eigene Maschine oder eigene Werbung, gehören diese Fixkosten ihm allein. Man zieht sie in einer eigenen Stufe ab.</p>
${tab(['', '>Produkt X', '>Produkt Y', '>Total'], [['Nettoerlös', 900, 600, 1500], ['– Variable Kosten', -500, -420, -920], { k: 'sub', r: ['DB 1', 400, 180, 580] }, ['– Fixkosten des Produkts', -150, -210, -360], { k: 'sub', r: ['DB 2', 250, -30, 220] }, ['– Fixkosten der Firma', '', '', -140], { k: 'sum', r: ['Erfolg', '', '', 80] }])}
<p>Y hat einen negativen DB 2. Wenn seine 210 Fixkosten wirklich wegfallen, wäre die Firma ohne Y um 30 besser dran.</p>
<h2>Entscheid 2: Zusatzauftrag annehmen?</h2>
<p>Gibt es <b>freie Kapazität</b>, sind die Fixkosten ohnehin bezahlt. Jeder Preis über den variablen Kosten verbessert den Gewinn.</p>
${formel('Kurzfristige Preisuntergrenze = variable Kosten pro Stück<br>(plus Zusatzkosten des Auftrags)<br>Langfristige Preisuntergrenze = volle Selbstkosten')}
<p>Vorsicht: Stammkunden könnten den tieferen Preis auch wollen, und langfristig müssen alle Kosten gedeckt sein.</p>
<h2>Entscheid 3: Engpass</h2>
<p>Reicht die Maschinenzeit nicht für alles, zählt nicht der DB pro Stück, sondern der <b>DB pro Engpasseinheit</b>, zum Beispiel pro Maschinenstunde.</p>
${tab(['', '>X', '>Y'], [['DB pro Stück', 60, 40], ['Maschinenstunden pro Stück', 4, 2], { k: 'sum', r: ['DB pro Stunde', 15, 20] }])}
<p>Obwohl X pro Stück mehr bringt, produziert man zuerst Y. In der gleichen Zeit entsteht mehr Deckungsbeitrag.</p>
<h2>Entscheid 4: Selber machen oder einkaufen?</h2>
<p>Selber machen hat Fixkosten (Maschine), aber tiefere variable Kosten. Einkaufen kostet pro Stück mehr, dafür ohne Fixkosten. Der Gleichstand liegt bei:</p>
${formel('Menge = Fixkosten der Eigenfertigung / (Einkaufspreis – eigene variable Kosten)')}
${fig(plot({ h: 280, x: [0, 16000], y: [0, 200000], xt: [0, 4000, 8000, 12000, 16000], yt: [0, 50000, 100000, 150000, 200000], xl: 'Menge in Stück', yl: 'Kosten in CHF', label: 'Kosten von Eigenfertigung und Fremdbezug mit Schnittpunkt bei 8000 Stück', mal: (X, Y) => weg([[X(0), Y(24000)], [X(16000), Y(168000)]], 'blue') + weg([[X(0), Y(0)], [X(16000), Y(192000)]], 'or') + punkt(X(8000), Y(96000)) + tx(X(8000), Y(66000), 'Gleichstand 8’000', { w: 700 }) + tx(X(200), Y(76000), 'selber machen', { c: 'blue', w: 700 }) + tx(X(11500), Y(168000), 'einkaufen', { a: 'end', c: 'or', w: 700 }) }), 'Eigenfertigung: 24’000 fix + 9 pro Stück. Einkauf: 12 pro Stück. Links vom Punkt kaufen, rechts davon selber machen.')}
<p>Neben den Zahlen zählen Qualität, Abhängigkeit vom Lieferanten, Know-how und Liefersicherheit.</p>`,
  aufgaben: [
    a('Sortiment', `<p>Nimm die Zahlen A, B, C aus der Theorie. Neue Idee für B: Preis um 10 % senken, dann steigt die Menge um 20 %. Dank der grösseren Menge gibt der Lieferant 10 % Rabatt auf die variablen Kosten. Fixkosten bleiben. Neuer Gesamterfolg? Berechne danach für die <b>ursprünglichen</b> Zahlen die Nutzschwelle des Gesamtsortiments und den Umsatz für 8 % Umsatzrendite.</p>`,
      `<p>Erlös B: 5’000 × 0.9 × 1.2 = 5’400. Variable Kosten: 3’600 × 1.2 × 0.9 = 3’888. DB B: <b>1’512</b>.</p><p>Total DB: 3’000 + 1’512 + 1’800 = 6’312. Erfolg: 6’312 – 5’100 = <b>1’212</b>. Die Idee bringt 112 mehr.</p><p>DB-Marge ursprünglich: 6’200 / 17’000 = 36.47 %. Nutzschwelle: 5’100 / 0.3647 = <b>13’984</b>. Mit 8 % Rendite: 5’100 / (0.3647 – 0.08) = <b>17’913</b>.</p>`, { stufe: 'Prüfungstyp', felder: [['Neuer Erfolg', 1212, 1], ['Nutzschwelle', 13984, 3], ['Umsatz bei 8 %', 17913, 5]] }),
    a('Zusatzauftrag', `<p>Kapazität 10’000 Stück, ausgelastet mit 7’000 zu 30. Variable Kosten 18, Fixkosten 60’000. Ein Kunde will 2’000 Stück zu je 21, dafür braucht es ein Spezialwerkzeug für 2’500. Annehmen? Wo liegt die Preisuntergrenze?</p>`,
      `<p>Selbstkosten bei 7’000 Stück: 18 + 60’000 / 7’000 = 26.57. Nach Vollkosten sähe 21 wie ein Verlust aus. Aber: 2’000 × (21 – 18) – 2’500 = <b>+3’500</b>. <b>Annehmen</b>, denn die Kapazität ist frei.</p><p>Preisuntergrenze: 18 + 2’500 / 2’000 = <b>19.25</b>.</p>`, { felder: [['Zusatzgewinn', 3500], ['Preisuntergrenze', 19.25, 0.01]] }),
    a('Engpass', `<p>Die Maschine läuft 1’000 Stunden. X: DB 60, 4 Std., Nachfrage 200. Y: DB 40, 2 Std., Nachfrage 300. Was produzierst du, und wie gross ist der gesamte DB?</p>`,
      `<p>Y bringt 20 pro Stunde, X nur 15. Zuerst Y: 300 Stück × 2 = 600 Std. Rest 400 Std. für X: <b>100 Stück</b>.</p><p>DB: 300 × 40 + 100 × 60 = <b>18’000</b>. Zum Vergleich: Zuerst X ergäbe 200 × 60 + 100 × 40 = 16’000.</p>`, { stufe: 'wichtig', felder: [['Stück X', 100], ['Stück Y', 300], ['Gesamt-DB', 18000]] }),
    a('Selber machen oder kaufen?', `<p>Eigenfertigung: Maschine 72’000 auf 3 Jahre linear, variable Kosten 9. Lieferant: 12 pro Stück. Jahresbedarf 6’500 Stück. Was ist günstiger, und ab welcher Menge kippt der Entscheid?</p>`,
      `<p>Fix pro Jahr: 24’000. Selber: 24’000 + 6’500 × 9 = 82’500. Kaufen: 6’500 × 12 = <b>78’000</b>. Kaufen ist 4’500 günstiger.</p><p>Gleichstand: 24’000 / (12 – 9) = <b>8’000 Stück</b>. Ist die Maschine schon bezahlt und unverkäuflich, zählen ihre Kosten nicht mehr. Dann wäre selber machen günstiger.</p>`, { felder: [['Gleichstand', 8000], ['Ersparnis beim Kaufen', 4500]] }),
    a('Aus Vollkosten eine DB-Rechnung machen', `${tab(['Pro Stück', '>A', '>B'], [['Material (variabel)', 80, 150], ['Fertigungsgemeinkosten, 30 % variabel', 60, 90], ['Verwaltung und Vertrieb, 25 % variabel', 40, 60], { k: 'sub', r: ['Selbstkosten', 180, 300] }, ['Nettoerlös', 200, 310], ['Planmenge', 5000, 3000]])}<p>Berechne DB pro Stück, Gesamt-DB, Fixkosten und Betriebserfolg.</p>`,
      `<p><b>Variabel A:</b> 80 + 18 + 10 = 108, DB <b>92</b>. <b>Variabel B:</b> 150 + 27 + 15 = 192, DB <b>118</b>.</p>${tab(['In 1’000', '>A', '>B', '>Total'], [['Nettoerlös', 1000, 930, 1930], ['– Variable Kosten', -540, -576, -1116], { k: 'sub', r: ['DB', 460, 354, 814] }, ['– Fixkosten', '', '', -684], { k: 'sum', r: ['Betriebsgewinn', '', '', 130] }])}<p>Fixkosten: A 72 × 5’000 = 360’000, B 108 × 3’000 = 324’000. Probe über Vollkosten: 20 × 5’000 + 10 × 3’000 = 130’000.</p>`, { stufe: 'Prüfungstyp', felder: [['DB A', 92], ['DB B', 118], ['Betriebsgewinn', 130000]] }),
  ] });
