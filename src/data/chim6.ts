import { T, c, q, n, x } from './dsl'
const R = String.raw

export const chim6 = [
  T('c6-alcoli', 'Alcoli, fenoli, tioli, eteri, tioeteri ed epossidi', [
    'Alcoli e tioli: struttura, nomenclatura, proprietà', 'Disidratazione, ossidazione, sostituzione nucleofila', 'Etanolo', 'Fenolo e acidità del fenolo', 'Alcoli e tioli di rilevanza biologica', 'Eteri, tioeteri ed epossidi',
  ], {
    prereq: ['c5-reattivita'],
    concepts: [
      c('alc', 'Alcoli: struttura e proprietà', 'must',
        'Gruppo –OH su carbonio sp³ (suffisso -olo). Primari (C legato a 1 C), secondari (2), terziari (3). Formano legami a idrogeno: punti di ebollizione alti e solubilità in acqua per catene corte; sono acidi molto deboli (pKa ~16).',
        'Glicerolo, colesterolo, etanolo, zuccheri sono alcoli.',
        'Più lunga la catena idrocarburica → minore solubilità in acqua.',
        'Esempi: metanolo (tossico: ossidato a formaldeide e acido formico), etanolo, glicerolo (propan-1,2,3-triolo), inositolo.',
        'Confondere alcoli terziari con alcoli che hanno tre –OH.'),
      c('reaz', 'Reazioni degli alcoli', 'must',
        'Ossidazione: primario → aldeide → acido carbossilico; secondario → chetone; terziario: non si ossida (senza rottura di C–C). Disidratazione (acido, calore): alcol → alchene + H₂O (eliminazione). Sostituzione nucleofila: l’OH, reso buon gruppo uscente (protonazione o fosforilazione), viene sostituito.',
        'Metabolismo dell’etanolo: etanolo → acetaldeide (alcol deidrogenasi, NAD⁺) → acetato.',
        'Primario → aldeide → acido; secondario → chetone; terziario → niente.',
        'Nelle cellule l’OH viene attivato come estere fosforico (es. glicerolo-3-fosfato) perché OH⁻ è un pessimo gruppo uscente.',
        'Dire che un alcol terziario si ossida a chetone.'),
      c('fenoli', 'Fenoli, tioli, eteri', 'must',
        'Fenolo: OH legato a un anello aromatico; più acido degli alcoli (pKa ≈ 10) perché l’anione fenossido è stabilizzato per risonanza. Tioli (–SH): più acidi degli alcoli, buoni nucleofili, si ossidano a disolfuri (–S–S–). Eteri (R–O–R): poco reattivi, non donano legami a idrogeno. Tioeteri (R–S–R): metionina. Epossidi: eteri ciclici a 3 atomi, tesi e reattivi.',
        'Cisteina e ponti disolfuro, glutatione, tirosina, ormoni tiroidei.',
        'Acidità: fenolo > tiolo > alcol (in genere).',
        'Gli epossidi (es. da benzo[a]pirene) sono elettrofili che alchilano il DNA.',
        'Pensare che gli eteri formino legami a idrogeno tra loro.'),
    ],
    questions: [
      q('teoria', 'reaz', 'L’ossidazione di un alcol secondario produce:', ['Un chetone', 'Un’aldeide', 'Un acido carbossilico', 'Un etere'], 'Non c’è H per arrivare all’acido.'),
      q('teoria', 'fenoli', 'Il fenolo è più acido dell’etanolo perché:', ['L’anione fenossido è stabilizzato per risonanza', 'Ha più ossigeni', 'È più solubile', 'È un alcol terziario'], 'Delocalizzazione della carica.'),
      q('teoria', 'fenoli', 'L’ossidazione di due tioli produce:', ['Un disolfuro', 'Un etere', 'Un estere', 'Un chetone'], 'Ponte –S–S–.'),
      q('teoria', 'reaz', 'La disidratazione di un alcol porta a:', ['Un alchene', 'Un’aldeide', 'Un acido', 'Un estere'], 'Eliminazione di acqua.'),
      q('applicazione', 'alc', 'Il glicerolo è:', ['Un triolo (tre gruppi –OH)', 'Un alcol terziario', 'Un etere', 'Un acido grasso'], 'Propan-1,2,3-triolo.'),
      q('teoria', 'reaz', 'L’etanolo viene metabolizzato principalmente a:', ['Acetaldeide e poi acetato', 'Metanolo', 'Glucosio', 'Etere dietilico'], 'Alcol e aldeide deidrogenasi.'),
      q('teoria', 'fenoli', 'Gli epossidi sono reattivi perché:', ['L’anello a 3 atomi è molto teso', 'Sono aromatici', 'Hanno un legame π', 'Sono carichi negativamente'], 'Tensione d’anello.'),
      q('teoria', 'alc', 'Un alcol terziario ha il carbonio che porta l’OH legato a:', ['Tre atomi di carbonio', 'Tre gruppi OH', 'Tre atomi di H', 'Un anello aromatico'], 'Grado di sostituzione.'),
    ],
    exercises: [
      x('base', 'Prodotto di ossidazione', (r) => {
        const L = [['etanolo (primario)', 'Acetaldeide, poi acido acetico', 'Acetone', 'Non si ossida'], ['2-propanolo (secondario)', 'Acetone (un chetone)', 'Propanale e poi acido propanoico', 'Non si ossida'], ['2-metil-2-propanolo (terziario)', 'Non si ossida in condizioni blande', 'Un chetone', 'Un’aldeide'], ['metanolo (primario)', 'Formaldeide, poi acido formico', 'Acetone', 'Non si ossida']] as const
        const [a, ok, w1, w2] = r.pick(L)
        return {
          text: `Cosa si ottiene ossidando il ${a}?`,
          ask: ['Il prodotto di ossidazione', 'Il prodotto di disidratazione', 'Il pKa'],
          formula: ['Primario → aldeide → acido; secondario → chetone; terziario → nessuna', 'Tutti gli alcoli → chetone', 'Tutti gli alcoli → acido'],
          ans: { kind: 'mcq', opts: [ok, w1, w2] }, steps: [`${a}: ${ok.toLowerCase()}.`], hint: 'Quanti H ha il carbonio che porta l’OH?',
        }
      }),
      x('intermedio', 'Classificare l’alcol', (r) => {
        const L = [['CH₃CH₂OH', 'Primario'], ['CH₃CH(OH)CH₃', 'Secondario'], ['(CH₃)₃COH', 'Terziario'], ['CH₃CH₂CH₂OH', 'Primario'], ['cicloesanolo', 'Secondario']] as const
        const [m, ok] = r.pick(L)
        const all = ['Primario', 'Secondario', 'Terziario']
        return {
          text: `L’alcol ${m} è:`,
          ask: ['Il grado dell’alcol', 'Il numero di gruppi OH', 'La solubilità'],
          formula: ['Conta i C legati al carbonio che porta l’OH', 'Conta gli OH', 'Conta tutti i C della molecola'],
          ans: { kind: 'mcq', opts: [ok, ...all.filter((a) => a !== ok)] }, steps: [`${m}: ${ok.toLowerCase()}.`], hint: 'Guarda solo il carbonio legato all’OH.',
        }
      }),
    ],
  }),

  T('c6-ammine', 'Ammine: basicità, nucleofilicità e rilevanza biologica', [
    'Ammine: struttura, nomenclatura, proprietà', 'Basicità e nucleofilicità', 'Alchilazione e formazione di sali', 'Nitrosammine', 'Colina e altre ammine biologiche',
  ], {
    prereq: ['c4-deboli', 'c5-reattivita'],
    concepts: [
      c('amm', 'Struttura e basicità', 'must',
        'Derivati dell’ammoniaca in cui uno o più H sono sostituiti da gruppi carboniosi: primarie (RNH₂), secondarie (R₂NH), terziarie (R₃N); ione ammonio quaternario (R₄N⁺). L’azoto ha un doppietto libero: le ammine sono basi deboli (pKa dello ione ammonio coniugato ≈ 9–11) e buoni nucleofili.',
        'A pH fisiologico le ammine alifatiche sono protonate (–NH₃⁺): amminoacidi, neurotrasmettitori, farmaci.',
        'pKa(R–NH₃⁺) ≈ 10 > 7,4 → a pH del sangue prevale la forma protonata.',
        'Le ammine aromatiche (anilina, pKa ≈ 4,6) sono basi molto più deboli: il doppietto è delocalizzato sull’anello. Le ammidi non sono basiche.',
        'Considerare l’anilina basica quanto un’ammina alifatica.'),
      c('reaz', 'Reazioni e ammine biologiche', 'must',
        'Formazione di sali con gli acidi (R–NH₂ + HCl → R–NH₃⁺Cl⁻, più solubili: molti farmaci sono cloridrati). Alchilazione: l’ammina nucleofila attacca un alogenuro alchilico (SN2) fino al sale di ammonio quaternario. Nitrosammine: da ammine secondarie e nitriti in ambiente acido; sono cancerogene.',
        'Colina (ammonio quaternario) → acetilcolina e fosfatidilcolina; dopamina, adrenalina, serotonina, istamina sono ammine.',
        'Ammina + acido → sale di ammonio solubile.',
        'Le nitrosammine si formano nello stomaco da nitriti (conservanti) e ammine secondarie; la vitamina C ne riduce la formazione.',
        'Pensare che l’ammonio quaternario possa perdere H⁺ come gli altri.'),
    ],
    questions: [
      q('teoria', 'amm', 'A pH 7,4 un’ammina alifatica primaria (pKa ≈ 10) si trova soprattutto:', ['Protonata (–NH₃⁺)', 'Neutra (–NH₂)', 'Deprotonata (–NH⁻)', 'Come ammide'], 'pH < pKa.'),
      q('teoria', 'amm', 'Un’ammina terziaria ha l’azoto legato a:', ['Tre gruppi carboniosi', 'Tre atomi di H', 'Un carbonio terziario', 'Quattro gruppi carboniosi'], 'R₃N.'),
      q('teoria', 'reaz', 'La colina è:', ['Uno ione ammonio quaternario', 'Un’ammina primaria', 'Un’ammide', 'Un acido carbossilico'], '(CH₃)₃N⁺–CH₂CH₂OH.'),
      q('teoria', 'reaz', 'Le nitrosammine si formano da:', ['Ammine secondarie e nitriti in ambiente acido', 'Alcoli e acidi', 'Ammidi e acqua', 'Amminoacidi e glucosio'], 'Cancerogene.'),
      q('teoria', 'amm', 'L’anilina è una base più debole delle ammine alifatiche perché:', ['Il doppietto dell’azoto è delocalizzato sull’anello', 'Ha più azoti', 'È più solubile', 'È un sale'], 'Risonanza.'),
      q('applicazione', 'reaz', 'Molti farmaci amminici sono formulati come cloridrati per:', ['Aumentarne la solubilità in acqua', 'Renderli più basici', 'Renderli volatili', 'Ridurne il peso'], 'Sali ionici.'),
      q('teoria', 'amm', 'Le ammine reagiscono come nucleofili grazie a:', ['Il doppietto libero dell’azoto', 'La carica positiva', 'Il legame π', 'L’ossigeno'], 'Donano un doppietto.'),
    ],
    exercises: [
      x('base', 'Classificare l’ammina', (r) => {
        const L = [['CH₃NH₂ (metilammina)', 'Primaria'], ['(CH₃)₂NH (dimetilammina)', 'Secondaria'], ['(CH₃)₃N (trimetilammina)', 'Terziaria'], ['(CH₃)₄N⁺ (tetrametilammonio)', 'Sale di ammonio quaternario'], ['CH₃CH₂NH₂ (etilammina)', 'Primaria']] as const
        const [m, ok] = r.pick(L)
        const all = ['Primaria', 'Secondaria', 'Terziaria', 'Sale di ammonio quaternario']
        return {
          text: `${m} è un’ammina:`,
          ask: ['Il grado di sostituzione dell’azoto', 'Il pKa', 'La massa'],
          formula: ['Conta i gruppi carboniosi legati all’azoto', 'Conta gli atomi di carbonio totali', 'Conta gli idrogeni del carbonio'],
          ans: { kind: 'mcq', opts: [ok, ...all.filter((a) => a !== ok).slice(0, 2)] }, steps: [`${m}: ${ok.toLowerCase()}.`], hint: 'Diverso dagli alcoli: si guarda l’azoto, non il carbonio.',
        }
      }),
      x('intermedio', 'Forma prevalente al pH', (r) => {
        const pka = r.pick([9.5, 10.6, 4.6]); const ph = r.pick([1.5, 7.4, 12])
        const ok = ph < pka ? 'Protonata (R–NH₃⁺)' : 'Neutra (R–NH₂)'
        return {
          text: `Un’ammina il cui acido coniugato ha pKa ${pka.toString().replace('.', ',')} si trova a pH ${ph.toString().replace('.', ',')}. Qual è la forma prevalente?`,
          ask: ['La forma prevalente al pH dato', 'Il pKa', 'La solubilità'],
          formula: ['pH < pKa → forma protonata; pH > pKa → forma neutra', 'Sempre protonata', 'pH > pKa → protonata'],
          ans: { kind: 'mcq', opts: [ok, ok.startsWith('Protonata') ? 'Neutra (R–NH₂)' : 'Protonata (R–NH₃⁺)', 'Anione R–NH⁻'] }, steps: [`pH ${ph} ${ph < pka ? '<' : '>'} pKa ${pka} → ${ok.toLowerCase()}.`], hint: 'Henderson–Hasselbalch: confronta pH e pKa.',
        }
      }),
    ],
  }),

  T('c6-carbonili', 'Aldeidi e chetoni: addizione nucleofila, aldolica e tautomeria', [
    'Aldeidi e chetoni: struttura, nomenclatura, proprietà', 'Ossidazione e riduzione', 'Addizione nucleofila al carbonile', 'Emiacetali, emichetali, acetali e chetali', 'Immine (basi di Schiff)', 'Idrogeno in α e condensazione aldolica', 'Tautomeria cheto-enolica (urato, citosina, fosfoenolpiruvato)', 'Chinoni, idrochinoni e ubichinone',
  ], {
    prereq: ['c6-alcoli'],
    concepts: [
      c('carb', 'Il gruppo carbonilico', 'must',
        'C=O polarizzato: il carbonio (δ⁺, sp², planare) è elettrofilo, l’ossigeno (δ⁻) è basico. Aldeide: C=O terminale, almeno un H (suffisso -ale). Chetone: C=O tra due carboni (-one). Ossidazione: le aldeidi si ossidano facilmente ad acidi (riducenti: test di Tollens/Fehling); i chetoni no. Riduzione: aldeide → alcol primario; chetone → alcol secondario.',
        'Zuccheri, piruvato, corpi chetonici, retinale.',
        'Carbonile = elettrofilo: reazione tipica è l’ADDIZIONE NUCLEOFILA.',
        'Esempi: formaldeide (tossica, fissativo), acetaldeide (metabolita dell’etanolo), acetone (corpo chetonico). Gli zuccheri “riducenti” hanno un’aldeide libera o potenzialmente libera.',
        'Pensare che i chetoni si ossidino come le aldeidi.'),
      c('addiz', 'Addizione nucleofila: emiacetali, acetali, immine', 'must',
        'Alcol + aldeide → emiacetale (+ un secondo alcol → acetale); con un chetone → emichetale/chetale. Ammina primaria + carbonile → immina (base di Schiff, C=N) con perdita di acqua.',
        'Ciclizzazione degli zuccheri (emiacetali), legame glicosidico (acetale), legame retinale–opsina e piridossal-fosfato (basi di Schiff).',
        'Zuccheri ciclici = emiacetali/emichetali intramolecolari.',
        'Gli emiacetali sono instabili e in equilibrio con la forma aperta; gli acetali sono stabili in ambiente basico/neutro e si idrolizzano in acido. Glicazione non enzimatica: glucosio + gruppo amminico → base di Schiff → prodotto di Amadori.',
        'Confondere emiacetale (un OR e un OH sullo stesso C) e acetale (due OR).'),
      c('alfa', 'Idrogeno in α, aldolica, tautomeria', 'must',
        'Gli H sul carbonio adiacente al carbonile (α) sono debolmente acidi: la base genera un enolato, nucleofilo. Condensazione aldolica: un enolato attacca il carbonile di un’altra molecola → β-idrossi-carbonile (aldolo), nuovo legame C–C. Tautomeria cheto-enolica: equilibrio tra forma chetonica (C=O, prevalente) e enolica (C=C–OH) per spostamento di un H.',
        'Aldolasi della glicolisi, gluconeogenesi; fosfoenolpiruvato (enolo “bloccato” ad alta energia); tautomeri delle basi (citosina, urato) e mutazioni.',
        'I tautomeri sono isomeri di struttura in equilibrio, NON forme di risonanza.',
        'Chinoni/idrochinoni: coppia redox (2 e⁻ + 2 H⁺); l’ubichinone (coenzima Q) trasporta elettroni nella catena respiratoria.',
        'Chiamare la tautomeria “risonanza”.'),
    ],
    questions: [
      q('teoria', 'carb', 'Il carbonio carbonilico è:', ['Elettrofilo', 'Nucleofilo', 'Ibridato sp³', 'Un carbanione'], 'δ⁺.'),
      q('teoria', 'addiz', 'Un alcol che si addiziona a un’aldeide forma:', ['Un emiacetale', 'Un estere', 'Un etere', 'Un’ammide'], 'Addizione nucleofila.'),
      q('teoria', 'addiz', 'Le forme cicliche del glucosio sono:', ['Emiacetali intramolecolari', 'Acetali', 'Esteri', 'Eteri ciclici semplici'], 'OH in C5 + aldeide in C1.'),
      q('teoria', 'addiz', 'Un’ammina primaria con un’aldeide forma:', ['Un’immina (base di Schiff)', 'Un’ammide', 'Un emiacetale', 'Un nitrile'], 'C=N, con perdita di acqua.'),
      q('teoria', 'alfa', 'La tautomeria cheto-enolica è:', ['Un equilibrio tra isomeri che differiscono per la posizione di un H e di un doppio legame', 'Una forma di risonanza', 'Una reazione redox', 'Un’isomeria ottica'], 'Isomeri veri.'),
      q('teoria', 'alfa', 'La condensazione aldolica forma:', ['Un nuovo legame C–C', 'Un legame peptidico', 'Un estere', 'Un ponte disolfuro'], 'Enolato + carbonile.'),
      q('teoria', 'carb', 'Ossidando un’aldeide si ottiene:', ['Un acido carbossilico', 'Un chetone', 'Un alcol', 'Un alchene'], 'Le aldeidi sono riducenti.'),
      q('applicazione', 'carb', 'Riducendo l’acetone si ottiene:', ['2-propanolo', '1-propanolo', 'Acido propanoico', 'Propanale'], 'Chetone → alcol secondario.'),
      q('teoria', 'alfa', 'L’ubichinone nella catena respiratoria:', ['Trasporta elettroni (coppia chinone/idrochinone)', 'Trasporta ossigeno', 'Idrolizza ATP', 'Lega il ferro'], 'Coenzima Q.'),
    ],
    exercises: [
      x('base', 'Prodotto dell’addizione', (r) => {
        const L = [['un’aldeide + un alcol (1 equivalente)', 'Emiacetale', 'Acetale', 'Estere'], ['un emiacetale + un secondo alcol (H⁺)', 'Acetale', 'Emiacetale', 'Etere'], ['un chetone + un’ammina primaria', 'Immina (base di Schiff)', 'Ammide', 'Emichetale'], ['un chetone + un alcol (1 equivalente)', 'Emichetale', 'Chetale', 'Estere'], ['un’aldeide + NaBH₄ (riduzione)', 'Alcol primario', 'Alcol secondario', 'Acido carbossilico']] as const
        const [rx, ok, w1, w2] = r.pick(L)
        return {
          text: `Che cosa si forma da ${rx}?`,
          ask: ['Il prodotto della reazione al carbonile', 'Il meccanismo SN2', 'Il pH'],
          formula: ['Addizione nucleofila al carbonile elettrofilo', 'Sostituzione elettrofila aromatica', 'Eliminazione'],
          ans: { kind: 'mcq', opts: [ok, w1, w2] }, steps: [`${rx} → ${ok.toLowerCase()}.`], hint: 'Il nucleofilo attacca il C del carbonile.',
        }
      }),
      x('intermedio', 'Esempi biologici', (r) => {
        const L = [['legame del retinale con l’opsina (lisina)', 'Base di Schiff (immina)'], ['ciclizzazione del glucosio', 'Emiacetale intramolecolare'], ['legame glicosidico del lattosio', 'Acetale'], ['reazione dell’aldolasi nella glicolisi (inversa)', 'Condensazione aldolica (retro-aldolica)'], ['fosfoenolpiruvato → piruvato', 'Tautomeria enolo → chetone']] as const
        const [ex, ok] = r.pick(L)
        const all = Array.from(new Set(L.map((l) => l[1] as string)))
        const wrong = all.filter((a) => a !== ok)
        return {
          text: `A quale tipo di reazione/struttura corrisponde: ${ex}?`,
          ask: ['Il tipo di chimica del carbonile coinvolto', 'L’enzima', 'La localizzazione cellulare'],
          formula: ['Riconosci il gruppo che si forma: C=N, emiacetale, acetale, C–C, enolo', 'Sono tutte esterificazioni', 'Sono tutte ossidazioni'],
          ans: { kind: 'mcq', opts: [ok, wrong[0], wrong[1]] }, steps: [`${ex}: ${ok.toLowerCase()}.`], hint: 'Cosa si lega al carbonio carbonilico?',
        }
      }),
    ],
  }),

  T('c6-acidi', 'Acidi carbossilici e derivati: esteri, tioesteri, ammidi, anidridi', [
    'Acidi carbossilici: struttura, nomenclatura, acidità', 'Derivati: anidridi, esteri, tioesteri, ammidi, acilfosfati', 'Salificazione e decarbossilazione', 'Sostituzione nucleofila acilica', 'Esterificazione di Fischer, idrolisi e transesterificazione', 'Condensazione di Claisen', 'Lattoni', 'Idrolisi delle ammidi',
  ], {
    prereq: ['c6-carbonili', 'c4-deboli'],
    concepts: [
      c('acid', 'Acidi carbossilici', 'must',
        'Gruppo –COOH (suffisso -oico). Acidi deboli (pKa ≈ 4–5): a pH 7,4 sono quasi completamente dissociati come carbossilati (–COO⁻), stabilizzati per risonanza. Più acidi di alcoli e fenoli. Gruppi elettron-attrattori vicini aumentano l’acidità.',
        'Acidi grassi, lattato, piruvato, citrato: a pH fisiologico sono anioni (-ato).',
        'pH > pKa → carbossilato; salificazione: RCOOH + NaOH → RCOO⁻Na⁺ + H₂O (saponi).',
        'Decarbossilazione: perdita di CO₂, facile nei β-chetoacidi (acetoacetato → acetone) e negli α-chetoacidi con enzimi (piruvato → acetil-CoA).',
        'Pensare che a pH del sangue l’acido lattico sia in forma indissociata.'),
      c('deriv', 'Derivati e sostituzione nucleofila acilica', 'must',
        'Derivati: R–CO–Y con Y = Cl (cloruro acilico), O–CO–R (anidride), O–P (acilfosfato), S–R (tioestere), O–R (estere), NH₂/NHR (ammide). Reazione tipica: sostituzione nucleofila acilica (addizione–eliminazione: il nucleofilo sostituisce Y). Reattività: cloruri > anidridi/acilfosfati > tioesteri > esteri > ammidi.',
        'Acetil-CoA (tioestere), ATP e 1,3-bisfosfoglicerato (anidridi/acilfosfati), lipidi (esteri), proteine (ammidi).',
        'Un derivato più reattivo può essere trasformato in uno meno reattivo, non il contrario (senza energia).',
        'I tioesteri sono “attivati”: per questo il metabolismo usa l’acetil-CoA. Le ammidi sono le più stabili (risonanza): il legame peptidico richiede enzimi o condizioni drastiche per l’idrolisi.',
        'Considerare l’ammide più reattiva dell’estere.'),
      c('ester', 'Esterificazione, idrolisi, Claisen, lattoni', 'must',
        'Esterificazione di Fischer: acido + alcol ⇌ estere + acqua (catalisi acida, reversibile). Idrolisi degli esteri: acida (reversibile) o basica (saponificazione, irreversibile). Transesterificazione: scambio dell’alcol. Condensazione di Claisen: enolato di un estere/tioestere attacca un altro estere → β-chetoestere (nuovo C–C). Lattone: estere ciclico intramolecolare (es. gluconolattone, vitamina C).',
        'Saponi, trigliceridi, sintesi di acidi grassi e corpi chetonici (Claisen tra acetil-CoA).',
        'Saponificazione = idrolisi basica degli esteri → carbossilato + alcol.',
        'Acetil-CoA + acetil-CoA → acetoacetil-CoA è una condensazione di Claisen tra tioesteri.',
        'Confondere lattone (estere ciclico) e lattame (ammide ciclica).'),
    ],
    questions: [
      q('teoria', 'acid', 'A pH 7,4 l’acido lattico (pKa 3,86) si trova principalmente come:', ['Lattato (anione)', 'Acido indissociato', 'Estere', 'Lattone'], 'pH ≫ pKa.'),
      q('teoria', 'deriv', 'Quale derivato acilico è il meno reattivo?', ['Ammide', 'Anidride', 'Tioestere', 'Cloruro acilico'], 'Stabilizzata per risonanza.'),
      q('teoria', 'deriv', 'L’acetil-CoA è:', ['Un tioestere', 'Un estere', 'Un’ammide', 'Un’anidride'], 'Legame C(=O)–S.'),
      q('teoria', 'ester', 'La saponificazione è:', ['L’idrolisi basica di un estere', 'L’esterificazione di Fischer', 'La riduzione di un acido', 'La formazione di un’ammide'], 'Produce carbossilato + alcol.'),
      q('teoria', 'ester', 'Un lattone è:', ['Un estere ciclico', 'Un’ammide ciclica', 'Un etere ciclico', 'Un chetone ciclico'], 'Esterificazione intramolecolare.'),
      q('teoria', 'deriv', 'Il meccanismo tipico dei derivati acilici è:', ['Sostituzione nucleofila acilica', 'Addizione elettrofila', 'Sostituzione elettrofila aromatica', 'SN1'], 'Addizione–eliminazione.'),
      q('teoria', 'acid', 'I β-chetoacidi (es. acetoacetato) vanno facilmente incontro a:', ['Decarbossilazione', 'Esterificazione', 'Idratazione', 'Ciclizzazione'], 'Perdono CO₂ → acetone.'),
      q('applicazione', 'ester', 'Acido acetico + etanolo, con catalisi acida, danno:', ['Acetato di etile + acqua', 'Etere dietilico', 'Acetaldeide', 'Acetammide'], 'Esterificazione di Fischer.'),
      q('teoria', 'ester', 'La condensazione di Claisen forma:', ['Un β-chetoestere (nuovo legame C–C)', 'Un’ammide', 'Un acetale', 'Un etere'], 'Enolato di un estere su un altro estere.'),
    ],
    exercises: [
      x('base', 'Riconoscere il derivato', (r) => {
        const L = [['R–CO–O–R′', 'Estere'], ['R–CO–S–R′', 'Tioestere'], ['R–CO–NH–R′', 'Ammide'], ['R–CO–O–CO–R′', 'Anidride'], ['R–CO–O–PO₃²⁻', 'Acilfosfato']] as const
        const [s, ok] = r.pick(L)
        const all = ['Estere', 'Tioestere', 'Ammide', 'Anidride', 'Acilfosfato']
        const w = all.filter((a) => a !== ok)
        return {
          text: `Il gruppo ${s} è un:`,
          ask: ['La classe del derivato acilico', 'Il pKa', 'Il nome IUPAC completo'],
          formula: ['Guarda l’atomo legato al carbonio acilico (O, S, N, O–C=O, O–P)', 'Guarda solo il gruppo R', 'Conta i carboni'],
          ans: { kind: 'mcq', opts: [ok, w[r.int(0, 1)], w[r.int(2, 3)]] }, steps: [`${s}: ${ok.toLowerCase()}.`], hint: 'Y in R–CO–Y.',
        }
      }),
      x('intermedio', 'Reattività relativa', (r) => {
        const pairs = [['tioestere', 'estere'], ['anidride', 'ammide'], ['estere', 'ammide'], ['acilfosfato', 'estere'], ['cloruro acilico', 'tioestere']] as const
        const [hi, lo] = r.pick(pairs)
        return {
          text: `Tra ${hi} ed ${lo}, quale reagisce più facilmente con un nucleofilo?`,
          ask: ['Il derivato più reattivo', 'Il più stabile', 'Il più solubile'],
          formula: ['Cloruri > anidridi/acilfosfati > tioesteri > esteri > ammidi', 'Ammidi > esteri > tioesteri', 'Hanno tutti la stessa reattività'],
          ans: { kind: 'mcq', opts: [hi, lo, 'Uguale'] }, steps: [`${hi} è più reattivo: miglior gruppo uscente e minore stabilizzazione per risonanza.`], hint: 'Più debole come base è il gruppo uscente, più reattivo il derivato.',
        }
      }),
      x('esame', 'Prodotti di idrolisi', (r) => {
        const L = [['un trigliceride in NaOH (saponificazione)', 'Glicerolo + 3 sali di acidi grassi (saponi)', 'Glicerolo + 3 acidi grassi esterificati', 'Tre alcoli + CO₂'], ['un’ammide (con enzima/acido)', 'Acido carbossilico + ammina', 'Estere + ammoniaca', 'Due ammine'], ['l’acetil-CoA', 'Acetato + coenzima A (–SH)', 'Etanolo + CoA', 'Acetone + CoA'], ['un estere metilico in acido', 'Acido carbossilico + metanolo (equilibrio)', 'Carbossilato + metano', 'Etere + acqua']] as const
        const [s, ok, w1, w2] = r.pick(L)
        return {
          text: `Cosa si ottiene dall’idrolisi di ${s}?`,
          ask: ['I prodotti di idrolisi', 'Il meccanismo SN1', 'La velocità'],
          formula: ['Sostituzione nucleofila acilica con acqua (o OH⁻) come nucleofilo', 'Addizione elettrofila', 'Ossidazione'],
          ans: { kind: 'mcq', opts: [ok, w1, w2] }, steps: [`${s} → ${ok.toLowerCase()}.`], hint: 'L’acqua spezza il legame C(=O)–Y.',
        }
      }),
    ],
  }),
]
