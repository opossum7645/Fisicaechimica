import { T, c, f, q, n, x, fmt } from './dsl'
const R = String.raw

export const chim3 = [
  T('c3-reazioni', 'Reazioni chimiche, bilanciamento e stechiometria', [
    'Definizione di reazione chimica', 'Conservazione di massa, energia e carica', 'Bilanciamento delle reazioni', 'Rapporti stechiometrici e reagente limitante',
  ], {
    prereq: ['c1-mole'],
    concepts: [
      c('cons', 'Leggi di conservazione', 'must',
        'In una reazione chimica si conservano: massa (Lavoisier: atomi di ciascun elemento uguali a sinistra e a destra), carica elettrica totale ed energia (trasformata, non creata).',
        'Il bilanciamento è l’applicazione diretta di queste leggi.',
        'Si bilancia cambiando i COEFFICIENTI, mai gli indici delle formule.',
        'Nelle reazioni ioniche e redox la carica totale deve essere uguale nei due membri.',
        'Modificare gli indici (es. trasformare H₂O in H₂O₂) per bilanciare.'),
      c('stechio', 'Stechiometria', 'must',
        'I coefficienti indicano i rapporti in MOLI (non in grammi). Il reagente limitante è quello che si esaurisce per primo e determina la quantità di prodotto.',
        'Calcoli di prodotti, consumo di O₂, produzione di CO₂ nel metabolismo.',
        'Grammi → moli → rapporto dei coefficienti → moli → grammi.',
        R`Respirazione cellulare: $\text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2 \to 6\,\text{CO}_2 + 6\,\text{H}_2\text{O}$. Resa percentuale = resa reale/resa teorica × 100.`,
        'Applicare i coefficienti direttamente ai grammi.'),
    ],
    formulas: [
      f('stech', 'Rapporto stechiometrico', R`\frac{n_A}{a} = \frac{n_B}{b}`, R`n|moli|mol;a, b|coefficienti stechiometrici|—`, 'Passare dalle moli di una specie a quelle di un’altra.', 'Reazione bilanciata e una quantità nota.', R`$n_B = n_A\cdot b/a$`, R`1 mol glucosio → 6 mol CO₂`, 'Solo dopo aver bilanciato.'),
    ],
    questions: [
      q('teoria', 'cons', 'Per bilanciare una reazione si possono modificare:', ['Solo i coefficienti stechiometrici', 'Gli indici delle formule', 'Entrambi', 'Le cariche degli ioni'], 'Gli indici definiscono la sostanza.'),
      n('applicazione', 'stechio', R`Nella reazione $\text{C}_6\text{H}_{12}\text{O}_6 + a\,\text{O}_2 \to 6\,\text{CO}_2 + 6\,\text{H}_2\text{O}$ quanto vale a?`, 6, '', 'Ossigeni a destra: 12 + 6 = 18; a sinistra 6 + 2a.', 0.001),
      n('applicazione', 'stechio', R`Quante moli di CO₂ si formano dall’ossidazione completa di 0,5 mol di glucosio?`, 3, 'mol', '0,5·6.'),
      q('teoria', 'stechio', 'Il reagente limitante è:', ['Quello che si esaurisce per primo', 'Quello presente in massa minore', 'Quello con coefficiente maggiore', 'Il catalizzatore'], 'Si ragiona in moli e coefficienti.'),
      q('applicazione', 'cons', R`La reazione $\text{H}_2 + \text{O}_2 \to \text{H}_2\text{O}$ bilanciata diventa:`, [R`$2\text{H}_2 + \text{O}_2 \to 2\text{H}_2\text{O}$`, R`$\text{H}_2 + \text{O}_2 \to \text{H}_2\text{O}_2$`, R`$\text{H}_2 + \tfrac12\text{O}_2 \to 2\text{H}_2\text{O}$`, R`$2\text{H}_2 + 2\text{O}_2 \to 2\text{H}_2\text{O}$`], 'Conta gli atomi.'),
      q('teoria', 'cons', 'In una reazione ionica bilanciata deve essere uguale nei due membri anche:', ['La carica totale', 'Il numero di molecole', 'Il volume', 'Il numero di moli totali'], 'Conservazione della carica.'),
      q('applicazione', 'stechio', R`$\text{N}_2 + 3\text{H}_2 \to 2\text{NH}_3$. Con 1 mol N₂ e 2 mol H₂ il limitante è:`, [R`$\text{H}_2$`, R`$\text{N}_2$`, 'Nessuno', R`$\text{NH}_3$`], 'Servirebbero 3 mol di H₂.'),
    ],
    exercises: [
      x('base', 'Coefficiente di bilanciamento', (r) => {
        const L = [[R`$\text{CH}_4 + a\,\text{O}_2 \to \text{CO}_2 + 2\,\text{H}_2\text{O}$`, 2, 'O a destra: 2 + 2 = 4 → a = 2'], [R`$\text{C}_3\text{H}_8 + a\,\text{O}_2 \to 3\,\text{CO}_2 + 4\,\text{H}_2\text{O}$`, 5, 'O a destra: 6 + 4 = 10 → a = 5'], [R`$\text{N}_2 + a\,\text{H}_2 \to 2\,\text{NH}_3$`, 3, 'H a destra: 6 → a = 3'], [R`$2\,\text{H}_2\text{O}_2 \to 2\,\text{H}_2\text{O} + a\,\text{O}_2$`, 1, 'O a sinistra 4, a destra 2 + 2a → a = 1'], [R`$\text{C}_2\text{H}_5\text{OH} + a\,\text{O}_2 \to 2\,\text{CO}_2 + 3\,\text{H}_2\text{O}$`, 3, 'O a destra: 4 + 3 = 7; a sinistra 1 + 2a → a = 3']] as const
        const [eq, a, why] = r.pick(L)
        return {
          text: `Bilancia la reazione trovando il coefficiente a: ${eq}`,
          ask: ['Il coefficiente stechiometrico mancante', 'La massa dei prodotti', 'Il reagente limitante'],
          formula: ['Stesso numero di atomi di ogni elemento nei due membri', 'Stessa massa molare nei due membri', 'Stesso numero di molecole nei due membri'],
          ans: { kind: 'num', v: a, u: '', tol: 0.001 }, steps: [why], hint: 'Bilancia l’ossigeno (o l’idrogeno) per ultimo.',
        }
      }),
      x('intermedio', 'Grammi di CO₂ dal glucosio', (r) => {
        const g = r.pick([18, 36, 45, 90, 180])
        const mol = g / 180; const co2 = mol * 6 * 44
        return {
          text: `Quanti grammi di CO₂ si producono dall’ossidazione completa di ${g} g di glucosio? (C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O; M glucosio 180, CO₂ 44 g/mol)`,
          ask: ['La massa di CO₂ prodotta', 'Le moli di O₂ consumate', 'La massa d’acqua'],
          formula: [R`g → mol → ×6 → g`, R`$g_{CO_2} = 6\cdot g_{glucosio}$`, R`$g_{CO_2} = g_{glucosio}\cdot44/180$`],
          ans: { kind: 'num', v: co2, u: 'g' }, steps: [`n glucosio = ${g}/180 = ${fmt(mol)} mol`, `n CO₂ = 6·${fmt(mol)} = ${fmt(6 * mol)} mol`, `m = ${fmt(6 * mol)}·44 = ${fmt(co2)} g`], hint: 'I coefficienti valgono per le moli.',
          errs: [[g * 44 / 180, 'Hai dimenticato il rapporto 1:6.'], [6 * g, 'I coefficienti si applicano alle moli, non ai grammi.']],
        }
      }),
      x('esame', 'Reagente limitante', (r) => {
        const nN2 = r.pick([1, 2, 3]); const nH2 = r.pick([2, 3, 4, 6, 9, 12])
        const nh3 = Math.min(nN2 * 2, nH2 * 2 / 3)
        return {
          text: `N₂ + 3 H₂ → 2 NH₃. Si fanno reagire ${nN2} mol di N₂ e ${nH2} mol di H₂. Quante moli di NH₃ si formano al massimo?`,
          ask: ['Le moli di prodotto determinate dal limitante', 'Le moli totali di reagenti', 'Le moli di N₂ in eccesso'],
          formula: ['Trova il limitante confrontando moli/coefficiente', 'Somma le moli dei reagenti', 'Usa sempre il reagente con più moli'],
          ans: { kind: 'num', v: nh3, u: 'mol' }, steps: [`N₂: ${nN2}/1 = ${nN2}; H₂: ${nH2}/3 = ${fmt(nH2 / 3)}`, `Limitante: ${nN2 <= nH2 / 3 ? 'N₂' : 'H₂'}`, `NH₃ = ${fmt(nh3)} mol`], hint: 'Dividi le moli di ciascun reagente per il suo coefficiente.',
          errs: [[Math.max(nN2 * 2, nH2 * 2 / 3), 'Hai usato il reagente in eccesso invece del limitante.']],
        }
      }),
    ],
  }),

  T('c3-cinetica', 'Cinetica chimica, Arrhenius, catalizzatori ed enzimi', [
    'Velocità di reazione', 'Reazioni a più stadi', 'Fattori che influenzano la velocità', 'Ordine di reazione e molecolarità', 'Legge di Arrhenius e teoria degli urti efficaci', 'Energia di attivazione e stato di transizione', 'Catalizzatori ed enzimi',
  ], {
    prereq: ['c3-reazioni'],
    concepts: [
      c('vel', 'Velocità e legge cinetica', 'must',
        R`Velocità = variazione di concentrazione nel tempo (mol·L⁻¹·s⁻¹). Legge cinetica: $v = k[A]^m[B]^n$; $m + n$ = ordine globale, determinato SPERIMENTALMENTE. Molecolarità: numero di molecole che collidono in un atto elementare (1, 2, raramente 3).`,
        'Prevedere come cambia la velocità variando le concentrazioni.',
        'Ordine 1 in A: [A] doppia → v doppia; ordine 2: [A] doppia → v ×4; ordine 0: v non cambia.',
        'Nelle reazioni a più stadi la velocità globale è determinata dallo stadio più lento (stadio cineticamente determinante). Ordine e coefficienti stechiometrici coincidono solo per gli atti elementari.',
        'Ricavare l’ordine dai coefficienti della reazione globale.'),
      c('arrhenius', 'Arrhenius ed energia di attivazione', 'must',
        R`$k = A\,e^{-E_a/RT}$. Teoria degli urti: reagiscono solo urti con energia ≥ $E_a$ e orientazione corretta. Lo stato di transizione è la configurazione a energia massima lungo la coordinata di reazione.`,
        'Spiega l’effetto di temperatura e catalizzatori.',
        'T più alta o Ea più bassa → k maggiore → reazione più veloce.',
        R`Regola empirica: per molte reazioni +10 °C → velocità circa doppia. $\ln\frac{k_2}{k_1} = -\frac{E_a}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)$.`,
        'Confondere Ea (cinetica) con ΔH o ΔG (termodinamica).'),
      c('cat', 'Catalizzatori ed enzimi', 'must',
        'Un catalizzatore aumenta la velocità abbassando l’energia di attivazione (percorso alternativo) e non viene consumato. NON modifica ΔH, ΔG né la costante di equilibrio: accelera ugualmente reazione diretta e inversa.',
        'Gli enzimi sono catalizzatori biologici, proteine altamente specifiche.',
        'Il catalizzatore fa raggiungere prima l’equilibrio, ma non lo sposta.',
        'Enzimi: sito attivo, specificità di substrato, saturazione ad alte concentrazioni di substrato, sensibili a T e pH (denaturazione).',
        'Dire che il catalizzatore aumenta la resa all’equilibrio.'),
    ],
    formulas: [
      f('legge', 'Legge cinetica', R`v = k\,[A]^m[B]^n`, R`v|velocità|mol/(L·s);k|costante cinetica|dipende dall’ordine;m, n|ordini parziali|—`, 'Dipendenza della velocità dalle concentrazioni.', 'Tabelle di velocità iniziali; “se raddoppio [A]…”.', R`$\frac{v_2}{v_1} = \left(\frac{[A]_2}{[A]_1}\right)^m$`, R`Ordine 2: [A]×3 → v ×9`, 'Ordini sperimentali.'),
      f('arr', 'Equazione di Arrhenius', R`k = A\,e^{-E_a/(RT)}`, R`A|fattore pre-esponenziale|come k;E_a|energia di attivazione|J/mol;R|8,314|J/(mol·K);T|temperatura|K`, 'Effetto di T ed Ea sulla velocità.', 'Energia di attivazione, temperature diverse.', R`$\ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac1{T_1} - \frac1{T_2}\right)$`, R`Ea = 50 kJ/mol, da 300 a 310 K → k ×1,9`, 'Ea in J/mol, T in K.'),
    ],
    questions: [
      q('teoria', 'cat', 'Un catalizzatore:', ['Abbassa l’energia di attivazione', 'Aumenta la costante di equilibrio', 'Rende negativo il ΔG', 'Viene consumato nella reazione'], 'Percorso alternativo.'),
      q('applicazione', 'vel', 'Per una reazione del secondo ordine in A, triplicando [A] la velocità:', ['Aumenta di 9 volte', 'Triplica', 'Aumenta di 6 volte', 'Non cambia'], '3².'),
      q('teoria', 'vel', 'L’ordine di reazione si determina:', ['Sperimentalmente', 'Dai coefficienti stechiometrici', 'Dalla costante di equilibrio', 'Dal ΔH'], 'Misure di velocità.'),
      q('teoria', 'arrhenius', 'Aumentando la temperatura la velocità di reazione aumenta perché:', ['Cresce la frazione di urti con energia ≥ Ea', 'Diminuisce Ea', 'Aumenta ΔG', 'Diminuisce la frequenza degli urti'], 'Distribuzione di Maxwell–Boltzmann.'),
      q('teoria', 'vel', 'In una reazione a più stadi la velocità globale dipende:', ['Dallo stadio più lento', 'Dallo stadio più veloce', 'Dalla media degli stadi', 'Dal primo stadio sempre'], 'Collo di bottiglia.'),
      q('teoria', 'cat', 'Gli enzimi rispetto alla reazione non catalizzata modificano:', ['La velocità, non la posizione dell’equilibrio', 'La costante di equilibrio', 'Il ΔG° della reazione', 'I prodotti formati'], 'Sono catalizzatori.'),
      q('formule', 'arrhenius', 'Nell’equazione di Arrhenius k dipende da T in modo:', ['Esponenziale', 'Lineare', 'Quadratico', 'Inverso semplice'], R`$e^{-E_a/RT}$.`),
      q('teoria', 'vel', 'Una reazione di ordine zero rispetto a un reagente:', ['Ha velocità indipendente dalla sua concentrazione', 'Non avviene', 'È istantanea', 'Ha k = 0'], 'v = k.'),
    ],
    exercises: [
      x('base', 'Effetto della concentrazione', (r) => {
        const m = r.pick([0, 1, 2]); const fct = r.pick([2, 3, 4])
        return {
          text: `Una reazione ha legge cinetica v = k[A]${m === 0 ? '⁰' : m === 2 ? '²' : ''}. Di che fattore cambia la velocità se [A] diventa ${fct} volte maggiore?`,
          ask: ['Il fattore di variazione della velocità', 'La costante cinetica', 'L’energia di attivazione'],
          formula: [R`$v_2/v_1 = (\text{fattore})^m$`, R`$v_2/v_1 = \text{fattore}\cdot m$`, R`$v_2/v_1 = \text{fattore}$ sempre`],
          ans: { kind: 'num', v: fct ** m, u: '×', tol: 0.001 }, steps: [`Ordine ${m}: v ∝ [A]^${m}`, `Fattore = ${fct}^${m} = ${fct ** m}`], hint: 'Eleva il fattore all’ordine di reazione.',
          errs: m !== 1 ? [[fct, 'Hai considerato una reazione del primo ordine.']] : [],
        }
      }),
      x('intermedio', 'Ordine da dati sperimentali', (r) => {
        const m = r.pick([1, 2]); const c1 = 0.1; const k = r.pick([2, 3]); const v1 = 0.01
        const v2 = v1 * k ** m
        return {
          text: `Con [A] = ${c1} M la velocità iniziale è ${fmt(v1)} M/s; con [A] = ${fmt(c1 * k)} M è ${fmt(v2)} M/s. Qual è l’ordine rispetto ad A?`,
          ask: ['L’ordine parziale rispetto ad A', 'La costante k', 'La molecolarità'],
          formula: [R`$\frac{v_2}{v_1} = \left(\frac{[A]_2}{[A]_1}\right)^m$`, R`$m$ = coefficiente stechiometrico`, R`$m = v_2 - v_1$`],
          ans: { kind: 'num', v: m, u: '', tol: 0.001 }, steps: [`[A] ×${k}, v ×${fmt(v2 / v1)}`, `${k}^m = ${fmt(v2 / v1)} → m = ${m}`], hint: 'Confronta i rapporti.',
        }
      }),
      x('esame', 'Arrhenius: effetto della temperatura', (r) => {
        const Ea = r.pick([40, 50, 60, 80]); const T1 = r.pick([298, 300, 310]); const dT = r.pick([10, 20])
        const T2 = T1 + dT; const ratio = Math.exp(Ea * 1000 / 8.314 * (1 / T1 - 1 / T2))
        return {
          text: `Una reazione ha Ea = ${Ea} kJ/mol. Di quante volte aumenta la costante cinetica passando da ${T1} K a ${T2} K?`,
          ask: ['Il rapporto k₂/k₁', 'L’energia di attivazione', 'Il ΔG'],
          formula: [R`$\frac{k_2}{k_1} = e^{\frac{E_a}{R}\left(\frac{1}{T_1}-\frac{1}{T_2}\right)}$`, R`$\frac{k_2}{k_1} = \frac{T_2}{T_1}$`, R`$\frac{k_2}{k_1} = e^{-E_a/RT_2}$`],
          ans: { kind: 'num', v: ratio, u: '×', tol: 0.03 }, steps: [`Ea/R = ${Ea * 1000}/8,314 = ${fmt(Ea * 1000 / 8.314)} K`, `1/T₁ − 1/T₂ = ${fmt(1 / T1 - 1 / T2)} K⁻¹`, `k₂/k₁ = e^${fmt(Ea * 1000 / 8.314 * (1 / T1 - 1 / T2))} = ${fmt(ratio)}`], hint: 'Ea in J/mol.',
          errs: [[T2 / T1, 'Il rapporto delle temperature non basta: la dipendenza è esponenziale.']],
        }
      }),
    ],
  }),

  T('c3-equilibrio', 'Equilibrio chimico e principio di Le Chatelier', [
    'Reazioni reversibili e irreversibili', 'Costante di equilibrio e legge di azione di massa', 'Variazione di energia libera ed equilibrio', 'Equilibrio chimico e stato stazionario', 'Principio dell’equilibrio mobile (Le Chatelier)', 'Quoziente di reazione', 'Effetto della temperatura su K', 'Equilibri multipli',
  ], {
    prereq: ['c3-cinetica', 'c1-termo'],
    concepts: [
      c('K', 'Costante di equilibrio', 'must',
        R`Per $aA + bB \rightleftharpoons cC + dD$: $K = \frac{[C]^c[D]^d}{[A]^a[B]^b}$ (legge di azione di massa). Solidi e liquidi puri (e il solvente) non compaiono.`,
        'Base di acidi/basi, solubilità, legame emoglobina–O₂.',
        'K ≫ 1 → equilibrio spostato verso i prodotti; K ≪ 1 → verso i reagenti.',
        R`All’equilibrio le velocità diretta e inversa sono uguali (equilibrio dinamico). $\Delta G° = -RT\ln K$. Equilibri multipli: se due reazioni si sommano, $K_{tot} = K_1\cdot K_2$. Stato stazionario (cellula): concentrazioni costanti perché c’è flusso continuo di materia, non equilibrio.`,
        'Mettere i coefficienti come fattori moltiplicativi invece che come esponenti.'),
      c('Q', 'Quoziente di reazione', 'must',
        R`Q ha la stessa forma di K ma con concentrazioni qualsiasi. Q < K → la reazione procede verso i prodotti; Q > K → verso i reagenti; Q = K → equilibrio. $\Delta G = \Delta G° + RT\ln Q$.`,
        'Prevedere il verso di una reazione.',
        'Il sistema evolve sempre per portare Q verso K.',
        'Nelle cellule molte reazioni con ΔG° > 0 procedono perché Q è mantenuto molto basso (prodotti rimossi).',
        'Confondere Q e K.'),
      c('lechat', 'Principio di Le Chatelier', 'must',
        'Un sistema all’equilibrio perturbato reagisce in modo da opporsi alla perturbazione. Aggiungere un reagente o togliere un prodotto → verso destra. Aumentare la pressione (gas) → verso il lato con meno moli gassose. Aumentare T → favorisce la reazione endotermica.',
        'Domande d’esame quasi certe.',
        'Solo la TEMPERATURA cambia il valore di K; concentrazioni e pressione spostano l’equilibrio ma non cambiano K.',
        'I catalizzatori non spostano l’equilibrio. Esempio biologico: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻: l’iperventilazione elimina CO₂ e sposta verso sinistra, consumando H⁺.',
        'Dire che aggiungere reagente aumenta K.'),
    ],
    formulas: [
      f('K', 'Legge di azione di massa', R`K = \frac{[C]^c\,[D]^d}{[A]^a\,[B]^b}`, R`[X]|concentrazioni all’equilibrio|mol/L;a, b, c, d|coefficienti|—`, 'Equilibri omogenei.', 'Concentrazioni all’equilibrio.', '—', R`$[A] = 0{,}1$, $[B] = 0{,}2$ per A ⇌ B → K = 2`, 'Esclusi solidi, liquidi puri, solvente.'),
      f('G', 'ΔG e quoziente di reazione', R`\Delta G = \Delta G° + RT\ln Q`, R`Q|quoziente di reazione|—`, 'Spontaneità in condizioni non standard.', 'Concentrazioni diverse da 1 M.', R`All’equilibrio: $\Delta G° = -RT\ln K$`, R`Q < K → ΔG < 0`, 'R in J, ΔG in J.'),
    ],
    questions: [
      q('teoria', 'lechat', 'Quale fattore modifica il valore della costante di equilibrio?', ['La temperatura', 'La concentrazione dei reagenti', 'La pressione', 'Un catalizzatore'], 'K dipende solo da T.'),
      q('applicazione', 'Q', 'Se Q < K, la reazione:', ['Procede verso i prodotti', 'Procede verso i reagenti', 'È all’equilibrio', 'Si ferma'], 'Q deve aumentare.'),
      q('applicazione', 'lechat', R`Per $\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$ un aumento di pressione:`, ['Sposta verso NH₃', 'Sposta verso N₂ e H₂', 'Non ha effetto', 'Cambia K'], '4 moli gassose → 2.'),
      n('applicazione', 'K', R`Per A ⇌ 2B all’equilibrio [A] = 0,5 M e [B] = 0,1 M. Quanto vale K?`, 0.02, '', '0,01/0,5.'),
      q('teoria', 'K', 'All’equilibrio chimico:', ['Le velocità diretta e inversa sono uguali', 'La reazione si è fermata', 'Le concentrazioni di reagenti e prodotti sono uguali', 'K = 1'], 'Equilibrio dinamico.'),
      q('teoria', 'K', 'Una cellula vivente in condizioni costanti è in:', ['Stato stazionario', 'Equilibrio chimico', 'Equilibrio termodinamico con l’ambiente', 'Stato di K = 0'], 'Flusso continuo di materia ed energia.'),
      q('applicazione', 'lechat', 'Per una reazione esotermica, aumentando la temperatura K:', ['Diminuisce', 'Aumenta', 'Non cambia', 'Diventa 1'], 'Favorita la reazione endotermica inversa.'),
      q('formule', 'K', 'Nell’espressione di K non compaiono:', ['Solidi e liquidi puri', 'I prodotti', 'I reagenti gassosi', 'Gli ioni in soluzione'], 'Attività unitaria.'),
    ],
    exercises: [
      x('base', 'Calcolare K', (r) => {
        const A = r.pick([0.1, 0.2, 0.5]); const B = r.pick([0.1, 0.2, 0.4]); const C = r.pick([0.2, 0.3, 0.6])
        const K = C * C / (A * B)
        return {
          text: `Per A + B ⇌ 2C all’equilibrio [A] = ${fmt(A)} M, [B] = ${fmt(B)} M, [C] = ${fmt(C)} M. Calcola K.`,
          ask: ['La costante di equilibrio', 'Il quoziente iniziale', 'La velocità'],
          formula: [R`$K = \frac{[C]^2}{[A][B]}$`, R`$K = \frac{2[C]}{[A][B]}$`, R`$K = \frac{[A][B]}{[C]^2}$`],
          ans: { kind: 'num', v: K, u: '' }, steps: [`K = ${fmt(C)}²/(${fmt(A)}·${fmt(B)}) = ${fmt(K)}`], hint: 'I coefficienti diventano esponenti.',
          errs: [[2 * C / (A * B), 'Il coefficiente 2 va come esponente, non come fattore.'], [A * B / (C * C), 'Hai invertito: prodotti al numeratore.']],
        }
      }),
      x('intermedio', 'Verso della reazione', (r) => {
        const K = r.pick([0.5, 2, 10, 50]); const Q = K * r.pick([0.1, 0.5, 2, 10])
        const ok = Q < K ? 'Verso i prodotti (destra)' : 'Verso i reagenti (sinistra)'
        return {
          text: `Una reazione ha K = ${fmt(K)}. In un certo istante il quoziente di reazione vale Q = ${fmt(Q)}. In che verso procede?`,
          ask: ['Il verso in cui evolve il sistema', 'Il valore di K', 'La velocità'],
          formula: ['Confronta Q con K', 'Confronta Q con 1', 'Confronta K con 1'],
          ans: { kind: 'mcq', opts: [ok, ok.startsWith('Verso i p') ? 'Verso i reagenti (sinistra)' : 'Verso i prodotti (destra)', 'È già all’equilibrio'] }, steps: [`Q ${Q < K ? '<' : '>'} K → ${ok.toLowerCase()}.`], hint: 'Il sistema porta Q verso K.',
        }
      }),
      x('esame', 'Le Chatelier nel sangue', (r) => {
        const L = [['Si elimina CO₂ con l’iperventilazione', 'Verso sinistra: H⁺ consumati, pH aumenta'], ['Aumenta la produzione di CO₂ nei tessuti', 'Verso destra: si formano H⁺ e HCO₃⁻, pH diminuisce'], ['Si aggiunge bicarbonato (HCO₃⁻)', 'Verso sinistra: H⁺ consumati, pH aumenta'], ['Si accumulano H⁺ (acido lattico)', 'Verso sinistra: si forma CO₂ che viene espirata']] as const
        const [pert, ok] = r.pick(L)
        const wrong = Array.from(new Set(L.map((l) => l[1] as string))).filter((w) => w !== ok)
        return {
          text: `CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. ${pert}. Come si sposta l’equilibrio?`,
          ask: ['Lo spostamento dell’equilibrio', 'Il valore di K', 'La velocità'],
          formula: ['Le Chatelier: il sistema si oppone alla perturbazione', 'K cambia con le concentrazioni', 'L’equilibrio non si sposta mai'],
          ans: { kind: 'mcq', opts: [ok, wrong[0], wrong[1]] }, steps: [`${pert} → ${ok.toLowerCase()}.`], hint: 'Togliere una specie sposta l’equilibrio verso la sua produzione.',
        }
      }),
    ],
  }),

  T('c3-kps', 'Prodotto di solubilità ed effetto dello ione comune', [
    'Equilibrio eterogeneo solido-liquido', 'Prodotto di solubilità', 'Effetto dello ione in comune', 'Precipitazione di urati e calcoli renali',
  ], {
    prereq: ['c3-equilibrio'],
    concepts: [
      c('kps', 'Prodotto di solubilità', 'must',
        R`Per un sale poco solubile $A_mB_n(s) \rightleftharpoons mA^{n+} + nB^{m-}$: $K_{ps} = [A]^m[B]^n$. Solubilità molare s: per AB $K_{ps} = s^2$; per AB₂ $K_{ps} = 4s^3$.`,
        'Calcoli renali (ossalato e fosfato di calcio), gotta (urato di sodio).',
        'Se il prodotto ionico Q supera Kps, il sale precipita.',
        'Confrontare Kps tra sali è lecito solo se hanno la stessa stechiometria; altrimenti si confrontano le solubilità s.',
        'Dimenticare i coefficienti come esponenti (e il fattore 4 per AB₂).'),
      c('ione', 'Ione comune e pH', 'must',
        'Aggiungendo uno ione già presente nell’equilibrio di solubilità (ione comune), l’equilibrio si sposta verso il solido: la solubilità diminuisce.',
        'Spiega perché un eccesso di calcio o di ossalato favorisce i calcoli.',
        'Ione comune → solubilità minore (Le Chatelier).',
        'Se l’anione è base debole (fosfato, ossalato, urato) la solubilità dipende dal pH: l’acido urico precipita più facilmente in urine acide, il fosfato di calcio in urine alcaline.',
        'Pensare che l’ione comune cambi il Kps.'),
    ],
    formulas: [
      f('kps', 'Prodotto di solubilità', R`K_{ps} = [A^{n+}]^m\,[B^{m-}]^n`, R`K_{ps}|prodotto di solubilità|—;[X]|concentrazioni all’equilibrio|mol/L`, 'Sali poco solubili.', 'Kps dato o richiesto.', '—', R`AgCl: Kps = 1,8·10⁻¹⁰`, 'Solido escluso.'),
      f('s', 'Solubilità da Kps', R`AB:\ s = \sqrt{K_{ps}} \qquad AB_2:\ s = \sqrt[3]{K_{ps}/4}`, R`s|solubilità molare|mol/L`, 'Calcolare la solubilità.', 'Sale in acqua pura.', '—', R`CaC₂O₄ Kps 2,3·10⁻⁹ → s ≈ 4,8·10⁻⁵ M`, 'Solo in acqua pura (senza ione comune).'),
    ],
    questions: [
      q('formule', 'kps', R`Il Kps di $\text{CaF}_2$ in funzione della solubilità s è:`, [R`$4s^3$`, R`$s^2$`, R`$2s^2$`, R`$s^3$`], R`$[\text{Ca}^{2+}] = s$, $[\text{F}^-] = 2s$.`),
      q('teoria', 'ione', 'Aggiungendo NaCl a una soluzione satura di AgCl, la solubilità di AgCl:', ['Diminuisce', 'Aumenta', 'Non cambia', 'Il Kps aumenta'], 'Ione comune Cl⁻.'),
      n('applicazione', 'kps', R`Solubilità (mol/L) di un sale AB con $K_{ps} = 1{,}6\times10^{-9}$?`, 4e-5, 'mol/L', R`$\sqrt{1{,}6\times10^{-9}}$.`),
      q('teoria', 'kps', 'Un sale precipita quando:', ['Il prodotto ionico supera Kps', 'Il prodotto ionico è minore di Kps', 'Kps = 1', 'La soluzione è insatura'], 'Q > Kps.'),
      q('teoria', 'ione', 'I calcoli renali più comuni sono di:', ['Ossalato di calcio', 'Cloruro di sodio', 'Glucosio', 'Urea'], 'Sale poco solubile.'),
      q('applicazione', 'ione', 'L’acido urico tende a precipitare di più in urine:', ['Acide', 'Alcaline', 'Neutre', 'Indipendentemente dal pH'], 'In forma indissociata è meno solubile.'),
      q('teoria', 'kps', 'Il valore del Kps di un sale dipende da:', ['La temperatura', 'La presenza di ioni comuni', 'Il volume della soluzione', 'La quantità di solido'], 'Come ogni costante di equilibrio.'),
    ],
    exercises: [
      x('base', 'Solubilità di un sale AB', (r) => {
        const [nm, k] = r.pick([['AgCl', 1.8e-10], ['BaSO₄', 1.1e-10], ['CaC₂O₄ (ossalato di calcio)', 2.3e-9], ['CaCO₃', 3.4e-9]] as const)
        return {
          text: `Calcola la solubilità molare di ${nm} in acqua pura (Kps = ${fmt(k)}).`,
          ask: ['La solubilità molare', 'Il prodotto ionico', 'La massa precipitata'],
          formula: [R`$s = \sqrt{K_{ps}}$`, R`$s = K_{ps}^2$`, R`$s = K_{ps}/2$`],
          ans: { kind: 'num', v: Math.sqrt(k), u: 'mol/L' }, steps: [`Kps = s·s = s²`, `s = √${fmt(k)} = ${fmt(Math.sqrt(k))} mol/L`], hint: 'Sale 1:1.',
          errs: [[k / 2, 'Per un sale AB Kps = s².']],
        }
      }),
      x('intermedio', 'Solubilità di un sale AB₂', (r) => {
        const [nm, k] = r.pick([['CaF₂', 3.9e-11], ['Mg(OH)₂', 5.6e-12], ['PbI₂', 9.8e-9]] as const)
        const s = Math.cbrt(k / 4)
        return {
          text: `Calcola la solubilità molare di ${nm} (Kps = ${fmt(k)}).`,
          ask: ['La solubilità molare', 'La concentrazione dell’anione', 'Il Kps'],
          formula: [R`$K_{ps} = s(2s)^2 = 4s^3$`, R`$K_{ps} = s^2$`, R`$K_{ps} = 2s^2$`],
          ans: { kind: 'num', v: s, u: 'mol/L' }, steps: ['[catione] = s, [anione] = 2s', `Kps = 4s³ → s = ∛(${fmt(k)}/4) = ${fmt(s)} mol/L`], hint: 'L’anione ha coefficiente 2.',
          errs: [[Math.sqrt(k), 'Hai trattato il sale come 1:1.'], [Math.cbrt(k), 'Hai dimenticato il fattore 4.']],
        }
      }),
      x('esame', 'Precipita o no?', (r) => {
        const Ca = r.pick([1, 2.5, 5]) * 1e-3; const ox = r.pick([1e-7, 5e-7, 1e-6, 5e-6]); const k = 2.3e-9
        const Qp = Ca * ox; const prec = Qp > k
        return {
          text: `In un campione di urina [Ca²⁺] = ${fmt(Ca)} M e [C₂O₄²⁻] = ${fmt(ox)} M. Kps dell’ossalato di calcio = 2,3·10⁻⁹. Si forma il precipitato?`,
          ask: ['Il confronto tra prodotto ionico e Kps', 'La solubilità in acqua pura', 'Il pH'],
          formula: [R`Confronta $Q = [\text{Ca}^{2+}][\text{C}_2\text{O}_4^{2-}]$ con $K_{ps}$`, R`Confronta $[\text{Ca}^{2+}]$ con $K_{ps}$`, 'Precipita sempre'],
          ans: { kind: 'mcq', opts: prec ? ['Sì: Q > Kps, precipita', 'No: Q < Kps, soluzione insatura', 'È esattamente satura'] : ['No: Q < Kps, soluzione insatura', 'Sì: Q > Kps, precipita', 'È esattamente satura'] }, steps: [`Q = ${fmt(Ca)}·${fmt(ox)} = ${fmt(Qp)}`, `Q ${prec ? '>' : '<'} Kps → ${prec ? 'precipita' : 'non precipita'}.`], hint: 'Calcola il prodotto ionico.',
        }
      }),
    ],
  }),
]
