import { T, c, f, q, n, x, fmt } from './dsl'
const R = String.raw
const lg = Math.log10

export const chim4 = [
  T('c4-ph', 'Teorie acido-base, Kw, pH e pOH, acidi e basi forti', [
    'Teoria di Arrhenius', 'Teoria di Brønsted e Lowry', 'Cenni sulla teoria di Lewis', 'Autoprotolisi dell’acqua e Kw', 'pH e pOH', 'Acidi e basi forti', 'Indicatori di pH',
  ], {
    prereq: ['c3-equilibrio'],
    concepts: [
      c('teorie', 'Le tre teorie', 'must',
        R`Arrhenius: acido libera H⁺ in acqua, base libera OH⁻. Brønsted–Lowry: acido = donatore di H⁺, base = accettore; ogni acido ha la sua base coniugata ($\text{HA}/\text{A}^-$). Lewis: acido = accettore di un doppietto elettronico (es. $\text{Fe}^{3+}$, $\text{BF}_3$), base = donatore.`,
        'Riconoscere coppie coniugate è la base di tamponi e idrolisi.',
        'Acido forte ↔ base coniugata debolissima, e viceversa.',
        R`L’acqua è anfotera: $\text{H}_2\text{O} + \text{H}_2\text{O} \rightleftharpoons \text{H}_3\text{O}^+ + \text{OH}^-$. NH₃ è base di Brønsted ma non di Arrhenius in senso stretto.`,
        R`Dire che la base coniugata di HCl è $\text{H}_2\text{Cl}^+$.`),
      c('kw', 'Kw e pH', 'must',
        R`$K_w = [\text{H}_3\text{O}^+][\text{OH}^-] = 10^{-14}$ a 25 °C. $\text{pH} = -\log[\text{H}^+]$; $\text{pOH} = -\log[\text{OH}^-]$; $\text{pH} + \text{pOH} = 14$. Neutro: pH 7; acido < 7; basico > 7.`,
        'Il pH del sangue (7,35–7,45) è tra i parametri più controllati del corpo.',
        'Una unità di pH = fattore 10 nella concentrazione di H⁺.',
        'Kw aumenta con la temperatura (a 37 °C la neutralità è a pH ≈ 6,8). Indicatori: acidi deboli con colori diversi per HIn e In⁻; virano a pH ≈ pKa dell’indicatore.',
        'Pensare che pH 4 sia “il doppio più acido” di pH 8: è 10⁴ volte.'),
      c('forti', 'Acidi e basi forti', 'must',
        R`Si dissociano completamente: HCl, HBr, HI, HNO₃, H₂SO₄ (prima dissociazione), HClO₄; NaOH, KOH, Ca(OH)₂. Per un acido forte monoprotico $[\text{H}^+] = C_a$; per una base forte $[\text{OH}^-] = C_b \times$ numero di OH.`,
        'Calcolo diretto del pH: domanda ricorrente.',
        R`Acido forte: pH = −log C. Base forte: pOH = −log C, pH = 14 − pOH.`,
        R`Per concentrazioni molto basse (< 10⁻⁶ M) non si può trascurare l’autoprotolisi dell’acqua: HCl 10⁻⁸ M non ha pH 8 ma ≈ 6,98.`,
        'Dimenticare che Ca(OH)₂ libera 2 OH⁻.'),
    ],
    formulas: [
      f('pH', 'Definizione di pH', R`\text{pH} = -\log_{10}[\text{H}_3\text{O}^+]`, R`[\text{H}_3\text{O}^+]|concentrazione degli ioni ossonio|mol/L`, 'Sempre.', 'Concentrazione di H⁺ o pH richiesti.', R`$[\text{H}^+] = 10^{-\text{pH}}$`, R`[H⁺] = 10⁻³ → pH 3`, 'Logaritmo in base 10.'),
      f('kw', 'Prodotto ionico dell’acqua', R`K_w = [\text{H}^+][\text{OH}^-] = 10^{-14} \qquad \text{pH} + \text{pOH} = 14`, R`K_w|prodotto ionico (25 °C)|—`, 'Passare tra H⁺ e OH⁻.', 'Basi, pOH.', R`$[\text{OH}^-] = 10^{-14}/[\text{H}^+]$`, R`pOH 3 → pH 11`, 'Vale a 25 °C.'),
    ],
    questions: [
      n('applicazione', 'forti', 'pH di una soluzione di HCl 0,01 M?', 2, '', '−log 10⁻².', 0.01),
      n('applicazione', 'forti', 'pH di una soluzione di NaOH 0,001 M?', 11, '', 'pOH 3 → pH 11.', 0.01),
      q('teoria', 'teorie', 'Secondo Brønsted–Lowry un acido è:', ['Un donatore di protoni', 'Un accettore di protoni', 'Un accettore di doppietti', 'Una sostanza che libera OH⁻'], 'Definizione.'),
      q('teoria', 'teorie', R`La base coniugata di $\text{H}_2\text{PO}_4^-$ è:`, [R`$\text{HPO}_4^{2-}$`, R`$\text{H}_3\text{PO}_4$`, R`$\text{PO}_4^{3-}$`, R`$\text{OH}^-$`], 'Perde un H⁺.'),
      q('applicazione', 'kw', 'Una soluzione a pH 3 rispetto a una a pH 5 ha [H⁺]:', ['100 volte maggiore', '2 volte maggiore', '100 volte minore', '1,7 volte maggiore'], '10².'),
      q('teoria', 'teorie', 'Secondo Lewis lo ione Fe³⁺ è:', ['Un acido', 'Una base', 'Né acido né base', 'Un sale'], 'Accetta doppietti.'),
      q('formule', 'kw', 'A 25 °C il valore di Kw è:', [R`$10^{-14}$`, R`$10^{-7}$`, R`$10^{7}$`, '14'], R`$[\text{H}^+][\text{OH}^-]$.`),
      n('applicazione', 'kw', 'Concentrazione di H⁺ (mol/L) di una soluzione a pH 4?', 1e-4, 'mol/L', R`$10^{-4}$.`),
    ],
    exercises: [
      x('base', 'pH di un acido forte', (r) => {
        const m = r.pick([1, 2, 5]); const e = r.pick([-1, -2, -3, -4]); const C = m * 10 ** e
        const ph = -lg(C)
        return {
          text: `Calcola il pH di una soluzione di HCl ${fmt(C)} M.`,
          ask: ['Il pH', 'Il pOH', 'La Ka'],
          formula: [R`$\text{pH} = -\log C_a$ (dissociazione completa)`, R`$\text{pH} = -\log\sqrt{K_aC_a}$`, R`$\text{pH} = 14 + \log C_a$`],
          ans: { kind: 'num', v: ph, u: '', tol: 0.01 }, steps: [`HCl è forte: [H⁺] = ${fmt(C)} M`, `pH = −log(${fmt(C)}) = ${fmt(ph)}`], hint: 'Acido forte: dissociazione completa.',
          errs: [[14 - ph, 'Hai calcolato come se fosse una base.']],
        }
      }),
      x('intermedio', 'pH di una base forte', (r) => {
        const [nm, k] = r.pick([['NaOH', 1], ['KOH', 1], ['Ca(OH)₂', 2]] as const); const C = r.pick([0.001, 0.005, 0.01, 0.05])
        const pOH = -lg(C * k); const ph = 14 - pOH
        return {
          text: `Calcola il pH di una soluzione di ${nm} ${fmt(C)} M (dissociazione completa).`,
          ask: ['Il pH', 'La concentrazione di H⁺ iniziale', 'La Kb'],
          formula: [R`$\text{pOH} = -\log[\text{OH}^-]$, poi $\text{pH} = 14 - \text{pOH}$`, R`$\text{pH} = -\log C_b$`, R`$\text{pH} = \text{pOH}$`],
          ans: { kind: 'num', v: ph, u: '', tol: 0.01 }, steps: [`[OH⁻] = ${k > 1 ? `${k}·` : ''}${fmt(C)} = ${fmt(C * k)} M`, `pOH = ${fmt(pOH)}`, `pH = 14 − ${fmt(pOH)} = ${fmt(ph)}`], hint: k > 1 ? 'Quanti OH⁻ libera ogni unità formula?' : 'Passa per il pOH.',
          errs: [[pOH, 'Questo è il pOH: pH = 14 − pOH.'], ...(k > 1 ? [[14 + lg(C), 'Ca(OH)₂ libera due OH⁻.'] as [number, string]] : [])],
        }
      }),
      x('esame', 'Da pH a concentrazione', (r) => {
        const ph = r.pick([2.5, 3.2, 4.7, 5.3, 6.1]); const H = 10 ** -ph
        return {
          text: `Un campione di urina ha pH ${fmt(ph)}. Quanto vale [H⁺]?`,
          ask: ['La concentrazione di H⁺', 'Il pOH', 'La concentrazione di OH⁻'],
          formula: [R`$[\text{H}^+] = 10^{-\text{pH}}$`, R`$[\text{H}^+] = -\log\text{pH}$`, R`$[\text{H}^+] = 14 - \text{pH}$`],
          ans: { kind: 'num', v: H, u: 'mol/L' }, steps: [`[H⁺] = 10^−${fmt(ph)} = ${fmt(H)} mol/L`], hint: 'Operazione inversa del logaritmo.',
          errs: [[10 ** -(14 - ph), 'Questa è [OH⁻].']],
        }
      }),
    ],
  }),

  T('c4-deboli', 'Acidi e basi deboli, poliprotici e idrolisi dei sali', [
    'Costanti di dissociazione Ka e Kb', 'pKa e pKb', 'pH di acidi e basi deboli', 'Acidi e basi poliprotici', 'Reazioni acido-base', 'Comportamento acido o basico dei sali', 'Solubilità e pH: ossalato, fosfato di calcio e urato di sodio',
  ], {
    prereq: ['c4-ph'],
    concepts: [
      c('ka', 'Ka, Kb, pKa', 'must',
        R`$\text{HA} \rightleftharpoons \text{H}^+ + \text{A}^-$: $K_a = \frac{[\text{H}^+][\text{A}^-]}{[\text{HA}]}$; $\text{p}K_a = -\log K_a$. Per una coppia coniugata $K_a\cdot K_b = K_w$, $\text{p}K_a + \text{p}K_b = 14$.`,
        'Il pKa dice quanto è forte un acido e a quale pH tampona.',
        'pKa più basso → acido più forte.',
        R`Acido acetico pKa 4,76; acido carbonico pKa₁ 6,1 (sistema CO₂/HCO₃⁻); ammonio pKa 9,25; acido lattico 3,86.`,
        'Pensare che un pKa più alto indichi un acido più forte.'),
      c('phdeb', 'pH di acidi e basi deboli', 'must',
        R`Acido debole (dissociazione piccola): $[\text{H}^+] \approx \sqrt{K_a C_a}$, quindi $\text{pH} \approx \tfrac12(\text{p}K_a - \log C_a)$. Base debole: $[\text{OH}^-] \approx \sqrt{K_b C_b}$.`,
        'Esercizio numerico classico.',
        'L’approssimazione vale se il grado di dissociazione è piccolo (C/Ka > ~100).',
        'Grado di dissociazione α = [A⁻]/C, aumenta diluendo.',
        R`Usare $[\text{H}^+] = C_a$ per un acido debole.`),
      c('poli', 'Poliprotici e idrolisi dei sali', 'must',
        R`Gli acidi poliprotici cedono H⁺ in tappe con $K_{a1} > K_{a2} > K_{a3}$ (H₃PO₄: pKa 2,1; 7,2; 12,4). Sali: da acido forte + base forte → neutri (NaCl); da acido debole + base forte → basici (CH₃COONa, NaHCO₃); da acido forte + base debole → acidi (NH₄Cl).`,
        'Prevedere il pH delle soluzioni saline e dei fluidi biologici.',
        'Lo ione coniugato di un acido debole è una base: idrolizza.',
        'Neutralizzazione: acido + base → sale + acqua. Specie anfotere (HCO₃⁻, H₂PO₄⁻) possono sia cedere sia accettare H⁺.',
        'Dire che tutti i sali danno soluzioni neutre.'),
    ],
    formulas: [
      f('ka', 'Costante di dissociazione acida', R`K_a = \frac{[\text{H}^+][\text{A}^-]}{[\text{HA}]} \qquad \text{p}K_a = -\log K_a`, R`K_a|costante acida|—`, 'Acidi deboli.', 'Ka o pKa dati.', R`$K_a K_b = K_w$`, R`Ka = 10⁻⁵ → pKa 5`, 'Concentrazioni all’equilibrio.'),
      f('debole', 'pH di un acido debole', R`[\text{H}^+] \approx \sqrt{K_a\,C_a}`, R`C_a|concentrazione analitica|mol/L`, 'Acido debole da solo in acqua.', 'Ka e concentrazione dati.', R`$\text{pH} = \tfrac12(\text{p}K_a - \log C_a)$`, R`Acetico 0,1 M (Ka 1,8·10⁻⁵) → pH ≈ 2,87`, 'Dissociazione < 5%.'),
      f('kakb', 'Coppie coniugate', R`K_a\cdot K_b = K_w \qquad \text{p}K_a + \text{p}K_b = 14`, R`K_b|costante della base coniugata|—`, 'Passare tra acido e base coniugata.', 'Sali di acidi deboli.', '—', R`NH₄⁺ pKa 9,25 → NH₃ pKb 4,75`, 'Stessa coppia.'),
    ],
    questions: [
      q('teoria', 'ka', 'Tra due acidi, è più forte quello con:', ['pKa minore', 'pKa maggiore', 'Ka minore', 'Massa molare maggiore'], 'Ka maggiore.'),
      q('applicazione', 'poli', 'Una soluzione di acetato di sodio è:', ['Basica', 'Acida', 'Neutra', 'Dipende dalla concentrazione: sempre neutra se diluita'], 'L’acetato è base coniugata.'),
      q('applicazione', 'poli', R`Una soluzione di $\text{NH}_4\text{Cl}$ è:`, ['Acida', 'Basica', 'Neutra', 'Anfotera'], 'NH₄⁺ è acido debole.'),
      n('applicazione', 'ka', 'Un acido ha Ka = 10⁻⁵. Qual è il pKa?', 5, '', '−log 10⁻⁵.', 0.01),
      n('applicazione', 'phdeb', 'pH di un acido debole 0,01 M con Ka = 10⁻⁶?', 4, '', R`$[\text{H}^+] = \sqrt{10^{-8}} = 10^{-4}$.`, 0.01),
      q('formule', 'ka', 'Per una coppia coniugata acido/base vale:', [R`$K_aK_b = K_w$`, R`$K_a + K_b = K_w$`, R`$K_a = K_b$`, R`$K_a/K_b = 14$`], 'pKa + pKb = 14.'),
      q('teoria', 'poli', 'Per un acido triprotico come H₃PO₄:', ['Ka1 > Ka2 > Ka3', 'Ka1 = Ka2 = Ka3', 'Ka3 > Ka2 > Ka1', 'Solo Ka1 esiste'], 'È più difficile togliere H⁺ da specie già negative.'),
      q('teoria', 'poli', 'Lo ione bicarbonato HCO₃⁻ è:', ['Anfotero', 'Solo un acido', 'Solo una base', 'Un acido forte'], 'Può cedere o accettare H⁺.'),
    ],
    exercises: [
      x('base', 'Da Ka a pKa', (r) => {
        const [nm, k] = r.pick([['acido acetico', 1.8e-5], ['acido lattico', 1.4e-4], ['acido formico', 1.8e-4], ['ione ammonio', 5.6e-10], ['acido carbonico (1ª)', 7.9e-7]] as const)
        return {
          text: `Il ${nm} ha Ka = ${fmt(k)}. Calcola il pKa.`,
          ask: ['Il pKa', 'Il pH', 'La Kb'],
          formula: [R`$\text{p}K_a = -\log K_a$`, R`$\text{p}K_a = \log K_a$`, R`$\text{p}K_a = 14 - \log K_a$`],
          ans: { kind: 'num', v: -lg(k), u: '', tol: 0.005 }, steps: [`pKa = −log(${fmt(k)}) = ${fmt(-lg(k))}`], hint: '“p” significa −log.',
          errs: [[lg(k), 'Hai dimenticato il segno meno.'], [14 + lg(k), 'Questo sarebbe il pKb della base coniugata.']],
        }
      }),
      x('intermedio', 'pH di un acido debole', (r) => {
        const [nm, k] = r.pick([['acido acetico', 1.8e-5], ['acido lattico', 1.4e-4], ['acido formico', 1.8e-4]] as const); const C = r.pick([0.01, 0.05, 0.1, 0.5])
        const H = Math.sqrt(k * C); const ph = -lg(H)
        return {
          text: `Calcola il pH di una soluzione ${fmt(C)} M di ${nm} (Ka = ${fmt(k)}).`,
          ask: ['Il pH', 'La Ka', 'Il pOH'],
          formula: [R`$[\text{H}^+] = \sqrt{K_aC_a}$`, R`$[\text{H}^+] = C_a$`, R`$[\text{H}^+] = K_aC_a$`],
          ans: { kind: 'num', v: ph, u: '', tol: 0.01 }, steps: [`[H⁺] = √(${fmt(k)}·${fmt(C)}) = ${fmt(H)} M`, `pH = ${fmt(ph)}`], hint: 'Acido debole: non si dissocia completamente.',
          errs: [[-lg(C), 'Hai trattato l’acido come forte.'], [-lg(k * C), 'Hai dimenticato la radice quadrata.']],
        }
      }),
      x('esame', 'pH di un sale', (r) => {
        const L = [['NaCl', 'Neutro (pH ≈ 7)'], ['KNO₃', 'Neutro (pH ≈ 7)'], ['CH₃COONa', 'Basico (pH > 7)'], ['NaHCO₃', 'Basico (pH > 7)'], ['Na₂CO₃', 'Basico (pH > 7)'], ['NH₄Cl', 'Acido (pH < 7)'], ['NH₄NO₃', 'Acido (pH < 7)']] as const
        const [s, ok] = r.pick(L)
        const all = ['Neutro (pH ≈ 7)', 'Basico (pH > 7)', 'Acido (pH < 7)']
        return {
          text: `Una soluzione acquosa di ${s} ha pH:`,
          ask: ['Il comportamento acido-base del sale', 'La solubilità', 'Il Kps'],
          formula: ['Individua acido e base di partenza: forte o debole?', 'Tutti i sali sono neutri', 'Il pH dipende solo dal catione'],
          ans: { kind: 'mcq', opts: [ok, ...all.filter((a) => a !== ok)] }, steps: [`${s}: ${ok.toLowerCase()} perché ${ok.startsWith('Neutro') ? 'deriva da acido forte e base forte' : ok.startsWith('Basico') ? 'l’anione è base coniugata di un acido debole' : 'il catione NH₄⁺ è un acido debole'}.`], hint: 'Lo ione derivato da un debole idrolizza.',
        }
      }),
    ],
  }),

  T('c4-tamponi', 'Soluzioni tampone, Henderson-Hasselbalch e pH del sangue', [
    'Soluzioni tampone di acidi e basi deboli', 'Equazione di Henderson-Hasselbalch', 'Efficienza di un sistema tampone', 'pH del sangue e tamponi ematici', 'Tampone CO₂/bicarbonato', 'Tampone diidrogenofosfato/idrogenofosfato', 'Proteine come tamponi', 'Acidosi e alcalosi',
  ], {
    prereq: ['c4-deboli'],
    concepts: [
      c('tamp', 'Tamponi', 'must',
        'Un tampone è una miscela di un acido debole e della sua base coniugata (o base debole + acido coniugato) in concentrazioni comparabili: limita le variazioni di pH quando si aggiungono piccole quantità di acido o base.',
        'Il controllo del pH del sangue e delle cellule dipende dai tamponi.',
        R`Massima efficacia quando pH = pKa (rapporto 1:1); utile nell’intervallo pKa ± 1. La capacità tampone cresce con la concentrazione totale.`,
        'L’acido aggiunto è neutralizzato dalla base coniugata (A⁻ + H⁺ → HA); la base aggiunta dall’acido (HA + OH⁻ → A⁻ + H₂O). Diluire un tampone non cambia il pH (il rapporto resta uguale) ma ne riduce la capacità.',
        'Pensare che un acido forte con il suo sale formi un tampone.'),
      c('hh', 'Henderson–Hasselbalch', 'must',
        R`$\text{pH} = \text{p}K_a + \log\frac{[\text{A}^-]}{[\text{HA}]}$.`,
        'Equazione chiave per tamponi, amminoacidi, farmaci.',
        'Rapporto base/acido 10:1 → pH = pKa + 1; 1:10 → pH = pKa − 1.',
        'Si possono usare le moli invece delle concentrazioni (stesso volume).',
        'Invertire il rapporto (acido al numeratore).'),
      c('sangue', 'Tamponi del sangue e disturbi', 'must',
        R`pH ematico 7,35–7,45. Bicarbonato: $\text{CO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{CO}_3 \rightleftharpoons \text{H}^+ + \text{HCO}_3^-$, pKa 6,1: $\text{pH} = 6{,}1 + \log\frac{[\text{HCO}_3^-]}{0{,}03\,p_{CO_2}}$ (pCO₂ in mmHg). Normale: HCO₃⁻ 24 mM, pCO₂ 40 mmHg → rapporto 20:1 → pH 7,4. Fosfato (pKa 6,8): tampone intracellulare e urinario. Proteine (istidina, emoglobina).`,
        'Interpretare acidosi e alcalosi.',
        'Acidosi respiratoria: pCO₂↑ (ipoventilazione). Alcalosi respiratoria: pCO₂↓ (iperventilazione). Acidosi metabolica: HCO₃⁻↓ (chetoacidosi, acido lattico, diarrea). Alcalosi metabolica: HCO₃⁻↑ (vomito).',
        'Il bicarbonato è efficace nonostante pKa 6,1 perché è un sistema aperto: polmoni regolano la CO₂ e reni l’HCO₃⁻.',
        'Attribuire l’efficacia del bicarbonato alla vicinanza del pKa a 7,4.'),
    ],
    formulas: [
      f('hh', 'Henderson–Hasselbalch', R`\text{pH} = \text{p}K_a + \log\frac{[\text{A}^-]}{[\text{HA}]}`, R`[\text{A}^-]|base coniugata|mol/L;[\text{HA}]|acido debole|mol/L`, 'Soluzioni tampone.', 'Acido debole + suo sale.', R`$\frac{[\text{A}^-]}{[\text{HA}]} = 10^{\text{pH}-\text{p}K_a}$`, R`pKa 4,76, rapporto 1:1 → pH 4,76`, 'Base al numeratore.'),
      f('bic', 'pH del sangue (bicarbonato)', R`\text{pH} = 6{,}1 + \log\frac{[\text{HCO}_3^-]}{0{,}03\,p_{\text{CO}_2}}`, R`[\text{HCO}_3^-]|bicarbonato|mmol/L;p_{\text{CO}_2}|pressione parziale di CO₂|mmHg`, 'Emogasanalisi.', 'HCO₃⁻ e pCO₂ dati.', '—', R`24 mM, 40 mmHg → 6,1 + log 20 = 7,4`, '0,03 converte mmHg in mmol/L di CO₂ disciolta.'),
    ],
    questions: [
      q('teoria', 'tamp', 'Un tampone è costituito da:', ['Un acido debole e la sua base coniugata', 'Un acido forte e una base forte', 'Un acido forte e il suo sale', 'Acqua pura'], 'Coppia coniugata debole.'),
      n('applicazione', 'hh', 'Tampone acetico con [CH₃COO⁻] = [CH₃COOH] e pKa 4,76. pH?', 4.76, '', 'log 1 = 0.', 0.005),
      n('applicazione', 'hh', 'pKa = 7, rapporto [A⁻]/[HA] = 10. pH?', 8, '', '7 + log 10.', 0.005),
      q('teoria', 'sangue', 'L’ipoventilazione causa:', ['Acidosi respiratoria', 'Alcalosi respiratoria', 'Acidosi metabolica', 'Alcalosi metabolica'], 'Accumulo di CO₂.'),
      q('teoria', 'sangue', 'Il vomito prolungato tende a causare:', ['Alcalosi metabolica', 'Acidosi metabolica', 'Acidosi respiratoria', 'Nessuna alterazione'], 'Perdita di HCl gastrico.'),
      q('teoria', 'tamp', 'Un tampone è più efficace quando:', ['pH = pKa', 'pH = 7 sempre', 'Il rapporto base/acido è 100:1', 'È molto diluito'], 'Rapporto 1:1.'),
      q('applicazione', 'sangue', 'Il normale rapporto [HCO₃⁻]/[CO₂ disciolta] nel plasma è circa:', ['20:1', '1:1', '1:20', '10:1'], 'pH 7,4 = 6,1 + log 20.'),
      q('teoria', 'sangue', 'La chetoacidosi diabetica è un esempio di:', ['Acidosi metabolica', 'Alcalosi respiratoria', 'Acidosi respiratoria', 'Alcalosi metabolica'], 'Produzione di acidi organici.'),
    ],
    exercises: [
      x('base', 'pH di un tampone', (r) => {
        const [nm, pka] = r.pick([['acetico/acetato', 4.76], ['fosfato H₂PO₄⁻/HPO₄²⁻', 6.8], ['ammonio/ammoniaca', 9.25]] as const)
        const a = r.pick([0.05, 0.1, 0.2]); const b = r.pick([0.05, 0.1, 0.2, 0.4])
        const ph = pka + lg(b / a)
        return {
          text: `Un tampone ${nm} (pKa = ${fmt(pka)}) contiene base coniugata ${fmt(b)} M e acido ${fmt(a)} M. Calcola il pH.`,
          ask: ['Il pH del tampone', 'La capacità tampone', 'Il pKa'],
          formula: [R`$\text{pH} = \text{p}K_a + \log\frac{[\text{A}^-]}{[\text{HA}]}$`, R`$\text{pH} = \text{p}K_a + \log\frac{[\text{HA}]}{[\text{A}^-]}$`, R`$\text{pH} = \text{p}K_a\cdot\frac{[\text{A}^-]}{[\text{HA}]}$`],
          ans: { kind: 'num', v: ph, u: '', tol: 0.005 }, steps: [`Rapporto base/acido = ${fmt(b / a)}`, `pH = ${fmt(pka)} + log ${fmt(b / a)} = ${fmt(ph)}`], hint: 'Base al numeratore.',
          errs: a !== b ? [[pka + lg(a / b), 'Hai invertito il rapporto: la base coniugata va al numeratore.']] : [],
        }
      }),
      x('intermedio', 'Rapporto per un pH desiderato', (r) => {
        const pka = r.pick([4.76, 6.8, 7.2]); const ph = pka + r.pick([-0.5, 0.3, 0.5, 1])
        const ratio = 10 ** (ph - pka)
        return {
          text: `Con un acido di pKa ${fmt(pka)} vuoi preparare un tampone a pH ${fmt(ph)}. Quale rapporto [A⁻]/[HA] serve?`,
          ask: ['Il rapporto base/acido', 'Il pH', 'La concentrazione totale'],
          formula: [R`$\frac{[\text{A}^-]}{[\text{HA}]} = 10^{\text{pH}-\text{p}K_a}$`, R`$\frac{[\text{A}^-]}{[\text{HA}]} = \text{pH}-\text{p}K_a$`, R`$\frac{[\text{A}^-]}{[\text{HA}]} = 10^{\text{p}K_a-\text{pH}}$`],
          ans: { kind: 'num', v: ratio, u: '' }, steps: [`pH − pKa = ${fmt(ph - pka)}`, `rapporto = 10^${fmt(ph - pka)} = ${fmt(ratio)}`], hint: 'Inverti la Henderson–Hasselbalch.',
          errs: [[1 / ratio, 'Hai calcolato [HA]/[A⁻].'], [ph - pka, 'Manca l’antilogaritmo.']],
        }
      }),
      x('esame', 'Emogasanalisi', (r) => {
        const hco3 = r.pick([12, 18, 24, 30, 36]); const pco2 = r.pick([25, 30, 40, 50, 60])
        const ph = 6.1 + lg(hco3 / (0.03 * pco2))
        return {
          text: `Un paziente ha [HCO₃⁻] = ${hco3} mmol/L e pCO₂ = ${pco2} mmHg. Calcola il pH del plasma (pKa = 6,1; solubilità CO₂ = 0,03 mmol/(L·mmHg)).`,
          ask: ['Il pH del plasma', 'La pressione parziale di O₂', 'Il gap anionico'],
          formula: [R`$\text{pH} = 6{,}1 + \log\frac{[\text{HCO}_3^-]}{0{,}03\,p_{CO_2}}$`, R`$\text{pH} = 6{,}1 + \log\frac{[\text{HCO}_3^-]}{p_{CO_2}}$`, R`$\text{pH} = 6{,}1 + \log\frac{0{,}03\,p_{CO_2}}{[\text{HCO}_3^-]}$`],
          ans: { kind: 'num', v: ph, u: '', tol: 0.003 }, steps: [`CO₂ disciolta = 0,03·${pco2} = ${fmt(0.03 * pco2)} mmol/L`, `rapporto = ${hco3}/${fmt(0.03 * pco2)} = ${fmt(hco3 / (0.03 * pco2))}`, `pH = 6,1 + log(${fmt(hco3 / (0.03 * pco2))}) = ${fmt(ph)}${ph < 7.35 ? ' → acidosi' : ph > 7.45 ? ' → alcalosi' : ' → nella norma'}`], hint: 'Converti pCO₂ in concentrazione con 0,03.',
          errs: [[6.1 + lg(hco3 / pco2), 'Hai dimenticato il fattore 0,03.'], [6.1 + lg(0.03 * pco2 / hco3), 'Hai invertito il rapporto.']],
        }
      }),
    ],
  }),

  T('c4-redox', 'Reazioni redox, celle galvaniche ed equazione di Nernst', [
    'Reazioni di ossido-riduzione', 'Semireazioni', 'Cella galvanica: anodo e catodo', 'Potenziali redox standard', 'Equazione di Nernst', 'Relazione tra ΔG e differenza di potenziale', 'Redox biologiche e respirazione cellulare', 'Reazioni di Fenton e Haber-Weiss',
  ], {
    prereq: ['c1-nox', 'c1-termo'],
    concepts: [
      c('redox', 'Ossidazione e riduzione', 'must',
        'Ossidazione: perdita di elettroni (n.o. aumenta). Riduzione: acquisto di elettroni (n.o. diminuisce). L’ossidante si riduce, il riducente si ossida. Le due semireazioni avvengono sempre insieme, con lo stesso numero di elettroni scambiati.',
        'Metabolismo energetico: i nutrienti si ossidano, l’O₂ si riduce ad acqua.',
        'OIL RIG: Oxidation Is Loss, Reduction Is Gain.',
        'Bilanciamento: semireazioni, bilancia atomi (O con H₂O, H con H⁺ in ambiente acido), poi elettroni, poi somma.',
        'Dire che l’ossidante si ossida.'),
      c('cella', 'Cella galvanica e potenziali', 'must',
        R`Converte energia chimica in elettrica. Anodo: ossidazione (polo −). Catodo: riduzione (polo +). Ponte salino: chiude il circuito. Potenziali standard di riduzione E° (rispetto all’elettrodo a idrogeno, 0 V): $E°_{cella} = E°_{catodo} - E°_{anodo}$; spontanea se $E > 0$.`,
        'Leggere una tabella di potenziali: chi si riduce e chi si ossida.',
        'E° più alto → specie con maggiore tendenza a ridursi (ossidante forte). Si riduce quella con E° maggiore.',
        R`Pila Daniell: Zn/Zn²⁺ (−0,76 V) anodo, Cu²⁺/Cu (+0,34 V) catodo: E° = 1,10 V. Coppie biologiche: NAD⁺/NADH −0,32 V; O₂/H₂O +0,82 V.`,
        'Scambiare anodo e catodo o cambiare il segno del potenziale moltiplicando per i coefficienti.'),
      c('nernst', 'Nernst ed energia libera', 'must',
        R`$\Delta G = -nFE$ ($F = 96\,485$ C/mol). Nernst (25 °C): $E = E° - \frac{0{,}0592}{n}\log Q$.`,
        'Collega potenziali e spontaneità; spiega il bilancio energetico della respirazione.',
        'E > 0 ↔ ΔG < 0 (spontanea). All’equilibrio E = 0 e Q = K.',
        R`Respirazione: NADH → O₂, ΔE° = 0,82 − (−0,32) = 1,14 V → ΔG°' = −2·96485·1,14 ≈ −220 kJ/mol. Specie reattive: Fenton $\text{Fe}^{2+} + \text{H}_2\text{O}_2 \to \text{Fe}^{3+} + \text{OH}^- + {}^\bullet\text{OH}$; Haber–Weiss (catalizzata dal ferro) $\text{O}_2^{\bullet-} + \text{H}_2\text{O}_2 \to \text{O}_2 + \text{OH}^- + {}^\bullet\text{OH}$: producono il radicale idrossilico.`,
        'Dimenticare n (numero di elettroni) in ΔG = −nFE.'),
    ],
    formulas: [
      f('Ecella', 'Potenziale della cella', R`E°_{cella} = E°_{catodo} - E°_{anodo}`, R`E°|potenziale standard di riduzione|V`, 'Celle galvaniche.', 'Due semicoppie con E° dati.', '—', R`Cu²⁺/Cu 0,34; Zn²⁺/Zn −0,76 → 1,10 V`, 'Non moltiplicare E° per i coefficienti.'),
      f('dG', 'Energia libera e potenziale', R`\Delta G = -n\,F\,E`, R`n|elettroni scambiati|—;F|96 485|C/mol;E|f.e.m.|V`, 'Spontaneità delle redox.', 'Potenziale e numero di elettroni.', R`$E = -\Delta G/(nF)$`, R`n = 2, E = 1,1 V → −212 kJ`, 'ΔG in J.'),
      f('nernst', 'Equazione di Nernst (25 °C)', R`E = E° - \frac{0{,}0592}{n}\log_{10} Q`, R`Q|quoziente di reazione|—`, 'Condizioni non standard.', 'Concentrazioni diverse da 1 M.', R`Forma generale: $E = E° - \frac{RT}{nF}\ln Q$`, R`n = 1, Q = 10 → E = E° − 0,059 V`, 'Logaritmo in base 10 con 0,0592.'),
    ],
    questions: [
      q('teoria', 'redox', 'Nell’ossidazione un atomo:', ['Perde elettroni e il suo n.o. aumenta', 'Acquista elettroni', 'Perde protoni', 'Diminuisce il n.o.'], 'Definizione.'),
      q('teoria', 'cella', 'In una cella galvanica l’ossidazione avviene:', ['All’anodo', 'Al catodo', 'Nel ponte salino', 'In entrambi gli elettrodi'], 'Anodo = ossidazione.'),
      n('applicazione', 'cella', 'E°(Cu²⁺/Cu) = +0,34 V, E°(Zn²⁺/Zn) = −0,76 V. E° della pila (V)?', 1.1, 'V', '0,34 − (−0,76).'),
      q('formule', 'nernst', 'La relazione tra energia libera e potenziale è:', [R`$\Delta G = -nFE$`, R`$\Delta G = nFE$`, R`$\Delta G = -FE/n$`, R`$\Delta G = -RT\ln E$`], 'E > 0 → ΔG < 0.'),
      q('teoria', 'redox', 'Nella respirazione cellulare l’accettore finale di elettroni è:', ['Ossigeno', 'NAD⁺', 'Glucosio', 'CO₂'], 'O₂ → H₂O.'),
      q('teoria', 'nernst', 'La reazione di Fenton produce:', ['Radicale idrossilico', 'Ossigeno molecolare soltanto', 'ATP', 'Glucosio'], 'Fe²⁺ + H₂O₂.'),
      q('teoria', 'cella', 'Una specie con potenziale di riduzione standard molto positivo è:', ['Un buon ossidante', 'Un buon riducente', 'Inerte', 'Sempre l’anodo'], 'Tende a ridursi.'),
      n('applicazione', 'nernst', 'ΔG (kJ) per una redox con n = 2 ed E = 0,5 V? (F = 96 485)', -96.5, 'kJ', '−2·96485·0,5 = −96 485 J.'),
    ],
    exercises: [
      x('base', 'Potenziale standard di una pila', (r) => {
        const couples = [['Cu²⁺/Cu', 0.34], ['Ag⁺/Ag', 0.8], ['Zn²⁺/Zn', -0.76], ['Fe²⁺/Fe', -0.44], ['Ni²⁺/Ni', -0.25], ['Pb²⁺/Pb', -0.13]] as const
        const a = r.pick(couples); let b = r.pick(couples); while (b === a) b = r.pick(couples)
        const cat = a[1] > b[1] ? a : b; const an = a[1] > b[1] ? b : a
        const E = cat[1] - an[1]
        return {
          text: `Una pila è formata dalle coppie ${a[0]} (E° = ${fmt(a[1])} V) e ${b[0]} (E° = ${fmt(b[1])} V). Quanto vale E° della pila?`,
          ask: ['La f.e.m. standard della pila', 'L’energia libera', 'Il numero di elettroni'],
          formula: [R`$E° = E°_{catodo} - E°_{anodo}$ (catodo = E° maggiore)`, R`$E° = E°_1 + E°_2$`, R`$E° = E°_{anodo} - E°_{catodo}$`],
          ans: { kind: 'num', v: E, u: 'V' }, steps: [`Catodo (si riduce): ${cat[0]}; anodo (si ossida): ${an[0]}`, `E° = ${fmt(cat[1])} − (${fmt(an[1])}) = ${fmt(E)} V`], hint: 'Si riduce la coppia con E° maggiore.',
          errs: [[cat[1] + an[1], 'Hai sommato i potenziali invece di sottrarre.'], [-E, 'Hai invertito anodo e catodo: una pila funzionante ha E > 0.']],
        }
      }),
      x('intermedio', 'Energia libera da E', (r) => {
        const nn = r.pick([1, 2, 4]); const E = r.pick([0.3, 0.5, 1.1, 1.14])
        const G = -nn * 96485 * E / 1000
        return {
          text: `Una reazione redox scambia ${nn} elettroni per mole con E = ${fmt(E)} V. Calcola ΔG in kJ/mol.`,
          ask: ['L’energia libera', 'Il potenziale', 'La costante di equilibrio'],
          formula: [R`$\Delta G = -nFE$`, R`$\Delta G = nFE$`, R`$\Delta G = -FE$`],
          ans: { kind: 'num', v: G, u: 'kJ/mol' }, steps: [`ΔG = −${nn}·96485·${fmt(E)} = ${fmt(G * 1000)} J = ${fmt(G)} kJ/mol`, 'Negativo: spontanea.'], hint: 'Ricordati di n e del segno.',
          errs: [[-G, 'Segno sbagliato: E > 0 dà ΔG < 0.'], [G * 1000, 'Il risultato è in J: dividi per 1000.'], ...(nn > 1 ? [[G / nn, 'Hai dimenticato n.'] as [number, string]] : [])],
        }
      }),
      x('esame', 'Equazione di Nernst', (r) => {
        const E0 = r.pick([0.34, 0.77, 1.1]); const nn = r.pick([1, 2]); const Q = r.pick([0.01, 0.1, 10, 100])
        const E = E0 - 0.0592 / nn * lg(Q)
        return {
          text: `Una cella ha E° = ${fmt(E0)} V, n = ${nn} e, nelle condizioni date, Q = ${fmt(Q)}. Calcola E a 25 °C.`,
          ask: ['Il potenziale in condizioni non standard', 'E°', 'ΔG°'],
          formula: [R`$E = E° - \frac{0{,}0592}{n}\log Q$`, R`$E = E° + \frac{0{,}0592}{n}\log Q$`, R`$E = E°\cdot Q$`],
          ans: { kind: 'num', v: E, u: 'V', tol: 0.003 }, steps: [`log Q = ${fmt(lg(Q))}`, `E = ${fmt(E0)} − (0,0592/${nn})·${fmt(lg(Q))} = ${fmt(E, 4)} V`], hint: 'Q > 1 abbassa E; Q < 1 lo alza.',
          errs: [[E0 + 0.0592 / nn * lg(Q), 'Errore di segno nel termine logaritmico.']],
        }
      }),
    ],
  }),
]
