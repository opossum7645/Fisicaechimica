import { T, c, f, q, n, x, fmt } from './dsl'
const R = String.raw

const AA = [
  ['glicina (Gly)', 2.34, 9.6, null, 'neutro'], ['alanina (Ala)', 2.34, 9.69, null, 'neutro'], ['serina (Ser)', 2.21, 9.15, null, 'neutro'],
  ['acido aspartico (Asp)', 1.88, 9.6, 3.65, 'acido'], ['acido glutammico (Glu)', 2.19, 9.67, 4.25, 'acido'],
  ['lisina (Lys)', 2.18, 8.95, 10.53, 'basico'], ['istidina (His)', 1.82, 9.17, 6.0, 'basico'], ['arginina (Arg)', 2.17, 9.04, 12.48, 'basico'],
] as const
const pI = (a: (typeof AA)[number]) => (a[4] === 'neutro' ? (a[1] + a[2]) / 2 : a[4] === 'acido' ? (a[1] + (a[3] as number)) / 2 : ((a[3] as number) + a[2]) / 2)

export const chim7 = [
  T('c7-amminoacidi', 'Amminoacidi: struttura, classificazione e punto isoelettrico', [
    'Struttura, nomenclatura e abbreviazioni', 'Classificazione in base alla catena laterale', 'Caratteristiche delle catene laterali', 'Stereochimica e proiezione di Fischer', 'Proprietà acido-base e punto isoelettrico', 'Amminoacidi essenziali e non essenziali',
  ], {
    prereq: ['c4-tamponi', 'c5-stereo'],
    concepts: [
      c('strutt', 'Struttura e classificazione', 'must',
        'α-amminoacido: un carbonio α legato a –NH₂, –COOH, H e una catena laterale R. I 20 proteici sono L (in Fischer –NH₂ a sinistra); la glicina (R = H) è achirale. Apolari: Gly, Ala, Val, Leu, Ile, Pro, Met, Phe, Trp. Polari neutri: Ser, Thr, Cys, Asn, Gln, Tyr. Acidi (carichi −): Asp, Glu. Basici (carichi +): Lys, Arg, His.',
        'Le catene laterali determinano struttura e funzione delle proteine.',
        'Acidi: Asp, Glu. Basici: Lys, Arg, His. Contengono zolfo: Cys, Met. Aromatici: Phe, Tyr, Trp.',
        'Essenziali (da introdurre con la dieta): Phe, Val, Thr, Trp, Met, Leu, Ile, Lys, His. Cys forma ponti disolfuro; Pro rompe le α-eliche; His (pKa ≈ 6) è un ottimo tampone e catalizzatore.',
        'Considerare la glicina chirale.'),
      c('acidobase', 'Proprietà acido-base e pI', 'must',
        R`In soluzione gli amminoacidi sono ioni dipolari (zwitterioni). α-COOH: pKa ≈ 2; α-NH₃⁺: pKa ≈ 9–10. Punto isoelettrico (pI): pH al quale la carica netta è zero. Neutri: $\text{pI} = \frac{\text{p}K_1 + \text{p}K_2}{2}$; acidi: media dei due pKa acidi; basici: media dei due pKa basici.`,
        'Elettroforesi, comportamento delle proteine a diversi pH.',
        'pH < pI → carica netta positiva; pH > pI → negativa.',
        'A pH 7,4: Asp e Glu sono carichi negativamente, Lys e Arg positivamente, His prevalentemente neutra.',
        'Fare la media di tutti e tre i pKa per gli amminoacidi con catena ionizzabile.'),
    ],
    formulas: [
      f('pI', 'Punto isoelettrico', R`\text{pI} = \frac{\text{p}K_a + \text{p}K_b}{2}`, R`\text{p}K_a, \text{p}K_b|i due pKa che “circondano” la forma neutra|—`, 'Carica netta nulla.', 'pKa dei gruppi ionizzabili dati.', R`Acidi: $(\text{p}K_1 + \text{p}K_R)/2$; basici: $(\text{p}K_R + \text{p}K_2)/2$`, R`Gly: (2,34 + 9,60)/2 = 5,97`, 'Per R ionizzabile scegli i due pKa giusti.'),
    ],
    questions: [
      q('teoria', 'strutt', 'Quale amminoacido non è chirale?', ['Glicina', 'Alanina', 'Serina', 'Cisteina'], 'R = H.'),
      q('teoria', 'strutt', 'Quali amminoacidi hanno catena laterale acida?', ['Aspartato e glutammato', 'Lisina e arginina', 'Serina e treonina', 'Fenilalanina e tirosina'], 'Gruppo –COOH nella catena.'),
      q('teoria', 'acidobase', 'A un pH inferiore al pI un amminoacido ha carica netta:', ['Positiva', 'Negativa', 'Nulla', 'Dipende dalla temperatura'], 'Prevalgono le forme protonate.'),
      n('applicazione', 'acidobase', 'pI dell’alanina (pK₁ = 2,34; pK₂ = 9,69)?', 6.02, '', '(2,34 + 9,69)/2.', 0.005),
      q('teoria', 'strutt', 'Quale amminoacido contiene un gruppo tiolico?', ['Cisteina', 'Metionina', 'Serina', 'Treonina'], '–SH.'),
      q('teoria', 'strutt', 'Gli amminoacidi proteici hanno configurazione:', ['L', 'D', 'Racemica', 'Meso'], 'Fischer: NH₂ a sinistra.'),
      q('teoria', 'strutt', 'Quale è un amminoacido essenziale?', ['Lisina', 'Alanina', 'Glutammato', 'Serina'], 'Va assunto con la dieta.'),
      q('applicazione', 'acidobase', 'A pH 7,4 la lisina ha carica netta:', ['Positiva', 'Negativa', 'Nulla', 'Due cariche negative'], 'pI ≈ 9,7.'),
    ],
    exercises: [
      x('base', 'Punto isoelettrico', (r) => {
        const a = r.pick(AA)
        const v = pI(a)
        return {
          text: `Calcola il pI di ${a[0]}: pK(α-COOH) = ${fmt(a[1])}, pK(α-NH₃⁺) = ${fmt(a[2])}${a[3] ? `, pK(catena R) = ${fmt(a[3] as number)}` : ''}.`,
          ask: ['Il pH a cui la carica netta è zero', 'La carica a pH 7', 'La massa molare'],
          formula: a[4] === 'neutro' ? [R`$\text{pI} = (\text{p}K_1 + \text{p}K_2)/2$`, R`$\text{pI} = \text{p}K_1 + \text{p}K_2$`, R`$\text{pI} = 7$`] : a[4] === 'acido' ? [R`$\text{pI} = (\text{p}K_1 + \text{p}K_R)/2$`, R`$\text{pI} = (\text{p}K_1 + \text{p}K_2 + \text{p}K_R)/3$`, R`$\text{pI} = (\text{p}K_R + \text{p}K_2)/2$`] : [R`$\text{pI} = (\text{p}K_R + \text{p}K_2)/2$`, R`$\text{pI} = (\text{p}K_1 + \text{p}K_2 + \text{p}K_R)/3$`, R`$\text{pI} = (\text{p}K_1 + \text{p}K_R)/2$`],
          ans: { kind: 'num', v, u: '', tol: 0.005 }, steps: [a[4] === 'neutro' ? 'Senza catena ionizzabile: media dei due pKa.' : a[4] === 'acido' ? 'Amminoacido acido: media dei due pKa dei gruppi carbossilici.' : 'Amminoacido basico: media dei due pKa dei gruppi basici.', `pI = ${fmt(v)}`], hint: 'Scegli i due pKa che delimitano la forma con carica zero.',
          errs: a[3] ? [[(a[1] + a[2] + (a[3] as number)) / 3, 'Non si fa la media dei tre pKa.'], [(a[1] + a[2]) / 2, 'Hai ignorato la catena laterale ionizzabile.']] : [],
        }
      }),
      x('intermedio', 'Carica netta a un dato pH', (r) => {
        const a = r.pick(AA); const ph = r.pick([1, 3, 7.4, 11]); const v = pI(a)
        const ok = Math.abs(ph - v) < 0.3 ? 'Circa zero' : ph < v ? 'Positiva' : 'Negativa'
        return {
          text: `${a[0]} ha pI ≈ ${fmt(v)}. Che carica netta ha a pH ${fmt(ph)}?`,
          ask: ['La carica netta', 'Il pKa della catena', 'La solubilità'],
          formula: ['pH < pI → positiva; pH > pI → negativa', 'pH < pI → negativa', 'Sempre neutra (zwitterione)'],
          ans: { kind: 'mcq', opts: [ok, ...['Positiva', 'Negativa', 'Circa zero'].filter((o) => o !== ok)] }, steps: [`pH ${fmt(ph)} ${ph < v ? '<' : '>'} pI ${fmt(v)} → ${ok.toLowerCase()}.`], hint: 'Più acido del pI → più protoni legati.',
        }
      }),
      x('esame', 'Classificare la catena laterale', (r) => {
        const L = [['leucina', 'Apolare (idrofobica)'], ['valina', 'Apolare (idrofobica)'], ['serina', 'Polare non carica'], ['glutammina', 'Polare non carica'], ['glutammato', 'Carica negativamente (acida)'], ['arginina', 'Carica positivamente (basica)'], ['fenilalanina', 'Apolare (idrofobica)'], ['aspartato', 'Carica negativamente (acida)']] as const
        const [aa, ok] = r.pick(L)
        const all = ['Apolare (idrofobica)', 'Polare non carica', 'Carica negativamente (acida)', 'Carica positivamente (basica)']
        const w = all.filter((x) => x !== ok)
        return {
          text: `A pH fisiologico la catena laterale della ${aa} è:`,
          ask: ['Il tipo di catena laterale', 'Il pI esatto', 'La configurazione'],
          formula: ['Ricorda i gruppi: alchilici/aromatici, –OH/ammide, –COO⁻, –NH₃⁺/guanidinio', 'Tutte le catene sono polari', 'Dipende solo dalla massa'],
          ans: { kind: 'mcq', opts: [ok, w[0], w[2]] }, steps: [`${aa}: ${ok.toLowerCase()}.`], hint: 'Acidi: Asp, Glu. Basici: Lys, Arg, His.',
        }
      }),
    ],
  }),

  T('c7-proteine', 'Legame peptidico e livelli strutturali delle proteine', [
    'Formazione del legame peptidico', 'Caratteristiche del legame peptidico', 'Struttura primaria', 'Struttura secondaria', 'Struttura terziaria', 'Struttura quaternaria', 'Interazioni deboli e ponti disolfuro',
  ], {
    prereq: ['c7-amminoacidi', 'c6-acidi'],
    concepts: [
      c('pept', 'Il legame peptidico', 'must',
        'Ammide tra il –COOH di un amminoacido e l’–NH₂ del successivo, con eliminazione di acqua. Nella cellula si forma per attacco del gruppo amminico su un amminoacido “attivato” come estere (aminoacil-tRNA). Ha parziale carattere di doppio legame (risonanza): è planare, rigido, quasi sempre in configurazione trans; la rotazione è possibile solo attorno ai legami del Cα (angoli φ e ψ).',
        'La rigidità del legame peptidico vincola le strutture secondarie.',
        'n amminoacidi → n − 1 legami peptidici. La catena si scrive dall’N-terminale al C-terminale.',
        'L’idrolisi è termodinamicamente favorita ma lentissima senza enzimi (proteasi) grazie alla stabilità dell’ammide.',
        'Pensare che attorno al legame peptidico C–N ci sia libera rotazione.'),
      c('livelli', 'Livelli di struttura', 'must',
        'Primaria: sequenza degli amminoacidi (legami peptidici). Secondaria: ripiegamenti locali dello scheletro (α-elica, foglietto β) stabilizzati da legami a idrogeno tra C=O e N–H dello scheletro. Terziaria: forma 3D della catena, data da interazioni tra catene laterali (idrofobiche, legami H, ioniche, van der Waals) e ponti disolfuro. Quaternaria: associazione di più subunità (emoglobina: 2α + 2β).',
        'Domanda d’esame molto frequente: quale legame per quale livello.',
        'Secondaria = H dello scheletro; terziaria = catene laterali (+ S–S).',
        'La denaturazione (calore, pH, solventi, urea) distrugge secondaria, terziaria e quaternaria ma non la primaria. L’informazione per il ripiegamento è nella sequenza.',
        'Attribuire la struttura secondaria alle catene laterali.'),
    ],
    questions: [
      n('applicazione', 'pept', 'Quanti legami peptidici ci sono in un pentapeptide lineare?', 4, '', 'n − 1.', 0.001),
      q('teoria', 'pept', 'Il legame peptidico è planare perché:', ['Ha parziale carattere di doppio legame per risonanza', 'È un legame ionico', 'Contiene zolfo', 'È un estere'], 'Delocalizzazione C=O / N.'),
      q('teoria', 'livelli', 'La struttura secondaria è stabilizzata da:', ['Legami a idrogeno tra gruppi dello scheletro', 'Ponti disolfuro', 'Interazioni tra catene laterali', 'Legami peptidici'], 'α-elica e foglietto β.'),
      q('teoria', 'livelli', 'La denaturazione di una proteina NON altera:', ['La struttura primaria', 'La struttura secondaria', 'La struttura terziaria', 'La struttura quaternaria'], 'I legami peptidici restano.'),
      q('teoria', 'livelli', 'L’emoglobina ha struttura quaternaria perché:', ['È formata da più subunità', 'Contiene ferro', 'Ha α-eliche', 'Ha ponti disolfuro'], '2α + 2β.'),
      q('teoria', 'livelli', 'I ponti disolfuro si formano tra residui di:', ['Cisteina', 'Metionina', 'Serina', 'Tirosina'], 'Ossidazione di due –SH.'),
      q('teoria', 'livelli', 'Quale amminoacido tende a interrompere le α-eliche?', ['Prolina', 'Alanina', 'Leucina', 'Glutammato'], 'Anello rigido, nessun N–H.'),
      q('teoria', 'pept', 'Nella cellula il legame peptidico si forma per attacco del gruppo amminico su:', ['Un amminoacido esterificato al tRNA', 'Un amminoacido libero', 'Un tioestere del CoA', 'Un’anidride fosforica dell’ATP direttamente'], 'Aminoacil-tRNA.'),
    ],
    exercises: [
      x('base', 'Legami peptidici', (r) => {
        const k = r.int(3, 30)
        return {
          text: `Un peptide lineare è formato da ${k} amminoacidi. Quanti legami peptidici contiene e quante molecole d’acqua si sono liberate nella sua sintesi? (rispondi con un unico numero)`,
          ask: ['Il numero di legami peptidici', 'La massa molare', 'Il numero di amminoacidi'],
          formula: ['n amminoacidi → n − 1 legami (e n − 1 H₂O)', 'n amminoacidi → n legami', 'n amminoacidi → 2n legami'],
          ans: { kind: 'num', v: k - 1, u: '', tol: 0.001 }, steps: [`${k} − 1 = ${k - 1}`], hint: 'Pensa a una catena: tra n anelli ci sono n − 1 giunzioni.',
          errs: [[k, 'Le giunzioni sono una in meno degli elementi.']],
        }
      }),
      x('intermedio', 'Quale livello strutturale?', (r) => {
        const L = [['legami H tra C=O e N–H dello scheletro in un’α-elica', 'Secondaria'], ['sequenza degli amminoacidi', 'Primaria'], ['ponte disolfuro tra due cisteine lontane nella sequenza', 'Terziaria'], ['associazione di 4 catene nell’emoglobina', 'Quaternaria'], ['interazioni idrofobiche che nascondono Leu e Phe all’interno', 'Terziaria'], ['foglietto β antiparallelo', 'Secondaria']] as const
        const [d, ok] = r.pick(L)
        const all = ['Primaria', 'Secondaria', 'Terziaria', 'Quaternaria']
        return {
          text: `A quale livello di struttura appartiene: ${d}?`,
          ask: ['Il livello strutturale', 'Il tipo di amminoacido', 'La funzione'],
          formula: ['Primaria = sequenza; secondaria = H dello scheletro; terziaria = catene laterali/S–S; quaternaria = subunità', 'Tutto ciò che ha legami H è terziario', 'I ponti disolfuro sono primari'],
          ans: { kind: 'mcq', opts: [ok, ...all.filter((a) => a !== ok).slice(0, 2)] }, steps: [`${d}: struttura ${ok.toLowerCase()}.`], hint: 'Chi partecipa all’interazione: scheletro o catene laterali?',
        }
      }),
    ],
  }),

  T('c7-carboidrati', 'Carboidrati: monosaccaridi, legame glicosidico e polisaccaridi', [
    'Struttura, nomenclatura e stereochimica', 'Isomeri, epimeri, anomeri e tautomeri', 'Ciclizzazione e mutarotazione', 'Ossidazione, riduzione, reazione di Maillard e prodotti di Amadori', 'Legame glicosidico e disaccaridi', 'Oligosaccaridi e amminozuccheri', 'Amido, cellulosa, glicogeno e glicosamminoglicani',
  ], {
    prereq: ['c5-stereo', 'c6-carbonili'],
    concepts: [
      c('mono', 'Monosaccaridi', 'must',
        'Poliidrossialdeidi (aldosi) o poliidrossichetoni (chetosi), formula (CH₂O)ₙ. Per numero di C: triosi, pentosi (ribosio), esosi (glucosio, galattosio = aldosi; fruttosio = chetoso). Serie D/L dall’OH del penultimo carbonio in Fischer; in natura prevalgono i D.',
        'Il glucosio è il principale combustibile cellulare.',
        R`Un aldoesoso ha 4 stereocentri → $2^4 = 16$ stereoisomeri (8 D e 8 L).`,
        'Tautomeri: glucosio e fruttosio si interconvertono via enediolo (aldoso ⇌ chetoso). Epimeri: glucosio/mannosio (C2), glucosio/galattosio (C4).',
        'Pensare che glucosio e fruttosio siano stereoisomeri (sono isomeri di struttura).'),
      c('ciclo', 'Ciclizzazione, anomeri, mutarotazione', 'must',
        'In acqua gli esosi ciclizzano formando emiacetali/emichetali: piranosi (anello a 6) o furanosi (a 5). Il carbonio carbonilico diventa un nuovo stereocentro (anomerico): α se l’OH anomerico è opposto al CH₂OH (sotto nella proiezione di Haworth per i D), β se dallo stesso lato. Mutarotazione: interconversione α ⇌ β attraverso la forma aperta, con variazione del potere rotatorio fino all’equilibrio (glucosio ≈ 36% α, 64% β).',
        'Il tipo di anomero decide il legame glicosidico (amido vs cellulosa).',
        'α e β sono anomeri: diastereoisomeri che differiscono solo al C anomerico.',
        'Zuccheri riducenti: hanno un C anomerico libero (emiacetale) e si ossidano (Fehling, Tollens). Riduzione → polioli (glucosio → sorbitolo). Reazione di Maillard: il carbonile dello zucchero si lega a gruppi amminici delle proteine → base di Schiff → prodotto di Amadori (es. emoglobina glicata HbA1c) → AGE.',
        'Confondere anomeri ed epimeri.'),
      c('glicos', 'Legame glicosidico e polisaccaridi', 'must',
        'Legame O-glicosidico: acetale tra il C anomerico di uno zucchero e un OH di un altro. Maltosio: Glc α(1→4) Glc (riducente). Lattosio: Gal β(1→4) Glc (riducente). Saccarosio: Glc α(1→2)β Fru (NON riducente: entrambi i C anomerici impegnati). Amido: amilosio α(1→4) lineare, amilopectina α(1→4) + ramificazioni α(1→6). Glicogeno: come l’amilopectina ma più ramificato. Cellulosa: β(1→4), fibre lineari, non digeribile dall’uomo.',
        'Digestione, intolleranza al lattosio, fibre alimentari.',
        'α(1→4) digeribile; β(1→4) della cellulosa no (manca l’enzima).',
        'Amminozuccheri: glucosamina, N-acetilglucosamina. Eteropolisaccaridi: glicosamminoglicani (acido ialuronico, condroitin solfato, eparina), molto carichi negativamente e idratati.',
        'Dire che il saccarosio è riducente.'),
    ],
    questions: [
      q('teoria', 'mono', 'Il fruttosio è:', ['Un chetoesoso', 'Un aldoesoso', 'Un aldopentoso', 'Un disaccaride'], 'C=O in C2.'),
      q('teoria', 'ciclo', 'α-D-glucosio e β-D-glucosio sono:', ['Anomeri', 'Enantiomeri', 'Epimeri in C4', 'Isomeri di struttura'], 'Differiscono al C anomerico.'),
      q('teoria', 'glicos', 'Quale disaccaride NON è riducente?', ['Saccarosio', 'Maltosio', 'Lattosio', 'Cellobiosio'], 'Legame tra i due C anomerici.'),
      q('teoria', 'glicos', 'La cellulosa è formata da glucosio unito con legami:', ['β(1→4)', 'α(1→4)', 'α(1→6)', 'α(1→4) e α(1→6)'], 'Non digeribile dall’uomo.'),
      q('teoria', 'ciclo', 'La mutarotazione è:', ['L’interconversione tra anomeri α e β attraverso la forma aperta', 'La rotazione attorno al legame glicosidico', 'La conversione D → L', 'L’idrolisi del saccarosio'], 'Cambia il potere rotatorio.'),
      q('teoria', 'glicos', 'Il glicogeno rispetto all’amilopectina è:', ['Più ramificato', 'Lineare', 'Formato da legami β', 'Formato da fruttosio'], 'Ramificazioni α(1→6) più frequenti.'),
      n('applicazione', 'mono', 'Quanti stereoisomeri ha un aldoesoso (4 stereocentri)?', 16, '', '2⁴.', 0.001),
      q('teoria', 'ciclo', 'L’emoglobina glicata (HbA1c) è un prodotto di:', ['Reazione di Maillard (Amadori)', 'Esterificazione', 'Fosforilazione enzimatica', 'Ossidazione del ferro'], 'Glicazione non enzimatica.'),
    ],
    exercises: [
      x('base', 'Riconoscere il disaccaride', (r) => {
        const L = [['Glc α(1→4) Glc', 'Maltosio'], ['Gal β(1→4) Glc', 'Lattosio'], ['Glc α(1→2)β Fru', 'Saccarosio'], ['Glc β(1→4) Glc', 'Cellobiosio']] as const
        const [b, ok] = r.pick(L)
        const all = ['Maltosio', 'Lattosio', 'Saccarosio', 'Cellobiosio']
        return {
          text: `Quale disaccaride ha la struttura ${b}?`,
          ask: ['Il nome del disaccaride', 'Se è riducente', 'La massa'],
          formula: ['Riconosci i monomeri e il tipo di legame glicosidico', 'Conta solo i carboni', 'Guarda solo il primo zucchero'],
          ans: { kind: 'mcq', opts: [ok, ...all.filter((a) => a !== ok).slice(0, 2)] }, steps: [`${b} = ${ok}.`], hint: 'Gal + Glc = lattosio; Glc + Fru = saccarosio.',
        }
      }),
      x('intermedio', 'Zucchero riducente?', (r) => {
        const L = [['glucosio', true], ['fruttosio', true], ['maltosio', true], ['lattosio', true], ['saccarosio', false], ['trealosio (Glc α1↔1α Glc)', false]] as const
        const [s, red] = r.pick(L)
        return {
          text: `Il ${s} è uno zucchero riducente?`,
          ask: ['Se ha un C anomerico libero', 'Se è un monosaccaride', 'Se è dolce'],
          formula: ['Riducente se ha un C anomerico libero (emiacetale/emichetale)', 'Tutti i disaccaridi sono non riducenti', 'Solo gli aldosi sono riducenti'],
          ans: { kind: 'mcq', opts: red ? ['Sì, ha un carbonio anomerico libero', 'No, i C anomerici sono impegnati', 'Solo in ambiente acido'] : ['No, i C anomerici sono impegnati', 'Sì, ha un carbonio anomerico libero', 'Solo in ambiente acido'] }, steps: [`${s}: ${red ? 'riducente' : 'non riducente'}.`], hint: 'Il fruttosio, pur chetoso, è riducente in ambiente basico (tautomeria).',
        }
      }),
      x('esame', 'Stereoisomeri dei monosaccaridi', (r) => {
        const L = [['aldotrioso (gliceraldeide)', 1], ['aldotetroso', 2], ['aldopentoso', 3], ['aldoesoso', 4], ['chetoesoso', 3], ['chetopentoso', 2]] as const
        const [s, k] = r.pick(L)
        return {
          text: `Quanti stereoisomeri ha un ${s} in forma aperta?`,
          ask: ['Il numero di stereoisomeri', 'Il numero di carboni', 'Il numero di anomeri'],
          formula: [R`$2^n$ con n = stereocentri`, R`$2n$`, R`numero di carboni`],
          ans: { kind: 'num', v: 2 ** k, u: '', tol: 0.001 }, steps: [`Stereocentri = ${k} (esclusi C carbonilico e CH₂OH terminale)`, `2^${k} = ${2 ** k}`], hint: 'Nei chetosi il C2 è carbonilico: un centro in meno.',
          errs: [[2 * k, 'Hai calcolato 2n invece di 2ⁿ.']],
        }
      }),
    ],
  }),

  T('c7-lipidi', 'Lipidi: acidi grassi, trigliceridi, lipidi complessi e colesterolo', [
    'Acidi grassi saturi e insaturi: struttura, nomenclatura, proprietà', 'Reazioni degli acidi grassi', 'Trigliceridi: oli e grassi', 'Glicerofosfolipidi, sfingolipidi e glicolipidi', 'Colesterolo', 'Derivati del colesterolo: ormoni steroidei, acidi biliari, vitamina D',
  ], {
    prereq: ['c6-acidi', 'c1-interazioni'],
    concepts: [
      c('ag', 'Acidi grassi', 'must',
        'Acidi carbossilici a lunga catena (di solito pari, 12–24 C). Saturi: nessun doppio legame (palmitico 16:0, stearico 18:0). Insaturi: uno o più doppi legami, in natura cis, che creano “gomiti” (oleico 18:1 Δ9; linoleico 18:2 ω-6; α-linolenico 18:3 ω-3, essenziali; arachidonico 20:4).',
        'Fluidità delle membrane, dieta, mediatori lipidici.',
        'Punto di fusione: aumenta con la lunghezza della catena, diminuisce con il numero di doppi legami cis.',
        'Notazione: numero di C : doppi legami (Δ posizione dal carbossile; ω dall’estremità metilica). I grassi trans (da idrogenazione parziale) hanno catene più lineari e sono aterogeni. Reazioni: esterificazione, idrogenazione, saponificazione, perossidazione dei polinsaturi.',
        'Pensare che i doppi legami alzino il punto di fusione.'),
      c('trig', 'Trigliceridi e lipidi complessi', 'must',
        'Trigliceridi (triacilgliceroli): glicerolo esterificato con 3 acidi grassi; riserva energetica, apolari. Oli: liquidi, ricchi di insaturi; grassi: solidi, ricchi di saturi. Glicerofosfolipidi: glicerolo + 2 acidi grassi + fosfato + gruppo polare (colina, etanolammina, serina, inositolo). Sfingolipidi: basati sulla sfingosina (ceramide; sfingomielina). Glicolipidi: con zuccheri (cerebrosidi, gangliosidi).',
        'I lipidi anfipatici formano le membrane biologiche.',
        'Fosfolipidi e sfingolipidi sono anfipatici → doppio strato; i trigliceridi no → goccioline lipidiche.',
        'La saponificazione di 1 mol di trigliceride consuma 3 mol di NaOH/KOH e libera 1 mol di glicerolo.',
        'Dire che i trigliceridi formano il doppio strato delle membrane.'),
      c('chol', 'Colesterolo e derivati', 'must',
        'Steroide (4 anelli fusi, 27 C) con un –OH in C3: anfipatico debole. Nelle membrane modula la fluidità. Precursore di ormoni steroidei (cortisolo, aldosterone, testosterone, estradiolo, progesterone), acidi biliari (emulsionano i grassi) e vitamina D (dal 7-deidrocolesterolo per azione degli UV sulla pelle).',
        'Metabolismo, endocrinologia, aterosclerosi.',
        'Colesterolo → ormoni steroidei, sali biliari, vitamina D.',
        'Viene trasportato nel sangue dalle lipoproteine (LDL, HDL), spesso esterificato.',
        'Considerare il colesterolo un trigliceride.'),
    ],
    questions: [
      q('teoria', 'ag', 'Quale acido grasso ha il punto di fusione più basso?', ['Linoleico (18:2)', 'Stearico (18:0)', 'Palmitico (16:0)', 'Oleico (18:1)'], 'Più doppi legami cis.'),
      q('teoria', 'trig', 'Un trigliceride è un:', ['Triestere del glicerolo con acidi grassi', 'Fosfolipide', 'Steroide', 'Sfingolipide'], 'Riserva energetica.'),
      n('applicazione', 'trig', 'Moli di KOH necessarie per saponificare completamente 2 mol di trigliceride?', 6, 'mol', '3 legami estere per molecola.', 0.001),
      q('teoria', 'chol', 'La vitamina D si forma:', ['Dal 7-deidrocolesterolo per azione dei raggi UV', 'Dagli acidi grassi ω-3', 'Dal glucosio', 'Dalle proteine'], 'Nella pelle.'),
      q('teoria', 'trig', 'La sfingomielina è:', ['Uno sfingolipide con fosfocolina', 'Un trigliceride', 'Uno steroide', 'Un glicerofosfolipide senza fosfato'], 'Ceramide + fosfocolina.'),
      q('teoria', 'ag', 'Gli acidi grassi essenziali sono:', ['Linoleico e α-linolenico', 'Palmitico e stearico', 'Oleico e palmitoleico', 'Acetico e butirrico'], 'ω-6 e ω-3.'),
      q('teoria', 'trig', 'Le membrane biologiche sono formate principalmente da:', ['Fosfolipidi in doppio strato', 'Trigliceridi', 'Colesterolo puro', 'Acidi grassi liberi'], 'Anfipatici.'),
      q('teoria', 'chol', 'Quale NON deriva dal colesterolo?', ['Prostaglandine', 'Cortisolo', 'Acidi biliari', 'Testosterone'], 'Derivano dall’acido arachidonico.'),
    ],
    exercises: [
      x('base', 'Ordine dei punti di fusione', (r) => {
        const L = [['stearico (18:0)', 'oleico (18:1)', 'linoleico (18:2)'], ['palmitico (16:0)', 'palmitoleico (16:1)', 'linoleico (18:2)'], ['arachico (20:0)', 'stearico (18:0)', 'palmitico (16:0)']] as const
        const [hi, mid, lo] = r.pick(L)
        return {
          text: `Quale di questi acidi grassi ha il punto di fusione più alto: ${[lo, hi, mid].join(', ')}?`,
          ask: ['L’acido grasso con il punto di fusione più alto', 'Il più insaturo', 'Il più corto'],
          formula: ['Più lungo e più saturo → fonde a T più alta', 'Più doppi legami → fonde a T più alta', 'Più corto → fonde a T più alta'],
          ans: { kind: 'mcq', opts: [hi, mid, lo] }, steps: [`${hi}: catena più lunga e/o meno doppi legami → impaccamento migliore.`], hint: 'I doppi legami cis impediscono l’impaccamento.',
        }
      }),
      x('intermedio', 'Saponificazione', (r) => {
        const m = r.pick([88.5, 177, 442.5, 885]); const M = 885
        const nKOH = 3 * m / M
        return {
          text: `Quante moli di KOH servono per saponificare ${fmt(m)} g di trioleina (M = 885 g/mol)?`,
          ask: ['Le moli di KOH', 'Le moli di glicerolo', 'I grammi di sapone'],
          formula: [R`$n_{KOH} = 3\cdot m/M$`, R`$n_{KOH} = m/M$`, R`$n_{KOH} = m\cdot M/3$`],
          ans: { kind: 'num', v: nKOH, u: 'mol' }, steps: [`n trigliceride = ${fmt(m)}/885 = ${fmt(m / M)} mol`, `3 esteri per molecola → n KOH = ${fmt(nKOH)} mol`], hint: 'Quanti legami estere ha un trigliceride?',
          errs: [[m / M, 'Ogni trigliceride ha 3 legami estere: servono 3 KOH.']],
        }
      }),
      x('esame', 'Classificare il lipide', (r) => {
        const L = [['fosfatidilcolina (lecitina)', 'Glicerofosfolipide'], ['sfingomielina', 'Sfingolipide'], ['tristearina', 'Trigliceride'], ['cortisolo', 'Steroide'], ['ganglioside GM1', 'Glicolipide (sfingolipide con zuccheri)'], ['colesterolo', 'Steroide']] as const
        const [l, ok] = r.pick(L)
        const all = ['Glicerofosfolipide', 'Sfingolipide', 'Trigliceride', 'Steroide', 'Glicolipide (sfingolipide con zuccheri)']
        const w = all.filter((a) => a !== ok)
        return {
          text: `La ${l} appartiene a quale classe di lipidi?`,
          ask: ['La classe del lipide', 'La sua funzione ormonale', 'Il punto di fusione'],
          formula: ['Guarda lo scheletro: glicerolo, sfingosina o 4 anelli fusi', 'Tutti i lipidi sono trigliceridi', 'Dipende solo dagli acidi grassi'],
          ans: { kind: 'mcq', opts: [ok, w[0], w[2]] }, steps: [`${l}: ${ok.toLowerCase()}.`], hint: 'Glicerolo + fosfato → glicerofosfolipide; sfingosina → sfingolipide.',
        }
      }),
    ],
  }),

  T('c7-nucleotidi', 'Nucleotidi, coenzimi e acidi nucleici', [
    'Basi azotate, nucleosidi e nucleotidi', 'Importanza biologica dell’ATP', 'Dinucleotidi redox: NAD⁺/NADH e FAD/FADH₂', 'Legame fosfodiestere', 'Struttura di DNA e RNA',
  ], {
    prereq: ['c5-alcheni-aromatici', 'c7-carboidrati'],
    concepts: [
      c('nucl', 'Basi, nucleosidi, nucleotidi', 'must',
        'Basi puriniche (doppio anello): adenina, guanina. Pirimidiniche (anello singolo): citosina, timina (DNA), uracile (RNA). Nucleoside = base + pentoso (ribosio o 2′-deossiribosio) con legame β-N-glicosidico al C1′. Nucleotide = nucleoside + uno o più fosfati (di solito in 5′).',
        'Unità degli acidi nucleici e trasportatori di energia.',
        'Base + zucchero = nucleoside; + fosfato = nucleotide.',
        'Nomi: adenosina, guanosina, citidina, uridina, timidina; ATP = adenosina 5′-trifosfato. Il deossiribosio manca dell’OH in 2′.',
        'Confondere nucleoside e nucleotide.'),
      c('atp', 'ATP e coenzimi redox', 'must',
        R`ATP: due legami fosfoanidridici ad alta energia; idrolisi ATP → ADP + Pᵢ, $\Delta G°' \approx -30{,}5$ kJ/mol. Accoppia reazioni endoergoniche. NAD⁺/NADH: dinucleotide che accetta 2 e⁻ + 1 H⁺ (ione idruro) sull’anello della nicotinammide (catabolismo). NADPH: biosintesi riduttive. FAD/FADH₂: accetta 2 e⁻ + 2 H⁺ sull’anello della riboflavina.`,
        'Bioenergetica: chi trasporta energia ed elettroni.',
        'NAD⁺ = forma ossidata; NADH = ridotta (trasporta elettroni alla catena respiratoria).',
        'L’energia dell’ATP deriva da repulsione tra cariche, stabilizzazione per risonanza e solvatazione dei prodotti, non da un “legame” speciale.',
        'Dire che NADH è la forma ossidata.'),
      c('dna', 'Acidi nucleici', 'must',
        'Legame fosfodiestere: unisce il 3′-OH di un nucleotide al 5′-fosfato del successivo; la catena ha polarità 5′ → 3′. DNA: doppia elica destrorsa, filamenti antiparalleli, basi all’interno appaiate A=T (2 legami H) e G≡C (3 legami H), scheletro zucchero-fosfato carico negativamente all’esterno. RNA: in genere a singolo filamento, ribosio (2′-OH) e uracile.',
        'Replicazione, trascrizione, mutazioni.',
        R`Regola di Chargaff (DNA a doppio filamento): A = T, G = C, quindi A + G = C + T (purine = pirimidine).`,
        'Più G–C → doppia elica più stabile (temperatura di fusione maggiore). Il 2′-OH rende l’RNA più facilmente idrolizzabile (soprattutto in ambiente basico).',
        'Dire che nel DNA A si appaia con U.'),
    ],
    questions: [
      q('teoria', 'nucl', 'Le basi puriniche sono:', ['Adenina e guanina', 'Citosina e timina', 'Uracile e citosina', 'Timina e adenina'], 'Doppio anello.'),
      q('teoria', 'nucl', 'Un nucleoside è formato da:', ['Base azotata + pentoso', 'Base + pentoso + fosfato', 'Due basi', 'Pentoso + fosfato'], 'Senza fosfato.'),
      q('teoria', 'dna', 'Il legame fosfodiestere unisce:', ['Il 3′-OH di un nucleotide al 5′-fosfato del successivo', 'Due basi complementari', 'La base al ribosio', 'Due fosfati dell’ATP'], 'Scheletro covalente.'),
      n('applicazione', 'dna', 'In un DNA a doppio filamento l’adenina è il 30%. Percentuale di guanina?', 20, '%', 'A = T = 30%; G = C = 20%.', 0.001),
      q('teoria', 'atp', 'La forma ridotta del coenzima è:', ['NADH', 'NAD⁺', 'FAD', 'NADP⁺'], 'Ha acquistato l’idruro.'),
      q('teoria', 'dna', 'Le coppie G–C sono più stabili delle A–T perché:', ['Formano 3 legami a idrogeno invece di 2', 'Sono puriniche entrambe', 'Sono legate covalentemente', 'Hanno più fosfati'], 'Maggiore Tm.'),
      q('teoria', 'dna', 'Rispetto al DNA, l’RNA contiene:', ['Ribosio e uracile', 'Deossiribosio e timina', 'Ribosio e timina', 'Deossiribosio e uracile'], '2′-OH e U.'),
      q('teoria', 'atp', 'L’idrolisi dell’ATP ad ADP + Pᵢ ha ΔG°′ circa:', ['−30,5 kJ/mol', '+30,5 kJ/mol', '−3 kJ/mol', '−300 kJ/mol'], 'Valore standard biochimico.'),
    ],
    exercises: [
      x('base', 'Regola di Chargaff', (r) => {
        const [b, p] = r.pick([['adenina', 15], ['adenina', 22], ['timina', 28], ['citosina', 18], ['guanina', 31], ['adenina', 35]] as const)
        const comp = { adenina: 'timina', timina: 'adenina', citosina: 'guanina', guanina: 'citosina' } as Record<string, string>
        const other = b === 'adenina' || b === 'timina' ? 'guanina' : 'adenina'
        const v = 50 - p
        return {
          text: `In un DNA a doppio filamento la ${b} rappresenta il ${p}% delle basi. Qual è la percentuale di ${other}?`,
          ask: [`La percentuale di ${other}`, `La percentuale di ${comp[b]}`, 'Il numero di legami H'],
          formula: ['A = T, G = C e A + T + G + C = 100%', 'Tutte le basi sono al 25%', 'A = G e C = T'],
          ans: { kind: 'num', v, u: '%', tol: 0.001 }, steps: [`${comp[b]} = ${b} = ${p}% → coppia = ${2 * p}%`, `Rimane ${100 - 2 * p}% diviso tra le altre due → ${v}%`], hint: 'Prima trova la base complementare.',
          errs: [[p, 'Questa è la percentuale della base complementare, non dell’altra coppia.'], [100 - p, 'Le due basi restanti si dividono il resto.']],
        }
      }),
      x('intermedio', 'Coenzimi e componenti', (r) => {
        const L = [['ATP', 'Adenina + ribosio + 3 fosfati'], ['NAD⁺', 'Dinucleotide con nicotinammide e adenina'], ['FAD', 'Dinucleotide con riboflavina e adenina'], ['dTMP', 'Timina + deossiribosio + 1 fosfato'], ['adenosina', 'Adenina + ribosio (nucleoside)']] as const
        const [m, ok] = r.pick(L)
        const all = L.map((l) => l[1] as string)
        const w = all.filter((a) => a !== ok)
        return {
          text: `Da cosa è costituito ${m}?`,
          ask: ['La composizione chimica', 'La funzione', 'La localizzazione'],
          formula: ['Base + zucchero (+ fosfati); dinucleotidi = due nucleotidi uniti', 'Solo basi azotate', 'Amminoacidi e fosfato'],
          ans: { kind: 'mcq', opts: [ok, w[0], w[2]] }, steps: [`${m}: ${ok.toLowerCase()}.`], hint: 'Ricorda la vitamina dietro il coenzima (niacina, riboflavina).',
        }
      }),
      x('esame', 'Legami fosfodiestere e legami H', (r) => {
        const nbp = r.int(8, 30); const gc = r.int(2, nbp - 2); const at = nbp - gc
        const H = 2 * at + 3 * gc
        return {
          text: `Un frammento di DNA a doppio filamento di ${nbp} coppie di basi contiene ${gc} coppie G–C. Quanti legami a idrogeno ci sono tra le basi?`,
          ask: ['Il numero totale di legami H tra le basi', 'Il numero di legami fosfodiestere', 'Il numero di nucleotidi'],
          formula: ['A–T: 2 legami H; G–C: 3 legami H', 'Ogni coppia: 2 legami H', 'Ogni coppia: 3 legami H'],
          ans: { kind: 'num', v: H, u: '', tol: 0.001 }, steps: [`Coppie A–T = ${nbp} − ${gc} = ${at}`, `Legami H = 2·${at} + 3·${gc} = ${H}`], hint: 'Somma separatamente A–T e G–C.',
          errs: [[2 * nbp, 'Hai contato 2 legami per tutte le coppie.'], [3 * nbp, 'Hai contato 3 legami per tutte le coppie.']],
        }
      }),
    ],
  }),

  T('c7-modifiche', 'Modificazioni non enzimatiche e antiossidanti', [
    'Modificazioni non enzimatiche delle macromolecole', 'Deaminazione della citosina', 'Reazioni del radicale idrossilico con lipidi, proteine e DNA', 'Attività antiossidante dei tioli (glutatione)', 'Antiossidanti con doppi legami coniugati (tocoferolo, carotenoidi)',
  ], {
    prereq: ['c4-redox', 'c7-nucleotidi'],
    concepts: [
      c('danni', 'Danni non enzimatici', 'must',
        'Deaminazione spontanea della citosina → uracile: se non riparata, alla replicazione causa una transizione C→T. Il radicale idrossilico (•OH, da Fenton/Haber–Weiss) è estremamente reattivo: perossidazione lipidica a catena degli acidi grassi polinsaturi (formazione di aldeidi tossiche come malondialdeide e 4-idrossinonenale); ossidazione di proteine (carbonilazione, ossidazione di Cys e Met, perdita di funzione); danno al DNA (8-oxo-guanina, rotture dei filamenti). Glicazione (Maillard → Amadori → AGE).',
        'Invecchiamento, aterosclerosi, diabete, cancerogenesi.',
        '•OH reagisce con tutto ciò che incontra; i bersagli: lipidi, proteine, DNA.',
        'La perossidazione lipidica è una reazione radicalica a catena (iniziazione, propagazione, terminazione) favorita dagli H bis-allilici dei polinsaturi.',
        'Pensare che la deaminazione della citosina richieda un enzima per avvenire.'),
      c('antiox', 'Antiossidanti non enzimatici', 'must',
        'Glutatione (GSH, γ-Glu-Cys-Gly): il tiolo della cisteina dona elettroni/H• e riduce specie ossidanti; due GSH → GSSG (disolfuro). Tocoferolo (vitamina E): fenolo lipofilo nelle membrane, cede un H al radicale perossilico e interrompe la catena della perossidazione; il radicale tocoferossile è stabilizzato per risonanza. Carotenoidi (β-carotene, licopene): lunghi sistemi di doppi legami coniugati che disattivano l’ossigeno singoletto e i radicali.',
        'Protezione cellulare: domanda tipica del programma.',
        'Idrofilo: glutatione (e vitamina C). Lipofili in membrana: tocoferolo e carotenoidi.',
        'La vitamina C (ascorbato) rigenera il tocoferolo; il GSSG è riconvertito in GSH dalla glutatione reduttasi con NADPH.',
        'Collocare il tocoferolo nel citosol come antiossidante idrosolubile.'),
    ],
    questions: [
      q('teoria', 'danni', 'La deaminazione spontanea della citosina produce:', ['Uracile', 'Timina', 'Guanina', 'Adenina'], 'Perdita del gruppo amminico.'),
      q('teoria', 'antiox', 'Il glutatione agisce da antiossidante grazie a:', ['Il gruppo tiolico della cisteina', 'Il gruppo carbossilico del glutammato', 'L’anello aromatico', 'Il ferro legato'], 'GSH → GSSG.'),
      q('teoria', 'antiox', 'La vitamina E (tocoferolo) protegge principalmente:', ['I lipidi delle membrane dalla perossidazione', 'Il DNA nel nucleo', 'Gli zuccheri nel sangue', 'Le proteine plasmatiche dalla glicazione'], 'Lipofila.'),
      q('teoria', 'danni', 'La perossidazione lipidica colpisce soprattutto:', ['Acidi grassi polinsaturi', 'Acidi grassi saturi', 'Colesterolo esterificato soltanto', 'Glicerolo'], 'H bis-allilici.'),
      q('teoria', 'antiox', 'I carotenoidi sono antiossidanti grazie a:', ['Un lungo sistema di doppi legami coniugati', 'Un gruppo tiolico', 'Un metallo', 'Legami peptidici'], 'Delocalizzazione.'),
      q('teoria', 'danni', 'L’8-oxo-guanina è un marcatore di:', ['Danno ossidativo al DNA', 'Glicazione delle proteine', 'Perossidazione lipidica', 'Deaminazione'], 'Ossidazione da •OH.'),
      q('applicazione', 'danni', 'Una citosina deaminata e non riparata causa alla replicazione:', ['Una mutazione C→T', 'Nessuna mutazione', 'Una delezione obbligata', 'Una mutazione A→G'], 'U si appaia con A.'),
    ],
    exercises: [
      x('base', 'Antiossidante giusto', (r) => {
        const L = [['nel doppio strato fosfolipidico per bloccare la perossidazione', 'Tocoferolo (vitamina E)'], ['nel citosol, come riducente a base di tiolo', 'Glutatione'], ['nelle membrane e nelle lipoproteine, grazie ai polieni coniugati', 'Carotenoidi'], ['nei fluidi acquosi, rigenerando la vitamina E', 'Vitamina C (ascorbato)']] as const
        const [ctx, ok] = r.pick(L)
        const all = L.map((l) => l[1] as string)
        const w = all.filter((a) => a !== ok)
        return {
          text: `Quale antiossidante non enzimatico agisce ${ctx}?`,
          ask: ['L’antiossidante e la sua sede', 'L’enzima antiossidante', 'Il radicale prodotto'],
          formula: ['Lipofili in membrana: tocoferolo, carotenoidi; idrofili: glutatione, ascorbato', 'Tutti agiscono nel nucleo', 'Sono tutti enzimi'],
          ans: { kind: 'mcq', opts: [ok, w[0], w[1]] }, steps: [`${ok}: agisce ${ctx}.`], hint: 'Solubilità: lipofilo o idrofilo?',
        }
      }),
      x('intermedio', 'Bersagli del radicale idrossilico', (r) => {
        const L = [['malondialdeide e 4-idrossinonenale', 'Lipidi (perossidazione)'], ['8-oxo-guanina e rotture dei filamenti', 'DNA'], ['gruppi carbonilici e metionina solfossido', 'Proteine'], ['prodotti di Amadori e AGE', 'Proteine (glicazione non ossidativa)']] as const
        const [prod, ok] = r.pick(L)
        const all = L.map((l) => l[1] as string)
        const w = all.filter((a) => a !== ok)
        return {
          text: `La formazione di ${prod} indica una modificazione di:`,
          ask: ['La classe di macromolecola danneggiata', 'L’enzima coinvolto', 'Il tipo di radiazione'],
          formula: ['Associa il prodotto al bersaglio: lipidi, proteine, DNA', 'Tutti i prodotti derivano dal DNA', 'Tutti derivano dagli zuccheri'],
          ans: { kind: 'mcq', opts: [ok, w[0], w[1]] }, steps: [`${prod} → ${ok.toLowerCase()}.`], hint: 'Aldeidi da lipidi, basi ossidate da DNA.',
        }
      }),
    ],
  }),
]
