import { T, c, f, q, n, x, fmt } from './dsl'
const R = String.raw
const NA = 6.022e23

export const chim1 = [
  T('c1-atomo', 'Struttura dell’atomo, isotopi e configurazione elettronica', [
    'Protoni, neutroni ed elettroni', 'Numero atomico e numero di massa', 'Isotopi', 'Cenni di proprietà magnetiche del nucleo (RMN)', 'Numeri quantici e orbitali', 'Principio di Pauli e regola di Hund', 'Configurazione elettronica degli elementi biologici',
  ], {
    concepts: [
      c('atomo', 'Particelle e isotopi', 'must',
        R`Z (numero atomico) = protoni; A (numero di massa) = protoni + neutroni; neutroni $N = A - Z$. Isotopi: stesso Z, diverso numero di neutroni (stesse proprietà chimiche).`,
        'Base di radiofarmaci, massa atomica media e datazioni.',
        R`Notazione $^{A}_{Z}\text{X}$. La massa atomica in tavola è la media pesata sulle abbondanze isotopiche.`,
        R`Massa del protone ≈ massa del neutrone ≈ 1 u; elettrone ≈ 1/1836 u. Ioni: stesso Z, diverso numero di elettroni.`,
        'Pensare che isotopi diversi abbiano reattività chimica diversa.'),
      c('nq', 'Numeri quantici e orbitali', 'must',
        R`$n$ (principale, livello: 1, 2, 3…), $l$ (secondario, forma: 0…n−1 → s, p, d, f), $m_l$ (magnetico, orientazione: −l…+l), $m_s$ (spin: ±½). Un orbitale è la regione con alta probabilità di trovare l’elettrone.`,
        'Spiega struttura della tavola periodica e legami.',
        'Orbitali per sottolivello: s 1, p 3, d 5, f 7 → elettroni massimi 2, 6, 10, 14. Livello n contiene al massimo 2n² elettroni.',
        'Gli orbitali p hanno forma a due lobi orientati lungo x, y, z; gli s sono sferici.',
        'Credere che l = n sia permesso (l va da 0 a n − 1).'),
      c('config', 'Configurazione elettronica', 'must',
        'Aufbau: si riempiono gli orbitali in ordine di energia crescente 1s 2s 2p 3s 3p 4s 3d 4p… Pauli: al massimo 2 elettroni per orbitale, con spin opposti. Hund: negli orbitali degeneri gli elettroni si dispongono prima singolarmente con spin paralleli.',
        'La configurazione esterna determina valenza e reattività di C, H, O, N, P, S.',
        'Il 4s si riempie prima del 3d.',
        R`C: $1s^2 2s^2 2p^2$; N: $1s^2 2s^2 2p^3$ (3 elettroni spaiati); O: $1s^2 2s^2 2p^4$; Na: $[\text{Ne}]3s^1$; Fe: $[\text{Ar}]4s^2 3d^6$. Gli elettroni di valenza sono quelli del livello più esterno.`,
        'Mettere due elettroni nello stesso orbitale p prima di occupare gli altri (viola Hund).'),
      c('nmr', 'Nucleo e risonanza magnetica', 'extra',
        'Nuclei con spin (come ¹H) si comportano come piccoli magneti: in un campo magnetico intenso si orientano e possono assorbire onde radio di frequenza specifica.',
        'È il principio della Risonanza Magnetica Nucleare (RMN/RM) in diagnostica.',
        'La RM “vede” soprattutto i protoni dell’acqua e dei grassi.',
        'La frequenza di risonanza dipende dal campo e dall’intorno chimico del nucleo; non si usano radiazioni ionizzanti.',
        'Pensare che la RM usi raggi X.'),
    ],
    questions: [
      q('applicazione', 'atomo', R`Quanti neutroni ha l’isotopo $^{131}_{53}\text{I}$?`, ['78', '53', '131', '184'], 'N = 131 − 53.'),
      q('teoria', 'atomo', 'Due isotopi dello stesso elemento differiscono per:', ['Il numero di neutroni', 'Il numero di protoni', 'Il numero di elettroni nel neutro', 'Le proprietà chimiche'], 'Stesso Z.'),
      q('formule', 'nq', R`Per $n = 2$ i valori possibili di $l$ sono:`, ['0 e 1', '1 e 2', '0, 1 e 2', 'Solo 2'], 'l = 0 … n − 1.'),
      q('teoria', 'config', 'La regola di Hund afferma che:', ['In orbitali degeneri gli elettroni occupano prima orbitali diversi con spin paralleli', 'Un orbitale contiene al massimo 2 elettroni', 'Gli orbitali si riempiono per energia crescente', 'Gli elettroni hanno spin ±½'], 'Massima molteplicità.'),
      q('applicazione', 'config', 'Quanti elettroni spaiati ha l’azoto nello stato fondamentale?', ['3', '1', '2', '5'], R`$2p^3$: uno per orbitale.`),
      q('formule', 'nq', 'Il numero massimo di elettroni in un sottolivello d è:', ['10', '6', '14', '5'], '5 orbitali × 2.'),
      q('applicazione', 'config', 'Qual è la configurazione dell’ossigeno (Z = 8)?', [R`$1s^2 2s^2 2p^4$`, R`$1s^2 2s^2 2p^6$`, R`$1s^2 2p^6$`, R`$1s^2 2s^1 2p^5$`], '8 elettroni.'),
      q('teoria', 'nmr', 'La risonanza magnetica sfrutta principalmente:', ['Lo spin dei nuclei di idrogeno', 'I raggi X', 'Il decadimento β⁺', 'Gli elettroni di valenza del carbonio'], 'Protoni di acqua e grassi.'),
    ],
    exercises: [
      x('base', 'Contare i neutroni', (r) => {
        const [s, Z, A] = r.pick([['C', 6, 14], ['O', 8, 18], ['P', 15, 32], ['I', 53, 131], ['Co', 27, 60], ['Tc', 43, 99], ['K', 19, 40], ['Fe', 26, 56], ['Na', 11, 23], ['F', 9, 18]] as const)
        return {
          text: R`Quanti neutroni contiene il nucleo di $^{${A}}_{${Z}}\text{${s}}$?`,
          ask: ['Il numero di neutroni', 'Il numero di elettroni', 'Il numero atomico'],
          formula: [R`$N = A - Z$`, R`$N = A + Z$`, R`$N = Z$`],
          ans: { kind: 'num', v: A - Z, u: '' }, steps: [`A = ${A} (protoni + neutroni), Z = ${Z} (protoni)`, `N = ${A} − ${Z} = ${A - Z}`], hint: 'Il numero in alto è A.',
          errs: [[A + Z, 'Hai sommato: N = A − Z.'], [Z, 'Questo è il numero di protoni.']],
        }
      }),
      x('intermedio', 'Massa atomica media', (r) => {
        const [el, a1, m1, a2, m2] = r.pick([['cloro', 75.8, 35, 24.2, 37], ['rame', 69.2, 63, 30.8, 65], ['boro', 19.9, 10, 80.1, 11], ['bromo', 50.7, 79, 49.3, 81], ['litio', 7.6, 6, 92.4, 7]] as const)
        const M = (a1 * m1 + a2 * m2) / 100
        return {
          text: `Il ${el} naturale è formato per il ${fmt(a1)}% dall’isotopo di massa ${m1} u e per il ${fmt(a2)}% da quello di massa ${m2} u. Calcola la massa atomica media.`,
          ask: ['La massa atomica media', 'Il numero di neutroni', 'L’abbondanza'],
          formula: [R`$\bar{M} = \sum x_i M_i$`, R`$\bar{M} = (M_1+M_2)/2$`, R`$\bar{M} = M_1 x_2 + M_2 x_1$`],
          ans: { kind: 'num', v: M, u: 'u', tol: 0.003 }, steps: [`M = ${fmt(a1 / 100)}·${m1} + ${fmt(a2 / 100)}·${m2} = ${fmt(M, 4)} u`], hint: 'Media pesata con le abbondanze in frazione.',
          errs: [[(m1 + m2) / 2, 'Hai fatto la media semplice: va pesata sulle abbondanze.']],
        }
      }),
      x('esame', 'Configurazione elettronica', (r) => {
        const [el, ok, w1, w2] = r.pick([
          ['Na (Z = 11)', R`$1s^2 2s^2 2p^6 3s^1$`, R`$1s^2 2s^2 2p^7$`, R`$1s^2 2s^2 2p^5 3s^2$`],
          ['P (Z = 15)', R`$[\text{Ne}]\,3s^2 3p^3$`, R`$[\text{Ne}]\,3s^1 3p^4$`, R`$[\text{Ne}]\,3p^5$`],
          ['S (Z = 16)', R`$[\text{Ne}]\,3s^2 3p^4$`, R`$[\text{Ne}]\,3s^2 3d^4$`, R`$[\text{Ne}]\,3p^6$`],
          ['K (Z = 19)', R`$[\text{Ar}]\,4s^1$`, R`$[\text{Ar}]\,3d^1$`, R`$[\text{Ne}]\,3s^2 3p^7$`],
          ['Ca (Z = 20)', R`$[\text{Ar}]\,4s^2$`, R`$[\text{Ar}]\,3d^2$`, R`$[\text{Ar}]\,4s^1 3d^1$`],
          ['Fe (Z = 26)', R`$[\text{Ar}]\,4s^2 3d^6$`, R`$[\text{Ar}]\,3d^8$`, R`$[\text{Ar}]\,4s^2 4p^6$`],
          ['Cl (Z = 17)', R`$[\text{Ne}]\,3s^2 3p^5$`, R`$[\text{Ne}]\,3s^2 3p^6$`, R`$[\text{Ne}]\,3s^1 3p^6$`],
        ] as const)
        return {
          text: `Qual è la configurazione elettronica corretta dello stato fondamentale di ${el}?`,
          ask: ['La distribuzione degli elettroni negli orbitali', 'Il numero di neutroni', 'La massa atomica'],
          formula: [R`Aufbau (1s 2s 2p 3s 3p 4s 3d…) + Pauli + Hund`, R`Riempire prima i d poi gli s`, R`Al massimo 8 elettroni per sottolivello`],
          ans: { kind: 'mcq', opts: [ok, w1, w2] }, steps: [`Conta gli elettroni (= Z) e riempi in ordine 1s 2s 2p 3s 3p 4s 3d.`, `Risultato: ${ok}`], hint: 'Ricorda: 4s prima di 3d; p contiene al massimo 6 elettroni.',
        }
      }),
    ],
  }),

  T('c1-periodica', 'Sistema periodico e proprietà periodiche', [
    'Il sistema periodico degli elementi', 'Configurazione elettronica esterna', 'Volume (raggio) atomico', 'Potenziale di ionizzazione', 'Affinità elettronica', 'Elettronegatività', 'Regola dell’ottetto',
  ], {
    prereq: ['c1-atomo'],
    concepts: [
      c('tavola', 'Gruppi e periodi', 'must',
        'Periodo (riga) = numero del livello più esterno occupato. Gruppo (colonna) = stessa configurazione esterna, proprietà simili. Gruppi principali: 1 metalli alcalini, 2 alcalino-terrosi, 17 alogeni, 18 gas nobili.',
        'Dalla posizione si deducono valenza, carica degli ioni, tipo di legame.',
        'Elementi dello stesso gruppo hanno lo stesso numero di elettroni di valenza.',
        'Metalli a sinistra (cedono elettroni), non metalli a destra (li acquistano), semimetalli lungo la diagonale.',
        'Confondere gruppo e periodo.'),
      c('proprieta', 'Andamenti periodici', 'must',
        'Raggio atomico: diminuisce lungo il periodo (→) e aumenta scendendo nel gruppo (↓). Energia di ionizzazione, affinità elettronica ed elettronegatività: aumentano lungo il periodo e diminuiscono scendendo nel gruppo.',
        'Domande d’esame di confronto tra due elementi.',
        'Elettronegatività massima: F (4,0, scala di Pauling), poi O (3,5), N e Cl (3,0). Minima: Cs, Fr.',
        'Lungo il periodo aumenta la carica nucleare efficace, quindi gli elettroni sono più attratti: raggio minore, energia di ionizzazione maggiore. I gas nobili hanno energia di ionizzazione massima nel loro periodo.',
        'Pensare che il raggio aumenti con il numero atomico anche lungo il periodo.'),
      c('ottetto', 'Regola dell’ottetto', 'must',
        'Gli atomi tendono a raggiungere 8 elettroni nel livello esterno (configurazione del gas nobile) cedendo, acquistando o condividendo elettroni.',
        'Prevede ioni e numero di legami.',
        R`Na → Na⁺, Mg → Mg²⁺, Cl → Cl⁻, O → O²⁻. C forma 4 legami, N 3, O 2, H 1.`,
        'Eccezioni: H (2 elettroni), B (6 in BF₃), elementi del 3° periodo possono espandere l’ottetto (P in PO₄³⁻, S in SO₄²⁻).',
        'Applicare l’ottetto all’idrogeno.'),
    ],
    questions: [
      q('teoria', 'proprieta', 'Qual è l’elemento più elettronegativo?', ['Fluoro', 'Ossigeno', 'Cloro', 'Cesio'], 'Pauling 4,0.'),
      q('applicazione', 'proprieta', 'Tra Na e Cl (stesso periodo) ha raggio atomico maggiore:', ['Na', 'Cl', 'Uguale', 'Dipende dalla temperatura'], 'Il raggio diminuisce lungo il periodo.'),
      q('teoria', 'proprieta', 'Scendendo lungo un gruppo l’energia di prima ionizzazione:', ['Diminuisce', 'Aumenta', 'Resta costante', 'Prima aumenta poi diminuisce'], 'Elettroni più lontani dal nucleo.'),
      q('applicazione', 'ottetto', 'Il magnesio (gruppo 2) forma tipicamente lo ione:', [R`$\text{Mg}^{2+}$`, R`$\text{Mg}^{+}$`, R`$\text{Mg}^{2-}$`, R`$\text{Mg}^{6-}$`], 'Cede 2 elettroni.'),
      q('teoria', 'tavola', 'Gli elementi di uno stesso gruppo hanno:', ['Lo stesso numero di elettroni di valenza', 'Lo stesso numero di livelli', 'La stessa massa', 'Lo stesso numero di neutroni'], 'Configurazione esterna simile.'),
      q('applicazione', 'proprieta', 'Quale elemento ha la maggiore energia di prima ionizzazione?', ['He', 'Li', 'Na', 'K'], 'Gas nobile del primo periodo.'),
      q('teoria', 'ottetto', 'L’idrogeno nei composti raggiunge stabilità con:', ['2 elettroni', '8 elettroni', '6 elettroni', '4 elettroni'], 'Configurazione dell’elio.'),
      q('formule', 'proprieta', 'L’elettronegatività è:', ['La tendenza di un atomo legato ad attrarre gli elettroni di legame', 'L’energia per rimuovere un elettrone', 'L’energia liberata acquistando un elettrone', 'Il raggio dello ione'], 'Riguarda atomi in un legame.'),
    ],
    exercises: [
      x('base', 'Confronto di raggi', (r) => {
        const pairs = [['Li', 'K', 'K', 'stesso gruppo: scendendo il raggio aumenta'], ['Na', 'Mg', 'Na', 'stesso periodo: il raggio diminuisce verso destra'], ['O', 'S', 'S', 'stesso gruppo: S è più in basso'], ['C', 'F', 'C', 'stesso periodo: F è più a destra'], ['Cl', 'Br', 'Br', 'stesso gruppo: Br è più in basso'], ['N', 'P', 'P', 'stesso gruppo: P è più in basso']] as const
        const [a, b, big, why] = r.pick(pairs)
        return {
          text: `Quale dei due atomi ha raggio atomico maggiore: ${a} o ${b}?`,
          ask: ['Un confronto di raggio atomico', 'Un confronto di elettronegatività', 'Un calcolo di massa'],
          formula: ['Raggio: ↓ lungo il periodo, ↑ scendendo nel gruppo', 'Raggio: ↑ lungo il periodo', 'Il raggio dipende solo dalla massa'],
          ans: { kind: 'mcq', opts: [big, big === a ? b : a, 'Hanno lo stesso raggio'] }, steps: [`${a} e ${b}: ${why}.`, `Risposta: ${big}`], hint: 'Individua se sono nello stesso periodo o nello stesso gruppo.',
        }
      }),
      x('intermedio', 'Confronto di elettronegatività', (r) => {
        const pairs = [['C', 'O', 'O'], ['N', 'P', 'N'], ['S', 'Cl', 'Cl'], ['H', 'O', 'O'], ['Na', 'Cl', 'Cl'], ['C', 'N', 'N'], ['Cl', 'F', 'F']] as const
        const [a, b, more] = r.pick(pairs)
        return {
          text: `In un legame ${a}–${b}, quale atomo porta la carica parziale negativa (δ⁻)?`,
          ask: ['L’atomo più elettronegativo', 'L’atomo più grande', 'L’atomo con più neutroni'],
          formula: ['Elettronegatività ↑ verso destra e verso l’alto', 'Elettronegatività ↑ verso il basso', 'Elettronegatività ↑ con la massa'],
          ans: { kind: 'mcq', opts: [more, more === a ? b : a, 'Nessuno: il legame è apolare'] }, steps: ['La coppia di legame è spostata verso l’atomo più elettronegativo, che assume δ⁻.', `${more} è più elettronegativo.`], hint: 'Ricorda la scala: F > O > N ≈ Cl > C ≈ S > H > Na.',
        }
      }),
      x('esame', 'Ione più probabile', (r) => {
        const els = [['K', 'gruppo 1', R`$\text{K}^+$`, R`$\text{K}^-$`, R`$\text{K}^{2+}$`], ['Ca', 'gruppo 2', R`$\text{Ca}^{2+}$`, R`$\text{Ca}^{+}$`, R`$\text{Ca}^{2-}$`], ['S', 'gruppo 16', R`$\text{S}^{2-}$`, R`$\text{S}^{2+}$`, R`$\text{S}^{6-}$`], ['Br', 'gruppo 17', R`$\text{Br}^-$`, R`$\text{Br}^+$`, R`$\text{Br}^{7+}$`], ['Al', 'gruppo 13', R`$\text{Al}^{3+}$`, R`$\text{Al}^{3-}$`, R`$\text{Al}^{5-}$`], ['O', 'gruppo 16', R`$\text{O}^{2-}$`, R`$\text{O}^{2+}$`, R`$\text{O}^{6+}$`]] as const
        const [el, grp, ok, w1, w2] = r.pick(els)
        return {
          text: `Quale ione forma più facilmente l’elemento ${el} (${grp})?`,
          ask: ['La carica dello ione stabile', 'Il numero di massa', 'La geometria'],
          formula: ['Regola dell’ottetto: cedere o acquistare il minor numero di elettroni', 'Acquistare sempre 8 elettroni', 'Cedere tutti gli elettroni'],
          ans: { kind: 'mcq', opts: [ok, w1, w2] }, steps: [`${el} è nel ${grp}: raggiunge la configurazione del gas nobile più vicino.`, `Ione: ${ok}`], hint: 'Metalli cedono, non metalli acquistano.',
        }
      }),
    ],
  }),

  T('c1-mole', 'Mole, numero di Avogadro e massa molecolare', [
    'Molecole, ioni e ioni poliatomici', 'Unità di massa atomica', 'Massa molecolare', 'Mole e numero di Avogadro',
  ], {
    prereq: ['c1-atomo'],
    concepts: [
      c('mole', 'Mole e numero di Avogadro', 'must',
        R`Una mole contiene $N_A = 6{,}022\times10^{23}$ particelle. Massa molare (g/mol) = massa molecolare espressa in grammi. $n = m/M$; $N = n\cdot N_A$.`,
        'Ogni calcolo stechiometrico, di concentrazione e di gas passa dalla mole.',
        R`$n = \frac{m}{M}$ e $N = n\,N_A$.`,
        R`1 u = 1/12 della massa del ¹²C ≈ 1,66·10⁻²⁴ g. La massa molecolare è la somma delle masse atomiche: H₂O = 18 u; glucosio C₆H₁₂O₆ = 180 u; NaCl = 58,5 u.`,
        'Confondere massa molare (g/mol) e massa (g).'),
      c('specie', 'Molecole e ioni poliatomici', 'useful',
        R`Molecola: atomi legati covalentemente. Ione poliatomico: gruppo di atomi con carica netta, es. $\text{NH}_4^+$, $\text{OH}^-$, $\text{HCO}_3^-$, $\text{SO}_4^{2-}$, $\text{PO}_4^{3-}$, $\text{NO}_3^-$.`,
        'Gli ioni poliatomici compaiono nei tamponi e nei sali biologici.',
        'Nel conto della massa molare uno ione poliatomico si tratta come una molecola.',
        'I composti ionici (NaCl) non formano molecole: si parla di unità formula.',
        'Dimenticare gli indici nel calcolo della massa molecolare (es. O₂ in CO₂).'),
    ],
    formulas: [
      f('n', 'Moli da massa', R`n = \frac{m}{M}`, R`n|moli|mol;m|massa|g;M|massa molare|g/mol`, 'Passare tra grammi e moli.', 'Grammi di sostanza e formula nota.', R`$m = nM$`, R`36 g d’acqua → 2 mol`, 'M dalla formula.'),
      f('N', 'Numero di particelle', R`N = n\,N_A`, R`N_A|6,022·10²³|mol⁻¹`, 'Contare molecole o atomi.', '“Quante molecole”.', R`$n = N/N_A$`, R`0,5 mol → 3,01·10²³`, 'Per gli atomi moltiplica per l’indice.'),
      f('perc', 'Composizione percentuale', R`\%X = \frac{k\,A_X}{M}\times100`, R`k|atomi di X nella formula|—;A_X|massa atomica di X|u`, 'Percentuale in massa di un elemento.', '“Percentuale di…”.', '—', R`C nel glucosio: 72/180 = 40%`, 'Moltiplica per il numero di atomi.'),
    ],
    questions: [
      n('applicazione', 'mole', 'Quante moli sono 90 g di glucosio (M = 180 g/mol)?', 0.5, 'mol', '90/180.'),
      q('formule', 'mole', 'Il numero di Avogadro vale:', [R`$6{,}022\times10^{23}$`, R`$6{,}022\times10^{-23}$`, R`$1{,}66\times10^{-24}$`, R`$8{,}314$`], 'Particelle per mole.'),
      n('applicazione', 'mole', 'Massa molecolare (u) dell’acqua (H = 1, O = 16)?', 18, 'u', '2 + 16.'),
      q('teoria', 'mole', 'Una mole di O₂ e una mole di H₂ contengono:', ['Lo stesso numero di molecole', 'La stessa massa', 'Lo stesso numero di protoni', 'Volumi diversi a parità di condizioni'], 'N_A molecole.'),
      n('applicazione', 'mole', 'Quante molecole (es. 3,01e23) ci sono in 0,5 mol di CO₂?', 3.011e23, '', '0,5·6,022·10²³.'),
      q('teoria', 'specie', 'Lo ione bicarbonato è:', [R`$\text{HCO}_3^-$`, R`$\text{CO}_3^{2-}$`, R`$\text{H}_2\text{CO}_3$`, R`$\text{HCO}_3^{+}$`], 'Componente del tampone ematico.'),
      q('applicazione', 'mole', 'Quanti atomi di H ci sono in una mole di CH₄?', [R`$4\times6{,}022\times10^{23}$`, R`$6{,}022\times10^{23}$`, '4', R`$6{,}022\times10^{23}/4$`], '4 atomi per molecola.'),
    ],
    exercises: [
      x('base', 'Da grammi a moli', (r) => {
        const [nm, M] = r.pick([['NaCl', 58.5], ['glucosio (C₆H₁₂O₆)', 180], ['acqua', 18], ['CO₂', 44], ['urea (CH₄N₂O)', 60], ['NaHCO₃', 84]] as const)
        const m = r.pick([9, 18, 36, 45, 90, 117])
        return {
          text: `Quante moli sono ${m} g di ${nm}? (M = ${M} g/mol)`,
          ask: ['Le moli', 'Il numero di molecole', 'La massa molare'],
          formula: [R`$n = m/M$`, R`$n = mM$`, R`$n = M/m$`],
          ans: { kind: 'num', v: m / M, u: 'mol' }, steps: [`n = ${m}/${M} = ${fmt(m / M)} mol`], hint: 'Grammi diviso grammi per mole.',
          errs: [[m * M, 'Hai moltiplicato: n = m/M.'], [M / m, 'Hai invertito il rapporto.']],
        }
      }),
      x('intermedio', 'Contare le molecole', (r) => {
        const m = r.pick([1, 2, 9, 18, 36]); const M = 18
        const N = m / M * NA
        return {
          text: `Quante molecole d’acqua sono contenute in ${m} g d’acqua? (M = 18 g/mol)`,
          ask: ['Il numero di molecole', 'Le moli', 'La massa'],
          formula: [R`$N = \frac{m}{M}N_A$`, R`$N = mN_A$`, R`$N = \frac{M}{m}N_A$`],
          ans: { kind: 'num', v: N, u: 'molecole' }, steps: [`n = ${m}/18 = ${fmt(m / 18)} mol`, `N = ${fmt(m / 18)}·6,022·10²³ = ${fmt(N)}`], hint: 'Prima le moli, poi Avogadro.',
          errs: [[m * NA, 'Hai saltato il passaggio alle moli.']],
        }
      }),
      x('esame', 'Percentuale in massa', (r) => {
        const [nm, el, k, A, M] = r.pick([['glucosio C₆H₁₂O₆', 'C', 6, 12, 180], ['urea CH₄N₂O', 'N', 2, 14, 60], ['acqua H₂O', 'O', 1, 16, 18], ['CO₂', 'O', 2, 16, 44], ['NaCl', 'Na', 1, 23, 58.5], ['CaCO₃', 'Ca', 1, 40, 100]] as const)
        const p = k * A / M * 100
        return {
          text: `Calcola la percentuale in massa di ${el} nel composto ${nm} (M = ${M} g/mol; ${el} = ${A} u).`,
          ask: ['La percentuale in massa dell’elemento', 'Le moli di composto', 'Il numero di atomi'],
          formula: [R`$\%X = \frac{k\,A_X}{M}\cdot100$`, R`$\%X = \frac{A_X}{M}\cdot100$ ignorando gli indici`, R`$\%X = \frac{M}{A_X}$`],
          ans: { kind: 'num', v: p, u: '%', tol: 0.01 }, steps: [`Massa di ${el} per mole: ${k}·${A} = ${k * A} g`, `% = ${k * A}/${M}·100 = ${fmt(p)}%`], hint: 'Conta quanti atomi di quell’elemento ci sono nella formula.',
          errs: k > 1 ? [[A / M * 100, 'Hai dimenticato di moltiplicare per il numero di atomi nella formula.']] : [],
        }
      }),
    ],
  }),

  T('c1-legami', 'Legami chimici, ibridazione e geometria molecolare', [
    'Legame covalente omopolare ed eteropolare', 'Legame di coordinazione (dativo)', 'Legame ionico', 'Cenni sul legame metallico', 'Ibridazione sp, sp2, sp3', 'Orbitali molecolari σ e π', 'Distanza ed energia di legame', 'Angoli di legame, geometria e polarità',
  ], {
    prereq: ['c1-periodica'],
    concepts: [
      c('tipi', 'Tipi di legame', 'must',
        R`Covalente: condivisione di una coppia di elettroni; omopolare (stesso atomo, Δχ = 0) o polare (Δχ fino a circa 1,7–1,9). Ionico: trasferimento di elettroni tra atomi con Δχ elevata (es. NaCl), attrazione elettrostatica in un reticolo. Dativo (coordinazione): entrambi gli elettroni dalla stessa specie, es. $\text{NH}_4^+$, $\text{H}_3\text{O}^+$, Fe²⁺ nell’eme. Metallico: elettroni delocalizzati in un reticolo di cationi.`,
        'Il tipo di legame determina solubilità, punto di fusione, conducibilità.',
        'Più grande la differenza di elettronegatività, più polare (fino a ionico) il legame.',
        'Una volta formato, il legame dativo è indistinguibile da un covalente normale (i 4 legami N–H di NH₄⁺ sono equivalenti).',
        'Pensare che nel legame ionico esistano molecole discrete.'),
      c('ibrid', 'Ibridazione', 'must',
        'sp³: 4 orbitali, geometria tetraedrica, 109,5° (CH₄). sp²: 3 orbitali, trigonale planare, 120° + un p libero (C₂H₄, BF₃). sp: 2 orbitali, lineare, 180° + due p liberi (C₂H₂, CO₂).',
        'Base della chimica del carbonio.',
        'Carbonio con 4 legami semplici → sp³; con un doppio → sp²; con un triplo o due doppi → sp.',
        'L’ibridazione spiega perché il carbonio forma 4 legami equivalenti pur avendo solo 2 elettroni spaiati nello stato fondamentale (promozione 2s → 2p).',
        'Assegnare sp² a un carbonio con solo legami semplici.'),
      c('sigmapi', 'Legami σ e π', 'must',
        'σ: sovrapposizione frontale lungo l’asse, permette la rotazione. π: sovrapposizione laterale di orbitali p, impedisce la rotazione. Semplice = 1σ; doppio = 1σ + 1π; triplo = 1σ + 2π.',
        'Spiega isomeria cis/trans e rigidità del legame peptidico.',
        'Più legami → distanza minore ed energia di legame maggiore: C≡C < C=C < C–C (lunghezza).',
        'Il legame π è più debole del σ ed è il sito di reattività degli alcheni.',
        'Contare un doppio legame come due legami σ.'),
      c('geom', 'Geometria e polarità', 'must',
        'VSEPR: le coppie elettroniche (di legame e libere) si respingono e si dispongono il più lontano possibile. CH₄ tetraedrica; NH₃ piramidale (107°); H₂O piegata (104,5°); CO₂ lineare. Una molecola è polare se ha un momento dipolare netto ≠ 0.',
        'La polarità determina solubilità e interazioni intermolecolari.',
        'Legami polari in geometria simmetrica → molecola apolare (CO₂, CCl₄).',
        'Le coppie libere occupano più spazio e “stringono” gli angoli di legame.',
        'Dire che CO₂ è polare perché il legame C=O è polare.'),
    ],
    questions: [
      q('teoria', 'ibrid', 'Nel metano il carbonio è ibridato:', [R`$sp^3$`, R`$sp^2$`, R`$sp$`, 'Non è ibridato'], 'Tetraedrico, 109,5°.'),
      q('teoria', 'sigmapi', 'Un triplo legame è formato da:', ['1 σ e 2 π', '3 σ', '2 σ e 1 π', '3 π'], 'Solo un σ per coppia di atomi.'),
      q('applicazione', 'geom', 'Quale molecola è apolare pur avendo legami polari?', [R`$\text{CO}_2$`, R`$\text{H}_2\text{O}$`, R`$\text{NH}_3$`, R`$\text{HCl}$`], 'Geometria lineare: i dipoli si annullano.'),
      q('teoria', 'tipi', 'Nello ione ammonio uno dei legami N–H è:', ['Dativo, ma indistinguibile dagli altri', 'Ionico', 'Metallico', 'Più lungo degli altri'], 'Formato con il doppietto di N.'),
      q('formule', 'geom', 'L’angolo di legame H–O–H nell’acqua è circa:', ['104,5°', '109,5°', '120°', '180°'], 'Due coppie libere comprimono l’angolo.'),
      q('applicazione', 'sigmapi', 'Quale legame è il più corto?', ['C≡C', 'C=C', 'C–C', 'Sono uguali'], 'Più legami → più corto.'),
      q('teoria', 'tipi', 'Il legame tra Na e Cl in NaCl è:', ['Ionico', 'Covalente puro', 'Dativo', 'A idrogeno'], 'Δχ ≈ 2,1.'),
      q('applicazione', 'ibrid', 'In un carbonio con un doppio legame l’ibridazione è:', [R`$sp^2$`, R`$sp^3$`, R`$sp$`, R`$sp^3d$`], 'Trigonale planare.'),
    ],
    exercises: [
      x('base', 'Geometria molecolare', (r) => {
        const mols = [['CH₄', 'Tetraedrica', 'Trigonale planare', 'Lineare'], ['NH₃', 'Piramidale trigonale', 'Trigonale planare', 'Tetraedrica regolare con 4 H'], ['H₂O', 'Piegata (angolare)', 'Lineare', 'Trigonale planare'], ['CO₂', 'Lineare', 'Piegata', 'Tetraedrica'], ['BF₃', 'Trigonale planare', 'Piramidale trigonale', 'Lineare'], ['CCl₄', 'Tetraedrica', 'Quadrata planare', 'Piramidale']] as const
        const [m, ok, w1, w2] = r.pick(mols)
        return {
          text: `Qual è la geometria della molecola ${m}?`,
          ask: ['La disposizione spaziale degli atomi', 'Il tipo di legame', 'La massa molecolare'],
          formula: ['VSEPR: coppie di legame e coppie libere si respingono', 'La geometria dipende solo dal numero di atomi', 'Tutte le molecole sono planari'],
          ans: { kind: 'mcq', opts: [ok, w1, w2] }, steps: [`Conta le coppie elettroniche attorno all’atomo centrale (incluse le coppie libere).`, `${m}: ${ok.toLowerCase()}.`], hint: 'Ricorda le coppie libere su N e O.',
        }
      }),
      x('intermedio', 'Polarità di una molecola', (r) => {
        const mols = [['H₂O', true], ['CO₂', false], ['NH₃', true], ['CH₄', false], ['CCl₄', false], ['CHCl₃', true], ['HCl', true], ['O₂', false]] as const
        const [m, pol] = r.pick(mols)
        return {
          text: `La molecola ${m} è polare o apolare?`,
          ask: ['Se esiste un momento dipolare netto', 'Se i legami sono ionici', 'Se la molecola è carica'],
          formula: ['Polarità dei legami + geometria (i dipoli si sommano vettorialmente)', 'Basta un legame polare per avere una molecola polare', 'Le molecole con più di 3 atomi sono apolari'],
          ans: { kind: 'mcq', opts: pol ? ['Polare', 'Apolare', 'Ionica'] : ['Apolare', 'Polare', 'Ionica'] }, steps: [pol ? `${m}: i dipoli di legame non si annullano per la geometria asimmetrica → polare.` : `${m}: legami apolari o dipoli che si annullano per simmetria → apolare.`], hint: 'Guarda la simmetria della molecola.',
        }
      }),
      x('esame', 'Contare i legami σ', (r) => {
        const mols = [['etilene CH₂=CH₂', 5, 1], ['acetilene HC≡CH', 3, 2], ['CO₂ (O=C=O)', 2, 2], ['formaldeide H₂C=O', 3, 1], ['acido cianidrico H–C≡N', 2, 2], ['etano CH₃–CH₃', 7, 0]] as const
        const [m, s, p] = r.pick(mols)
        return {
          text: `Quanti legami σ sono presenti nella molecola di ${m}?`,
          ask: ['Il numero di legami σ', 'Il numero di elettroni', 'La massa'],
          formula: ['Ogni legame (semplice, doppio o triplo) contiene esattamente 1 σ', 'Un doppio legame contiene 2 σ', 'Ci sono solo legami π nei multipli'],
          ans: { kind: 'num', v: s, u: 'legami σ', tol: 0.001 }, steps: ['Conta tutti i legami tra coppie di atomi: ciascuno vale 1 σ.', `${m}: ${s} σ e ${p} π.`], hint: 'Il numero di σ è il numero di coppie di atomi legate.',
          errs: [[s + p, 'Hai contato anche i legami π.']],
        }
      }),
    ],
  }),

  T('c1-interazioni', 'Interazioni deboli e stato solido', [
    'Legame a idrogeno', 'Forze di van der Waals', 'Interazioni idrofobiche', 'Cenni sullo stato solido: solidi ionici, molecolari, covalenti e metallici',
  ], {
    prereq: ['c1-legami'],
    concepts: [
      c('hbond', 'Legame a idrogeno', 'must',
        'Interazione tra un H legato a un atomo molto elettronegativo e piccolo (N, O, F) e un doppietto libero di un altro N, O o F. Energia ≈ 10–40 kJ/mol (molto meno di un covalente, più di van der Waals).',
        'Struttura di acqua, DNA (appaiamento delle basi), α-eliche e foglietti β.',
        'Donatore: H su N/O/F. Accettore: N/O/F con doppietto libero.',
        'Spiega l’alto punto di ebollizione dell’acqua rispetto a H₂S e la minore densità del ghiaccio.',
        'Dire che C–H forma legami a idrogeno (C non è abbastanza elettronegativo).'),
      c('vdw', 'Van der Waals e ione-dipolo', 'must',
        'Dipolo–dipolo (molecole polari), dipolo–dipolo indotto, forze di dispersione di London (tra tutte le molecole, anche apolari, crescono con la dimensione). Ione–dipolo: solvatazione degli ioni in acqua.',
        'Determinano punti di ebollizione e solubilità.',
        'Più grande e più polarizzabile la molecola, maggiori le forze di London.',
        'Tra alcani lineari il punto di ebollizione cresce con la lunghezza della catena.',
        'Pensare che le molecole apolari non interagiscano affatto.'),
      c('idrofob', 'Interazioni idrofobiche', 'must',
        'Le molecole apolari in acqua tendono ad aggregarsi: non per un’attrazione diretta, ma perché così si riduce l’ordine delle molecole d’acqua attorno a esse (aumento di entropia).',
        'Membrane, micelle, ripiegamento delle proteine.',
        'Il guadagno è soprattutto entropico (acqua più libera).',
        'I fosfolipidi formano doppi strati e le proteine globulari nascondono i residui apolari all’interno.',
        'Chiamarle “legami” covalenti tra catene apolari.'),
      c('solidi', 'Tipi di solidi', 'useful',
        'Ionici (NaCl: alti punti di fusione, fragili, conducono fusi o in soluzione); molecolari (ghiaccio, zucchero: forze deboli, bassi punti di fusione); covalenti reticolari (diamante, quarzo: durissimi, altissimi punti di fusione); metallici (conducono, duttili).',
        'Collega tipo di legame e proprietà macroscopiche.',
        'Proprietà del solido ← tipo di forze che tengono insieme le particelle.',
        'Idrossiapatite delle ossa e cristalli di urato sono solidi ionici.',
        'Pensare che un solido ionico conduca allo stato solido.'),
    ],
    questions: [
      q('teoria', 'hbond', 'Quale molecola forma legami a idrogeno tra le proprie molecole?', [R`$\text{NH}_3$`, R`$\text{CH}_4$`, R`$\text{H}_2\text{S}$`, R`$\text{CO}_2$`], 'H legato a N.'),
      q('teoria', 'idrofob', 'L’effetto idrofobico è guidato principalmente da:', ['Aumento di entropia dell’acqua', 'Formazione di legami covalenti', 'Attrazione elettrostatica', 'Legami a idrogeno tra catene apolari'], 'L’acqua è meno ordinata.'),
      q('applicazione', 'hbond', 'L’acqua bolle a 100 °C mentre H₂S a −60 °C perché:', ['L’acqua forma legami a idrogeno', 'H₂S è più leggera', 'S è più elettronegativo di O', 'H₂S è ionico'], 'Interazioni intermolecolari più forti.'),
      q('teoria', 'vdw', 'Le forze di dispersione di London:', ['Agiscono tra tutte le molecole, anche apolari', 'Agiscono solo tra ioni', 'Sono più forti dei legami covalenti', 'Esistono solo nei solidi'], 'Dipoli istantanei.'),
      q('teoria', 'solidi', 'Un solido ionico conduce elettricità:', ['Fuso o in soluzione acquosa', 'Allo stato solido', 'Mai', 'Solo a bassa temperatura'], 'Gli ioni devono essere liberi di muoversi.'),
      q('applicazione', 'vdw', 'Tra questi alcani ha il punto di ebollizione più alto:', ['Ottano', 'Metano', 'Etano', 'Propano'], 'Catena più lunga → London più forti.'),
      q('teoria', 'hbond', 'Nel DNA le basi complementari sono tenute insieme da:', ['Legami a idrogeno', 'Legami covalenti', 'Ponti disolfuro', 'Legami ionici'], 'A=T (2), G≡C (3).'),
      q('teoria', 'idrofob', 'Il doppio strato fosfolipidico si forma principalmente per:', ['Interazioni idrofobiche delle code', 'Legami covalenti tra le code', 'Legami ionici tra le teste', 'Ponti disolfuro'], 'Code apolari lontane dall’acqua.'),
    ],
    exercises: [
      x('base', 'Chi forma legami a idrogeno?', (r) => {
        const sets = [['etanolo (CH₃CH₂OH)', 'etano (CH₃CH₃)', 'metano (CH₄)'], ['metilammina (CH₃NH₂)', 'propano', 'clorometano (CH₃Cl)'], ['acido acetico', 'esano', 'tetracloruro di carbonio'], ['acqua', 'idrogeno solforato', 'anidride carbonica']] as const
        const s = r.pick(sets)
        return {
          text: `Quale di queste sostanze forma legami a idrogeno tra le proprie molecole?`,
          ask: ['Una molecola con H legato a N, O o F', 'La molecola più pesante', 'La molecola con più atomi'],
          formula: ['Serve un H su N/O/F e un doppietto di N/O/F', 'Basta che ci sia un H', 'Basta che la molecola sia polare'],
          ans: { kind: 'mcq', opts: [s[0], s[1], s[2]] }, steps: [`Solo ${s[0]} ha H legato a O o N.`], hint: 'Cerca gruppi –OH o –NH.',
        }
      }),
      x('intermedio', 'Punto di ebollizione', (r) => {
        const sets = [['acqua (H₂O)', 'metano (CH₄)', 'legami a idrogeno vs sole forze di London'], ['etanolo', 'dimetil etere', 'l’etanolo ha O–H, l’etere no'], ['pentano', 'propano', 'catena più lunga → London più forti'], ['acido acetico', 'etano', 'legami a idrogeno e dipolo']] as const
        const [hi, lo, why] = r.pick(sets)
        return {
          text: `Quale ha il punto di ebollizione più alto: ${hi} o ${lo}?`,
          ask: ['Il confronto delle forze intermolecolari', 'Il confronto delle masse atomiche', 'Il confronto delle reattività'],
          formula: ['Forze intermolecolari più intense → punto di ebollizione più alto', 'Molecola più leggera → punto di ebollizione più alto', 'Le forze intramolecolari determinano l’ebollizione'],
          ans: { kind: 'mcq', opts: [hi, lo, 'Sono uguali'] }, steps: [`${hi}: ${why}.`], hint: 'Bollire significa separare le molecole, non rompere legami covalenti.',
        }
      }),
    ],
  }),

  T('c1-nox', 'Numero di ossidazione e nomenclatura inorganica', [
    'Numero di ossidazione', 'Formule di struttura', 'Ossidi, idrossidi e perossidi', 'Acidi (idracidi e ossiacidi)', 'Basi e sali', 'Composti di C, O, N, S e P di interesse biologico',
  ], {
    prereq: ['c1-legami'],
    concepts: [
      c('nox', 'Regole del numero di ossidazione', 'must',
        'Carica che l’atomo avrebbe se tutti i legami fossero ionici. Elementi liberi: 0. H: +1 (−1 negli idruri metallici). O: −2 (−1 nei perossidi, H₂O₂). F: −1. Metalli alcalini +1, alcalino-terrosi +2. Somma = carica della specie.',
        'Indispensabile per redox e nomenclatura.',
        'Somma dei numeri di ossidazione = 0 nelle molecole neutre, = carica negli ioni.',
        R`Il carbonio varia da −4 (CH₄) a +4 (CO₂): più legami con O → più ossidato. Nel glucosio la media del C è 0.`,
        'Dimenticare di moltiplicare per gli indici (es. Cr₂ in K₂Cr₂O₇).'),
      c('nomencl', 'Classi di composti inorganici', 'must',
        'Ossido basico: metallo + O (Na₂O, CaO). Ossido acido (anidride): non metallo + O (CO₂, SO₃). Idrossido: metallo + OH (NaOH). Idracido: H + non metallo (HCl). Ossiacido: H + non metallo + O (H₂SO₄, H₃PO₄, H₂CO₃). Sale: catione metallico + anione dell’acido (NaCl, CaCO₃). Perossido: O–O (H₂O₂).',
        'Domande di riconoscimento frequenti.',
        'Ossido basico + acqua → idrossido; anidride + acqua → ossiacido; acido + base → sale + acqua.',
        R`Desinenze: -ico/-oso negli ossiacidi (HNO₃ nitrico, HNO₂ nitroso) → sali -ato/-ito (nitrato, nitrito); idracidi -idrico → sali -uro (cloruro). Esempi biologici: fosfato, solfato, bicarbonato, nitrito.`,
        'Chiamare CO₂ ossido basico.'),
    ],
    questions: [
      n('applicazione', 'nox', 'Numero di ossidazione dello zolfo in H₂SO₄?', 6, '', '2(+1) + S + 4(−2) = 0.', 0.001),
      q('teoria', 'nox', 'Nel perossido di idrogeno (H₂O₂) l’ossigeno ha numero di ossidazione:', ['−1', '−2', '0', '+1'], 'Legame O–O.'),
      n('applicazione', 'nox', 'Numero di ossidazione dell’azoto in NH₃?', -3, '', 'N + 3(+1) = 0.', 0.001),
      q('teoria', 'nomencl', 'CaO è:', ['Un ossido basico', 'Un’anidride', 'Un idrossido', 'Un sale'], 'Metallo + ossigeno.'),
      q('teoria', 'nomencl', 'L’acido corrispondente ai sali “nitriti” è:', [R`$\text{HNO}_2$`, R`$\text{HNO}_3$`, R`$\text{NH}_3$`, R`$\text{N}_2\text{O}_5$`], 'Acido nitroso → nitrito.'),
      q('applicazione', 'nox', 'In quale composto il carbonio è più ossidato?', [R`$\text{CO}_2$`, R`$\text{CH}_4$`, R`$\text{CH}_3\text{OH}$`, R`$\text{HCHO}$`], 'CO₂: +4.'),
      q('teoria', 'nomencl', 'Un’anidride (ossido acido) reagendo con l’acqua forma:', ['Un ossiacido', 'Un idrossido', 'Un sale', 'Un perossido'], 'CO₂ + H₂O → H₂CO₃.'),
    ],
    exercises: [
      x('base', 'Numero di ossidazione', (r) => {
        const L = [['S', 'H₂SO₄', 6, 'H +1 ×2, O −2 ×4'], ['N', 'HNO₃', 5, 'H +1, O −2 ×3'], ['C', 'CO₂', 4, 'O −2 ×2'], ['P', 'H₃PO₄', 5, 'H +1 ×3, O −2 ×4'], ['C', 'CH₄', -4, 'H +1 ×4'], ['S', 'H₂S', -2, 'H +1 ×2'], ['Fe', 'Fe₂O₃', 3, 'O −2 ×3 distribuiti su 2 Fe'], ['Cl', 'HClO', 1, 'H +1, O −2']] as const
        const [el, cmp, v, how] = r.pick(L)
        return {
          text: `Qual è il numero di ossidazione di ${el} in ${cmp}?`,
          ask: [`Il numero di ossidazione di ${el}`, 'La carica della molecola', 'Il numero di legami'],
          formula: ['Somma dei n.o. = carica totale (qui 0)', 'Il n.o. è sempre uguale al gruppo', 'Il n.o. è il numero di legami'],
          ans: { kind: 'num', v, u: '', tol: 0.001 }, steps: [`Usa i valori noti: ${how}.`, `Imponi somma = 0 → n.o.(${el}) = ${v > 0 ? '+' : ''}${v}`], hint: 'Parti da H (+1) e O (−2).',
          errs: [[-v, 'Errore di segno: ricontrolla la somma.']],
        }
      }),
      x('intermedio', 'N.o. negli ioni', (r) => {
        const L = [['Mn', 'MnO₄⁻', 7, -1], ['Cr', 'Cr₂O₇²⁻', 6, -2], ['S', 'SO₄²⁻', 6, -2], ['N', 'NO₂⁻', 3, -1], ['N', 'NH₄⁺', -3, 1], ['P', 'PO₄³⁻', 5, -3], ['C', 'HCO₃⁻', 4, -1]] as const
        const [el, ion, v, ch] = r.pick(L)
        return {
          text: `Qual è il numero di ossidazione di ${el} nello ione ${ion}?`,
          ask: [`Il n.o. di ${el}`, 'La carica dello ione', 'Il numero di ossigeni'],
          formula: ['Somma dei n.o. = carica dello ione', 'Somma dei n.o. = 0 anche negli ioni', 'Il n.o. coincide con la carica dello ione'],
          ans: { kind: 'num', v, u: '', tol: 0.001 }, steps: [`Somma dei n.o. = ${ch}`, `n.o.(${el}) = ${v > 0 ? '+' : ''}${v}`], hint: 'Negli ioni la somma è uguale alla carica, non a zero.',
          errs: [[v - ch, 'Hai imposto somma = 0: negli ioni la somma è uguale alla carica.']],
        }
      }),
      x('esame', 'Classificare un composto', (r) => {
        const L = [['SO₃', 'Ossido acido (anidride)'], ['Na₂O', 'Ossido basico'], ['Mg(OH)₂', 'Idrossido'], ['HCl', 'Idracido'], ['H₃PO₄', 'Ossiacido'], ['CaCO₃', 'Sale'], ['H₂O₂', 'Perossido'], ['KNO₂', 'Sale']] as const
        const [cmp, ok] = r.pick(L)
        const all = ['Ossido acido (anidride)', 'Ossido basico', 'Idrossido', 'Idracido', 'Ossiacido', 'Sale', 'Perossido']
        const wrong = all.filter((a) => a !== ok)
        return {
          text: `A quale classe appartiene ${cmp}?`,
          ask: ['La classe del composto', 'Il numero di ossidazione', 'La massa molare'],
          formula: ['Riconosci gli elementi: metallo/non metallo, O, H, OH', 'Conta solo gli atomi di ossigeno', 'Guarda solo il primo elemento'],
          ans: { kind: 'mcq', opts: [ok, wrong[r.int(0, 2)], wrong[r.int(3, 5)]] }, steps: [`${cmp} → ${ok}.`], hint: 'Metallo + O = basico; non metallo + O = acido; H + non metallo (+ O) = acido.',
        }
      }),
    ],
  }),

  T('c1-gas-liquidi', 'Stato gassoso, stato liquido e passaggi di stato', [
    'Temperatura assoluta', 'Leggi di Boyle, Charles e Gay-Lussac', 'Equazione di stato dei gas perfetti', 'Applicazione alla respirazione', 'Teoria cinetica e distribuzione di Maxwell-Boltzmann', 'Evaporazione, ebollizione e pressione di vapore', 'Diagrammi di fase di acqua e CO₂', 'Evaporazione del sudore e termoregolazione',
  ], {
    prereq: ['c1-mole'],
    concepts: [
      c('leggi', 'Leggi dei gas', 'must',
        R`Boyle (T cost.): $pV = $ cost. Charles (p cost.): $V/T = $ cost. Gay-Lussac (V cost.): $p/T = $ cost. Equazione di stato: $pV = nRT$ con $R = 0{,}0821$ L·atm/(mol·K) = 8,314 J/(mol·K).`,
        'Respirazione: l’inspirazione è un’espansione (Boyle) che abbassa la pressione alveolare.',
        'T sempre in kelvin; scegli R in base alle unità di p e V.',
        R`In condizioni normali (0 °C, 1 atm) 1 mol occupa 22,4 L. Teoria cinetica: le molecole hanno una distribuzione di velocità (Maxwell–Boltzmann) che si allarga e si sposta verso valori maggiori con T.`,
        'Usare 0,0821 con Pa e m³.'),
      c('liquidi', 'Pressione di vapore ed ebollizione', 'must',
        'Pressione di vapore: pressione del vapore in equilibrio con il liquido; cresce con T. Un liquido bolle quando la sua pressione di vapore eguaglia la pressione esterna.',
        'Spiega l’ebollizione in quota e l’autoclave.',
        'Pressione esterna minore → temperatura di ebollizione minore (in montagna l’acqua bolle sotto i 100 °C).',
        'L’evaporazione avviene a qualsiasi T dalla superficie; l’ebollizione in tutto il liquido a T definita. L’evaporazione del sudore sottrae calore latente e raffredda la pelle (meno efficace con aria umida).',
        'Confondere evaporazione ed ebollizione.'),
      c('fase', 'Diagrammi di fase', 'useful',
        'Mostrano lo stato stabile in funzione di p e T; il punto triplo è l’unico in cui coesistono le tre fasi. Acqua: la linea solido–liquido ha pendenza negativa (il ghiaccio è meno denso e fonde aumentando la pressione). CO₂: pendenza positiva; a 1 atm sublima (ghiaccio secco) perché il punto triplo è a 5,1 atm.',
        'Domanda di confronto acqua/CO₂ esplicita nel programma.',
        'Acqua: anomalia → ghiaccio galleggia. CO₂: a pressione ambiente non esiste liquida.',
        'Oltre il punto critico non c’è distinzione tra liquido e gas (fluido supercritico).',
        'Pensare che la CO₂ solida fonda a pressione atmosferica.'),
    ],
    formulas: [
      f('pvnrt', 'Equazione di stato', R`pV = nRT`, R`R|0,0821 L·atm/(mol·K) oppure 8,314 J/(mol·K)|—;T|temperatura|K`, 'Gas ideali.', 'Moli, volumi, pressioni di un gas.', R`$n = \frac{pV}{RT}$`, R`1 mol, 1 atm, 273 K → 22,4 L`, 'R coerente con le unità.'),
      f('boyle', 'Boyle, Charles, Gay-Lussac', R`p_1V_1 = p_2V_2 \qquad \frac{V_1}{T_1} = \frac{V_2}{T_2} \qquad \frac{p_1}{T_1} = \frac{p_2}{T_2}`, R`T|temperatura assoluta|K`, 'Una variabile costante.', 'Due stati dello stesso gas.', '—', R`Aria nei polmoni da 37 °C a … volume ∝ T`, 'Kelvin.'),
    ],
    questions: [
      q('teoria', 'liquidi', 'Un liquido bolle quando:', ['La pressione di vapore eguaglia la pressione esterna', 'Raggiunge 100 °C', 'La pressione di vapore è nulla', 'Evapora completamente'], 'Definizione di ebollizione.'),
      q('applicazione', 'liquidi', 'In alta montagna l’acqua bolle:', ['A temperatura inferiore a 100 °C', 'A temperatura superiore a 100 °C', 'A 100 °C', 'Non bolle'], 'Pressione esterna minore.'),
      q('teoria', 'fase', 'A pressione atmosferica la CO₂ solida (ghiaccio secco):', ['Sublima', 'Fonde', 'Resta solida a ogni T', 'Diventa liquida a 0 °C'], 'Punto triplo a 5,1 atm.'),
      n('applicazione', 'leggi', 'Volume (L) occupato da 0,5 mol di gas a 0 °C e 1 atm?', 11.2, 'L', '0,5·22,4.'),
      q('formule', 'leggi', 'Con R = 0,0821 il volume va espresso in:', ['Litri', 'm³', 'mL', 'cm³'], 'L·atm/(mol·K).'),
      q('teoria', 'fase', 'Il ghiaccio galleggia sull’acqua perché:', ['È meno denso dell’acqua liquida', 'È più denso', 'Contiene aria', 'Ha legami covalenti più deboli'], 'Struttura aperta dei legami a idrogeno.'),
      q('teoria', 'leggi', 'Aumentando la temperatura la distribuzione di Maxwell–Boltzmann:', ['Si sposta verso velocità maggiori e si allarga', 'Si restringe verso velocità minori', 'Non cambia', 'Diventa una sola velocità'], 'Energia cinetica media ∝ T.'),
      q('applicazione', 'liquidi', 'Il sudore raffredda meno in un ambiente molto umido perché:', ['L’evaporazione è ridotta', 'Il sudore è più caldo', 'Aumenta la conduzione', 'L’aria umida è più fredda'], 'Meno calore latente sottratto.'),
    ],
    exercises: [
      x('base', 'Moli di gas', (r) => {
        const V = r.pick([0.5, 1, 2.24, 5, 11.2]); const t = r.pick([0, 25, 37]); const p = 1
        const nn = p * V / (0.0821 * (t + 273.15))
        return {
          text: `Quante moli di O₂ ci sono in ${fmt(V)} L di gas a ${t} °C e 1 atm? (R = 0,0821 L·atm/(mol·K))`,
          ask: ['Le moli di gas', 'La massa', 'La pressione'],
          formula: [R`$n = pV/(RT)$`, R`$n = RT/(pV)$`, R`$n = pVRT$`],
          ans: { kind: 'num', v: nn, u: 'mol' }, steps: [`T = ${fmt(t + 273.15, 4)} K`, `n = 1·${fmt(V)}/(0,0821·${fmt(t + 273.15, 4)}) = ${fmt(nn)} mol`], hint: 'T in kelvin.',
          errs: t ? [[p * V / (0.0821 * t), 'Hai usato i gradi Celsius.']] : [],
        }
      }),
      x('intermedio', 'Aria che si scalda nei polmoni', (r) => {
        const V1 = r.pick([0.5, 1, 2]); const t1 = r.pick([0, 10, 20])
        const V2 = V1 * 310.15 / (t1 + 273.15)
        return {
          text: `Inspiri ${fmt(V1)} L d’aria a ${t1} °C che si scalda a 37 °C a pressione costante. Quale volume occupa?`,
          ask: ['Il volume finale', 'La pressione finale', 'Le moli'],
          formula: [R`$V_1/T_1 = V_2/T_2$ (Charles)`, R`$p_1V_1 = p_2V_2$`, R`$V_1T_1 = V_2T_2$`],
          ans: { kind: 'num', v: V2, u: 'L', tol: 0.005 }, steps: [`V₂ = ${fmt(V1)}·310,15/${fmt(t1 + 273.15, 4)} = ${fmt(V2, 4)} L`], hint: 'Kelvin!',
          errs: t1 ? [[V1 * 37 / t1, 'Hai usato i °C: il rapporto va fatto con i kelvin.']] : [],
        }
      }),
    ],
  }),

  T('c1-termo', 'Termodinamica chimica: entalpia, entropia, energia libera', [
    'Funzioni di stato', 'Entalpia: processi esotermici ed endotermici', 'Entropia', 'Energia libera di Gibbs', 'Processi esoergonici ed endoergonici', 'ΔG come criterio di spontaneità ed equilibrio nei sistemi aperti',
  ], {
    prereq: ['f5-secondo'],
    concepts: [
      c('H', 'Entalpia', 'must',
        R`$\Delta H$ = calore scambiato a pressione costante. $\Delta H < 0$: esotermica (cede calore); $\Delta H > 0$: endotermica (assorbe).`,
        'Combustione dei nutrienti, cambiamenti di stato.',
        'Fusione ed evaporazione sono endotermiche; condensazione e solidificazione esotermiche.',
        R`Legge di Hess: ΔH di una reazione è la somma dei ΔH dei passaggi (H è funzione di stato). Rompere legami richiede energia, formarli la libera.`,
        'Associare esotermico a “spontaneo” senza considerare l’entropia.'),
      c('G', 'Energia libera di Gibbs', 'must',
        R`$\Delta G = \Delta H - T\Delta S$. $\Delta G < 0$: spontaneo (esoergonico); $\Delta G > 0$: non spontaneo (endoergonico); $\Delta G = 0$: equilibrio.`,
        'Criterio di spontaneità a T e p costanti, valido per i sistemi biologici.',
        'ΔH < 0 e ΔS > 0 → sempre spontanea; ΔH > 0 e ΔS < 0 → mai; segni concordi → dipende da T.',
        R`$\Delta G° = -RT\ln K$. Le cellule accoppiano reazioni endoergoniche a reazioni esoergoniche (idrolisi dell’ATP, ΔG°' ≈ −30,5 kJ/mol). La spontaneità non dice nulla sulla velocità.`,
        'Usare ΔH in kJ e ΔS in J/K nella stessa formula senza convertire.'),
      c('S', 'Entropia', 'must',
        'Misura la dispersione dell’energia (disordine). Aumenta passando solido → liquido → gas, sciogliendo un soluto, aumentando il numero di moli gassose.',
        'Insieme a ΔH decide la spontaneità.',
        'Gas > liquido > solido; più particelle → più entropia.',
        'A temperature alte il termine TΔS pesa di più.',
        'Pensare che una reazione con ΔS < 0 non possa mai avvenire.'),
    ],
    formulas: [
      f('gibbs', 'Energia libera di Gibbs', R`\Delta G = \Delta H - T\,\Delta S`, R`\Delta G|energia libera|kJ/mol;\Delta H|entalpia|kJ/mol;T|temperatura|K;\Delta S|entropia|J/(mol·K)`, 'Spontaneità a T e p costanti.', 'ΔH, ΔS e T dati.', R`$T_{eq} = \Delta H/\Delta S$`, R`ΔH = −100 kJ, ΔS = −200 J/K, 298 K → ΔG = −40,4 kJ`, 'Converti ΔS in kJ/K!'),
      f('G0K', 'ΔG° e costante di equilibrio', R`\Delta G° = -RT\ln K`, R`R|8,314|J/(mol·K);K|costante di equilibrio|—`, 'Legare termodinamica ed equilibrio.', 'K > 1 ↔ ΔG° < 0.', R`$K = e^{-\Delta G°/RT}$`, R`K = 1 → ΔG° = 0`, 'ΔG° in J.'),
    ],
    questions: [
      q('teoria', 'G', 'Una reazione con ΔH < 0 e ΔS > 0 è:', ['Spontanea a ogni temperatura', 'Mai spontanea', 'Spontanea solo ad alta T', 'Spontanea solo a bassa T'], 'ΔG sempre negativo.'),
      q('teoria', 'G', 'Una reazione esoergonica ha:', ['ΔG < 0', 'ΔG > 0', 'ΔH < 0', 'ΔS < 0'], 'Libera energia libera.'),
      n('applicazione', 'G', 'ΔH = −50 kJ/mol, ΔS = −100 J/(mol·K), T = 300 K. ΔG (kJ/mol)?', -20, 'kJ/mol', '−50 − 300·(−0,1).'),
      q('teoria', 'H', 'L’evaporazione dell’acqua è un processo:', ['Endotermico', 'Esotermico', 'Senza scambio di calore', 'Esoergonico a ogni T'], 'Assorbe calore.'),
      q('teoria', 'S', 'In quale processo l’entropia del sistema diminuisce?', ['Congelamento dell’acqua', 'Evaporazione', 'Dissoluzione di NaCl', 'Sublimazione'], 'Liquido → solido.'),
      q('formule', 'G', 'All’equilibrio:', ['ΔG = 0', 'ΔG° = 0 sempre', 'ΔH = 0', 'K = 0'], 'Nessuna forza motrice netta.'),
      q('applicazione', 'G', 'Una reazione con ΔG° < 0 ha costante di equilibrio:', ['K > 1', 'K < 1', 'K = 1', 'K = 0'], R`$\Delta G° = -RT\ln K$.`),
      q('teoria', 'G', 'Un ΔG molto negativo indica che la reazione è:', ['Spontanea, ma non necessariamente veloce', 'Istantanea', 'Lenta', 'All’equilibrio'], 'Termodinamica ≠ cinetica.'),
    ],
    exercises: [
      x('base', 'Calcolare ΔG', (r) => {
        const H = r.pick([-120, -80, -40, 30, 60]); const S = r.pick([-150, -50, 50, 120, 200]); const Tk = r.pick([298, 310])
        const G = H - Tk * S / 1000
        return {
          text: `Per una reazione ΔH = ${H} kJ/mol e ΔS = ${S} J/(mol·K). Calcola ΔG a ${Tk} K (in kJ/mol).`,
          ask: ['ΔG della reazione', 'La costante di equilibrio', 'La velocità'],
          formula: [R`$\Delta G = \Delta H - T\Delta S$ (ΔS in kJ)`, R`$\Delta G = \Delta H + T\Delta S$`, R`$\Delta G = \Delta H - \Delta S/T$`],
          ans: { kind: 'num', v: G, u: 'kJ/mol' }, steps: [`ΔS = ${S} J/(mol·K) = ${fmt(S / 1000)} kJ/(mol·K)`, `ΔG = ${H} − ${Tk}·(${fmt(S / 1000)}) = ${fmt(G)} kJ/mol`, G < 0 ? 'ΔG < 0: spontanea.' : 'ΔG > 0: non spontanea.'], hint: 'Porta ΔS in kJ.',
          errs: [[H - Tk * S, 'Non hai convertito ΔS da J a kJ.'], [H + Tk * S / 1000, 'Segno sbagliato: ΔG = ΔH − TΔS.']],
        }
      }),
      x('intermedio', 'Temperatura di inversione', (r) => {
        const H = r.pick([20, 40, 60, 90]); const S = r.pick([80, 100, 150, 200])
        const Tinv = H * 1000 / S
        return {
          text: `Una reazione ha ΔH = +${H} kJ/mol e ΔS = +${S} J/(mol·K). Sopra quale temperatura diventa spontanea?`,
          ask: ['La temperatura alla quale ΔG = 0', 'ΔG a 298 K', 'K'],
          formula: [R`$T = \Delta H/\Delta S$`, R`$T = \Delta S/\Delta H$`, R`$T = \Delta H\cdot\Delta S$`],
          ans: { kind: 'num', v: Tinv, u: 'K' }, steps: ['ΔG = 0 → T = ΔH/ΔS', `T = ${H * 1000}/${S} = ${fmt(Tinv)} K`, 'Sopra questa T il termine TΔS prevale.'], hint: 'Stesse unità (J) per ΔH e ΔS.',
          errs: [[H / S, 'Non hai convertito ΔH in J.']],
        }
      }),
      x('esame', 'Segni di ΔH e ΔS', (r) => {
        const cases = [['ΔH < 0, ΔS > 0', 'Spontanea a qualsiasi temperatura'], ['ΔH > 0, ΔS < 0', 'Mai spontanea'], ['ΔH < 0, ΔS < 0', 'Spontanea solo a bassa temperatura'], ['ΔH > 0, ΔS > 0', 'Spontanea solo ad alta temperatura']] as const
        const [sig, ok] = r.pick(cases)
        const wrong = cases.map((x) => x[1]).filter((x) => x !== ok)
        return {
          text: `Una reazione ha ${sig}. Quando è spontanea?`,
          ask: ['Il segno di ΔG al variare di T', 'Il valore di ΔH', 'La velocità di reazione'],
          formula: [R`$\Delta G = \Delta H - T\Delta S$`, R`$\Delta G = \Delta H$`, R`$\Delta G = -T\Delta S$ soltanto`],
          ans: { kind: 'mcq', opts: [ok, wrong[0], wrong[1]] }, steps: [`Con ${sig}: ${ok.toLowerCase()}.`], hint: 'Ragiona sul segno di −TΔS a T alte e basse.',
        }
      }),
    ],
  }),
]
