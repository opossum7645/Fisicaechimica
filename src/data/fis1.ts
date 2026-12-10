import { T, c, f, q, n, x, fmt } from './dsl'
const R = String.raw

export const fis1 = [
  T('f1-misure', 'Notazione scientifica, SI e conversioni', [
    'Notazione scientifica', 'Grandezze fisiche e dimensioni', 'Sistema Internazionale', 'Conversioni tra unità di misura', 'Stima dell’ordine di grandezza', 'Grandezze estensive e intensive',
  ], {
    concepts: [
      c('notaz', 'Notazione scientifica', 'must',
        R`Un numero si scrive come $a \times 10^{n}$ con $1 \le |a| < 10$ e $n$ intero.`,
        'Negli esercizi compaiono valori da $10^{-9}$ a $10^{23}$: senza notazione scientifica sbagli i conti.',
        R`Moltiplicando si sommano gli esponenti, dividendo si sottraggono: $10^{a}\cdot10^{b}=10^{a+b}$.`,
        R`L’ordine di grandezza è la potenza di 10 più vicina al numero. Regola pratica: se $a \ge 3{,}16$ (cioè $\sqrt{10}$) si arrotonda alla potenza successiva. Es. $4{,}7\times10^{-4}$ → ordine $10^{-3}$; $2\times10^{5}$ → $10^{5}$.`,
        R`Scrivere $45\times10^{3}$ o $0{,}45\times10^{5}$: non sono normalizzati. Corretto: $4{,}5\times10^{4}$.`),
      c('si', 'Sistema Internazionale', 'must',
        'Le 7 unità fondamentali sono metro (m), kilogrammo (kg), secondo (s), ampere (A), kelvin (K), mole (mol), candela (cd). Tutte le altre sono derivate.',
        'Le formule danno il risultato corretto solo se tutti i dati sono nella stessa unità, di norma il SI.',
        R`Prima di sostituire nella formula porta tutto in SI. N = kg·m/s², J = N·m, Pa = N/m², W = J/s.`,
        'L’analisi dimensionale verifica una formula: i due membri devono avere le stesse dimensioni ([L], [M], [T]...). Es. $v^2 = 2gh$: [L²T⁻²] = [LT⁻²][L]. Se le dimensioni non tornano, la formula è sbagliata.',
        'Usare cm, g, L, minuti, atm o mmHg dentro una formula in SI senza convertirli.'),
      c('conv', 'Conversioni e prefissi', 'must',
        R`Prefissi: G $10^{9}$, M $10^{6}$, k $10^{3}$, c $10^{-2}$, m $10^{-3}$, μ $10^{-6}$, n $10^{-9}$, p $10^{-12}$. Per unità al quadrato o al cubo il fattore va elevato: $1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$, $1\ \text{cm}^3 = 10^{-6}\ \text{m}^3$.`,
        'Quasi ogni esercizio d’esame contiene almeno una conversione: è la fonte di errore più frequente.',
        R`$1\ \text{L} = 1\ \text{dm}^3 = 10^{-3}\ \text{m}^3$; $1\ \text{mL} = 1\ \text{cm}^3$; km/h → m/s: dividi per 3,6; $1\ \text{g/cm}^3 = 1000\ \text{kg/m}^3$.`,
        R`Metodo sicuro: moltiplica per frazioni uguali a 1. Es. $72\ \tfrac{\text{km}}{\text{h}}\cdot\tfrac{1000\ \text{m}}{1\ \text{km}}\cdot\tfrac{1\ \text{h}}{3600\ \text{s}} = 20\ \text{m/s}$.`,
        R`Convertire $1\ \text{cm}^3$ in $10^{-2}\ \text{m}^3$: il fattore $10^{-2}$ va elevato al cubo.`),
      c('estint', 'Grandezze estensive e intensive', 'useful',
        'Estensiva: dipende dalla quantità di materia (massa, volume, energia, carica). Intensiva: non dipende (temperatura, densità, pressione, concentrazione).',
        'Serve a capire cosa si somma quando unisci due sistemi.',
        'Unendo due sistemi le estensive si sommano, le intensive no.',
        'Il rapporto tra due estensive è intensivo: densità = massa/volume, concentrazione = moli/volume.',
        'Pensare che unendo due bicchieri d’acqua a 20 °C si ottenga acqua a 40 °C.'),
    ],
    formulas: [
      f('conv-pot', 'Conversione di unità con potenza', R`1\ \text{u}^{n} = (10^{k})^{n}\ \text{u}_{SI}^{n}`, R`k|esponente del prefisso (es. c → −2)|—;n|potenza dell’unità (2 area, 3 volume)|—`,
        'Ogni volta che converti aree o volumi.', 'Vedi cm², mm², cm³, mL, μL nei dati.', 'Moltiplica l’esponente del prefisso per la potenza: mm³ → $(10^{-3})^3 = 10^{-9}$ m³.',
        R`$5\ \text{mm}^2 = 5\times(10^{-3})^2 = 5\times10^{-6}\ \text{m}^2$`, 'Non dimenticare di elevare anche il prefisso.'),
      f('kmh', 'Velocità: km/h ↔ m/s', R`v_{\,\text{m/s}} = \frac{v_{\,\text{km/h}}}{3{,}6}`, R`v|velocità|m/s o km/h`,
        'Ogni volta che una velocità è data in km/h.', 'Auto, treni, sangue in cm/s.', R`Inverso: $v_{km/h} = 3{,}6\cdot v_{m/s}$.`,
        R`$90\ \text{km/h} = 90/3{,}6 = 25\ \text{m/s}$`, 'Moltiplicare invece di dividere: m/s è un’unità “più grande”, il numero deve diminuire.'),
      f('dens-conv', 'Densità: g/cm³ ↔ kg/m³', R`1\ \frac{\text{g}}{\text{cm}^3} = 10^{3}\ \frac{\text{kg}}{\text{m}^3}`, R`\rho|densità|kg/m³`,
        'Fluidi, Archimede, Stevino.', 'Densità date come 1,06 g/mL o 13,6 g/cm³.', R`$\frac{10^{-3}\ \text{kg}}{10^{-6}\ \text{m}^3} = 10^{3}$`,
        R`Sangue: $1{,}06\ \text{g/cm}^3 = 1060\ \text{kg/m}^3$`, 'Usare 1 kg/m³ per l’acqua: è 1000 kg/m³.'),
    ],
    questions: [
      q('teoria', 'notaz', 'Quale numero è scritto in notazione scientifica corretta?', [R`$3{,}2\times10^{-4}$`, R`$32\times10^{-5}$`, R`$0{,}32\times10^{-3}$`, R`$320\times10^{-6}$`], 'La mantissa deve stare tra 1 (incluso) e 10 (escluso).'),
      q('applicazione', 'notaz', R`Quanto vale $(2\times10^{3})\cdot(3\times10^{-5})$?`, [R`$6\times10^{-2}$`, R`$6\times10^{-15}$`, R`$5\times10^{-2}$`, R`$6\times10^{8}$`], 'Moltiplichi le mantisse (2·3 = 6) e sommi gli esponenti (3 − 5 = −2).'),
      q('formule', 'conv', R`$1\ \text{cm}^3$ equivale a:`, [R`$10^{-6}\ \text{m}^3$`, R`$10^{-2}\ \text{m}^3$`, R`$10^{-3}\ \text{m}^3$`, R`$10^{-4}\ \text{m}^3$`], R`$(10^{-2}\ \text{m})^3 = 10^{-6}\ \text{m}^3$.`),
      n('applicazione', 'conv', 'Converti 72 km/h in m/s.', 20, 'm/s', '72 / 3,6 = 20 m/s.'),
      q('teoria', 'si', 'Quale tra queste è un’unità fondamentale del SI?', ['kelvin', 'litro', 'grammo', 'newton'], 'Il kelvin è fondamentale; il newton è derivato, litro e grammo non sono unità SI di base.'),
      n('applicazione', 'conv', R`Esprimi la densità $1{,}2\ \text{g/cm}^3$ in kg/m³.`, 1200, 'kg/m³', R`Si moltiplica per 1000: $1{,}2\times10^3$ kg/m³.`),
      q('teoria', 'estint', 'Quale grandezza è intensiva?', ['Densità', 'Massa', 'Volume', 'Energia interna'], 'La densità non dipende da quanta materia consideri.'),
      q('applicazione', 'notaz', 'Qual è l’ordine di grandezza di 0,00047?', [R`$10^{-3}$`, R`$10^{-4}$`, R`$10^{-5}$`, R`$10^{-2}$`], R`$4{,}7\times10^{-4}$: poiché 4,7 > 3,16 si arrotonda a $10^{-3}$.`),
      q('formule', 'si', 'Il pascal (Pa) equivale a:', ['N/m²', 'N·m', 'J/s', 'kg·m/s²'], 'Pressione = forza / area.'),
      n('applicazione', 'conv', R`Quanti m³ sono 5 μL? (scrivi es. 5e-9)`, 5e-9, 'm³', R`$1\ \mu\text{L} = 10^{-6}\ \text{L} = 10^{-9}\ \text{m}^3$.`),
    ],
    exercises: [
      x('base', 'Da km/h a m/s', (r) => {
        const v = r.pick([36, 54, 72, 90, 108, 126])
        return {
          text: `Un’ambulanza viaggia a ${v} km/h. Esprimi la velocità in unità SI.`,
          ask: ['La velocità in m/s', 'La distanza percorsa in metri', 'Il tempo di percorrenza in secondi'],
          formula: [R`$v_{m/s} = v_{km/h}/3{,}6$`, R`$v_{m/s} = v_{km/h}\cdot 3{,}6$`, R`$v_{m/s} = v_{km/h}/60$`],
          ans: { kind: 'num', v: v / 3.6, u: 'm/s' },
          steps: [R`1 km = 1000 m e 1 h = 3600 s, quindi 1 km/h = 1/3,6 m/s.`, `v = ${v} / 3,6 = ${fmt(v / 3.6)} m/s`],
          hint: 'Il numero in m/s deve essere più piccolo di quello in km/h.',
          errs: [[v * 3.6, 'Hai moltiplicato per 3,6 invece di dividere.'], [v / 60, 'Hai diviso per 60: un’ora sono 3600 s e un km 1000 m, il fattore netto è 3,6.']],
        }
      }),
      x('intermedio', 'Area di una sezione', (r) => {
        const s = r.pick([2, 3, 4, 5, 8, 12])
        return {
          text: `La sezione di un’arteria misura ${s} mm². Esprimi l’area in m².`,
          ask: ['L’area in m²', 'Il raggio in metri', 'Il volume in m³'],
          formula: [R`$1\ \text{mm}^2 = (10^{-3})^2\ \text{m}^2 = 10^{-6}\ \text{m}^2$`, R`$1\ \text{mm}^2 = 10^{-3}\ \text{m}^2$`, R`$1\ \text{mm}^2 = 10^{-9}\ \text{m}^2$`],
          ans: { kind: 'num', v: s * 1e-6, u: 'm²' },
          steps: ['1 mm = 10⁻³ m, quindi 1 mm² = (10⁻³ m)² = 10⁻⁶ m².', `A = ${s} × 10⁻⁶ m²`],
          hint: 'Un’area ha due dimensioni: il fattore di conversione va elevato al quadrato.',
          errs: [[s * 1e-3, 'Hai convertito come se fosse una lunghezza: per le aree il fattore 10⁻³ va elevato al quadrato.'], [s * 1e-9, 'Hai elevato al cubo: quello vale per i volumi.']],
        }
      }),
      x('esame', 'Massa di un campione di sangue', (r) => {
        const V = r.pick([5, 10, 20, 50, 250, 500])
        const m = 1.06 * V / 1000
        return {
          text: `Un campione di sangue ha volume ${V} mL e densità 1,06 g/cm³. Qual è la sua massa in kg?`,
          ask: ['La massa in kg', 'La densità in kg/m³', 'Il peso in newton'],
          formula: [R`$m = \rho V$ (con 1 mL = 1 cm³)`, R`$m = \rho / V$`, R`$m = V/\rho$`],
          ans: { kind: 'num', v: m, u: 'kg' },
          steps: ['1 mL = 1 cm³, quindi V = ' + V + ' cm³.', `m = ρV = 1,06 g/cm³ × ${V} cm³ = ${fmt(1.06 * V)} g`, `In kg: ${fmt(1.06 * V)} / 1000 = ${fmt(m)} kg`],
          hint: 'Lavora in g e cm³ (1 mL = 1 cm³), poi converti i grammi in kg.',
          errs: [[1.06 * V, 'Il risultato è in grammi: dividi per 1000 per ottenere kg.'], [1.06 * V * 1e-6, 'Hai convertito il volume in m³ ma lasciato la densità in g/cm³: le unità devono essere coerenti.']],
        }
      }),
    ],
  }),

  T('f1-vettori', 'Trigonometria e vettori', [
    'Grandezze scalari e vettoriali', 'Funzioni trigonometriche elementari', 'Componenti di un vettore', 'Somma e differenza di vettori', 'Prodotto scalare', 'Prodotto vettoriale',
  ], {
    prereq: ['f1-misure'],
    concepts: [
      c('scal', 'Scalari e vettori', 'must',
        'Uno scalare è definito da un numero e un’unità (massa, tempo, energia). Un vettore ha modulo, direzione e verso (spostamento, velocità, forza).',
        'Sommare vettori come numeri è l’errore più comune in meccanica.',
        'Due vettori si sommano tenendo conto della direzione: il modulo della somma è uguale alla somma dei moduli solo se sono paralleli e concordi.',
        'Distanza percorsa (scalare) ≠ spostamento (vettore). Un giro completo di pista ha spostamento nullo.',
        'Dire che velocità e velocità scalare (modulo) sono la stessa cosa in un moto curvilineo.'),
      c('trig', 'Seno, coseno, tangente', 'must',
        R`In un triangolo rettangolo: $\sin\theta = \frac{\text{opposto}}{\text{ipotenusa}}$, $\cos\theta = \frac{\text{adiacente}}{\text{ipotenusa}}$, $\tan\theta = \frac{\sin\theta}{\cos\theta}$.`,
        'Servono per scomporre forze e velocità (piano inclinato, moto parabolico).',
        R`$\sin30° = \cos60° = 0{,}5$; $\sin60° = \cos30° \approx 0{,}866$; $\sin45° = \cos45° \approx 0{,}707$; $\sin^2\theta + \cos^2\theta = 1$.`,
        R`Radianti: $180° = \pi$ rad. Per angoli piccoli (in rad) $\sin\theta \approx \tan\theta \approx \theta$.`,
        'Confondere seno e coseno: il coseno è legato al lato adiacente all’angolo.'),
      c('comp', 'Componenti e modulo', 'must',
        R`Un vettore di modulo $A$ che forma l’angolo $\theta$ con l’asse x ha componenti $A_x = A\cos\theta$, $A_y = A\sin\theta$.`,
        'Le operazioni tra vettori si fanno componente per componente.',
        R`$A = \sqrt{A_x^2 + A_y^2}$, $\tan\theta = A_y / A_x$.`,
        'Se l’angolo è misurato dall’asse y, seno e coseno si scambiano: guarda sempre quale lato è adiacente.',
        'Usare sempre il coseno per la componente x anche quando l’angolo è dato rispetto alla verticale.'),
      c('somma', 'Somma e differenza', 'must',
        R`$\vec{C} = \vec{A} + \vec{B}$: $C_x = A_x + B_x$, $C_y = A_y + B_y$. La differenza è $\vec{A} + (-\vec{B})$.`,
        'La forza risultante è una somma vettoriale.',
        R`Vettori perpendicolari: $C = \sqrt{A^2 + B^2}$. Paralleli concordi: $A + B$; opposti: $|A - B|$.`,
        'Graficamente: regola del parallelogramma o metodo punta-coda.',
        'Sommare i moduli di vettori non paralleli.'),
      c('prod', 'Prodotto scalare e vettoriale', 'useful',
        R`Scalare: $\vec{A}\cdot\vec{B} = AB\cos\theta$ (è un numero). Vettoriale: $|\vec{A}\times\vec{B}| = AB\sin\theta$, direzione perpendicolare al piano dei due vettori (regola della mano destra).`,
        'Lavoro = prodotto scalare; momento torcente e forza di Lorentz = prodotto vettoriale.',
        'Scalare massimo per vettori paralleli e nullo se perpendicolari; vettoriale nullo se paralleli e massimo se perpendicolari.',
        R`In componenti: $\vec{A}\cdot\vec{B} = A_xB_x + A_yB_y + A_zB_z$. Il prodotto vettoriale è anticommutativo: $\vec{A}\times\vec{B} = -\vec{B}\times\vec{A}$.`,
        'Scambiare seno e coseno tra i due prodotti.'),
    ],
    formulas: [
      f('comp', 'Componenti di un vettore', R`A_x = A\cos\theta \qquad A_y = A\sin\theta`, R`A|modulo del vettore|unità della grandezza;\theta|angolo con l’asse x|° o rad`,
        'Per scomporre una forza o una velocità obliqua.', 'Vettore con un angolo dato.', R`$A = \sqrt{A_x^2 + A_y^2}$, $\theta = \arctan(A_y/A_x)$`,
        R`$A = 10$ N, $\theta = 30°$: $A_x = 8{,}66$ N, $A_y = 5$ N`, 'Verifica rispetto a quale asse è misurato l’angolo.'),
      f('modulo', 'Modulo (Pitagora)', R`|\vec{A}| = \sqrt{A_x^2 + A_y^2}`, R`A_x, A_y|componenti|unità della grandezza`,
        'Somma di vettori perpendicolari, modulo dalle componenti.', 'Due spostamenti o forze ad angolo retto.', '—',
        R`3 N e 4 N perpendicolari → 5 N`, 'Il modulo non è $A_x + A_y$.'),
      f('scalare', 'Prodotto scalare', R`\vec{A}\cdot\vec{B} = AB\cos\theta`, R`\theta|angolo tra i vettori|°`,
        'Lavoro di una forza, flusso.', 'Ti chiedono un risultato scalare da due vettori.', R`$\cos\theta = \frac{\vec{A}\cdot\vec{B}}{AB}$`,
        R`$A = 4$, $B = 5$, $\theta = 60°$ → $10$`, 'Il risultato è negativo se θ > 90°.'),
      f('vettoriale', 'Prodotto vettoriale (modulo)', R`|\vec{A}\times\vec{B}| = AB\sin\theta`, R`\theta|angolo tra i vettori|°`,
        'Momento torcente, forza di Lorentz.', 'Serve una grandezza perpendicolare ai due vettori.', '—',
        R`$A = 2$, $B = 3$, $\theta = 90°$ → 6`, 'Direzione con la regola della mano destra.'),
    ],
    questions: [
      q('teoria', 'scal', 'Quale grandezza è vettoriale?', ['Forza', 'Energia', 'Temperatura', 'Massa'], 'La forza ha direzione e verso.'),
      q('formule', 'trig', R`Quanto vale $\sin 30°$?`, ['0,5', '0,866', '0,707', '1'], R`$\sin30° = 1/2$.`),
      q('formule', 'comp', R`Un vettore di modulo $A$ forma un angolo $\theta$ con l’asse x. La componente x vale:`, [R`$A\cos\theta$`, R`$A\sin\theta$`, R`$A\tan\theta$`, R`$A/\cos\theta$`], 'Componente adiacente all’angolo → coseno.'),
      n('applicazione', 'somma', 'Due forze di 6 N e 8 N agiscono perpendicolarmente sullo stesso punto. Modulo della risultante (N)?', 10, 'N', R`$\sqrt{36+64} = 10$ N.`),
      q('teoria', 'somma', 'Due vettori di modulo 3 e 5. Quale valore NON può avere il modulo della somma?', ['9', '2', '5', '8'], 'Il modulo della somma è compreso tra |5 − 3| = 2 e 5 + 3 = 8.'),
      q('teoria', 'prod', 'Il prodotto scalare di due vettori perpendicolari è:', ['Zero', 'Massimo', 'Uguale al prodotto dei moduli', 'Un vettore perpendicolare'], R`$\cos 90° = 0$.`),
      q('teoria', 'prod', 'Il risultato di un prodotto vettoriale è:', ['Un vettore perpendicolare al piano dei due vettori', 'Uno scalare', 'Un vettore parallelo al primo', 'Sempre nullo'], 'Regola della mano destra.'),
      n('applicazione', 'comp', R`Una velocità di 20 m/s forma 60° con l’orizzontale. Componente verticale (m/s)?`, 17.3, 'm/s', R`$20\sin60° = 20\cdot0{,}866 \approx 17{,}3$ m/s.`),
      q('teoria', 'scal', 'Un atleta corre un giro completo di una pista di 400 m. Lo spostamento è:', ['0 m', '400 m', '200 m', 'Dipende dalla velocità'], 'Punto di partenza e arrivo coincidono.'),
    ],
    exercises: [
      x('base', 'Scomporre un vettore', (r) => {
        const A = r.pick([10, 20, 30, 40, 50]); const th = r.pick([30, 45, 60])
        const ax = A * Math.cos(th * Math.PI / 180)
        return {
          text: `Una forza di ${A} N forma un angolo di ${th}° con l’asse x. Calcola la componente x.`,
          ask: ['La componente lungo x', 'La componente lungo y', 'Il modulo della forza'],
          formula: [R`$F_x = F\cos\theta$`, R`$F_x = F\sin\theta$`, R`$F_x = F\tan\theta$`],
          ans: { kind: 'num', v: ax, u: 'N' },
          steps: ['L’angolo è misurato dall’asse x, quindi la componente x è adiacente → coseno.', `F_x = ${A} · cos ${th}° = ${fmt(ax)} N`],
          hint: 'Quale lato del triangolo è adiacente all’angolo dato?',
          errs: th !== 45 ? [[A * Math.sin(th * Math.PI / 180), 'Hai usato il seno: la componente adiacente all’angolo richiede il coseno.']] : [],
        }
      }),
      x('intermedio', 'Somma di vettori perpendicolari', (r) => {
        const a = r.int(3, 12); const b = r.int(3, 12)
        return {
          text: `Un paziente in barella viene spinto di ${a} m verso est e poi di ${b} m verso nord. Qual è il modulo dello spostamento totale?`,
          ask: ['Il modulo dello spostamento risultante', 'La distanza percorsa', 'L’angolo rispetto al nord'],
          formula: [R`$s = \sqrt{a^2 + b^2}$`, R`$s = a + b$`, R`$s = |a - b|$`],
          ans: { kind: 'num', v: Math.hypot(a, b), u: 'm' },
          steps: ['Gli spostamenti sono perpendicolari: si usa Pitagora.', `s = √(${a}² + ${b}²) = √${a * a + b * b} = ${fmt(Math.hypot(a, b))} m`],
          hint: 'I due spostamenti formano un angolo retto.',
          errs: [[a + b, 'Hai sommato i moduli: è la distanza percorsa, non lo spostamento. Vale solo per vettori paralleli.']],
        }
      }),
      x('esame', 'Prodotto scalare', (r) => {
        const A = r.int(2, 9); const B = r.int(2, 9); const th = r.pick([30, 60, 120, 150])
        const v = A * B * Math.cos(th * Math.PI / 180)
        return {
          text: `Due vettori hanno moduli ${A} e ${B} e formano un angolo di ${th}°. Calcola il loro prodotto scalare.`,
          ask: ['Uno scalare: AB cos θ', 'Un vettore perpendicolare', 'Il modulo della somma'],
          formula: [R`$\vec{A}\cdot\vec{B} = AB\cos\theta$`, R`$\vec{A}\cdot\vec{B} = AB\sin\theta$`, R`$\vec{A}\cdot\vec{B} = A + B$`],
          ans: { kind: 'num', v, u: '' },
          steps: [`A·B = ${A} · ${B} · cos ${th}°`, `cos ${th}° = ${fmt(Math.cos(th * Math.PI / 180))}`, `Risultato: ${fmt(v)}${th > 90 ? ' (negativo perché θ > 90°)' : ''}`],
          hint: 'Il prodotto scalare usa il coseno e può essere negativo.',
          errs: [[A * B * Math.sin(th * Math.PI / 180), 'Hai usato il seno: quello è il modulo del prodotto vettoriale.'], [Math.abs(v), 'Attenzione al segno: per θ > 90° il coseno è negativo.']],
        }
      }),
    ],
  }),
]
