import { T, c, f, q, n, x, fmt, g } from './dsl'
const R = String.raw

export const fis3 = [
  T('f3-statica', 'Pressione, densità, Stevino e Pascal', [
    'Fluidi e solidi: caratteristiche', 'Pressione e densità', 'Legge di Stevino', 'Principio di Pascal', 'Misura della pressione: Torricelli e manometro',
  ], {
    prereq: ['f1-misure', 'f2-dinamica'],
    concepts: [
      c('press', 'Pressione e densità', 'must',
        R`Un fluido non ha forma propria e non sopporta sforzi di taglio: trasmette forze perpendicolari alle superfici. Pressione $p = F_\perp/A$ (Pa); densità $\rho = m/V$ (kg/m³).`,
        'Tutta l’idrostatica e l’emodinamica si scrivono in termini di pressione.',
        R`$1\ \text{atm} = 1{,}013\times10^5\ \text{Pa} = 760\ \text{mmHg}$; $1\ \text{mmHg} \approx 133\ \text{Pa}$. Acqua: $\rho = 1000$ kg/m³; sangue ≈ 1060 kg/m³.`,
        'La pressione è uno scalare: in un punto di un fluido in quiete agisce ugualmente in tutte le direzioni.',
        'Dimenticare di convertire cm² in m² nel calcolo di F/A.'),
      c('stevino', 'Legge di Stevino', 'must',
        R`In un liquido in quiete $p = p_0 + \rho g h$, con $h$ profondità sotto la superficie libera.`,
        'Spiega la differenza di pressione arteriosa tra testa e piedi e il funzionamento delle flebo.',
        'Punti alla stessa profondità dello stesso liquido hanno la stessa pressione, qualunque sia la forma del recipiente.',
        'In acqua la pressione aumenta di circa 1 atm ogni 10 m. Vasi comunicanti: stessa quota del liquido. La pressione “relativa” (manometrica) è $\\rho g h$, l’assoluta include $p_0$.',
        'Usare la distanza dal fondo invece della profondità dalla superficie.'),
      c('pascal', 'Principio di Pascal', 'must',
        'Una variazione di pressione applicata a un fluido incomprimibile in quiete si trasmette inalterata in ogni punto del fluido.',
        'È alla base del torchio idraulico e delle siringhe.',
        R`Torchio: $\frac{F_1}{A_1} = \frac{F_2}{A_2}$ → la forza si moltiplica per il rapporto delle aree.`,
        'La forza aumenta, ma il lavoro no: il pistone grande si sposta molto meno ($A_1 d_1 = A_2 d_2$).',
        'Usare il rapporto dei raggi invece di quello delle aree (va elevato al quadrato).'),
      c('misura', 'Misura della pressione', 'useful',
        R`Torricelli: la pressione atmosferica sostiene una colonna di mercurio di 760 mm ($p_0 = \rho_{Hg} g h$). Il manometro misura la differenza rispetto all’atmosfera (pressione relativa).`,
        'La pressione arteriosa (120/80 mmHg) è una pressione relativa.',
        'mmHg = altezza di colonna di mercurio: $p = \\rho_{Hg} g h$ con $\\rho_{Hg} = 13\\,600$ kg/m³.',
        'Lo sfigmomanometro va tenuto all’altezza del cuore, altrimenti si aggiunge o sottrae $\\rho g h$.',
        'Confondere pressione assoluta e relativa.'),
    ],
    formulas: [
      f('p', 'Pressione', R`p = \frac{F_\perp}{A}`, R`p|pressione|Pa;F_\perp|forza perpendicolare|N;A|area|m²`, 'Forze distribuite su superfici.', 'Forza e area date.', R`$F = pA$`, R`600 N su 0,03 m² → 20 kPa`, 'Area in m².'),
      f('stevino', 'Legge di Stevino', R`p = p_0 + \rho g h`, R`p_0|pressione in superficie|Pa;\rho|densità del liquido|kg/m³;h|profondità|m`, 'Pressione a una certa profondità in un liquido in quiete.', 'Profondità, colonne di liquido, dislivelli.', R`$h = \frac{p - p_0}{\rho g}$`, R`10 m d’acqua: $\Delta p = 1000\cdot9{,}8\cdot10 \approx 9{,}8\times10^4$ Pa`, 'Vale per fluidi in quiete e incomprimibili.'),
      f('pascal', 'Torchio idraulico (Pascal)', R`\frac{F_1}{A_1} = \frac{F_2}{A_2}`, R`F_1, F_2|forze sui pistoni|N;A_1, A_2|aree dei pistoni|m²`, 'Trasmissione di pressione.', 'Due pistoni di sezioni diverse.', R`$F_2 = F_1 \frac{A_2}{A_1} = F_1\left(\frac{r_2}{r_1}\right)^2$`, 'Raggi in rapporto 1:5 → forza ×25', 'Il rapporto dei raggi va al quadrato.'),
      f('mmhg', 'Conversioni di pressione', R`1\ \text{atm} = 760\ \text{mmHg} = 1{,}013\times10^{5}\ \text{Pa}`, R`\text{mmHg}|millimetri di mercurio|—`, 'Pressioni fisiologiche e gas.', 'Dati in mmHg, atm, cmH₂O.', R`$1\ \text{mmHg} = 133{,}3$ Pa`, R`120 mmHg ≈ 16 kPa`, 'Nelle formule usa Pa.'),
    ],
    questions: [
      q('teoria', 'stevino', 'Tre recipienti di forma diversa contengono acqua alla stessa altezza. La pressione sul fondo è:', ['Uguale in tutti', 'Maggiore nel più largo', 'Maggiore nel più stretto', 'Dipende dalla massa d’acqua'], 'Dipende solo da ρ, g e h (paradosso idrostatico).'),
      n('applicazione', 'stevino', 'Di quanto aumenta la pressione (in Pa) scendendo di 2 m sott’acqua? (ρ = 1000 kg/m³, g = 9,8 m/s²)', 19600, 'Pa', 'Δp = ρgh = 1000·9,8·2.'),
      q('formule', 'pascal', 'Nel torchio idraulico il pistone grande ha raggio triplo del piccolo. La forza è moltiplicata per:', ['9', '3', '6', '27'], 'Le aree stanno come i raggi al quadrato.'),
      q('teoria', 'misura', 'La pressione arteriosa “120 mmHg” è:', ['Una pressione relativa all’atmosfera', 'Una pressione assoluta', 'Una forza', 'Una pressione parziale'], 'Il manometro misura rispetto alla pressione atmosferica.'),
      q('formule', 'press', 'Una atmosfera corrisponde a circa:', ['760 mmHg', '100 mmHg', '1000 Pa', '10 Pa'], R`$1{,}013\times10^5$ Pa = 760 mmHg.`),
      n('applicazione', 'press', 'Una persona di 600 N poggia su 0,04 m². Pressione esercitata (Pa)?', 15000, 'Pa', '600/0,04.'),
      q('applicazione', 'stevino', 'In piedi, la pressione arteriosa ai piedi rispetto al cuore è:', ['Maggiore', 'Minore', 'Uguale', 'Nulla'], 'I piedi sono più in basso: si aggiunge ρgh.'),
      q('teoria', 'press', 'Cosa distingue un fluido da un solido?', ['Non sopporta sforzi di taglio e assume la forma del recipiente', 'Ha densità sempre minore', 'È sempre incomprimibile', 'Non esercita pressione'], 'Un fluido scorre sotto sforzi tangenziali.'),
    ],
    exercises: [
      x('base', 'Pressione in profondità', (r) => {
        const h = r.pick([0.5, 1.2, 3, 5, 8, 15])
        return {
          text: `Calcola la pressione relativa (manometrica) a ${fmt(h)} m di profondità in acqua (ρ = 1000 kg/m³, g = 9,8 m/s²).`,
          ask: ['La pressione dovuta alla colonna d’acqua', 'La pressione assoluta', 'La forza sul fondo'],
          formula: [R`$\Delta p = \rho g h$`, R`$\Delta p = \rho h$`, R`$\Delta p = \rho g / h$`],
          ans: { kind: 'num', v: 1000 * g * h, u: 'Pa' },
          steps: [`Δp = 1000 · 9,8 · ${fmt(h)} = ${fmt(1000 * g * h)} Pa`], hint: 'Relativa = senza la pressione atmosferica.',
          errs: [[1000 * g * h + 101300, 'Hai aggiunto la pressione atmosferica: la richiesta è la pressione relativa.'], [1000 * h, 'Manca g.']],
        }
      }),
      x('intermedio', 'Torchio idraulico', (r) => {
        const r1 = r.pick([1, 2, 2.5]); const k = r.pick([3, 4, 5, 6]); const r2 = r1 * k; const F1 = r.pick([20, 50, 80, 100])
        return {
          text: `In un sollevatore idraulico il pistone piccolo ha raggio ${fmt(r1)} cm, quello grande ${fmt(r2)} cm. Si applica ${F1} N al piccolo. Quale forza si ottiene sul grande?`,
          ask: ['La forza sul pistone grande', 'La pressione nel fluido', 'Lo spostamento del pistone'],
          formula: [R`$F_2 = F_1 (r_2/r_1)^2$`, R`$F_2 = F_1\, r_2/r_1$`, R`$F_2 = F_1\, r_1/r_2$`],
          ans: { kind: 'num', v: F1 * k * k, u: 'N' },
          steps: ['Pascal: F₁/A₁ = F₂/A₂, con A = πr²', `F₂ = ${F1} · (${fmt(r2)}/${fmt(r1)})² = ${F1} · ${k * k} = ${F1 * k * k} N`], hint: 'Le aree dipendono dal quadrato del raggio.',
          errs: [[F1 * k, 'Hai usato il rapporto dei raggi: le aree vanno come r².']],
        }
      }),
      x('esame', 'Pressione arteriosa testa–piedi', (r) => {
        const h = r.pick([1.1, 1.2, 1.3, 1.4]); const rho = 1060
        const dp = rho * g * h; const mm = dp / 133.3
        return {
          text: `In una persona in piedi i piedi si trovano ${fmt(h)} m sotto il cuore. Di quanti mmHg la pressione arteriosa ai piedi supera quella al cuore? (ρ sangue = 1060 kg/m³, 1 mmHg = 133,3 Pa)`,
          ask: ['La differenza di pressione in mmHg', 'La pressione assoluta ai piedi', 'La velocità del sangue'],
          formula: [R`$\Delta p = \rho g h$, poi Pa → mmHg`, R`$\Delta p = \tfrac12\rho v^2$`, R`$\Delta p = \rho h$`],
          ans: { kind: 'num', v: mm, u: 'mmHg' },
          steps: [`Δp = 1060 · 9,8 · ${fmt(h)} = ${fmt(dp)} Pa`, `In mmHg: ${fmt(dp)} / 133,3 = ${fmt(mm)} mmHg`], hint: 'Stevino tra due quote, poi converti.',
          errs: [[dp, 'Il risultato è in Pa: va convertito in mmHg.']],
        }
      }),
    ],
  }),

  T('f3-archimede', 'Principio di Archimede e galleggiamento', [
    'Principio di Archimede', 'Condizioni di galleggiamento', 'Peso apparente',
  ], {
    prereq: ['f3-statica'],
    concepts: [
      c('spinta', 'Spinta di Archimede', 'must',
        R`Un corpo immerso riceve una spinta verso l’alto pari al peso del fluido spostato: $S = \rho_{fl}\,V_{imm}\,g$.`,
        'Galleggiamento, peso apparente, densità dei tessuti.',
        R`Nella spinta compare la densità del FLUIDO e il volume IMMERSO.`,
        'Origine: la pressione sul fondo del corpo (più profondo) è maggiore di quella sulla parte superiore (Stevino).',
        'Usare la densità del corpo nella formula della spinta.'),
      c('gall', 'Galleggiamento', 'must',
        R`Se $\rho_{corpo} < \rho_{fl}$ il corpo galleggia, con frazione immersa $\frac{V_{imm}}{V} = \frac{\rho_{corpo}}{\rho_{fl}}$. Se maggiore affonda; se uguale resta in equilibrio a qualsiasi profondità.`,
        'Classico quesito: iceberg, legno, corpo umano in acqua.',
        'Galleggiamento: spinta = peso del corpo.',
        R`Ghiaccio (917 kg/m³) in acqua: ≈ 92% immerso. Peso apparente di un corpo totalmente immerso: $P_{app} = P - S = (\rho_c - \rho_{fl})Vg$.`,
        'Pensare che un corpo galleggiante riceva una spinta maggiore del suo peso.'),
    ],
    formulas: [
      f('S', 'Spinta di Archimede', R`S = \rho_{fl}\, V_{imm}\, g`, R`S|spinta|N;\rho_{fl}|densità del fluido|kg/m³;V_{imm}|volume immerso|m³`, 'Corpi immersi o galleggianti.', 'Immerso, galleggia, peso apparente.', R`$V_{imm} = S/(\rho_{fl}g)$`, R`1 L immerso in acqua → 9,8 N`, 'Volume in m³ (1 L = 10⁻³ m³).'),
      f('frazione', 'Frazione immersa', R`\frac{V_{imm}}{V} = \frac{\rho_c}{\rho_{fl}}`, R`\rho_c|densità del corpo|kg/m³`, 'Corpo che galleggia.', '“Quale frazione emerge”.', R`$\rho_c = \rho_{fl}\,V_{imm}/V$`, R`Legno 600 kg/m³ in acqua → 60% immerso`, 'Frazione emersa = 1 − frazione immersa.'),
      f('papp', 'Peso apparente', R`P_{app} = P - S`, R`P|peso reale|N;S|spinta|N`, 'Pesate in acqua.', 'Dinamometro in acqua.', R`$\rho_c = \rho_{fl}\frac{P}{P - P_{app}}$`, R`P = 10 N, in acqua 6 N → S = 4 N`, 'Vale per corpi totalmente immersi.'),
    ],
    questions: [
      q('teoria', 'spinta', 'La spinta di Archimede dipende da:', ['Densità del fluido e volume immerso', 'Densità del corpo', 'Massa del corpo', 'Profondità a cui si trova il corpo'], R`$S = \rho_{fl}V_{imm}g$; non dipende dalla profondità (fluido incomprimibile).`),
      q('applicazione', 'gall', 'Un corpo di densità 800 kg/m³ galleggia in acqua. Frazione immersa:', ['80%', '20%', '100%', '8%'], '800/1000.'),
      n('applicazione', 'spinta', 'Spinta su un corpo di 2 L completamente immerso in acqua (N)?', 19.6, 'N', R`$1000\cdot2\times10^{-3}\cdot9{,}8$.`),
      q('teoria', 'gall', 'Un corpo galleggia in equilibrio. La spinta è:', ['Uguale al peso del corpo', 'Maggiore del peso', 'Minore del peso', 'Nulla'], 'Equilibrio delle forze.'),
      q('formule', 'spinta', 'Nella formula della spinta, ρ è la densità:', ['Del fluido', 'Del corpo', 'Media tra corpo e fluido', 'Dell’aria'], 'Peso del fluido spostato.'),
      n('applicazione', 'gall', 'Un oggetto pesa 12 N in aria e 8 N completamente immerso in acqua. Quanto vale la spinta (N)?', 4, 'N', 'S = P − P_app.'),
      q('applicazione', 'gall', 'Lo stesso blocco di legno galleggia in acqua dolce e in acqua salata. In acqua salata:', ['È immerso di meno', 'È immerso di più', 'È immerso uguale', 'Affonda'], 'Fluido più denso → serve meno volume immerso.'),
    ],
    exercises: [
      x('base', 'Spinta su un corpo immerso', (r) => {
        const V = r.pick([0.5, 1, 2, 3, 5])
        return {
          text: `Un oggetto di ${fmt(V)} L è completamente immerso in acqua (ρ = 1000 kg/m³). Calcola la spinta di Archimede.`,
          ask: ['La spinta verso l’alto', 'Il peso dell’oggetto', 'La densità dell’oggetto'],
          formula: [R`$S = \rho_{fl} V g$`, R`$S = \rho_{fl} V$`, R`$S = \rho_{fl} g / V$`],
          ans: { kind: 'num', v: 1000 * V * 1e-3 * g, u: 'N' },
          steps: [`V = ${fmt(V)} L = ${fmt(V * 1e-3)} m³`, `S = 1000 · ${fmt(V * 1e-3)} · 9,8 = ${fmt(V * g)} N`], hint: 'Converti i litri in m³.',
          errs: [[1000 * V * g, 'Non hai convertito i litri in m³ (1 L = 10⁻³ m³).']],
        }
      }),
      x('intermedio', 'Frazione emersa', (r) => {
        const rc = r.pick([500, 600, 700, 917]); const rf = r.pick([1000, 1030])
        const em = (1 - rc / rf) * 100
        return {
          text: `Un corpo di densità ${rc} kg/m³ galleggia in un liquido di densità ${rf} kg/m³. Quale percentuale del suo volume emerge?`,
          ask: ['La frazione emersa', 'La frazione immersa', 'La spinta'],
          formula: [R`$\frac{V_{em}}{V} = 1 - \frac{\rho_c}{\rho_{fl}}$`, R`$\frac{V_{em}}{V} = \frac{\rho_c}{\rho_{fl}}$`, R`$\frac{V_{em}}{V} = \frac{\rho_{fl}}{\rho_c}$`],
          ans: { kind: 'num', v: em, u: '%', tol: 0.04 },
          steps: [`Immersa: ${rc}/${rf} = ${fmt(rc / rf)}`, `Emersa: 1 − ${fmt(rc / rf)} = ${fmt(1 - rc / rf)} → ${fmt(em)}%`], hint: 'Prima la frazione immersa, poi il complemento.',
          errs: [[(rc / rf) * 100, 'Questa è la frazione immersa: chiedeva quella emersa.']],
        }
      }),
      x('esame', 'Densità da una pesata in acqua', (r) => {
        const P = r.pick([10, 12, 15, 20, 30]); const rho = r.pick([2000, 2500, 4000, 5000, 8000])
        const S = P * 1000 / rho; const Papp = P - S
        return {
          text: `Un campione pesa ${P} N in aria e ${fmt(Papp)} N quando è completamente immerso in acqua. Qual è la sua densità?`,
          ask: ['La densità del campione', 'Il volume dell’acqua', 'La massa del campione'],
          formula: [R`$\rho_c = \rho_{acqua}\,\frac{P}{P - P_{app}}$`, R`$\rho_c = \rho_{acqua}\,\frac{P_{app}}{P}$`, R`$\rho_c = P/V$`],
          ans: { kind: 'num', v: rho, u: 'kg/m³' },
          steps: [`Spinta: S = ${P} − ${fmt(Papp)} = ${fmt(S)} N`, R`$S = \rho_{a} V g$ e $P = \rho_c V g$ → $\rho_c/\rho_a = P/S$`, `ρ = 1000 · ${P}/${fmt(S)} = ${fmt(rho)} kg/m³`], hint: 'La spinta è la differenza tra i due pesi; poi fai il rapporto P/S.',
          errs: [[1000 * Papp / P, 'Hai invertito il rapporto.']],
        }
      }),
    ],
  }),

  T('f3-bernoulli', 'Portata, continuità e Bernoulli', [
    'Flusso e portata', 'Moto stazionario, laminare e turbolento', 'Equazione di continuità', 'Teorema di Bernoulli', 'Stenosi e aneurisma',
  ], {
    prereq: ['f3-statica', 'f2-energia'],
    concepts: [
      c('portata', 'Portata e continuità', 'must',
        R`Portata $Q = \Delta V/\Delta t = A\,v$ (m³/s). Per un fluido incomprimibile in moto stazionario $A_1v_1 = A_2v_2$.`,
        'La circolazione è un sistema di tubi: la continuità è la conservazione della massa.',
        R`Dove la sezione si restringe la velocità aumenta: $v \propto 1/r^2$.`,
        'Nei capillari la sezione TOTALE è enorme, perciò il sangue rallenta (≈ 1 mm/s) favorendo gli scambi, anche se ogni capillare è sottilissimo.',
        'Dimenticare che A = πr²: raggio dimezzato → velocità ×4, non ×2.'),
      c('bernoulli', 'Teorema di Bernoulli', 'must',
        R`Per un fluido ideale (incomprimibile, non viscoso, stazionario) lungo un tubo di flusso: $p + \tfrac12\rho v^2 + \rho g h = \text{costante}$.`,
        'È la conservazione dell’energia per unità di volume: spiega stenosi, aneurismi, effetto Venturi.',
        'A quota costante: dove la velocità aumenta la pressione diminuisce.',
        'Ogni termine ha unità di pressione (J/m³ = Pa). Con v = 0 si ritrova Stevino.',
        'Applicarlo a fluidi molto viscosi o tra punti di condotti diversi.'),
      c('stenosi', 'Stenosi e aneurisma', 'must',
        'Stenosi: restringimento → v aumenta, p diminuisce → il vaso tende a collassare, peggiorando l’ostruzione. Aneurisma: dilatazione → v diminuisce, p aumenta → la parete si dilata ulteriormente.',
        'Domanda d’esame frequente sull’applicazione biomedica di Bernoulli.',
        'Stenosi: v↑ p↓. Aneurisma: v↓ p↑.',
        'In entrambi i casi si crea un circolo vizioso; la stenosi favorisce anche flusso turbolento (soffi).',
        'Dire che nella stenosi la pressione aumenta “perché il vaso è più stretto”.'),
      c('regimi', 'Laminare e turbolento', 'useful',
        'Moto stazionario: in ogni punto la velocità non cambia nel tempo. Laminare: strati paralleli che non si mescolano. Turbolento: vortici, mescolamento, maggiore dissipazione e rumore.',
        'Il flusso sanguigno è normalmente laminare; diventa turbolento in stenosi o a velocità elevate.',
        'Il passaggio alla turbolenza avviene ad alta velocità, grande diametro, bassa viscosità.',
        R`Si usa il numero di Reynolds $Re = \rho v d/\eta$: sopra circa 2000 il moto tende a essere turbolento.`,
        'Pensare che turbolento significhi “più veloce” in ogni punto.'),
    ],
    formulas: [
      f('Q', 'Portata', R`Q = A\,v`, R`Q|portata|m³/s;A|sezione|m²;v|velocità media|m/s`, 'Volume che attraversa una sezione per unità di tempo.', 'L/min, mL/s, gittata cardiaca.', R`$v = Q/A$`, R`5 L/min = 8,3·10⁻⁵ m³/s`, '1 L/min = 1,67·10⁻⁵ m³/s.'),
      f('cont', 'Equazione di continuità', R`A_1 v_1 = A_2 v_2`, R`A|sezione|m²;v|velocità|m/s`, 'Variazioni di sezione nello stesso condotto.', 'Restringimenti, ramificazioni.', R`$v_2 = v_1 (r_1/r_2)^2$`, R`r dimezzato → v ×4`, 'Fluido incomprimibile, moto stazionario.'),
      f('bern', 'Teorema di Bernoulli', R`p_1 + \tfrac12\rho v_1^2 + \rho g h_1 = p_2 + \tfrac12\rho v_2^2 + \rho g h_2`, R`p|pressione|Pa;\rho|densità|kg/m³;v|velocità|m/s;h|quota|m`, 'Fluido ideale tra due punti dello stesso tubo di flusso.', 'Velocità e pressioni in punti diversi.', R`Stessa quota: $p_1 - p_2 = \tfrac12\rho(v_2^2 - v_1^2)$`, R`Sangue da 0,3 a 1,2 m/s → Δp ≈ 715 Pa`, 'Non vale per fluidi viscosi.'),
    ],
    questions: [
      q('teoria', 'stenosi', 'In corrispondenza di una stenosi arteriosa:', ['La velocità aumenta e la pressione diminuisce', 'La velocità diminuisce e la pressione aumenta', 'Velocità e pressione aumentano', 'Nulla cambia'], 'Continuità + Bernoulli.'),
      q('applicazione', 'portata', 'Il raggio di un condotto si dimezza. La velocità del fluido:', ['Quadruplica', 'Raddoppia', 'Si dimezza', 'Resta uguale'], R`$v \propto 1/r^2$.`),
      q('formule', 'bernoulli', 'Il teorema di Bernoulli esprime la conservazione:', ['Dell’energia', 'Della quantità di moto', 'Della carica', 'Della temperatura'], 'Energia per unità di volume.'),
      n('applicazione', 'portata', 'In un tubo di sezione 2 cm² scorre acqua a 0,5 m/s. Portata in m³/s?', 1e-4, 'm³/s', R`$2\times10^{-4}\cdot0{,}5 = 10^{-4}$ m³/s.`),
      q('teoria', 'stenosi', 'In un aneurisma, rispetto al vaso sano:', ['La pressione aumenta', 'La pressione diminuisce', 'La velocità aumenta', 'La portata aumenta'], 'Sezione maggiore → v minore → p maggiore.'),
      q('teoria', 'portata', 'Perché il sangue è lento nei capillari?', ['La sezione totale del letto capillare è molto grande', 'I capillari sono molto stretti', 'La viscosità aumenta', 'La pressione è nulla'], 'Q = A_tot · v.'),
      q('teoria', 'regimi', 'Il moto turbolento è favorito da:', ['Velocità elevate', 'Alta viscosità', 'Basse velocità', 'Tubi sottilissimi'], 'Re = ρvd/η.'),
    ],
    exercises: [
      x('base', 'Portata in un’arteria', (r) => {
        const d = r.pick([1, 1.6, 2, 2.5]); const v = r.pick([0.2, 0.3, 0.4, 0.5])
        const A = Math.PI * (d / 200) ** 2; const Q = A * v
        return {
          text: `Un’arteria ha diametro ${fmt(d)} cm e il sangue scorre a velocità media ${fmt(v)} m/s. Calcola la portata in m³/s.`,
          ask: ['La portata volumetrica', 'La pressione', 'La resistenza'],
          formula: [R`$Q = \pi r^2 v$`, R`$Q = \pi d^2 v$`, R`$Q = v/A$`],
          ans: { kind: 'num', v: Q, u: 'm³/s' },
          steps: [`r = ${fmt(d / 2)} cm = ${fmt(d / 200)} m`, `A = πr² = ${fmt(A)} m²`, `Q = A·v = ${fmt(Q)} m³/s`], hint: 'Attenzione: diametro, non raggio. E cm → m.',
          errs: [[Math.PI * (d / 100) ** 2 * v, 'Hai usato il diametro al posto del raggio.'], [Math.PI * (d / 2) ** 2 * v, 'Hai lasciato il raggio in cm.']],
        }
      }),
      x('intermedio', 'Velocità in un restringimento', (r) => {
        const v1 = r.pick([0.2, 0.25, 0.3, 0.4]); const k = r.pick([2, 3])
        return {
          text: `Il sangue scorre a ${fmt(v1)} m/s in un vaso. In una stenosi il raggio si riduce a 1/${k} del valore normale. Quanto vale la velocità nella stenosi?`,
          ask: ['La velocità nel tratto ristretto', 'La pressione nel tratto ristretto', 'La portata'],
          formula: [R`$v_2 = v_1 (r_1/r_2)^2$`, R`$v_2 = v_1\, r_1/r_2$`, R`$v_2 = v_1\, r_2/r_1$`],
          ans: { kind: 'num', v: v1 * k * k, u: 'm/s' },
          steps: ['Continuità: A₁v₁ = A₂v₂, con A ∝ r²', `v₂ = ${fmt(v1)} · ${k}² = ${fmt(v1 * k * k)} m/s`], hint: 'L’area dipende dal raggio al quadrato.',
          errs: [[v1 * k, 'Hai usato il rapporto dei raggi senza elevare al quadrato.'], [v1 / k / k, 'Hai invertito: nel restringimento la velocità aumenta.']],
        }
      }),
      x('esame', 'Caduta di pressione in una stenosi', (r) => {
        const v1 = r.pick([0.2, 0.3, 0.4]); const k = r.pick([2, 3]); const v2 = v1 * k * k; const rho = 1060
        const dp = 0.5 * rho * (v2 * v2 - v1 * v1)
        return {
          text: `In un’arteria orizzontale il sangue (ρ = 1060 kg/m³) scorre a ${fmt(v1)} m/s; in una stenosi il raggio è 1/${k} del normale. Trattando il sangue come fluido ideale, di quanto diminuisce la pressione nella stenosi (Pa)?`,
          ask: ['La diminuzione di pressione', 'La velocità nella stenosi', 'La portata'],
          formula: [R`Continuità, poi $\Delta p = \tfrac12\rho(v_2^2 - v_1^2)$`, R`$\Delta p = \rho g h$`, R`$\Delta p = \tfrac12\rho v_1^2$`],
          ans: { kind: 'num', v: dp, u: 'Pa' },
          steps: [`Continuità: v₂ = ${fmt(v1)}·${k * k} = ${fmt(v2)} m/s`, `Δp = ½ · 1060 · (${fmt(v2)}² − ${fmt(v1)}²) = ${fmt(dp)} Pa`, `≈ ${fmt(dp / 133.3)} mmHg`], hint: 'Prima trova v₂ con la continuità.',
          errs: [[0.5 * rho * v2 * v2, 'Hai trascurato il termine ½ρv₁² nel tratto sano.'], [rho * (v2 * v2 - v1 * v1), 'Manca il fattore ½.']],
        }
      }),
    ],
  }),

  T('f3-viscosita', 'Viscosità, Poiseuille e resistenze idrauliche', [
    'Fluidi reali e viscosità', 'Moto laminare e profilo parabolico', 'Gradiente di velocità', 'Legge di Poiseuille', 'Resistenze idrauliche in serie e in parallelo',
  ], {
    prereq: ['f3-bernoulli'],
    concepts: [
      c('visc', 'Viscosità', 'must',
        R`La viscosità $\eta$ (Pa·s) misura l’attrito interno tra strati di fluido. Nel moto laminare in un tubo il profilo di velocità è parabolico: massimo al centro, nullo alle pareti.`,
        'Nei fluidi reali serve una differenza di pressione per mantenere il flusso: è il lavoro del cuore.',
        'La forza viscosa è proporzionale al gradiente di velocità tra gli strati.',
        R`Acqua a 20 °C: $\eta \approx 10^{-3}$ Pa·s; sangue ≈ 3–4·10⁻³ Pa·s (aumenta con l’ematocrito). La viscosità dei liquidi diminuisce con la temperatura.`,
        'Pensare che con la viscosità valga ancora Bernoulli senza perdite.'),
      c('pois', 'Legge di Poiseuille', 'must',
        R`Per moto laminare in un tubo cilindrico: $Q = \frac{\pi r^4 \Delta p}{8\eta L}$. Definendo la resistenza idraulica $R = \frac{8\eta L}{\pi r^4}$: $\Delta p = R\,Q$ (analoga alla legge di Ohm).`,
        'Spiega perché la vasocostrizione regola così efficacemente il flusso.',
        R`Dipendenza dalla quarta potenza del raggio: r dimezzato → R ×16, Q ÷16 (a Δp costante).`,
        'Le arteriole sono il principale sito di resistenza periferica proprio per l’effetto r⁴.',
        'Usare r² (come nella continuità) invece di r⁴.'),
      c('rserie', 'Resistenze in serie e in parallelo', 'must',
        R`Serie: $R = R_1 + R_2 + \dots$ (stessa portata). Parallelo: $\frac{1}{R} = \frac{1}{R_1} + \frac{1}{R_2} + \dots$ (stessa Δp).`,
        'Il sistema circolatorio alterna tratti in serie e letti in parallelo.',
        'In parallelo la resistenza equivalente è minore della più piccola.',
        'Molti capillari in parallelo hanno resistenza complessiva bassa nonostante ognuno sia sottilissimo.',
        'Sommare direttamente resistenze in parallelo.'),
    ],
    formulas: [
      f('pois', 'Legge di Poiseuille', R`Q = \frac{\pi r^4\,\Delta p}{8\,\eta\,L}`, R`Q|portata|m³/s;r|raggio del tubo|m;\Delta p|differenza di pressione|Pa;\eta|viscosità|Pa·s;L|lunghezza|m`, 'Moto laminare di fluido viscoso in un tubo.', 'Viscosità, lunghezza, raggio del vaso.', R`$\Delta p = \frac{8\eta L Q}{\pi r^4}$`, R`r ×2 → Q ×16`, 'Solo moto laminare.'),
      f('Ridr', 'Resistenza idraulica', R`R = \frac{8\,\eta\,L}{\pi r^4} \qquad \Delta p = R\,Q`, R`R|resistenza idraulica|Pa·s/m³`, 'Analogia con la legge di Ohm.', 'Resistenza periferica, Δp e portata.', R`$Q = \Delta p / R$`, R`Δp = 100 Pa, R = 10⁶ Pa·s/m³ → Q = 10⁻⁴ m³/s`, 'Δp ↔ V, Q ↔ I.'),
      f('Rsp', 'Resistenze in serie e parallelo', R`R_s = \sum R_i \qquad \frac{1}{R_p} = \sum \frac{1}{R_i}`, R`R_i|resistenze|Pa·s/m³`, 'Reti di vasi.', 'Vasi uno dopo l’altro / ramificazioni.', R`Due uguali in parallelo: $R/2$`, R`Due da 4 in parallelo → 2`, 'Stesse regole delle resistenze elettriche.'),
    ],
    questions: [
      q('formule', 'pois', 'Secondo Poiseuille, a Δp costante, se il raggio di un vaso si dimezza la portata:', ['Diventa 1/16', 'Diventa 1/4', 'Si dimezza', 'Raddoppia'], R`$Q \propto r^4$.`),
      q('teoria', 'visc', 'Nel moto laminare di un fluido viscoso in un tubo la velocità è:', ['Massima al centro e nulla alle pareti', 'Uguale in tutti i punti', 'Massima alle pareti', 'Nulla al centro'], 'Profilo parabolico.'),
      q('teoria', 'rserie', 'Due vasi uguali in parallelo hanno resistenza equivalente:', ['Metà di quella di uno', 'Doppia', 'Uguale', 'Quadrupla'], '1/R = 2/R₁.'),
      n('applicazione', 'pois', 'Un tubo ha R = 2·10⁸ Pa·s/m³ e Δp = 4000 Pa. Portata (m³/s)?', 2e-5, 'm³/s', 'Q = Δp/R.'),
      q('teoria', 'pois', 'Il principale sito di resistenza nel circolo sistemico sono:', ['Le arteriole', 'L’aorta', 'Le vene cave', 'I capillari presi singolarmente'], 'Raggio piccolo e regolabile (r⁴).'),
      q('applicazione', 'visc', 'Un aumento dell’ematocrito (sangue più viscoso), a parità di Δp, fa:', ['Diminuire la portata', 'Aumentare la portata', 'Non cambiare nulla', 'Diminuire la resistenza'], R`$R \propto \eta$.`),
      q('formule', 'rserie', 'Tre resistenze idrauliche in serie R, 2R, 3R hanno equivalente:', ['6R', 'R/6', '6R/11', 'R'], 'In serie si sommano.'),
    ],
    exercises: [
      x('base', 'Effetto del raggio sulla portata', (r) => {
        const k = r.pick([0.5, 0.8, 0.9, 1.2, 2]); const Q0 = r.pick([5, 10, 20])
        return {
          text: `In un vaso scorrono ${Q0} mL/s. Se il raggio diventa ${fmt(k)} volte quello iniziale (stessa Δp, L, η), quale sarà la nuova portata in mL/s?`,
          ask: ['La nuova portata', 'La nuova velocità', 'La nuova pressione'],
          formula: [R`$Q \propto r^4$`, R`$Q \propto r^2$`, R`$Q \propto r$`],
          ans: { kind: 'num', v: Q0 * k ** 4, u: 'mL/s' },
          steps: [`Q₂ = Q₁ · (${fmt(k)})⁴ = ${Q0} · ${fmt(k ** 4)} = ${fmt(Q0 * k ** 4)} mL/s`], hint: 'Poiseuille: quarta potenza del raggio.',
          errs: [[Q0 * k * k, 'Hai usato r²: in Poiseuille la portata dipende da r⁴.']],
        }
      }),
      x('intermedio', 'Differenza di pressione', (r) => {
        const Q = r.pick([1, 2, 5]) * 1e-6; const Rr = r.pick([2, 4, 5, 8]) * 1e8
        return {
          text: `Un tratto vascolare ha resistenza idraulica ${fmt(Rr)} Pa·s/m³ e portata ${fmt(Q * 1e6)} mL/s. Quale Δp serve ai suoi capi (Pa)?`,
          ask: ['La differenza di pressione', 'La resistenza', 'La viscosità'],
          formula: [R`$\Delta p = R\,Q$`, R`$\Delta p = Q/R$`, R`$\Delta p = R/Q$`],
          ans: { kind: 'num', v: Rr * Q, u: 'Pa' },
          steps: [`Q = ${fmt(Q * 1e6)} mL/s = ${fmt(Q)} m³/s`, `Δp = ${fmt(Rr)} · ${fmt(Q)} = ${fmt(Rr * Q)} Pa`], hint: 'Converti mL in m³ (1 mL = 10⁻⁶ m³).',
          errs: [[Rr * Q * 1e6, 'Non hai convertito i mL/s in m³/s.']],
        }
      }),
      x('esame', 'Vasi in parallelo e in serie', (r) => {
        const R1 = r.pick([2, 3, 4, 6]); const R2 = r.pick([3, 4, 6, 12]); const R3 = r.pick([1, 2, 5])
        const Rp = (R1 * R2) / (R1 + R2); const Rt = Rp + R3
        return {
          text: `Due vasi di resistenza ${R1}·10⁸ e ${R2}·10⁸ Pa·s/m³ sono in parallelo; il loro insieme è in serie con un vaso da ${R3}·10⁸ Pa·s/m³. Resistenza totale (in unità di 10⁸ Pa·s/m³)?`,
          ask: ['La resistenza equivalente totale', 'La portata in ciascun vaso', 'La pressione media'],
          formula: [R`Parallelo $\frac{R_1R_2}{R_1+R_2}$, poi $+R_3$`, R`$R_1 + R_2 + R_3$`, R`$\frac{1}{R_1}+\frac{1}{R_2}+\frac{1}{R_3}$`],
          ans: { kind: 'num', v: Rt, u: '×10⁸ Pa·s/m³' },
          steps: [`Parallelo: ${R1}·${R2}/(${R1}+${R2}) = ${fmt(Rp)}`, `Serie: ${fmt(Rp)} + ${R3} = ${fmt(Rt)}`], hint: 'Risolvi prima il parallelo.',
          errs: [[R1 + R2 + R3, 'Hai sommato anche le resistenze in parallelo.'], [1 / R1 + 1 / R2 + R3, 'Hai dimenticato di invertire 1/Rp.']],
        }
      }),
    ],
  }),

  T('f3-superficie', 'Tensione superficiale, capillarità e Laplace', [
    'Tensione superficiale', 'Capillarità', 'Interfacce piane e curve', 'Pressione di curvatura: legge di Laplace',
  ], {
    prereq: ['f3-statica'],
    concepts: [
      c('tens', 'Tensione superficiale', 'must',
        R`Le molecole in superficie hanno meno legami: la superficie tende a ridursi. $\gamma = F/L$ (N/m) = energia per unità di area (J/m²).`,
        'Spiega gocce sferiche, insetti sull’acqua, ruolo del surfattante polmonare.',
        'I tensioattivi (sapone, surfattante) riducono γ.',
        'Acqua a 20 °C: γ ≈ 0,073 N/m, valore elevato dovuto ai legami a idrogeno. γ diminuisce all’aumentare della temperatura.',
        'Confondere tensione superficiale (N/m) con pressione (N/m²).'),
      c('capill', 'Capillarità', 'useful',
        R`In un tubo sottile un liquido che bagna (adesione > coesione, es. acqua nel vetro) sale; uno che non bagna (mercurio) scende. Legge di Jurin: $h = \frac{2\gamma\cos\theta}{\rho g r}$.`,
        'Risalita dei liquidi nei tessuti, pipette capillari.',
        'h è inversamente proporzionale al raggio: tubo più sottile → risalita maggiore.',
        'θ è l’angolo di contatto: < 90° menisco concavo (risale), > 90° menisco convesso (scende).',
        'Pensare che la risalita dipenda dalla lunghezza del tubo.'),
      c('laplace', 'Legge di Laplace', 'must',
        R`Attraverso un’interfaccia curva c’è una differenza di pressione: per una superficie sferica $\Delta p = \frac{2\gamma}{r}$ (bolla di sapone, due superfici: $4\gamma/r$). Per un vaso cilindrico: $T = \Delta p \cdot r$.`,
        'Alveoli: senza surfattante quelli piccoli si svuoterebbero in quelli grandi; aneurismi: la tensione di parete cresce col raggio.',
        'Più piccolo il raggio, maggiore la pressione necessaria (a parità di γ).',
        'Il surfattante riduce γ soprattutto negli alveoli piccoli, stabilizzandoli e riducendo il lavoro respiratorio.',
        'Dimenticare il fattore 2 (sfera) o 4 (bolla con due superfici).'),
    ],
    formulas: [
      f('gamma', 'Tensione superficiale', R`\gamma = \frac{F}{L} = \frac{\Delta E}{\Delta A}`, R`\gamma|tensione superficiale|N/m;L|lunghezza del bordo|m`, 'Forze lungo un bordo liquido.', 'N/m, lamine, anelli.', R`$F = \gamma L$`, R`γ = 0,07 N/m, L = 0,1 m → 7 mN`, 'Una lamina ha due facce: F = 2γL.'),
      f('jurin', 'Legge di Jurin (capillarità)', R`h = \frac{2\gamma\cos\theta}{\rho g r}`, R`h|risalita|m;\theta|angolo di contatto|°;r|raggio del capillare|m`, 'Risalita/discesa nei capillari.', 'Tubo sottile immerso in un liquido.', R`$r = \frac{2\gamma\cos\theta}{\rho g h}$`, R`Acqua, r = 0,5 mm, θ = 0 → h ≈ 3 cm`, 'r in metri.'),
      f('laplace', 'Legge di Laplace (sfera)', R`\Delta p = \frac{2\gamma}{r}`, R`\Delta p|pressione interna − esterna|Pa;r|raggio di curvatura|m`, 'Gocce, alveoli, bolle.', 'Raggio di una superficie curva.', R`Bolla di sapone: $4\gamma/r$`, R`γ = 0,05 N/m, r = 0,1 mm → 1000 Pa`, 'Fattore 2 o 4.'),
    ],
    questions: [
      q('teoria', 'laplace', 'Due alveoli con la stessa γ e raggi diversi: la pressione interna è maggiore in quello', ['Più piccolo', 'Più grande', 'Uguale nei due', 'Dipende dal volume d’aria'], R`$\Delta p = 2\gamma/r$.`),
      q('teoria', 'tens', 'Il surfattante polmonare:', ['Riduce la tensione superficiale', 'Aumenta la tensione superficiale', 'Aumenta la viscosità', 'Aumenta la pressione alveolare'], 'Stabilizza gli alveoli piccoli.'),
      q('formule', 'tens', 'L’unità di misura della tensione superficiale è:', ['N/m', 'N/m²', 'Pa·s', 'J'], 'Forza per unità di lunghezza.'),
      q('applicazione', 'capill', 'Dimezzando il raggio di un capillare, la risalita dell’acqua:', ['Raddoppia', 'Si dimezza', 'Quadruplica', 'Non cambia'], R`$h \propto 1/r$.`),
      n('applicazione', 'laplace', 'Una goccia d’acqua (γ = 0,07 N/m) ha raggio 1 mm. Sovrapressione interna (Pa)?', 140, 'Pa', R`$2\cdot0{,}07/10^{-3}$.`),
      q('teoria', 'capill', 'Il mercurio in un capillare di vetro:', ['Scende sotto il livello esterno', 'Risale', 'Resta allo stesso livello', 'Evapora'], 'Non bagna il vetro (θ > 90°).'),
      q('teoria', 'tens', 'All’aumentare della temperatura la tensione superficiale dell’acqua:', ['Diminuisce', 'Aumenta', 'Non cambia', 'Si annulla a 37 °C'], 'L’agitazione termica indebolisce le interazioni.'),
    ],
    exercises: [
      x('base', 'Pressione in una goccia', (r) => {
        const gm = r.pick([0.05, 0.06, 0.07]); const rr = r.pick([0.5, 1, 2])
        const dp = 2 * gm / (rr * 1e-3)
        return {
          text: `Una goccia di raggio ${fmt(rr)} mm ha tensione superficiale ${fmt(gm)} N/m. Calcola la differenza tra pressione interna ed esterna.`,
          ask: ['La sovrapressione interna', 'La forza superficiale', 'La massa della goccia'],
          formula: [R`$\Delta p = 2\gamma/r$`, R`$\Delta p = \gamma/r$`, R`$\Delta p = 4\gamma/r$`],
          ans: { kind: 'num', v: dp, u: 'Pa' },
          steps: [`r = ${fmt(rr)} mm = ${fmt(rr * 1e-3)} m`, `Δp = 2·${fmt(gm)}/${fmt(rr * 1e-3)} = ${fmt(dp)} Pa`], hint: 'Una goccia ha una sola superficie.',
          errs: [[2 * gm / rr, 'Non hai convertito i mm in m.'], [4 * gm / (rr * 1e-3), 'Il fattore 4 vale per le bolle di sapone (due superfici).']],
        }
      }),
      x('intermedio', 'Risalita capillare', (r) => {
        const rr = r.pick([0.1, 0.2, 0.25, 0.5]); const gm = 0.073
        const h = 2 * gm / (1000 * g * rr * 1e-3)
        return {
          text: `Un capillare di vetro di raggio ${fmt(rr)} mm è immerso in acqua (γ = 0,073 N/m, angolo di contatto ≈ 0°). Di quanto risale l’acqua (in m)?`,
          ask: ['L’altezza di risalita', 'La pressione sul fondo', 'La tensione superficiale'],
          formula: [R`$h = \frac{2\gamma\cos\theta}{\rho g r}$`, R`$h = \frac{\gamma}{\rho g r}$`, R`$h = \frac{2\gamma r}{\rho g}$`],
          ans: { kind: 'num', v: h, u: 'm' },
          steps: [`h = 2·0,073·1 / (1000·9,8·${fmt(rr * 1e-3)}) = ${fmt(h)} m`], hint: 'cos 0° = 1; raggio in metri.',
          errs: [[h / 2, 'Manca il fattore 2.']],
        }
      }),
    ],
  }),
]
