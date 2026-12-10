import { T, c, f, q, n, x, fmt } from './dsl'
const R = String.raw
const K = 8.99e9
const E = 1.6e-19

export const fis6 = [
  T('f6-coulomb', 'Carica elettrica, legge di Coulomb e campo elettrico', [
    'Carica elettrica: proprietà, unità, conservazione', 'Legge di Coulomb', 'Campo elettrico e linee di forza', 'Campo di cariche puntiformi e sovrapposizione', 'Moto di una carica in campo uniforme',
  ], {
    prereq: ['f1-vettori', 'f2-dinamica'],
    concepts: [
      c('carica', 'Carica elettrica', 'must',
        R`La carica (C) esiste in due segni, è quantizzata in multipli di $e = 1{,}6\times10^{-19}$ C e si conserva. Cariche dello stesso segno si respingono, di segno opposto si attraggono.`,
        'Base di tutta l’elettricità e dei potenziali di membrana.',
        R`Protone $+e$, elettrone $-e$; $1\ \mu\text{C} = 10^{-6}$ C, $1$ nC $= 10^{-9}$ C.`,
        'Un corpo si carica trasferendo elettroni, non creando carica.',
        'Dimenticare di convertire μC e nC in coulomb.'),
      c('coulomb', 'Legge di Coulomb', 'must',
        R`$F = k\frac{|q_1q_2|}{r^2}$, con $k = \frac{1}{4\pi\varepsilon_0} = 8{,}99\times10^9$ N·m²/C². In un mezzo la forza si riduce di $\varepsilon_r$.`,
        'Struttura analoga alla gravitazione: dipendenza 1/r².',
        'Distanza doppia → forza ¼; carica doppia → forza doppia.',
        R`In acqua ($\varepsilon_r \approx 80$) le forze tra ioni sono ~80 volte più deboli: per questo i sali si sciolgono.`,
        'Usare 1/r invece di 1/r².'),
      c('campo', 'Campo elettrico', 'must',
        R`$\vec{E} = \vec{F}/q_0$ (N/C = V/m). Carica puntiforme: $E = k|q|/r^2$, uscente dalle positive ed entrante nelle negative. Più cariche: si sommano i vettori (sovrapposizione).`,
        'Descrive l’azione di una carica nello spazio, indipendentemente dalla carica di prova.',
        R`Su una carica in campo: $\vec{F} = q\vec{E}$; le positive vanno nel verso di $\vec{E}$, le negative in verso opposto.`,
        R`Campo uniforme (tra armature piane): la carica ha moto uniformemente accelerato con $a = qE/m$, come un corpo in caduta libera. Le linee di forza non si incrociano e sono più fitte dove E è più intenso.`,
        'Pensare che il campo dipenda dalla carica di prova.'),
    ],
    formulas: [
      f('coul', 'Legge di Coulomb', R`F = k\,\frac{|q_1\,q_2|}{r^2}`, R`F|forza|N;k|8,99·10⁹|N·m²/C²;q|cariche|C;r|distanza|m`, 'Forza tra cariche puntiformi.', 'Due cariche e la loro distanza.', R`$r = \sqrt{k|q_1q_2|/F}$`, R`1 μC e 2 μC a 0,3 m → 0,2 N`, 'Cariche in C, distanza in m.'),
      f('E', 'Campo di una carica puntiforme', R`E = k\,\frac{|q|}{r^2}`, R`E|campo elettrico|N/C;q|carica sorgente|C`, 'Intensità del campo.', 'Campo “a distanza r”.', R`$F = qE$`, R`1 nC a 1 cm → 9·10⁴ N/C`, 'Il verso dipende dal segno.'),
      f('F', 'Forza su una carica in campo', R`\vec{F} = q\,\vec{E} \qquad a = \frac{qE}{m}`, R`q|carica|C;m|massa|kg`, 'Cariche in campi uniformi.', 'Elettroni/ioni tra armature.', '—', R`Elettrone in 10³ N/C → a ≈ 1,8·10¹⁴ m/s²`, 'Segno della carica.'),
    ],
    questions: [
      q('applicazione', 'coulomb', 'Se la distanza tra due cariche triplica, la forza:', ['Diventa 1/9', 'Diventa 1/3', 'Triplica', 'Non cambia'], '1/r².'),
      q('teoria', 'carica', 'La carica elettrica:', ['È quantizzata e si conserva', 'Può essere creata strofinando', 'È sempre positiva', 'Non si conserva nelle reazioni chimiche'], 'Multipli di e; conservazione.'),
      q('teoria', 'campo', 'Le linee di campo elettrico di una carica positiva isolata sono:', ['Radiali uscenti', 'Radiali entranti', 'Circolari', 'Parallele'], 'Escono dalle positive.'),
      n('applicazione', 'coulomb', 'Forza (N) tra due cariche di 1 μC poste a 1 m (k = 9·10⁹)?', 0.009, 'N', R`$9\times10^9\cdot10^{-12}$.`, 0.02),
      q('formule', 'campo', 'Il campo elettrico si misura in:', ['N/C (= V/m)', 'C/N', 'V·m', 'J/C²'], 'Forza per unità di carica.'),
      q('teoria', 'campo', 'Un elettrone in un campo elettrico uniforme diretto verso destra subisce una forza:', ['Verso sinistra', 'Verso destra', 'Perpendicolare al campo', 'Nulla'], 'Carica negativa → opposta a E.'),
      q('applicazione', 'coulomb', 'Perché i sali si sciolgono bene in acqua?', ['L’alta costante dielettrica dell’acqua riduce l’attrazione tra ioni', 'L’acqua ha carica netta', 'Gli ioni perdono la carica', 'Aumenta la forza di Coulomb'], R`$\varepsilon_r \approx 80$.`),
    ],
    exercises: [
      x('base', 'Forza di Coulomb', (r) => {
        const q1 = r.pick([1, 2, 3, 5]); const q2 = r.pick([1, 2, 4]); const d = r.pick([0.1, 0.2, 0.3, 0.5])
        const F = K * q1 * q2 * 1e-12 / (d * d)
        return {
          text: `Due cariche di ${q1} μC e ${q2} μC si trovano a ${fmt(d * 100)} cm. Calcola il modulo della forza (k = 8,99·10⁹ N·m²/C²).`,
          ask: ['Il modulo della forza elettrica', 'Il campo elettrico', 'Il potenziale'],
          formula: [R`$F = k q_1q_2/r^2$`, R`$F = k q_1q_2/r$`, R`$F = kq_1/r^2$`],
          ans: { kind: 'num', v: F, u: 'N' },
          steps: [`q₁ = ${q1}·10⁻⁶ C, q₂ = ${q2}·10⁻⁶ C, r = ${fmt(d)} m`, `F = 8,99·10⁹ · ${q1 * q2}·10⁻¹² / ${fmt(d * d)} = ${fmt(F)} N`], hint: 'μC → C e cm → m.',
          errs: [[K * q1 * q2 * 1e-12 / d, 'Manca il quadrato della distanza.'], [K * q1 * q2 / (d * d), 'Non hai convertito i μC in C.'], [K * q1 * q2 * 1e-12 / (d * d * 1e4), 'Hai lasciato la distanza in cm.']],
        }
      }),
      x('intermedio', 'Campo di una carica', (r) => {
        const qn = r.pick([1, 2, 5, 10]); const d = r.pick([1, 2, 5, 10])
        const Ev = K * qn * 1e-9 / (d / 100) ** 2
        return {
          text: `Calcola l’intensità del campo elettrico a ${d} cm da una carica puntiforme di ${qn} nC.`,
          ask: ['Il campo elettrico in quel punto', 'La forza su una carica', 'Il lavoro'],
          formula: [R`$E = kq/r^2$`, R`$E = kq/r$`, R`$E = q/r^2$`],
          ans: { kind: 'num', v: Ev, u: 'N/C' },
          steps: [`q = ${qn}·10⁻⁹ C, r = ${fmt(d / 100)} m`, `E = 8,99·10⁹·${qn}·10⁻⁹/${fmt((d / 100) ** 2)} = ${fmt(Ev)} N/C`], hint: 'nC = 10⁻⁹ C.',
          errs: [[K * qn * 1e-9 / (d / 100), 'Manca il quadrato della distanza.']],
        }
      }),
      x('esame', 'Accelerazione di uno ione', (r) => {
        const Ev = r.pick([1, 2, 5]) * 1e3
        const a = E * Ev / 9.11e-31
        return {
          text: `Un elettrone (m = 9,11·10⁻³¹ kg, carica −1,6·10⁻¹⁹ C) si trova in un campo uniforme di ${fmt(Ev)} N/C. Quanto vale il modulo della sua accelerazione?`,
          ask: ['Il modulo dell’accelerazione', 'La velocità finale', 'Il potenziale'],
          formula: [R`$a = |q|E/m$`, R`$a = m/(qE)$`, R`$a = qEm$`],
          ans: { kind: 'num', v: a, u: 'm/s²' },
          steps: [`F = |q|E = 1,6·10⁻¹⁹·${fmt(Ev)} = ${fmt(E * Ev)} N`, `a = F/m = ${fmt(a)} m/s² (verso opposto al campo)`], hint: 'Secondo principio con F = qE.',
          errs: [],
        }
      }),
    ],
  }),

  T('f6-potenziale', 'Potenziale elettrico, conduttori e dielettrici', [
    'Energia potenziale elettrica', 'Potenziale e differenza di potenziale', 'Conservazione dell’energia per cariche in moto', 'Conduttori: induzione elettrostatica', 'Dielettrici: polarizzazione',
  ], {
    prereq: ['f6-coulomb', 'f2-energia'],
    concepts: [
      c('pot', 'Potenziale elettrico', 'must',
        R`Energia potenziale di due cariche: $U = k\frac{q_1q_2}{r}$. Potenziale $V = U/q_0$ (V = J/C); carica puntiforme: $V = kq/r$. In campo uniforme $\Delta V = E\,d$.`,
        'Potenziale di membrana, ECG, acceleratori: tutto si ragiona in differenze di potenziale.',
        R`Lavoro del campo: $L = -q\Delta V$; energia acquisita da una carica accelerata: $q\Delta V = \tfrac12 mv^2$.`,
        R`Elettronvolt: $1\ \text{eV} = 1{,}6\times10^{-19}$ J, energia di un elettrone accelerato da 1 V. Il potenziale è scalare: per più cariche si sommano i potenziali con il segno. Le cariche positive si muovono spontaneamente verso potenziali minori.`,
        'Confondere potenziale (V, scalare, 1/r) e campo (V/m, vettore, 1/r²).'),
      c('membrana', 'Campo nella membrana cellulare', 'useful',
        R`La membrana (≈ 7–8 nm) separa un potenziale di riposo di circa −70 mV: $E = \Delta V/d \approx 10^7$ V/m.`,
        'Esempio biomedico classico di campo uniforme.',
        R`$E = \Delta V / d$.`,
        'La membrana si comporta come un condensatore (≈ 1 μF/cm²).',
        'Non convertire mV e nm.'),
      c('cond', 'Conduttori e dielettrici', 'useful',
        'Conduttore in equilibrio: campo interno nullo, cariche in superficie, superficie equipotenziale. Induzione elettrostatica: un corpo carico avvicinato separa le cariche in un conduttore. Dielettrico: le molecole si polarizzano e riducono il campo di un fattore εr.',
        'Spiega gabbia di Faraday e funzione dei dielettrici nei condensatori.',
        'Conduttore: E interno = 0. Dielettrico: E ridotto di εr.',
        'L’acqua, molecola polare, è un ottimo dielettrico (εr ≈ 80).',
        'Pensare che in un isolante le cariche si spostino liberamente.'),
    ],
    formulas: [
      f('V', 'Potenziale di una carica puntiforme', R`V = k\,\frac{q}{r}`, R`V|potenziale|V;q|carica (con segno)|C;r|distanza|m`, 'Potenziale a distanza r.', '“Potenziale a… cm”.', R`$U = q_0V$`, R`1 nC a 9 cm → 100 V`, 'Il segno della carica conta.'),
      f('Ed', 'Campo uniforme e d.d.p.', R`\Delta V = E\,d`, R`E|campo uniforme|V/m;d|distanza lungo il campo|m`, 'Armature piane, membrane.', 'Differenza di potenziale e spessore.', R`$E = \Delta V/d$`, R`70 mV su 7 nm → 10⁷ V/m`, 'd lungo le linee di campo.'),
      f('qV', 'Energia di una carica accelerata', R`q\,\Delta V = \tfrac12 m v^2`, R`q|carica|C;\Delta V|d.d.p.|V;m|massa|kg;v|velocità|m/s`, 'Cariche accelerate da ferme.', 'Elettroni accelerati, tubi a raggi X.', R`$v = \sqrt{2q\Delta V/m}$`, R`Elettrone, 100 V → ≈ 5,9·10⁶ m/s`, 'Parte da ferma.'),
      f('UL', 'Lavoro ed energia potenziale', R`L = -\Delta U = -q\,\Delta V`, R`L|lavoro del campo|J`, 'Spostare cariche tra punti a potenziale diverso.', 'Lavoro per portare una carica…', R`Lavoro esterno: $q\Delta V$`, R`2 μC tra punti a 100 V di differenza → 2·10⁻⁴ J`, 'Segni!'),
    ],
    questions: [
      q('formule', 'pot', 'Il potenziale di una carica puntiforme varia come:', ['1/r', '1/r²', 'r', 'r²'], 'Il campo varia come 1/r².'),
      q('teoria', 'cond', 'All’interno di un conduttore in equilibrio elettrostatico il campo è:', ['Nullo', 'Massimo', 'Uguale a quello esterno', 'Diretto verso il centro'], 'Le cariche si dispongono in superficie.'),
      n('applicazione', 'membrana', 'Una membrana di 7 nm separa una d.d.p. di 70 mV. Campo elettrico (V/m)?', 1e7, 'V/m', R`$0{,}07/7\times10^{-9}$.`),
      q('formule', 'pot', '1 elettronvolt equivale a:', [R`$1{,}6\times10^{-19}$ J`, R`$1$ J`, R`$1{,}6\times10^{19}$ J`, R`$9\times10^9$ J`], 'Energia di e accelerata da 1 V.'),
      q('teoria', 'cond', 'Un dielettrico inserito tra due cariche:', ['Riduce il campo elettrico', 'Aumenta il campo elettrico', 'Annulla le cariche', 'Conduce corrente'], 'Polarizzazione.'),
      q('teoria', 'pot', 'Una carica positiva lasciata libera si sposta spontaneamente:', ['Verso potenziali minori', 'Verso potenziali maggiori', 'Lungo una equipotenziale', 'Resta ferma'], 'Diminuisce la sua energia potenziale.'),
      n('applicazione', 'pot', 'Energia (eV) acquisita da un protone accelerato da 500 V?', 500, 'eV', 'qΔV = e·500 V.'),
    ],
    exercises: [
      x('base', 'Campo nella membrana', (r) => {
        const V = r.pick([60, 70, 80, 90]); const d = r.pick([5, 7, 8, 10])
        const Ev = V * 1e-3 / (d * 1e-9)
        return {
          text: `Il potenziale di riposo di un neurone è −${V} mV e la membrana è spessa ${d} nm. Stima l’intensità del campo elettrico nella membrana.`,
          ask: ['Il campo elettrico nella membrana', 'La capacità', 'La carica'],
          formula: [R`$E = \Delta V/d$`, R`$E = \Delta V\cdot d$`, R`$E = d/\Delta V$`],
          ans: { kind: 'num', v: Ev, u: 'V/m' },
          steps: [`ΔV = ${V}·10⁻³ V, d = ${d}·10⁻⁹ m`, `E = ${fmt(Ev)} V/m`], hint: 'mV → V, nm → m.',
          errs: [[V / d, 'Non hai convertito mV e nm.']],
        }
      }),
      x('intermedio', 'Velocità di un elettrone accelerato', (r) => {
        const dV = r.pick([50, 100, 200, 500, 1000])
        const v = Math.sqrt(2 * E * dV / 9.11e-31)
        return {
          text: `Un elettrone, inizialmente fermo, viene accelerato da una differenza di potenziale di ${dV} V. Con che velocità esce? (m = 9,11·10⁻³¹ kg, e = 1,6·10⁻¹⁹ C)`,
          ask: ['La velocità finale', 'L’energia in J', 'Il campo'],
          formula: [R`$e\Delta V = \tfrac12 mv^2$`, R`$e\Delta V = mv$`, R`$\Delta V = \tfrac12 mv^2$`],
          ans: { kind: 'num', v, u: 'm/s' },
          steps: [`Energia: eΔV = ${fmt(E * dV)} J`, `v = √(2eΔV/m) = ${fmt(v)} m/s`], hint: 'Conservazione dell’energia.',
          errs: [[2 * E * dV / 9.11e-31, 'Hai dimenticato la radice quadrata.'], [Math.sqrt(E * dV / 9.11e-31), 'Manca il fattore 2.']],
        }
      }),
      x('esame', 'Lavoro per spostare una carica', (r) => {
        const qm = r.pick([1, 2, 5]); const V1 = r.pick([20, 50, 100]); const V2 = r.pick([150, 200, 300])
        const W = qm * 1e-6 * (V2 - V1)
        return {
          text: `Quanto lavoro deve compiere una forza esterna per portare lentamente una carica di +${qm} μC da un punto a ${V1} V a un punto a ${V2} V?`,
          ask: ['Il lavoro della forza esterna', 'Il campo elettrico', 'La forza'],
          formula: [R`$L_{est} = q(V_2 - V_1)$`, R`$L_{est} = q(V_1 - V_2)$`, R`$L_{est} = qV_2$`],
          ans: { kind: 'num', v: W, u: 'J' },
          steps: [`ΔV = ${V2} − ${V1} = ${V2 - V1} V`, `L = ${qm}·10⁻⁶ · ${V2 - V1} = ${fmt(W)} J`, 'Positivo: la carica positiva va verso potenziale maggiore, contro il campo.'], hint: 'Lavoro esterno = variazione di energia potenziale.',
          errs: [[-W, 'Segno sbagliato: portare una carica positiva verso potenziale maggiore richiede lavoro esterno positivo.'], [qm * (V2 - V1), 'Non hai convertito i μC in C.']],
        }
      }),
    ],
  }),

  T('f6-corrente', 'Corrente, leggi di Ohm, effetto Joule e circuiti', [
    'Corrente continua e intensità di corrente', 'Generatore ideale e d.d.p.', 'Leggi di Ohm', 'Resistenza e resistività', 'Potenza ed effetto Joule', 'Resistenze in serie e in parallelo',
  ], {
    prereq: ['f6-potenziale'],
    concepts: [
      c('ohm', 'Corrente e leggi di Ohm', 'must',
        R`Corrente $I = \Delta q/\Delta t$ (A). 1ª legge di Ohm: $V = RI$. 2ª legge: $R = \rho\frac{L}{A}$ ($\rho$ resistività, Ω·m).`,
        'Circuiti, elettrodi, sicurezza elettrica.',
        'R cresce con la lunghezza e diminuisce con la sezione.',
        'Il verso convenzionale della corrente è quello delle cariche positive (opposto al moto degli elettroni nei metalli). Il generatore ideale mantiene una d.d.p. costante (forza elettromotrice). Nei metalli ρ aumenta con la temperatura.',
        'Usare il diametro al posto del raggio nel calcolo della sezione.'),
      c('joule', 'Potenza ed effetto Joule', 'must',
        R`$P = VI = RI^2 = V^2/R$ (W). Energia dissipata $E = Pt$.`,
        'Riscaldamento dei tessuti, consumi, defibrillazione.',
        'A V costante, resistenza minore → potenza dissipata maggiore.',
        R`$1\ \text{kWh} = 3{,}6\times10^6$ J. La corrente che attraversa il corpo è il fattore di rischio principale.`,
        'Usare P = RI² con la tensione al posto della corrente.'),
      c('reti', 'Serie e parallelo', 'must',
        R`Serie: $R_{eq} = R_1 + R_2$, stessa corrente, le tensioni si sommano. Parallelo: $\frac{1}{R_{eq}} = \frac{1}{R_1} + \frac{1}{R_2}$, stessa tensione, le correnti si sommano.`,
        'Esercizio classico di ogni prova.',
        R`Due resistenze in parallelo: $R_{eq} = \frac{R_1R_2}{R_1+R_2}$, sempre minore della più piccola.`,
        'Gli elettrodomestici di casa sono collegati in parallelo: ognuno riceve 230 V.',
        'Sommare le resistenze in parallelo.'),
    ],
    formulas: [
      f('I', 'Intensità di corrente', R`I = \frac{\Delta q}{\Delta t}`, R`I|corrente|A;\Delta q|carica|C;\Delta t|tempo|s`, 'Carica che attraversa una sezione.', 'Carica e tempo.', R`$\Delta q = I\Delta t$`, R`2 A per 10 s → 20 C`, '1 A = 1 C/s.'),
      f('ohm1', 'Prima legge di Ohm', R`V = R\,I`, R`V|d.d.p.|V;R|resistenza|Ω;I|corrente|A`, 'Conduttori ohmici.', 'Due tra V, R, I.', R`$I = V/R$`, R`12 V su 4 Ω → 3 A`, 'mA → A.'),
      f('ohm2', 'Seconda legge di Ohm', R`R = \rho\,\frac{L}{A}`, R`\rho|resistività|Ω·m;L|lunghezza|m;A|sezione|m²`, 'Resistenza di un filo.', 'Lunghezza, sezione, materiale.', R`$\rho = RA/L$`, R`Rame, 1 m, 1 mm² → 0,017 Ω`, 'mm² → m² (×10⁻⁶).'),
      f('P', 'Potenza elettrica (Joule)', R`P = V I = R I^2 = \frac{V^2}{R}`, R`P|potenza|W`, 'Energia dissipata o fornita.', 'Watt, riscaldamento, consumi.', R`$E = P\,t$`, R`230 V, 10 A → 2300 W`, 'Scegli la forma con i dati noti.'),
      f('serpar', 'Resistenze equivalenti', R`R_s = R_1 + R_2 \qquad \frac{1}{R_p} = \frac{1}{R_1} + \frac{1}{R_2}`, R`R|resistenze|Ω`, 'Reti di resistori.', 'Circuiti con più resistenze.', R`$R_p = \frac{R_1R_2}{R_1+R_2}$`, R`6 Ω ∥ 3 Ω = 2 Ω`, 'Opposto ai condensatori.'),
    ],
    questions: [
      n('applicazione', 'ohm', 'Una resistenza di 50 Ω è sottoposta a 10 V. Corrente (A)?', 0.2, 'A', 'I = V/R.'),
      q('applicazione', 'ohm', 'Raddoppiando la lunghezza di un filo e la sua sezione, la resistenza:', ['Resta uguale', 'Raddoppia', 'Si dimezza', 'Quadruplica'], 'L/A invariato.'),
      q('formule', 'joule', 'La potenza dissipata da una resistenza R percorsa da corrente I è:', [R`$RI^2$`, R`$RI$`, R`$R/I$`, R`$I^2/R$`], 'Effetto Joule.'),
      n('applicazione', 'reti', 'Resistenza equivalente (Ω) di 6 Ω e 3 Ω in parallelo?', 2, 'Ω', '18/9.'),
      q('teoria', 'reti', 'In un collegamento in serie è uguale per tutte le resistenze:', ['La corrente', 'La tensione', 'La potenza', 'La resistenza'], 'Stessa corrente.'),
      q('teoria', 'ohm', 'Il verso convenzionale della corrente è:', ['Quello del moto delle cariche positive', 'Quello degli elettroni', 'Sempre dal − al + esternamente', 'Arbitrario e variabile'], 'Opposto al moto degli elettroni nei metalli.'),
      n('applicazione', 'joule', 'Un apparecchio da 1000 W funziona per 2 ore. Energia (kWh)?', 2, 'kWh', '1 kW · 2 h.'),
    ],
    exercises: [
      x('base', 'Legge di Ohm', (r) => {
        const V = r.pick([3, 6, 9, 12, 24]); const Rr = r.pick([2, 3, 4, 6, 8, 12])
        return {
          text: `Una resistenza di ${Rr} Ω è collegata a una batteria da ${V} V. Quale corrente la attraversa?`,
          ask: ['La corrente', 'La potenza', 'La resistenza'],
          formula: [R`$I = V/R$`, R`$I = VR$`, R`$I = R/V$`],
          ans: { kind: 'num', v: V / Rr, u: 'A' }, steps: [`I = ${V}/${Rr} = ${fmt(V / Rr)} A`], hint: 'V = RI.',
          errs: [[V * Rr, 'Hai moltiplicato: I = V/R.'], [Rr / V, 'Hai invertito il rapporto.']],
        }
      }),
      x('intermedio', 'Circuito misto', (r) => {
        const R1 = r.pick([2, 4, 6, 10]); const R2 = r.pick([3, 6, 12]); const R3 = r.pick([4, 6, 12]); const V = r.pick([12, 24])
        const Rp = R2 * R3 / (R2 + R3); const Rt = R1 + Rp; const I = V / Rt
        return {
          text: `R₁ = ${R1} Ω è in serie con il parallelo di R₂ = ${R2} Ω e R₃ = ${R3} Ω. Il circuito è alimentato a ${V} V. Corrente erogata dal generatore?`,
          ask: ['La corrente totale', 'La corrente in R₂', 'La tensione su R₁'],
          formula: [R`$I = V/(R_1 + R_2\parallel R_3)$`, R`$I = V/(R_1+R_2+R_3)$`, R`$I = V/R_1$`],
          ans: { kind: 'num', v: I, u: 'A' },
          steps: [`R₂ ∥ R₃ = ${R2}·${R3}/(${R2 + R3}) = ${fmt(Rp)} Ω`, `R_tot = ${R1} + ${fmt(Rp)} = ${fmt(Rt)} Ω`, `I = ${V}/${fmt(Rt)} = ${fmt(I)} A`], hint: 'Prima il parallelo.',
          errs: [[V / (R1 + R2 + R3), 'Hai messo tutto in serie: R₂ e R₃ sono in parallelo.']],
        }
      }),
      x('esame', 'Resistenza di un filo', (r) => {
        const rho = r.pick([1.7e-8, 2.8e-8, 1.1e-6]); const L = r.pick([2, 5, 10, 20]); const A = r.pick([0.5, 1, 2])
        const Rr = rho * L / (A * 1e-6)
        const mat = rho === 1.7e-8 ? 'rame' : rho === 2.8e-8 ? 'alluminio' : 'nichel-cromo'
        return {
          text: `Un filo di ${mat} (ρ = ${fmt(rho)} Ω·m) è lungo ${L} m e ha sezione ${fmt(A)} mm². Calcola la sua resistenza.`,
          ask: ['La resistenza del filo', 'La resistività', 'La corrente'],
          formula: [R`$R = \rho L/A$`, R`$R = \rho A/L$`, R`$R = L/(\rho A)$`],
          ans: { kind: 'num', v: Rr, u: 'Ω' },
          steps: [`A = ${fmt(A)} mm² = ${fmt(A * 1e-6)} m²`, `R = ${fmt(rho)}·${L}/${fmt(A * 1e-6)} = ${fmt(Rr)} Ω`], hint: '1 mm² = 10⁻⁶ m².',
          errs: [[rho * L / A, 'Non hai convertito i mm² in m².'], [rho * L / (A * 1e-3), 'Hai convertito mm² come se fossero mm (×10⁻³).']],
        }
      }),
    ],
  }),

  T('f6-condensatori', 'Capacità e condensatori', [
    'Capacità elettrica', 'Condensatore piano', 'Effetto del dielettrico', 'Energia immagazzinata', 'Condensatori in serie e in parallelo',
  ], {
    prereq: ['f6-potenziale'],
    concepts: [
      c('cap', 'Capacità', 'must',
        R`$C = Q/V$ (F). Condensatore piano: $C = \varepsilon_0\varepsilon_r\frac{A}{d}$, con $\varepsilon_0 = 8{,}85\times10^{-12}$ F/m.`,
        'Membrane cellulari, defibrillatori, elettronica medicale.',
        'Il dielettrico moltiplica la capacità per εr; avvicinare le armature la aumenta.',
        'La membrana cellulare ha capacità specifica ≈ 1 μF/cm². Il farad è un’unità enorme: si usano μF, nF, pF.',
        'Pensare che C dipenda dalla carica o dalla tensione applicata.'),
      c('energia', 'Energia immagazzinata', 'must',
        R`$U = \tfrac12 CV^2 = \tfrac12 QV = \frac{Q^2}{2C}$.`,
        'Defibrillatore: l’energia è immagazzinata in un condensatore e scaricata nel torace.',
        'A V costante, raddoppiare C raddoppia l’energia; raddoppiare V la quadruplica.',
        'L’energia è localizzata nel campo elettrico tra le armature.',
        'Dimenticare il fattore ½.'),
      c('colleg', 'Serie e parallelo', 'useful',
        R`Parallelo: $C = C_1 + C_2$ (stessa V). Serie: $\frac{1}{C} = \frac{1}{C_1} + \frac{1}{C_2}$ (stessa Q).`,
        'Regole opposte rispetto ai resistori: domanda trappola frequente.',
        'Condensatori: in parallelo si sommano.',
        'In serie la capacità equivalente è minore della più piccola.',
        'Usare per i condensatori le regole dei resistori.'),
    ],
    formulas: [
      f('C', 'Capacità', R`C = \frac{Q}{V}`, R`C|capacità|F;Q|carica su un’armatura|C;V|d.d.p.|V`, 'Qualsiasi condensatore.', 'Carica e tensione.', R`$Q = CV$`, R`10 μF a 100 V → 1 mC`, 'μF = 10⁻⁶ F.'),
      f('Cpiano', 'Condensatore piano', R`C = \varepsilon_0\,\varepsilon_r\,\frac{A}{d}`, R`\varepsilon_0|8,85·10⁻¹²|F/m;\varepsilon_r|costante dielettrica relativa|—;A|area armature|m²;d|distanza|m`, 'Geometria delle armature.', 'Area e distanza delle armature.', R`$d = \varepsilon_0\varepsilon_r A/C$`, R`A = 1 m², d = 1 mm, vuoto → 8,85 nF`, 'Area in m², d in m.'),
      f('U', 'Energia del condensatore', R`U = \tfrac12 C V^2 = \frac{Q^2}{2C}`, R`U|energia|J`, 'Energia immagazzinata.', 'Defibrillatori, flash.', R`$V = \sqrt{2U/C}$`, R`100 μF a 2000 V → 200 J`, 'Il ½.'),
      f('Csp', 'Capacità equivalenti', R`C_p = C_1 + C_2 \qquad \frac{1}{C_s} = \frac{1}{C_1} + \frac{1}{C_2}`, R`C|capacità|F`, 'Reti di condensatori.', 'Più condensatori collegati.', '—', R`2 μF ∥ 3 μF = 5 μF; in serie 1,2 μF`, 'Opposto ai resistori.'),
    ],
    questions: [
      q('teoria', 'colleg', 'Due condensatori uguali in parallelo hanno capacità equivalente:', ['Doppia', 'Metà', 'Uguale', 'Quadrupla'], 'In parallelo si sommano.'),
      n('applicazione', 'cap', 'Un condensatore da 20 μF è caricato a 50 V. Carica (C)?', 1e-3, 'C', R`$20\times10^{-6}\cdot50$.`),
      q('applicazione', 'cap', 'Inserendo un dielettrico con εr = 4 tra le armature, la capacità:', ['Quadruplica', 'Diventa ¼', 'Raddoppia', 'Non cambia'], R`$C \propto \varepsilon_r$.`),
      q('formule', 'energia', 'L’energia di un condensatore carico vale:', [R`$\tfrac12 CV^2$`, R`$CV^2$`, R`$\tfrac12 CV$`, R`$Q/C$`], 'Il fattore ½.'),
      q('applicazione', 'energia', 'Raddoppiando la tensione di carica di un condensatore, l’energia:', ['Quadruplica', 'Raddoppia', 'Si dimezza', 'Resta uguale'], 'U ∝ V².'),
      q('teoria', 'cap', 'Avvicinando le armature di un condensatore piano la capacità:', ['Aumenta', 'Diminuisce', 'Non cambia', 'Si annulla'], 'C ∝ 1/d.'),
      q('teoria', 'colleg', 'La capacità equivalente di due condensatori in serie è:', ['Minore della più piccola', 'La somma', 'La media', 'Maggiore della più grande'], '1/C = 1/C₁ + 1/C₂.'),
    ],
    exercises: [
      x('base', 'Carica di un condensatore', (r) => {
        const C = r.pick([1, 4.7, 10, 22, 100]); const V = r.pick([5, 9, 12, 50])
        return {
          text: `Un condensatore da ${fmt(C)} μF viene caricato a ${V} V. Quanta carica si accumula su ciascuna armatura?`,
          ask: ['La carica Q', 'L’energia', 'La capacità'],
          formula: [R`$Q = CV$`, R`$Q = C/V$`, R`$Q = \tfrac12 CV^2$`],
          ans: { kind: 'num', v: C * 1e-6 * V, u: 'C' }, steps: [`Q = ${fmt(C)}·10⁻⁶ · ${V} = ${fmt(C * 1e-6 * V)} C`], hint: 'μF → F.',
          errs: [[C * V, 'Non hai convertito i μF in F.']],
        }
      }),
      x('intermedio', 'Condensatore piano', (r) => {
        const A = r.pick([10, 20, 50, 100]); const d = r.pick([0.1, 0.5, 1]); const er = r.pick([1, 2, 5])
        const C = 8.85e-12 * er * A * 1e-4 / (d * 1e-3)
        return {
          text: `Un condensatore piano ha armature di ${A} cm² distanti ${fmt(d)} mm, con un dielettrico di εr = ${er}. Calcola la capacità.`,
          ask: ['La capacità', 'La carica', 'Il campo'],
          formula: [R`$C = \varepsilon_0\varepsilon_r A/d$`, R`$C = \varepsilon_0 d/A$`, R`$C = \varepsilon_r A/d$`],
          ans: { kind: 'num', v: C, u: 'F' },
          steps: [`A = ${fmt(A * 1e-4)} m², d = ${fmt(d * 1e-3)} m`, `C = 8,85·10⁻¹²·${er}·${fmt(A * 1e-4)}/${fmt(d * 1e-3)} = ${fmt(C)} F`], hint: 'cm² → m² (×10⁻⁴), mm → m.',
          errs: [[8.85e-12 * er * A / d, 'Non hai convertito area e distanza in unità SI.'], [8.85e-12 * er * A * 1e-2 / (d * 1e-3), 'cm² → m² richiede ×10⁻⁴, non ×10⁻².']],
        }
      }),
      x('esame', 'Energia di un defibrillatore', (r) => {
        const C = r.pick([32, 50, 100, 150]); const V = r.pick([1000, 1500, 2000, 3000])
        const U = 0.5 * C * 1e-6 * V * V
        return {
          text: `Il condensatore di un defibrillatore ha capacità ${C} μF ed è caricato a ${V} V. Quanta energia immagazzina?`,
          ask: ['L’energia immagazzinata', 'La carica', 'La corrente'],
          formula: [R`$U = \tfrac12 CV^2$`, R`$U = CV$`, R`$U = CV^2$`],
          ans: { kind: 'num', v: U, u: 'J' }, steps: [`U = ½·${C}·10⁻⁶·${V}² = ${fmt(U)} J`], hint: 'Il fattore ½ e il quadrato della tensione.',
          errs: [[2 * U, 'Hai dimenticato il fattore ½.'], [0.5 * C * V * V, 'Non hai convertito i μF in F.']],
        }
      }),
    ],
  }),

  T('f6-magnetismo', 'Campo magnetico, forza di Lorentz e induzione', [
    'Origine del campo magnetico: esperimento di Oersted', 'Forza di Lorentz su una carica in moto', 'Forza su un filo percorso da corrente', 'Moto circolare in campo magnetico uniforme', 'Flusso magnetico', 'Legge di Faraday-Neumann-Lenz', 'Correnti indotte e loro verso',
  ], {
    prereq: ['f6-corrente', 'f2-parabolico', 'f1-vettori'],
    concepts: [
      c('oersted', 'Correnti e campo magnetico', 'must',
        R`Oersted: una corrente genera un campo magnetico (T). Filo rettilineo: $B = \frac{\mu_0 I}{2\pi r}$, linee circolari attorno al filo (regola della mano destra), $\mu_0 = 4\pi\times10^{-7}$ T·m/A.`,
        'Unifica elettricità e magnetismo; base della risonanza magnetica.',
        'Cariche ferme non generano campo magnetico; cariche in moto sì.',
        'Le linee del campo magnetico sono chiuse: non esistono monopoli magnetici.',
        'Pensare che il campo di un filo sia radiale.'),
      c('lorentz', 'Forza di Lorentz', 'must',
        R`Su una carica in moto: $F = |q|vB\sin\theta$, perpendicolare sia a $\vec{v}$ che a $\vec{B}$. Su un filo: $F = ILB\sin\theta$.`,
        'Spettrometri di massa, ciclotroni, RM.',
        R`La forza magnetica non compie lavoro (è sempre ⟂ alla velocità): cambia la direzione, non il modulo della velocità. Con $\vec v \perp \vec B$: moto circolare con $r = \frac{mv}{|q|B}$.`,
        'Particella parallela al campo: forza nulla, prosegue di moto rettilineo uniforme.',
        'Dire che il campo magnetico accelera la particella aumentandone l’energia.'),
      c('induzione', 'Induzione elettromagnetica', 'must',
        R`Flusso $\Phi = BA\cos\theta$ (Wb). Faraday–Neumann–Lenz: $\varepsilon = -\frac{\Delta\Phi}{\Delta t}$ (per N spire, ×N). Il segno meno (Lenz) indica che la corrente indotta si oppone alla variazione di flusso.`,
        'Generatori, trasformatori, stimolazione magnetica transcranica.',
        'Serve una VARIAZIONE di flusso: un campo costante attraverso una spira ferma non induce nulla.',
        'Il flusso può variare cambiando B, l’area o l’orientazione (rotazione della spira: alternatore).',
        'Pensare che un campo intenso ma costante induca corrente.'),
    ],
    formulas: [
      f('Bfilo', 'Campo di un filo rettilineo', R`B = \frac{\mu_0 I}{2\pi r}`, R`B|campo magnetico|T;\mu_0|4π·10⁻⁷|T·m/A;I|corrente|A;r|distanza dal filo|m`, 'Campo vicino a un filo.', 'Filo percorso da corrente.', '—', R`10 A a 2 cm → 10⁻⁴ T`, 'Linee circolari.'),
      f('Lor', 'Forza di Lorentz', R`F = |q|\,v\,B\sin\theta`, R`q|carica|C;v|velocità|m/s;B|campo|T;\theta|angolo tra v e B|°`, 'Carica in moto in campo magnetico.', 'Particelle in campi B.', R`$F_{filo} = ILB\sin\theta$`, R`Protone 10⁶ m/s, 1 T, ⟂ → 1,6·10⁻¹³ N`, 'Nulla se v ∥ B.'),
      f('raggio', 'Raggio dell’orbita', R`r = \frac{m\,v}{|q|\,B}`, R`m|massa|kg;r|raggio|m`, 'Carica con v ⟂ B.', 'Traiettoria circolare in campo uniforme.', R`$v = |q|Br/m$`, R`Protone 10⁶ m/s, 0,5 T → ≈ 2 cm`, 'Viene da qvB = mv²/r.'),
      f('fem', 'Legge di Faraday–Neumann–Lenz', R`\varepsilon = -N\,\frac{\Delta\Phi}{\Delta t} \qquad \Phi = BA\cos\theta`, R`\varepsilon|forza elettromotrice indotta|V;N|numero di spire|—;\Phi|flusso|Wb`, 'Flusso variabile nel tempo.', 'Campi che cambiano, spire che ruotano.', R`$|\varepsilon| = NA\,\Delta B/\Delta t$`, R`100 spire, 0,01 m², ΔB = 0,5 T in 0,1 s → 5 V`, 'Il segno è la legge di Lenz.'),
    ],
    questions: [
      q('teoria', 'lorentz', 'La forza di Lorentz su una carica in moto:', ['Non compie lavoro', 'Aumenta l’energia cinetica', 'È parallela alla velocità', 'Agisce anche su cariche ferme'], 'È sempre ⟂ alla velocità.'),
      q('teoria', 'lorentz', 'Un elettrone si muove parallelamente a un campo magnetico uniforme. La forza è:', ['Nulla', 'Massima', 'Opposta al moto', 'Centripeta'], 'sin 0° = 0.'),
      q('teoria', 'induzione', 'Una spira ferma in un campo magnetico intenso ma costante:', ['Non è percorsa da corrente indotta', 'È percorsa da corrente costante', 'Si riscalda', 'Genera un campo uguale e opposto'], 'Serve ΔΦ ≠ 0.'),
      q('teoria', 'induzione', 'La legge di Lenz stabilisce che la corrente indotta:', ['Si oppone alla variazione di flusso che la genera', 'Ha sempre verso orario', 'Rafforza la variazione', 'Dipende solo dalla resistenza'], 'Conservazione dell’energia.'),
      n('applicazione', 'lorentz', 'Forza (N) su un filo di 0,5 m percorso da 4 A, perpendicolare a B = 0,2 T?', 0.4, 'N', 'ILB.'),
      q('teoria', 'oersted', 'Le linee del campo magnetico di un filo rettilineo sono:', ['Circonferenze concentriche attorno al filo', 'Radiali', 'Parallele al filo', 'Spirali'], 'Regola della mano destra.'),
      q('formule', 'lorentz', 'Il raggio dell’orbita di una carica in campo B uniforme è:', [R`$mv/(qB)$`, R`$qB/(mv)$`, R`$mvqB$`, R`$v/(qB)$`], 'Da qvB = mv²/r.'),
    ],
    exercises: [
      x('base', 'Forza su una carica in moto', (r) => {
        const v = r.pick([1, 2, 5]) * 1e5; const B = r.pick([0.1, 0.5, 1, 1.5]); const th = r.pick([90, 30])
        const F = E * v * B * Math.sin(th * Math.PI / 180)
        return {
          text: `Un protone (q = 1,6·10⁻¹⁹ C) si muove a ${fmt(v)} m/s formando ${th}° con un campo magnetico di ${fmt(B)} T. Calcola il modulo della forza.`,
          ask: ['La forza magnetica', 'Il campo elettrico', 'La velocità finale'],
          formula: [R`$F = qvB\sin\theta$`, R`$F = qvB\cos\theta$`, R`$F = qB/v$`],
          ans: { kind: 'num', v: F, u: 'N' }, steps: [`F = 1,6·10⁻¹⁹·${fmt(v)}·${fmt(B)}·sin ${th}° = ${fmt(F)} N`], hint: 'Conta la componente di v perpendicolare a B.',
          errs: th === 30 ? [[E * v * B * Math.cos(th * Math.PI / 180), 'Hai usato il coseno: serve il seno dell’angolo tra v e B.']] : [],
        }
      }),
      x('intermedio', 'Raggio di un’orbita', (r) => {
        const v = r.pick([1, 2, 4]) * 1e6; const B = r.pick([0.2, 0.5, 1])
        const rr = 1.67e-27 * v / (E * B)
        return {
          text: `Un protone (m = 1,67·10⁻²⁷ kg) entra a ${fmt(v)} m/s perpendicolarmente a un campo uniforme di ${fmt(B)} T. Raggio della traiettoria?`,
          ask: ['Il raggio dell’orbita', 'Il periodo', 'L’energia'],
          formula: [R`$r = mv/(qB)$`, R`$r = qB/(mv)$`, R`$r = mv^2/(qB)$`],
          ans: { kind: 'num', v: rr, u: 'm' }, steps: [R`$qvB = mv^2/r$ → $r = mv/(qB)$`, `r = 1,67·10⁻²⁷·${fmt(v)}/(1,6·10⁻¹⁹·${fmt(B)}) = ${fmt(rr)} m`], hint: 'La forza di Lorentz è la forza centripeta.',
          errs: [],
        }
      }),
      x('esame', 'F.e.m. indotta in una bobina', (r) => {
        const N = r.pick([50, 100, 200]); const A = r.pick([10, 20, 50]); const dB = r.pick([0.2, 0.5, 1]); const dt = r.pick([0.05, 0.1, 0.2])
        const emf = N * A * 1e-4 * dB / dt
        return {
          text: `Una bobina di ${N} spire, ciascuna di area ${A} cm², è perpendicolare a un campo che passa da 0 a ${fmt(dB)} T in ${fmt(dt)} s. Modulo della f.e.m. media indotta?`,
          ask: ['La forza elettromotrice indotta', 'Il flusso finale', 'La corrente'],
          formula: [R`$|\varepsilon| = N A\,\Delta B/\Delta t$`, R`$|\varepsilon| = A\,\Delta B/\Delta t$`, R`$|\varepsilon| = NAB\Delta t$`],
          ans: { kind: 'num', v: emf, u: 'V' },
          steps: [`A = ${A}·10⁻⁴ m²`, `ΔΦ (per spira) = ${fmt(A * 1e-4 * dB)} Wb`, `ε = ${N}·${fmt(A * 1e-4 * dB)}/${fmt(dt)} = ${fmt(emf)} V`], hint: 'Moltiplica per il numero di spire; cm² → m².',
          errs: [[A * 1e-4 * dB / dt, 'Hai dimenticato il numero di spire N.'], [N * A * dB / dt, 'Non hai convertito i cm² in m².']],
        }
      }),
    ],
  }),
]
