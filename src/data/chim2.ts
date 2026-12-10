import { T, c, f, q, n, x, fmt } from './dsl'
const R = String.raw

export const chim2 = [
  T('c2-soluzioni', 'Miscele, soluzioni, elettroliti, Henry e Dalton', [
    'Miscele omogenee ed eterogenee: soluzioni, sospensioni, colloidi, aerosol', 'Soluzioni gassose, liquide e solide', 'L’acqua come solvente polare', 'Solubilità di soluti ionici e non ionici', 'Elettroliti e fluidi biologici', 'Legge di Henry', 'Legge di Dalton e composizione dell’aria',
  ], {
    prereq: ['c1-interazioni', 'c1-gas-liquidi'],
    concepts: [
      c('miscele', 'Tipi di miscele', 'must',
        'Soluzione: omogenea, particelle < 1 nm, non sedimenta (plasma, aria, leghe). Colloide: particelle 1–1000 nm, effetto Tyndall, non sedimenta (proteine plasmatiche, latte). Sospensione: particelle grandi, sedimenta (sangue intero: le cellule sedimentano). Aerosol: liquido o solido disperso in un gas.',
        'Classificare i fluidi biologici è una domanda frequente.',
        'Soluzione < colloide < sospensione per dimensione delle particelle.',
        'Le soluzioni possono essere gassose (aria), liquide (soluzione fisiologica) o solide (leghe, amalgama dentale).',
        'Chiamare “soluzione” il sangue intero.'),
      c('solv', 'Acqua, solubilità ed elettroliti', 'must',
        'L’acqua è un solvente polare: scioglie composti ionici e polari (“il simile scioglie il simile”) solvatando gli ioni con interazioni ione–dipolo. Elettroliti forti: si dissociano completamente (NaCl, HCl, NaOH); deboli: parzialmente (CH₃COOH, NH₃); non elettroliti: non si dissociano (glucosio, urea).',
        'Elettroliti nei fluidi: Na⁺ e Cl⁻ prevalgono nell’extracellulare, K⁺ nell’intracellulare.',
        'Le soluzioni di elettroliti conducono corrente.',
        'La solubilità dei solidi di solito aumenta con T; quella dei gas diminuisce con T.',
        'Pensare che il glucosio in acqua formi ioni.'),
      c('henry', 'Legge di Henry', 'must',
        R`La concentrazione di un gas disciolto è proporzionale alla sua pressione parziale: $C = k_H\,p$.`,
        'Scambi gassosi, camera iperbarica, malattia da decompressione.',
        'Raddoppiando la pressione parziale raddoppia il gas disciolto.',
        'Nei sub la maggiore pressione fa sciogliere più N₂ nel sangue; una risalita rapida libera bolle (embolia gassosa). La CO₂ è circa 20 volte più solubile dell’O₂ in acqua.',
        'Usare la pressione totale invece di quella parziale.'),
      c('dalton', 'Legge di Dalton', 'must',
        R`In una miscela di gas $p_{tot} = \sum p_i$ e $p_i = x_i\,p_{tot}$ ($x_i$ frazione molare). Aria secca: N₂ ≈ 78%, O₂ ≈ 21%, CO₂ ≈ 0,04%.`,
        'Pressioni parziali di O₂ e CO₂ in aria inspirata, alveolare ed espirata.',
        R`$p_{O_2}$ in aria a livello del mare ≈ 0,21 × 760 ≈ 160 mmHg; negli alveoli ≈ 100 mmHg (vapore acqueo e CO₂).`,
        'L’aria espirata contiene meno O₂ (~16%) e più CO₂ (~4%) dell’inspirata ed è satura di vapore acqueo (47 mmHg a 37 °C).',
        'Pensare che in quota la percentuale di O₂ diminuisca: diminuisce la pressione totale.'),
    ],
    formulas: [
      f('henry', 'Legge di Henry', R`C = k_H\,p_{gas}`, R`C|concentrazione del gas disciolto|mol/L;k_H|costante di Henry|mol/(L·atm);p_{gas}|pressione parziale|atm`, 'Gas disciolti nei liquidi.', 'Pressioni parziali e solubilità.', R`$\frac{C_2}{C_1} = \frac{p_2}{p_1}$`, R`Pressione ×3 → gas disciolto ×3`, 'Pressione parziale, non totale.'),
      f('dalton', 'Legge di Dalton', R`p_i = x_i\,p_{tot} \qquad p_{tot} = \sum_i p_i`, R`p_i|pressione parziale|mmHg o atm;x_i|frazione molare|—`, 'Miscele di gas.', 'Percentuali di gas e pressione totale.', R`$x_i = p_i/p_{tot}$`, R`O₂: 0,21·760 ≈ 160 mmHg`, 'Percentuale → frazione.'),
    ],
    questions: [
      q('teoria', 'miscele', 'Il sangue intero è:', ['Una sospensione', 'Una soluzione', 'Un colloide puro', 'Un aerosol'], 'Le cellule sedimentano.'),
      q('teoria', 'solv', 'Quale sostanza è un non elettrolita?', ['Glucosio', 'NaCl', 'HCl', 'KOH'], 'Non si dissocia.'),
      n('applicazione', 'dalton', 'Pressione parziale di O₂ (mmHg) in aria (21%) a 760 mmHg?', 160, 'mmHg', '0,21·760 ≈ 160.'),
      q('applicazione', 'henry', 'Un sub scende a una profondità dove la pressione è 3 atm. L’azoto disciolto nel sangue rispetto alla superficie:', ['Triplica', 'Resta uguale', 'Si riduce a un terzo', 'Raddoppia'], 'C ∝ p.'),
      q('teoria', 'solv', 'All’aumentare della temperatura la solubilità dei gas in acqua:', ['Diminuisce', 'Aumenta', 'Non cambia', 'Raddoppia'], 'Per questo l’acqua calda contiene meno O₂.'),
      q('teoria', 'solv', 'Il catione più abbondante nel liquido intracellulare è:', [R`$\text{K}^+$`, R`$\text{Na}^+$`, R`$\text{Ca}^{2+}$`, R`$\text{Cl}^-$`], 'Na⁺ prevale all’esterno.'),
      q('applicazione', 'dalton', 'In alta quota la frazione di O₂ nell’aria:', ['Resta circa 21% ma la pO₂ diminuisce', 'Diminuisce sotto il 10%', 'Aumenta', 'Si annulla'], 'Cala la pressione totale.'),
      q('teoria', 'miscele', 'L’effetto Tyndall è tipico di:', ['Colloidi', 'Soluzioni vere', 'Gas puri', 'Solidi ionici'], 'Diffusione della luce.'),
    ],
    exercises: [
      x('base', 'Pressione parziale', (r) => {
        const pt = r.pick([760, 600, 500, 380]); const [g, pc] = r.pick([['O₂', 21], ['N₂', 78], ['CO₂', 0.04]] as const)
        const p = pc / 100 * pt
        return {
          text: `L’aria contiene il ${fmt(pc)}% di ${g}. Se la pressione atmosferica è ${pt} mmHg, quanto vale la pressione parziale di ${g}?`,
          ask: ['La pressione parziale del gas', 'La pressione totale', 'La concentrazione disciolta'],
          formula: [R`$p_i = x_i\,p_{tot}$`, R`$p_i = p_{tot}/x_i$`, R`$p_i = x_i + p_{tot}$`],
          ans: { kind: 'num', v: p, u: 'mmHg' }, steps: [`x = ${fmt(pc / 100)}`, `p = ${fmt(pc / 100)}·${pt} = ${fmt(p)} mmHg`], hint: 'Percentuale → frazione.',
          errs: [[pc * pt, 'Non hai diviso la percentuale per 100.']],
        }
      }),
      x('intermedio', 'Henry in camera iperbarica', (r) => {
        const C1 = r.pick([0.3, 0.32, 0.3]); const p1 = 0.21; const p2 = r.pick([1, 2, 2.5])
        const C2 = C1 * p2 / p1
        return {
          text: `Nel plasma, con pO₂ = 0,21 atm, sono disciolti ${fmt(C1)} mL di O₂ per 100 mL. Quanti mL/100 mL si sciolgono respirando O₂ puro a ${fmt(p2)} atm in camera iperbarica?`,
          ask: ['La nuova quantità di O₂ disciolto', 'La pressione totale', 'La saturazione dell’emoglobina'],
          formula: [R`$C_2 = C_1\,p_2/p_1$`, R`$C_2 = C_1\,p_1/p_2$`, R`$C_2 = C_1 + p_2$`],
          ans: { kind: 'num', v: C2, u: 'mL/100 mL' }, steps: ['Henry: C ∝ pO₂', `C₂ = ${fmt(C1)}·${fmt(p2)}/0,21 = ${fmt(C2)} mL/100 mL`], hint: 'Proporzionalità diretta con la pressione parziale.',
          errs: [[C1 * p1 / p2, 'Hai invertito il rapporto.']],
        }
      }),
      x('esame', 'Azoto disciolto in immersione', (r) => {
        const d = r.pick([10, 20, 30, 40])
        const ptot = 1 + d / 10; const pN2 = 0.78 * ptot
        return {
          text: `Un sub respira aria (78% N₂) a ${d} m di profondità, dove la pressione totale è circa ${fmt(ptot)} atm. Quanto vale la pressione parziale di N₂ inspirato (atm)?`,
          ask: ['La pressione parziale di N₂', 'La pressione totale', 'La profondità'],
          formula: [R`$p_{N_2} = 0{,}78\cdot p_{tot}$`, R`$p_{N_2} = 0{,}78$ atm sempre`, R`$p_{N_2} = p_{tot}/0{,}78$`],
          ans: { kind: 'num', v: pN2, u: 'atm' }, steps: [`p_tot = 1 + ${d}/10 = ${fmt(ptot)} atm (≈ 1 atm ogni 10 m d’acqua + atmosfera)`, `pN₂ = 0,78·${fmt(ptot)} = ${fmt(pN2)} atm`, `Per Henry, l’N₂ disciolto all’equilibrio è ${fmt(ptot)} volte quello in superficie.`], hint: 'Dalton con la pressione totale in profondità.',
          errs: [[0.78, 'La pressione parziale cresce con la pressione totale.']],
        }
      }),
    ],
  }),

  T('c2-concentrazioni', 'Concentrazione delle soluzioni ed equivalenti', [
    'Percentuali peso/peso, peso/volume, volume/volume', 'Molarità', 'Molalità', 'Frazione molare', 'Diluizioni', 'Soluzioni non ideali e coefficiente di attività (cenni)', 'Equivalenti in ambito biomedico',
  ], {
    prereq: ['c1-mole'],
    concepts: [
      c('conc', 'Unità di concentrazione', 'must',
        R`%m/m (g soluto/100 g soluzione); %m/V (g soluto/100 mL soluzione); %V/V; molarità $M = n/V_{soluzione}$ (mol/L); molalità $m = n/\text{kg}_{solvente}$; frazione molare $x_i = n_i/n_{tot}$.`,
        'Ogni dose, ogni soluzione infusionale, ogni esame del sangue usa queste unità.',
        'Molarità: per litro di SOLUZIONE. Molalità: per kg di SOLVENTE.',
        'La molalità non dipende dalla temperatura (le masse non cambiano), la molarità sì (il volume varia). In soluzioni diluite acquose M ≈ m. Coefficiente di attività: nelle soluzioni reali la concentrazione “efficace” (attività) è minore di quella nominale per le interazioni tra ioni.',
        'Dividere per il volume di solvente nel calcolo della molarità.'),
      c('dil', 'Diluizioni', 'must',
        R`Aggiungendo solvente le moli di soluto non cambiano: $M_1V_1 = M_2V_2$.`,
        'Preparare soluzioni da una soluzione madre.',
        'V₂ è il volume FINALE, non il volume di acqua aggiunta.',
        'Vale per qualsiasi unità “quantità/volume” (anche %m/V).',
        'Usare come V₂ il solo solvente aggiunto.'),
      c('eq', 'Equivalenti', 'must',
        R`Per gli ioni: equivalenti = moli × |carica|. Si usano i mEq/L: $\text{mEq/L} = \text{mmol/L}\times|z|$.`,
        'Gli elettroliti plasmatici sono riportati in mEq/L.',
        R`Ca²⁺ 2,5 mmol/L = 5 mEq/L; Na⁺ 140 mmol/L = 140 mEq/L.`,
        'In una soluzione la somma degli equivalenti di cationi è uguale a quella degli anioni (elettroneutralità). Per acidi/basi: equivalenti = moli × numero di H⁺/OH⁻ scambiati.',
        'Dimenticare di moltiplicare per la carica.'),
    ],
    formulas: [
      f('M', 'Molarità', R`M = \frac{n}{V} = \frac{m}{M_m\,V}`, R`M|molarità|mol/L;n|moli di soluto|mol;V|volume della soluzione|L;M_m|massa molare|g/mol`, 'Concentrazione più usata.', 'Grammi di soluto in un volume di soluzione.', R`$m = M\cdot V\cdot M_m$`, R`5,85 g NaCl in 0,5 L → 0,2 M`, 'Volume in litri di soluzione.'),
      f('molal', 'Molalità', R`m = \frac{n_{soluto}}{\text{kg}_{solvente}}`, R`m|molalità|mol/kg`, 'Proprietà colligative.', 'Massa del solvente nota.', '—', R`0,1 mol in 500 g d’acqua → 0,2 m`, 'kg di solvente, non di soluzione.'),
      f('dil', 'Diluizione', R`M_1 V_1 = M_2 V_2`, R`1|soluzione concentrata|—;2|soluzione diluita|—`, 'Preparazione di soluzioni diluite.', '“Si diluisce fino a…”.', R`$V_1 = M_2V_2/M_1$`, R`10 mL di 1 M → 100 mL: 0,1 M`, 'V₂ = volume finale.'),
      f('perc', 'Percentuale massa/volume', R`\%\,(m/V) = \frac{g_{soluto}}{mL_{soluzione}}\times100`, R`\%|percentuale|g/100 mL`, 'Soluzioni infusionali.', 'Fisiologica 0,9%, glucosata 5%.', R`g = \%\cdot V/100`, R`NaCl 0,9% → 9 g/L`, 'Per 100 mL.'),
      f('meq', 'Milliequivalenti', R`\text{mEq/L} = \text{mmol/L}\times|z|`, R`z|carica dello ione|—`, 'Elettroliti in clinica.', 'Ioni bi- o trivalenti.', R`mmol/L = mEq/L ÷ |z|`, R`Mg²⁺ 1 mmol/L = 2 mEq/L`, 'Moltiplica per la carica.'),
    ],
    questions: [
      n('applicazione', 'conc', 'Molarità di una soluzione con 0,5 mol di soluto in 250 mL di soluzione?', 2, 'mol/L', '0,5/0,25.'),
      q('teoria', 'conc', 'La molalità si riferisce a:', ['Moli di soluto per kg di solvente', 'Moli di soluto per litro di soluzione', 'Grammi per 100 mL', 'Moli per moli totali'], 'kg di solvente.'),
      n('applicazione', 'dil', 'Si diluiscono 20 mL di HCl 1 M fino a 200 mL. Nuova molarità (M)?', 0.1, 'M', '1·20/200.'),
      n('applicazione', 'eq', 'Il Ca²⁺ plasmatico è 2,5 mmol/L. Quanti mEq/L?', 5, 'mEq/L', '2,5·2.'),
      q('formule', 'conc', 'La soluzione fisiologica allo 0,9% (m/V) contiene per litro:', ['9 g di NaCl', '0,9 g di NaCl', '90 g di NaCl', '0,09 g di NaCl'], '0,9 g/100 mL.'),
      q('teoria', 'conc', 'Quale unità di concentrazione non dipende dalla temperatura?', ['Molalità', 'Molarità', '% m/V', 'mol/L'], 'Basata su masse.'),
      n('applicazione', 'conc', 'Grammi di glucosio (M = 180) per preparare 500 mL di soluzione 0,1 M?', 9, 'g', '0,1·0,5·180.'),
      q('teoria', 'conc', 'Il coefficiente di attività in soluzioni reali concentrate di elettroliti è in genere:', ['Minore di 1', 'Maggiore di 1', 'Uguale a 0', 'Sempre esattamente 1'], 'Le interazioni ioniche riducono la concentrazione efficace.'),
    ],
    exercises: [
      x('base', 'Molarità', (r) => {
        const [nm, M] = r.pick([['NaCl', 58.5], ['glucosio', 180], ['KCl', 74.5], ['NaHCO₃', 84]] as const)
        const g = r.pick([2, 5, 9, 18, 29.25]); const V = r.pick([100, 250, 500, 1000])
        const Mo = g / M / (V / 1000)
        return {
          text: `Si sciolgono ${fmt(g)} g di ${nm} (M = ${M} g/mol) in acqua fino a ${V} mL di soluzione. Molarità?`,
          ask: ['La molarità', 'La molalità', 'La percentuale'],
          formula: [R`$M = \frac{m/M_m}{V(\text{L})}$`, R`$M = \frac{m}{V}$`, R`$M = \frac{m/M_m}{V(\text{mL})}$`],
          ans: { kind: 'num', v: Mo, u: 'mol/L' }, steps: [`n = ${fmt(g)}/${M} = ${fmt(g / M)} mol`, `V = ${V / 1000} L`, `M = ${fmt(Mo)} mol/L`], hint: 'Grammi → moli, mL → L.',
          errs: [[g / M / V, 'Hai lasciato il volume in mL.'], [g / (V / 1000), 'Hai usato i grammi invece delle moli.']],
        }
      }),
      x('intermedio', 'Diluizione', (r) => {
        const M1 = r.pick([1, 2, 5, 6]); const M2 = r.pick([0.1, 0.2, 0.5]); const V2 = r.pick([100, 250, 500])
        const V1 = M2 * V2 / M1
        return {
          text: `Quanti mL di una soluzione ${M1} M servono per preparare ${V2} mL di soluzione ${fmt(M2)} M?`,
          ask: ['Il volume di soluzione concentrata', 'Il volume di acqua', 'La molarità finale'],
          formula: [R`$V_1 = M_2V_2/M_1$`, R`$V_1 = M_1V_2/M_2$`, R`$V_1 = V_2 - M_2$`],
          ans: { kind: 'num', v: V1, u: 'mL' }, steps: [`V₁ = ${fmt(M2)}·${V2}/${M1} = ${fmt(V1)} mL`, `Poi si porta a volume ${V2} mL (si aggiungono ${fmt(V2 - V1)} mL di acqua).`], hint: 'Le moli di soluto si conservano.',
          errs: [[M1 * V2 / M2, 'Hai invertito le concentrazioni.'], [V2 - V1, 'Questo è il volume d’acqua da aggiungere.']],
        }
      }),
      x('esame', 'Milliequivalenti da mg/dL', (r) => {
        const [ion, Mm, z, mg] = r.pick([['Ca²⁺', 40, 2, 10], ['Mg²⁺', 24.3, 2, 2.4], ['K⁺', 39.1, 1, 16], ['Na⁺', 23, 1, 322]] as const)
        const mmol = mg * 10 / Mm; const meq = mmol * z
        return {
          text: `Un esame riporta ${ion} = ${mg} mg/dL. Esprimi il valore in mEq/L (massa atomica ${Mm}).`,
          ask: ['La concentrazione in mEq/L', 'La concentrazione in mol/L', 'La massa totale'],
          formula: [R`mg/dL × 10 → mg/L; ÷ M → mmol/L; × |z| → mEq/L`, R`mg/dL ÷ M → mEq/L`, R`mg/dL × |z| → mEq/L`],
          ans: { kind: 'num', v: meq, u: 'mEq/L' }, steps: [`${mg} mg/dL = ${mg * 10} mg/L`, `mmol/L = ${mg * 10}/${Mm} = ${fmt(mmol)}`, `mEq/L = ${fmt(mmol)}·${z} = ${fmt(meq)}`], hint: '1 dL = 0,1 L.',
          errs: z > 1 ? [[mmol, 'Questi sono mmol/L: moltiplica per la carica.'], [mg / Mm * z, 'Hai dimenticato di convertire dL in L (×10).']] : [[mg / Mm * z, 'Hai dimenticato di convertire dL in L (×10).']],
        }
      }),
    ],
  }),

  T('c2-colligative', 'Proprietà colligative e legge di Raoult', [
    'Definizione di proprietà colligative', 'Interazioni solvente–soluto', 'Legge di Raoult e abbassamento della pressione di vapore', 'Innalzamento ebullioscopico', 'Abbassamento crioscopico', 'Soluzioni elettrolitiche e fattore di van’t Hoff',
  ], {
    prereq: ['c2-concentrazioni'],
    concepts: [
      c('def', 'Proprietà colligative', 'must',
        'Dipendono solo dal NUMERO di particelle di soluto in soluzione, non dalla loro natura: abbassamento della pressione di vapore, innalzamento ebullioscopico, abbassamento crioscopico, pressione osmotica.',
        'Collegano concentrazione e fenomeni fisiologici (osmosi).',
        R`Fattore di van’t Hoff $i$: particelle prodotte per unità formula (glucosio 1; NaCl ≈ 2; CaCl₂ ≈ 3; Na₂SO₄ ≈ 3).`,
        R`Per un elettrolita debole $i = 1 + \alpha(\nu - 1)$ con α grado di dissociazione. In soluzioni reali i valori effettivi sono un po’ minori di quelli ideali.`,
        'Dimenticare il fattore i per i sali.'),
      c('raoult', 'Legge di Raoult', 'must',
        R`$p = x_{solv}\,p°$: la pressione di vapore della soluzione è minore di quella del solvente puro. Abbassamento relativo $\frac{\Delta p}{p°} = x_{soluto}$.`,
        'Spiega perché le soluzioni bollono a T più alta.',
        'Più soluto (non volatile) → minore pressione di vapore.',
        'Vale esattamente per soluzioni ideali e diluite.',
        'Usare la frazione molare del soluto al posto di quella del solvente in p = x·p°.'),
      c('ebcr', 'Ebullioscopia e crioscopia', 'must',
        R`$\Delta T_{eb} = K_{eb}\,m\,i$; $\Delta T_{cr} = K_{cr}\,m\,i$. Acqua: $K_{eb} = 0{,}52$ °C·kg/mol, $K_{cr} = 1{,}86$ °C·kg/mol.`,
        'Sale sulle strade, antigelo, misura dell’osmolalità (osmometro crioscopico).',
        'La concentrazione da usare è la molalità.',
        'Il plasma (≈ 0,29 osmol/kg) congela a circa −0,54 °C.',
        'Usare la molarità o dimenticare i.'),
    ],
    formulas: [
      f('raoult', 'Legge di Raoult', R`p = x_{solv}\,p° \qquad \frac{\Delta p}{p°} = x_{soluto}`, R`p°|pressione di vapore del solvente puro|Pa o mmHg;x|frazione molare|—`, 'Pressione di vapore delle soluzioni.', 'Soluto non volatile, frazioni molari.', '—', R`x_soluto = 0,02 → p = 0,98 p°`, 'Soluzioni ideali.'),
      f('cr', 'Abbassamento crioscopico', R`\Delta T_{cr} = i\,K_{cr}\,m`, R`K_{cr}|costante crioscopica (acqua 1,86)|°C·kg/mol;m|molalità|mol/kg;i|fattore di van’t Hoff|—`, 'Punto di congelamento delle soluzioni.', '“Temperatura di congelamento”.', R`$m = \Delta T/(iK_{cr})$`, R`NaCl 0,1 m: ΔT ≈ 0,37 °C`, 'Molalità e i.'),
      f('eb', 'Innalzamento ebullioscopico', R`\Delta T_{eb} = i\,K_{eb}\,m`, R`K_{eb}|costante ebullioscopica (acqua 0,52)|°C·kg/mol`, 'Punto di ebollizione delle soluzioni.', '“Temperatura di ebollizione”.', '—', R`Glucosio 1 m: +0,52 °C`, 'Molalità e i.'),
    ],
    questions: [
      q('teoria', 'def', 'Le proprietà colligative dipendono:', ['Dal numero di particelle di soluto', 'Dalla natura chimica del soluto', 'Dal colore della soluzione', 'Dalla massa molare del solvente soltanto'], 'Definizione.'),
      q('applicazione', 'ebcr', 'Quale soluzione 0,1 m ha il punto di congelamento più basso?', [R`$\text{CaCl}_2$`, 'NaCl', 'Glucosio', 'Urea'], 'i = 3.'),
      n('applicazione', 'ebcr', 'Abbassamento crioscopico (°C) di una soluzione acquosa di glucosio 0,5 m?', 0.93, '°C', '1,86·0,5.'),
      q('formule', 'def', 'Il fattore di van’t Hoff di NaCl (dissociazione completa) è:', ['2', '1', '3', '0,5'], 'Na⁺ + Cl⁻.'),
      q('teoria', 'raoult', 'Aggiungendo un soluto non volatile a un solvente, la pressione di vapore:', ['Diminuisce', 'Aumenta', 'Non cambia', 'Si annulla'], 'Raoult.'),
      n('applicazione', 'ebcr', 'Innalzamento ebullioscopico (°C) di NaCl 1 m in acqua (i = 2, Keb = 0,52)?', 1.04, '°C', '2·0,52·1.'),
      q('teoria', 'ebcr', 'Nelle formule crioscopiche e ebullioscopiche si usa:', ['La molalità', 'La molarità', 'La % m/V', 'La frazione molare del solvente'], 'mol/kg di solvente.'),
    ],
    exercises: [
      x('base', 'Punto di congelamento', (r) => {
        const [nm, i] = r.pick([['glucosio', 1], ['NaCl', 2], ['CaCl₂', 3], ['urea', 1]] as const); const m = r.pick([0.1, 0.2, 0.5, 1])
        const dT = 1.86 * m * i
        return {
          text: `Calcola l’abbassamento del punto di congelamento di una soluzione acquosa ${fmt(m)} m di ${nm} (Kcr = 1,86 °C·kg/mol, dissociazione completa).`,
          ask: ['L’abbassamento crioscopico', 'La temperatura di ebollizione', 'La molarità'],
          formula: [R`$\Delta T = i\,K_{cr}\,m$`, R`$\Delta T = K_{cr}\,m$ sempre`, R`$\Delta T = K_{cr}/m$`],
          ans: { kind: 'num', v: dT, u: '°C' }, steps: [`i = ${i}`, `ΔT = ${i}·1,86·${fmt(m)} = ${fmt(dT)} °C → congela a −${fmt(dT)} °C`], hint: 'Quante particelle dà il soluto?',
          errs: i > 1 ? [[1.86 * m, 'Hai dimenticato il fattore di van’t Hoff.']] : [],
        }
      }),
      x('intermedio', 'Raoult', (r) => {
        const p0 = r.pick([23.8, 47, 760]); const ns = r.pick([0.5, 1, 2]); const nw = r.pick([25, 50, 100])
        const xs = nw / (nw + ns); const p = xs * p0
        return {
          text: `Si sciolgono ${fmt(ns)} mol di un soluto non volatile (non elettrolita) in ${nw} mol d’acqua. Se p° = ${fmt(p0)} mmHg, quanto vale la pressione di vapore della soluzione?`,
          ask: ['La pressione di vapore della soluzione', 'L’abbassamento crioscopico', 'La molalità'],
          formula: [R`$p = x_{solv}\,p°$`, R`$p = x_{soluto}\,p°$`, R`$p = p°/x_{solv}$`],
          ans: { kind: 'num', v: p, u: 'mmHg', tol: 0.005 }, steps: [`x_solv = ${nw}/(${nw}+${fmt(ns)}) = ${fmt(xs, 4)}`, `p = ${fmt(xs, 4)}·${fmt(p0)} = ${fmt(p, 4)} mmHg`], hint: 'Frazione molare del SOLVENTE.',
          errs: [[(ns / (nw + ns)) * p0, 'Hai usato la frazione molare del soluto: quella dà l’abbassamento, non la pressione.']],
        }
      }),
      x('esame', 'Massa molare da crioscopia', (r) => {
        const Mtrue = r.pick([60, 92, 180, 342]); const g = r.pick([5, 10, 18]); const kg = r.pick([0.1, 0.2, 0.25])
        const m = g / Mtrue / kg; const dT = 1.86 * m
        return {
          text: `${g} g di un non elettrolita sciolti in ${fmt(kg * 1000)} g d’acqua abbassano il punto di congelamento di ${fmt(dT, 3)} °C. Qual è la massa molare del soluto? (Kcr = 1,86)`,
          ask: ['La massa molare del soluto', 'La molalità', 'Il fattore i'],
          formula: [R`$m = \Delta T/K_{cr}$, poi $M = g/(m\cdot kg)$`, R`$M = \Delta T\cdot K_{cr}$`, R`$M = g\cdot\Delta T/K_{cr}$`],
          ans: { kind: 'num', v: g / (Number(fmt(dT, 3).replace(',', '.')) / 1.86 * kg), u: 'g/mol', tol: 0.03 }, steps: [`m = ${fmt(dT, 3)}/1,86 = ${fmt(m)} mol/kg`, `moli = ${fmt(m)}·${fmt(kg)} = ${fmt(m * kg)} mol`, `M = ${g}/${fmt(m * kg)} ≈ ${fmt(Mtrue)} g/mol`], hint: 'Ricava prima la molalità.',
          errs: [],
        }
      }),
    ],
  }),

  T('c2-osmosi', 'Diffusione, osmosi, osmolarità e tonicità', [
    'Diffusione e osmosi', 'Pressione osmotica e passaggio attraverso le membrane', 'Osmolarità e osmolalità', 'Confronto tra le proprietà osmotiche delle soluzioni', 'Liquidi intracellulari ed extracellulari', 'Soluzioni isotoniche, ipertoniche e ipotoniche', 'Soluzione fisiologica e glucosata', 'Emolisi ed edema',
  ], {
    prereq: ['c2-colligative'],
    concepts: [
      c('osmosi', 'Diffusione e osmosi', 'must',
        'Diffusione: movimento netto di particelle da zone a concentrazione maggiore a minore. Osmosi: passaggio di SOLVENTE attraverso una membrana semipermeabile dalla soluzione meno concentrata (in soluti) a quella più concentrata.',
        'Scambi tra compartimenti, funzione renale, terapia infusionale.',
        'L’acqua si sposta verso dove ci sono più particelle di soluto.',
        'La pressione osmotica è la pressione da applicare alla soluzione più concentrata per impedire il flusso osmotico.',
        'Dire che nell’osmosi si spostano i soluti.'),
      c('pressione', 'Pressione osmotica e osmolarità', 'must',
        R`$\pi = i\,M\,R\,T$ (van’t Hoff). Osmolarità = $i\cdot M$ (osmol/L); osmolalità = $i\cdot m$ (osmol/kg). Plasma ≈ 290 mOsm/kg.`,
        'Calcolare se una soluzione è isotonica.',
        'Ciò che conta è il numero totale di particelle osmoticamente attive.',
        R`A 37 °C, 1 osmol/L genera ≈ 25,4 atm. La pressione oncotica (colloidosmotica) è la piccola parte dovuta alle proteine plasmatiche (≈ 25 mmHg), decisiva negli scambi capillari.`,
        'Dimenticare di moltiplicare per i.'),
      c('tonicita', 'Tonicità', 'must',
        'Isotonica: stessa osmolarità efficace del citoplasma (≈ 300 mOsm/L) → la cellula non cambia volume. Ipertonica: la cellula perde acqua e raggrinzisce (crenazione). Ipotonica: la cellula si gonfia e può scoppiare (emolisi).',
        'Scelta dei liquidi da infondere.',
        R`Fisiologica NaCl 0,9% (0,154 M × 2 ≈ 308 mOsm/L) e glucosata 5% (≈ 278 mOsm/L) sono isotoniche.`,
        'La glucosata è isotonica all’infusione ma il glucosio viene metabolizzato: di fatto fornisce acqua libera. Edema: accumulo di liquido nell’interstizio, ad esempio per riduzione delle proteine plasmatiche (minore pressione oncotica).',
        'Confondere iper- e ipotonico rispetto all’effetto sul volume cellulare.'),
    ],
    formulas: [
      f('pi', 'Pressione osmotica (van’t Hoff)', R`\pi = i\,M\,R\,T`, R`\pi|pressione osmotica|atm;M|molarità|mol/L;R|0,0821|L·atm/(mol·K);T|temperatura|K;i|fattore di van’t Hoff|—`, 'Soluzioni separate da membrane semipermeabili.', 'Pressione osmotica, isotonia.', R`$M = \pi/(iRT)$`, R`Glucosio 0,3 M a 310 K → ≈ 7,6 atm`, 'T in K; R coerente.'),
      f('osm', 'Osmolarità', R`\text{Osm} = \sum_j i_j\,M_j`, R`\text{Osm}|osmolarità|osmol/L`, 'Confronto tra soluzioni.', 'Più soluti, sali, tonicità.', '—', R`NaCl 0,15 M + glucosio 0,01 M → 0,31 Osm`, 'Somma su tutti i soluti.'),
    ],
    questions: [
      q('teoria', 'osmosi', 'Nell’osmosi si sposta attraverso la membrana:', ['Il solvente', 'Il soluto', 'Entrambi allo stesso modo', 'Solo gli ioni'], 'Membrana semipermeabile.'),
      q('applicazione', 'tonicita', 'Un globulo rosso posto in acqua distillata:', ['Si gonfia fino all’emolisi', 'Raggrinzisce', 'Non cambia', 'Perde emoglobina per diffusione senza cambiare volume'], 'Ambiente ipotonico.'),
      n('applicazione', 'pressione', 'Osmolarità (mOsm/L) di NaCl 0,15 M (i = 2)?', 300, 'mOsm/L', '0,15·2 = 0,30 Osm.'),
      q('teoria', 'tonicita', 'La soluzione fisiologica (NaCl 0,9%) è:', ['Isotonica', 'Ipertonica', 'Ipotonica', 'Iperosmolare e ipotonica'], '≈ 308 mOsm/L.'),
      q('applicazione', 'tonicita', 'Una soluzione di NaCl al 3% rispetto al plasma è:', ['Ipertonica', 'Isotonica', 'Ipotonica', 'Dipende dal pH'], 'Più del triplo.'),
      q('teoria', 'pressione', 'La pressione oncotica è dovuta principalmente a:', ['Proteine plasmatiche', 'Glucosio', 'Ioni sodio', 'Urea'], 'Colloidi che non attraversano il capillare.'),
      q('formule', 'pressione', 'Nella formula π = iMRT, T si esprime in:', ['Kelvin', 'Celsius', 'Fahrenheit', 'Indifferente'], 'Temperatura assoluta.'),
      q('teoria', 'tonicita', 'Una riduzione dell’albumina plasmatica può causare:', ['Edema', 'Emolisi', 'Disidratazione cellulare', 'Aumento della pressione oncotica'], 'Meno richiamo di liquido nel capillare.'),
    ],
    exercises: [
      x('base', 'Osmolarità di una soluzione', (r) => {
        const [nm, i, M] = r.pick([['NaCl', 2, 0.154], ['NaCl', 2, 0.1], ['glucosio', 1, 0.278], ['CaCl₂', 3, 0.1], ['KCl', 2, 0.15]] as const)
        const osm = i * M * 1000
        return {
          text: `Calcola l’osmolarità (mOsm/L) di una soluzione ${fmt(M)} M di ${nm} (dissociazione completa).`,
          ask: ['L’osmolarità', 'La pressione osmotica', 'La molalità'],
          formula: [R`$\text{Osm} = i\cdot M$`, R`$\text{Osm} = M/i$`, R`$\text{Osm} = M$ sempre`],
          ans: { kind: 'num', v: osm, u: 'mOsm/L' }, steps: [`i = ${i}`, `Osm = ${i}·${fmt(M)} = ${fmt(i * M)} Osm/L = ${fmt(osm)} mOsm/L`, osm > 320 ? 'Ipertonica rispetto al plasma.' : osm < 260 ? 'Ipotonica rispetto al plasma.' : 'Circa isotonica.'], hint: 'Quante particelle per unità formula?',
          errs: i > 1 ? [[M * 1000, 'Hai dimenticato il fattore i.']] : [],
        }
      }),
      x('intermedio', 'Pressione osmotica', (r) => {
        const [nm, i] = r.pick([['glucosio', 1], ['NaCl', 2]] as const); const M = r.pick([0.05, 0.1, 0.15, 0.3])
        const pi = i * M * 0.0821 * 310.15
        return {
          text: `Calcola la pressione osmotica a 37 °C di una soluzione ${fmt(M)} M di ${nm} (R = 0,0821 L·atm/(mol·K)).`,
          ask: ['La pressione osmotica', 'L’osmolarità', 'La tonicità'],
          formula: [R`$\pi = iMRT$`, R`$\pi = MR/T$`, R`$\pi = iM/(RT)$`],
          ans: { kind: 'num', v: pi, u: 'atm' }, steps: [`T = 310,15 K`, `π = ${i}·${fmt(M)}·0,0821·310,15 = ${fmt(pi)} atm`], hint: 'T in kelvin.',
          errs: [[i * M * 0.0821 * 37, 'Hai usato i °C.'], ...(i > 1 ? [[M * 0.0821 * 310.15, 'Manca il fattore i.'] as [number, string]] : [])],
        }
      }),
      x('esame', 'Effetto su un globulo rosso', (r) => {
        const cases = [['NaCl 0,9%', 'Nessuna variazione di volume (isotonica)'], ['NaCl 0,45%', 'Si gonfia e può andare in emolisi (ipotonica)'], ['NaCl 3%', 'Perde acqua e raggrinzisce (ipertonica)'], ['acqua distillata', 'Si gonfia e può andare in emolisi (ipotonica)'], ['glucosio 5%', 'Nessuna variazione di volume (isotonica)'], ['glucosio 10%', 'Perde acqua e raggrinzisce (ipertonica)']] as const
        const [sol, ok] = r.pick(cases)
        const opts = Array.from(new Set(cases.map((c) => c[1])))
        const wrong = opts.filter((o) => o !== ok)
        return {
          text: `Cosa succede a un globulo rosso immerso in ${sol}?`,
          ask: ['La tonicità della soluzione rispetto alla cellula', 'Il pH della soluzione', 'La temperatura'],
          formula: ['Confronta l’osmolarità con ≈ 300 mOsm/L', 'Conta solo la massa di soluto', 'L’acqua va verso la soluzione meno concentrata'],
          ans: { kind: 'mcq', opts: [ok, ...wrong] }, steps: [`${sol} → ${ok.toLowerCase()}.`, 'L’acqua si sposta verso il compartimento con più particelle.'], hint: 'Fisiologica 0,9% e glucosata 5% sono isotoniche.',
        }
      }),
    ],
  }),
]
