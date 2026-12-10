import { T, c, f, q, n, x, fmt, g } from './dsl'
const R = String.raw

export const fis4 = [
  T('f4-onde', 'Oscillatore armonico e grandezze delle onde', [
    'Onde meccaniche: propagazione di energia in un mezzo', 'Oscillatore armonico', 'Frequenza, periodo, pulsazione e lunghezza d’onda', 'Velocità di propagazione', 'Equazione dell’onda armonica', 'Onde trasversali e longitudinali',
  ], {
    prereq: ['f2-parabolico', 'f2-dinamica'],
    concepts: [
      c('arm', 'Oscillatore armonico', 'must',
        R`Moto con forza di richiamo proporzionale allo spostamento ($F = -kx$): $x(t) = A\cos(\omega t + \varphi)$. Massa-molla: $\omega = \sqrt{k/m}$, $T = 2\pi\sqrt{m/k}$. Pendolo (piccole oscillazioni): $T = 2\pi\sqrt{L/g}$.`,
        'È il modello della sorgente di ogni onda armonica.',
        'Il periodo non dipende dall’ampiezza (isocronismo).',
        'Energia: si scambia tra cinetica (massima al centro) e potenziale (massima agli estremi); totale $\\tfrac12 kA^2$.',
        'Pensare che il periodo del pendolo dipenda dalla massa.'),
      c('grand', 'Grandezze di un’onda', 'must',
        R`Periodo $T$ (s), frequenza $f = 1/T$ (Hz), pulsazione $\omega = 2\pi f$ (rad/s), lunghezza d’onda $\lambda$ (m), velocità $v = \lambda f$.`,
        'Gli esercizi su onde, suono, ultrasuoni ed EM usano tutti $v = \\lambda f$.',
        R`La frequenza dipende dalla sorgente; la velocità dipende dal mezzo; quindi $\lambda = v/f$ cambia cambiando mezzo.`,
        R`Onda armonica: $y(x,t) = A\sin(kx - \omega t)$ con numero d’onda $k = 2\pi/\lambda$; $v = \omega/k$.`,
        'Credere che passando da aria ad acqua cambi la frequenza del suono.'),
      c('tipi', 'Trasversali e longitudinali', 'must',
        'Un’onda meccanica trasporta energia, non materia, e richiede un mezzo. Trasversale: oscillazione perpendicolare alla propagazione (corda). Longitudinale: oscillazione parallela (suono nei fluidi: compressioni e rarefazioni).',
        'Spiega perché il suono non si propaga nel vuoto.',
        'Le onde meccaniche nei fluidi sono solo longitudinali (i fluidi non sopportano sforzi di taglio).',
        R`Corda tesa: $v = \sqrt{T/\mu}$ con $T$ tensione e $\mu$ massa per unità di lunghezza.`,
        'Pensare che le particelle del mezzo viaggino con l’onda.'),
    ],
    formulas: [
      f('vlf', 'Relazione fondamentale', R`v = \lambda f = \frac{\lambda}{T}`, R`v|velocità di propagazione|m/s;\lambda|lunghezza d’onda|m;f|frequenza|Hz`, 'Qualsiasi onda periodica.', 'Due tra v, λ, f noti.', R`$\lambda = v/f$, $f = v/\lambda$`, R`Ultrasuoni 5 MHz nei tessuti (1540 m/s): λ ≈ 0,31 mm`, 'MHz = 10⁶ Hz.'),
      f('omega', 'Pulsazione e periodo', R`\omega = 2\pi f = \frac{2\pi}{T}`, R`\omega|pulsazione|rad/s;T|periodo|s`, 'Moti oscillatori e onde.', 'Compare ω o “rad/s”.', R`$f = \omega/2\pi$`, R`f = 50 Hz → ω ≈ 314 rad/s`, 'Non confondere ω con f.'),
      f('molla', 'Periodo massa–molla', R`T = 2\pi\sqrt{\frac{m}{k}}`, R`m|massa|kg;k|costante elastica|N/m`, 'Oscillazioni di una massa su molla.', 'Massa e costante elastica.', R`$k = 4\pi^2 m / T^2$`, R`m = 0,5 kg, k = 50 N/m → T ≈ 0,63 s`, 'Non dipende dall’ampiezza.'),
      f('pendolo', 'Periodo del pendolo semplice', R`T = 2\pi\sqrt{\frac{L}{g}}`, R`L|lunghezza|m;g|9,8|m/s²`, 'Piccole oscillazioni.', 'Pendolo, lunghezza del filo.', R`$L = gT^2/4\pi^2$`, R`L = 1 m → T ≈ 2 s`, 'Non dipende dalla massa; vale per angoli piccoli.'),
    ],
    questions: [
      q('teoria', 'grand', 'Un suono passa dall’aria all’acqua. Cosa resta invariato?', ['La frequenza', 'La velocità', 'La lunghezza d’onda', 'Nessuna grandezza'], 'La frequenza è fissata dalla sorgente.'),
      n('applicazione', 'grand', 'Un’onda ha f = 200 Hz e λ = 1,7 m. Velocità (m/s)?', 340, 'm/s', 'v = λf.'),
      q('teoria', 'tipi', 'Le onde sonore nell’aria sono:', ['Longitudinali', 'Trasversali', 'Elettromagnetiche', 'Stazionarie per definizione'], 'Compressioni e rarefazioni.'),
      q('formule', 'arm', 'Il periodo di un pendolo semplice dipende da:', ['Lunghezza e g', 'Massa', 'Ampiezza (piccole oscillazioni)', 'Massa e lunghezza'], R`$T = 2\pi\sqrt{L/g}$.`),
      q('formule', 'grand', 'La pulsazione ω è legata alla frequenza da:', [R`$\omega = 2\pi f$`, R`$\omega = f/2\pi$`, R`$\omega = 1/f$`, R`$\omega = \lambda f$`], 'rad/s.'),
      q('applicazione', 'arm', 'Quadruplicando la massa appesa a una molla, il periodo:', ['Raddoppia', 'Quadruplica', 'Si dimezza', 'Non cambia'], R`$T \propto \sqrt{m}$.`),
      n('applicazione', 'grand', 'Un’onda ha periodo 0,02 s. Frequenza (Hz)?', 50, 'Hz', 'f = 1/T.'),
      q('teoria', 'tipi', 'Un’onda meccanica trasporta:', ['Energia ma non materia', 'Materia ed energia', 'Solo materia', 'Né energia né materia'], 'Le particelle oscillano attorno alla posizione di equilibrio.'),
    ],
    exercises: [
      x('base', 'Lunghezza d’onda di un ultrasuono', (r) => {
        const fM = r.pick([1, 2, 3.5, 5, 7.5, 10]); const v = 1540
        const lam = v / (fM * 1e6)
        return {
          text: `Un ecografo emette ultrasuoni a ${fmt(fM)} MHz nei tessuti molli (v = 1540 m/s). Qual è la lunghezza d’onda (in m)?`,
          ask: ['La lunghezza d’onda', 'Il periodo', 'La velocità del suono'],
          formula: [R`$\lambda = v/f$`, R`$\lambda = v f$`, R`$\lambda = f/v$`],
          ans: { kind: 'num', v: lam, u: 'm' },
          steps: [`f = ${fmt(fM)} MHz = ${fmt(fM * 1e6)} Hz`, `λ = 1540 / ${fmt(fM * 1e6)} = ${fmt(lam)} m (≈ ${fmt(lam * 1000)} mm)`], hint: 'MHz → Hz.',
          errs: [[v / fM, 'Non hai convertito i MHz in Hz.']],
        }
      }),
      x('intermedio', 'Periodo di una massa su molla', (r) => {
        const m = r.pick([0.2, 0.5, 1, 2]); const k = r.pick([20, 50, 80, 200])
        const T0 = 2 * Math.PI * Math.sqrt(m / k)
        return {
          text: `Una massa di ${fmt(m)} kg oscilla appesa a una molla con k = ${k} N/m. Calcola il periodo.`,
          ask: ['Il periodo di oscillazione', 'L’ampiezza', 'La forza massima'],
          formula: [R`$T = 2\pi\sqrt{m/k}$`, R`$T = 2\pi\sqrt{k/m}$`, R`$T = \sqrt{m/k}$`],
          ans: { kind: 'num', v: T0, u: 's' },
          steps: [`T = 2π √(${fmt(m)}/${k}) = ${fmt(T0)} s`], hint: 'Più massa → oscillazioni più lente.',
          errs: [[2 * Math.PI * Math.sqrt(k / m), 'Hai invertito m e k (quella è la pulsazione moltiplicata per 2π).'], [Math.sqrt(k / m), 'Hai calcolato ω, non T.']],
        }
      }),
      x('esame', 'Lunghezza di un pendolo', (r) => {
        const T0 = r.pick([1, 1.5, 2, 2.5, 3])
        const L = g * T0 * T0 / (4 * Math.PI ** 2)
        return {
          text: `Un pendolo semplice compie piccole oscillazioni con periodo ${fmt(T0)} s. Quanto è lungo il filo? (g = 9,8 m/s²)`,
          ask: ['La lunghezza del filo', 'La massa', 'La frequenza'],
          formula: [R`$L = \frac{gT^2}{4\pi^2}$`, R`$L = \frac{gT}{2\pi}$`, R`$L = \frac{4\pi^2}{gT^2}$`],
          ans: { kind: 'num', v: L, u: 'm' },
          steps: [R`Da $T = 2\pi\sqrt{L/g}$: $L = gT^2/(4\pi^2)$`, `L = 9,8·${fmt(T0)}²/39,48 = ${fmt(L)} m`], hint: 'Eleva al quadrato entrambi i membri.',
          errs: [[g * T0 / (2 * Math.PI), 'Hai dimenticato di elevare al quadrato.']],
        }
      }),
    ],
  }),

  T('f4-suono', 'Interferenza, intensità, suono, decibel e Doppler', [
    'Principio di sovrapposizione', 'Interferenza costruttiva e distruttiva', 'Energia e potenza di un’onda', 'Intensità e legge dell’inverso del quadrato', 'Velocità del suono nei mezzi', 'Livello di intensità sonora in decibel', 'Effetto Doppler (qualitativo)',
  ], {
    prereq: ['f4-onde'],
    concepts: [
      c('interf', 'Sovrapposizione e interferenza', 'must',
        'Quando due onde si incontrano lo spostamento risultante è la somma degli spostamenti. In fase → interferenza costruttiva (ampiezze sommate); in opposizione di fase → distruttiva.',
        'Base di battimenti, onde stazionarie, cuffie a cancellazione di rumore.',
        R`Differenza di cammino $\Delta = n\lambda$ → costruttiva; $\Delta = (n + \tfrac12)\lambda$ → distruttiva.`,
        'Onde stazionarie: sovrapposizione di due onde uguali che viaggiano in versi opposti; nodi e ventri fissi.',
        'Sommare le intensità invece delle ampiezze per onde coerenti.'),
      c('intens', 'Intensità e inverso del quadrato', 'must',
        R`Intensità $I = P/A$ (W/m²): energia per unità di tempo e di area. Sorgente puntiforme isotropa: $I = \frac{P}{4\pi r^2}$. L’intensità è proporzionale al quadrato dell’ampiezza.`,
        'Dosi di radiazione, rumore, ultrasuoni: tutto scala con 1/r².',
        'Distanza doppia → intensità ¼.',
        R`$\frac{I_2}{I_1} = \left(\frac{r_1}{r_2}\right)^2$.`,
        'Applicare 1/r (lineare) invece di 1/r².'),
      c('db', 'Suono e decibel', 'must',
        R`Livello sonoro $\beta = 10\log_{10}(I/I_0)$ dB con $I_0 = 10^{-12}$ W/m² (soglia di udibilità). Velocità del suono: aria ≈ 343 m/s, acqua ≈ 1480 m/s, tessuti molli ≈ 1540 m/s.`,
        'Il decibel compare spesso nei quiz: va saputo manipolare a mente.',
        '+10 dB = intensità ×10; +20 dB = ×100; +3 dB ≈ ×2.',
        'L’orecchio percepisce in modo logaritmico; soglia del dolore ≈ 120 dB (1 W/m²). Il suono è più veloce nei mezzi più rigidi (solidi > liquidi > gas).',
        'Pensare che raddoppiare l’intensità raddoppi i decibel.'),
      c('doppler', 'Effetto Doppler', 'useful',
        'Se sorgente e osservatore si avvicinano la frequenza percepita aumenta; se si allontanano diminuisce. La frequenza emessa non cambia.',
        'Ecodoppler: misura della velocità del sangue.',
        'Avvicinamento → f percepita maggiore (più acuta).',
        R`Sorgente in moto verso osservatore fermo: $f' = f\frac{v}{v - v_s}$. Il programma ne richiede la descrizione qualitativa.`,
        'Dire che la sorgente emette una frequenza diversa.'),
    ],
    formulas: [
      f('I', 'Intensità di una sorgente puntiforme', R`I = \frac{P}{4\pi r^2}`, R`I|intensità|W/m²;P|potenza della sorgente|W;r|distanza|m`, 'Sorgente che irradia in tutte le direzioni.', 'Potenza e distanza dalla sorgente.', R`$\frac{I_2}{I_1} = \left(\frac{r_1}{r_2}\right)^2$`, R`100 W a 2 m → ≈ 2 W/m²`, 'Area della sfera: 4πr².'),
      f('db', 'Livello di intensità sonora', R`\beta = 10\,\log_{10}\frac{I}{I_0}`, R`\beta|livello sonoro|dB;I_0|10⁻¹²|W/m²`, 'Confronti tra intensità sonore.', 'Decibel.', R`$I = I_0\,10^{\beta/10}$`, R`$I = 10^{-6}$ W/m² → 60 dB`, 'Logaritmo in base 10.'),
      f('dbdiff', 'Differenza di livello', R`\Delta\beta = 10\,\log_{10}\frac{I_2}{I_1}`, R`\Delta\beta|differenza di livello|dB`, 'Rapporti tra intensità.', '“Quante volte più intenso”.', R`$\frac{I_2}{I_1} = 10^{\Delta\beta/10}$`, R`30 dB in più → ×1000`, '+3 dB ≈ intensità doppia.'),
    ],
    questions: [
      q('applicazione', 'db', 'Un suono passa da 40 dB a 70 dB. L’intensità aumenta di un fattore:', ['1000', '30', '3', '100'], R`$10^{30/10}$.`),
      q('applicazione', 'intens', 'Allontanandosi da una sorgente puntiforme da 1 m a 3 m, l’intensità diventa:', ['1/9', '1/3', '1/6', '3 volte'], '1/r².'),
      n('applicazione', 'db', 'Livello sonoro (dB) di un suono di intensità 10⁻⁵ W/m²?', 70, 'dB', R`$10\log(10^{-5}/10^{-12}) = 70$.`),
      q('teoria', 'doppler', 'Un’ambulanza si avvicina a sirena accesa. Il suono percepito è:', ['Più acuto di quello emesso', 'Più grave', 'Uguale', 'Più intenso ma con stessa frequenza'], 'Avvicinamento → f maggiore.'),
      q('teoria', 'interf', 'Due onde identiche in opposizione di fase si sovrappongono:', ['Si annullano', 'L’ampiezza raddoppia', 'La frequenza raddoppia', 'L’intensità quadruplica'], 'Interferenza distruttiva.'),
      q('teoria', 'db', 'In quale mezzo il suono è più veloce?', ['Acciaio', 'Aria', 'Acqua', 'Vuoto'], 'Più rigido il mezzo, più veloce il suono; nel vuoto non si propaga.'),
      q('formule', 'db', R`La soglia di udibilità $I_0$ vale:`, [R`$10^{-12}$ W/m²`, R`$1$ W/m²`, R`$10^{-6}$ W/m²`, R`$0$ dB = 1 W/m²`], 'Corrisponde a 0 dB.'),
      q('formule', 'intens', 'L’intensità di un’onda è proporzionale:', ['Al quadrato dell’ampiezza', 'All’ampiezza', 'Alla lunghezza d’onda', 'Alla radice dell’ampiezza'], 'I ∝ A².'),
    ],
    exercises: [
      x('base', 'Da intensità a decibel', (r) => {
        const e = r.int(-10, -2); const m = r.pick([1, 2, 5])
        const I = m * 10 ** e; const b = 10 * Math.log10(I / 1e-12)
        return {
          text: `Un rumore ha intensità ${fmt(I)} W/m². Calcola il livello sonoro in dB.`,
          ask: ['Il livello in decibel', 'La potenza della sorgente', 'La distanza'],
          formula: [R`$\beta = 10\log_{10}(I/I_0)$`, R`$\beta = \log_{10}(I/I_0)$`, R`$\beta = 10\, I/I_0$`],
          ans: { kind: 'num', v: b, u: 'dB', tol: 0.02 },
          steps: [`I/I₀ = ${fmt(I)} / 10⁻¹² = ${fmt(I / 1e-12)}`, `β = 10 · log(${fmt(I / 1e-12)}) = ${fmt(b)} dB`], hint: 'I₀ = 10⁻¹² W/m².',
          errs: [[b / 10, 'Manca il fattore 10 davanti al logaritmo (quelli sono bel).']],
        }
      }),
      x('intermedio', 'Inverso del quadrato', (r) => {
        const I1 = r.pick([0.4, 0.8, 1.2, 2]); const r1 = r.pick([1, 2]); const k = r.pick([2, 3, 4, 5])
        return {
          text: `A ${r1} m da una sorgente puntiforme l’intensità è ${fmt(I1)} W/m². Quanto vale a ${r1 * k} m?`,
          ask: ['L’intensità alla nuova distanza', 'La potenza della sorgente', 'Il livello in dB'],
          formula: [R`$I_2 = I_1 (r_1/r_2)^2$`, R`$I_2 = I_1\, r_1/r_2$`, R`$I_2 = I_1 (r_2/r_1)^2$`],
          ans: { kind: 'num', v: I1 / (k * k), u: 'W/m²' },
          steps: [`Distanza ×${k} → intensità ÷${k * k}`, `I₂ = ${fmt(I1)}/${k * k} = ${fmt(I1 / k / k)} W/m²`], hint: 'Sfera di area 4πr².',
          errs: [[I1 / k, 'Hai usato 1/r: l’intensità scala con 1/r².'], [I1 * k * k, 'Allontanandosi l’intensità diminuisce.']],
        }
      }),
      x('esame', 'Più sorgenti uguali', (r) => {
        const b1 = r.pick([50, 60, 70, 80]); const N = r.pick([2, 10, 100])
        const b = b1 + 10 * Math.log10(N)
        return {
          text: `Un macchinario produce ${b1} dB in un punto. Quale livello si misura se nello stesso punto funzionano ${N} macchinari identici (sorgenti incoerenti)?`,
          ask: ['Il livello sonoro totale', 'L’intensità di uno solo', 'La frequenza'],
          formula: [R`$\beta = \beta_1 + 10\log_{10} N$`, R`$\beta = N\beta_1$`, R`$\beta = \beta_1 + N$`],
          ans: { kind: 'num', v: b, u: 'dB', tol: 0.01 },
          steps: ['Le intensità (non i dB) si sommano: I = N·I₁', `β = ${b1} + 10·log(${N}) = ${fmt(b)} dB`], hint: 'I decibel non si sommano: si sommano le intensità.',
          errs: [[N * b1, 'I decibel non si sommano direttamente: si sommano le intensità.']],
        }
      }),
    ],
  }),
]
void g
