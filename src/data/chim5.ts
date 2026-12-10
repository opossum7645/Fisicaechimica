import { T, c, q, n, x } from './dsl'
const R = String.raw

export const chim5 = [
  T('c5-carbonio', 'Carbonio, nomenclatura IUPAC, alcani e cicloalcani', [
    'Proprietà e ibridazione del carbonio', 'Rappresentazione dei composti carboniosi', 'Idrocarburi saturi e insaturi, ciclici ed eterociclici', 'Regole generali di nomenclatura IUPAC', 'Alcani e cicloalcani: struttura e proprietà', 'Tensione d’anello nei cicloalcani', 'Ossidazione degli alcani',
  ], {
    prereq: ['c1-legami'],
    concepts: [
      c('carb', 'Il carbonio', 'must',
        'Tetravalente; forma legami covalenti stabili con sé stesso (catene, anelli) e con H, O, N, S. Ibridazione sp³ (legami semplici), sp² (doppio), sp (triplo). Idrocarburi: saturi (solo legami semplici: alcani) e insaturi (alcheni, alchini, aromatici); aciclici o ciclici; eterociclici se l’anello contiene atomi diversi da C (N, O, S).',
        'Tutte le biomolecole sono composti del carbonio.',
        R`Formule generali: alcani $\text{C}_n\text{H}_{2n+2}$; cicloalcani e alcheni $\text{C}_n\text{H}_{2n}$; alchini $\text{C}_n\text{H}_{2n-2}$.`,
        'Rappresentazioni: formula molecolare, di struttura (tutti i legami), condensata (CH₃CH₂OH), a scheletro (vertici = C, H sottintesi).',
        'Contare gli idrogeni come se il C potesse avere 5 legami.'),
      c('iupac', 'Nomenclatura IUPAC', 'must',
        'Individua la catena più lunga (che contiene il gruppo funzionale principale), numerala dando ai sostituenti/gruppo funzionale i numeri più bassi, elenca i sostituenti in ordine alfabetico con il locante. Prefissi: met- (1), et- (2), prop- (3), but- (4), pent- (5), es- (6), ept- (7), ott- (8). Desinenze: -ano, -ene, -ino.',
        'Domande di riconoscimento dei nomi e delle strutture.',
        'Catena più lunga, locanti più bassi, ordine alfabetico.',
        'Sostituenti alchilici: metile, etile, propile, isopropile, terz-butile. di-, tri- non contano per l’ordine alfabetico. Esempio: CH₃CH(CH₃)CH₂CH₃ = 2-metilbutano.',
        'Numerare dalla parte che dà locanti più alti.'),
      c('alcani', 'Alcani e cicloalcani', 'must',
        'Apolari, insolubili in acqua, poco reattivi. Il punto di ebollizione cresce con la lunghezza della catena (forze di London) e diminuisce con le ramificazioni. Reazione tipica: ossidazione completa (combustione) a CO₂ e H₂O, molto esotermica; alogenazione radicalica.',
        'Lipidi e membrane: catene alchiliche apolari.',
        'Più lunga la catena → più alto il punto di ebollizione; più ramificata → più basso.',
        'Tensione d’anello: ciclopropano (angoli 60°) molto teso e reattivo; cicloesano in conformazione a sedia è privo di tensione (angoli ~109,5°): per questo gli anelli a 6 sono i più comuni in natura (zuccheri, steroidi).',
        'Pensare che il cicloesano sia planare.'),
    ],
    questions: [
      q('formule', 'carb', 'La formula generale degli alcani è:', [R`$\text{C}_n\text{H}_{2n+2}$`, R`$\text{C}_n\text{H}_{2n}$`, R`$\text{C}_n\text{H}_{2n-2}$`, R`$\text{C}_n\text{H}_{n}$`], 'Saturi aciclici.'),
      q('applicazione', 'iupac', R`Il nome IUPAC di $\text{CH}_3\text{CH}(\text{CH}_3)\text{CH}_2\text{CH}_3$ è:`, ['2-metilbutano', '3-metilbutano', 'pentano', '2-etilpropano'], 'Catena di 4 C, metile in 2.'),
      q('teoria', 'alcani', 'Tra pentano e 2,2-dimetilpropano (stessa formula) bolle a temperatura più alta:', ['Pentano', '2,2-dimetilpropano', 'Sono uguali', 'Dipende dalla pressione soltanto'], 'Le ramificazioni riducono la superficie di contatto.'),
      q('teoria', 'alcani', 'Il cicloesano è stabile perché:', ['Assume la conformazione a sedia senza tensione d’anello', 'È planare', 'Ha legami π', 'È aromatico'], 'Angoli ~109,5°.'),
      n('applicazione', 'carb', 'Quanti atomi di H ha un alcano lineare con 8 atomi di carbonio?', 18, '', '2·8 + 2.', 0.001),
      q('teoria', 'carb', 'Un composto eterociclico:', ['Contiene nell’anello atomi diversi dal carbonio', 'Ha anelli di dimensioni diverse', 'Non contiene carbonio', 'È sempre aromatico'], 'N, O, S nell’anello.'),
      q('teoria', 'alcani', 'La combustione completa di un alcano produce:', [R`$\text{CO}_2$ e $\text{H}_2\text{O}$`, R`CO e H₂`, 'Alcheni', 'Alcoli'], 'Ossidazione completa.'),
      q('formule', 'iupac', 'Il prefisso “but-” indica una catena di:', ['4 atomi di C', '3 atomi di C', '5 atomi di C', '2 atomi di C'], 'met 1, et 2, prop 3, but 4.'),
    ],
    exercises: [
      x('base', 'Formula generale', (r) => {
        const nC = r.int(3, 10); const [cls, H, how] = r.pick([['alcano lineare', 2 * nC + 2, '2n + 2'], ['cicloalcano', 2 * nC, '2n'], ['alchene con un doppio legame', 2 * nC, '2n'], ['alchino con un triplo legame', 2 * nC - 2, '2n − 2']] as const)
        return {
          text: `Quanti atomi di idrogeno contiene un ${cls} con ${nC} atomi di carbonio?`,
          ask: ['Il numero di idrogeni', 'Il numero di legami π', 'La massa molare'],
          formula: [R`$\text{C}_n\text{H}_{${how.replace(' ', '').replace('−', '-')}}$`, R`$\text{C}_n\text{H}_{n}$`, R`$\text{C}_n\text{H}_{4n}$`],
          ans: { kind: 'num', v: H, u: 'H', tol: 0.001 }, steps: [`Formula generale CₙH₍${how}₎`, `n = ${nC} → H = ${H}`], hint: 'Ogni anello o doppio legame toglie 2 H rispetto all’alcano.',
          errs: [[2 * nC + 2, 'Hai usato la formula degli alcani aciclici.']],
        }
      }),
      x('intermedio', 'Riconoscere il nome', (r) => {
        const L = [['CH₃CH₂CH₂CH₃', 'butano', 'propano', '2-metilpropano'], ['CH₃CH(CH₃)CH₃', '2-metilpropano', 'butano', '1-metilpropano'], ['CH₃CH₂CH(CH₃)CH₂CH₃', '3-metilpentano', '2-etilbutano', '3-metilesano'], ['CH₂=CHCH₂CH₃', '1-butene', '2-butene', '3-butene'], ['CH₃CH=CHCH₃', '2-butene', '1-butene', '2-butino']] as const
        const [f0, ok, w1, w2] = r.pick(L)
        return {
          text: `Qual è il nome IUPAC del composto ${f0}?`,
          ask: ['Il nome IUPAC', 'La formula molecolare', 'Il punto di ebollizione'],
          formula: ['Catena più lunga + locanti più bassi + sostituenti in ordine alfabetico', 'Si conta sempre dal carbonio a sinistra', 'Il nome dipende solo dal numero di H'],
          ans: { kind: 'mcq', opts: [ok, w1, w2] }, steps: [`Catena principale e numerazione con locanti minimi → ${ok}.`], hint: 'Numerare dal lato più vicino al sostituente o al doppio legame.',
        }
      }),
    ],
  }),

  T('c5-stereo', 'Stereochimica: enantiomeri, diastereoisomeri, R/S e Fischer', [
    'Isomeria strutturale e stereoisomeria', 'Diastereoisomeri ed enantiomeri', 'Epimeri e miscele racemiche', 'Regole di priorità e convenzione R/S (cenni)', 'Potere ottico rotatorio specifico', 'Convenzione destrogira/levogira', 'Convenzione di Fischer (D/L)',
  ], {
    prereq: ['c5-carbonio'],
    concepts: [
      c('chir', 'Chiralità ed enantiomeri', 'must',
        'Un carbonio legato a 4 sostituenti diversi è uno stereocentro (chirale). Enantiomeri: immagini speculari non sovrapponibili; hanno le stesse proprietà fisiche (punto di fusione, solubilità) tranne il verso di rotazione della luce polarizzata, e possono avere attività biologica diversa (enzimi e recettori sono chirali).',
        'Farmaci, amminoacidi (L), zuccheri (D).',
        R`Con n stereocentri il numero massimo di stereoisomeri è $2^n$.`,
        'Miscela racemica: 50% di ciascun enantiomero, rotazione ottica nulla. Composti meso: hanno stereocentri ma un piano di simmetria interno, quindi sono achirali.',
        'Considerare chirale un carbonio con due sostituenti uguali.'),
      c('diast', 'Diastereoisomeri ed epimeri', 'must',
        'Diastereoisomeri: stereoisomeri che NON sono immagini speculari (hanno proprietà fisiche diverse); comprendono gli isomeri cis/trans. Epimeri: diastereoisomeri che differiscono per la configurazione di un solo stereocentro.',
        'Gli zuccheri sono il classico esempio.',
        'Glucosio e galattosio: epimeri in C4. Glucosio e mannosio: epimeri in C2.',
        'L’isomeria strutturale (catena, posizione, gruppo funzionale) cambia la connettività; la stereoisomeria solo la disposizione spaziale.',
        'Chiamare enantiomeri due zuccheri che differiscono in un solo centro.'),
      c('conv', 'Convenzioni R/S, D/L, (+)/(−)', 'must',
        'R/S (Cahn–Ingold–Prelog): priorità per numero atomico; con il sostituente a priorità minore dietro, se 1→2→3 è orario → R, antiorario → S. D/L (Fischer): si guarda l’OH (o NH₂) sullo stereocentro più lontano dal gruppo più ossidato: a destra = D, a sinistra = L (riferimento: gliceraldeide). (+)/(−) o d/l: verso di rotazione misurato con il polarimetro.',
        'Domande che mescolano le tre convenzioni per confondere.',
        'D/L e R/S NON predicono il segno della rotazione (+/−): sono convenzioni indipendenti.',
        R`Potere ottico rotatorio specifico $[\alpha] = \alpha/(l\cdot c)$. Gli amminoacidi proteici sono L (quasi tutti S), gli zuccheri naturali sono D.`,
        'Pensare che gli zuccheri D siano sempre destrogiri (il D-fruttosio è levogiro).'),
    ],
    questions: [
      q('teoria', 'chir', 'Due enantiomeri differiscono per:', ['Il verso della rotazione della luce polarizzata', 'Il punto di fusione', 'La solubilità in acqua', 'La formula molecolare'], 'Proprietà fisiche uguali in ambiente achirale.'),
      q('teoria', 'diast', 'Glucosio e galattosio sono:', ['Epimeri in C4', 'Enantiomeri', 'Isomeri di struttura', 'Epimeri in C2'], 'Differiscono solo in C4.'),
      n('applicazione', 'chir', 'Numero massimo di stereoisomeri di una molecola con 3 stereocentri?', 8, '', '2³.', 0.001),
      q('teoria', 'conv', 'Una miscela racemica:', ['Non ruota la luce polarizzata', 'Ruota la luce verso destra', 'Contiene un solo enantiomero', 'È un diastereoisomero'], 'Rotazioni opposte si annullano.'),
      q('teoria', 'conv', 'La configurazione D di uno zucchero indica che:', ['L’OH dello stereocentro più lontano dal carbonile è a destra in proiezione di Fischer', 'Lo zucchero è destrogiro', 'Lo stereocentro è R', 'Lo zucchero è un chetoso'], 'Convenzione di Fischer.'),
      q('teoria', 'chir', 'Un carbonio è stereocentro se:', ['È legato a quattro sostituenti diversi', 'È ibridato sp²', 'Ha un doppio legame', 'È legato a due ossigeni'], 'Definizione.'),
      q('teoria', 'conv', 'Gli amminoacidi delle proteine hanno configurazione:', ['L', 'D', 'Sia D sia L in egual misura', 'Nessuna, sono achirali'], 'Eccetto glicina, achirale.'),
      q('teoria', 'diast', 'I diastereoisomeri:', ['Hanno proprietà fisiche diverse', 'Sono immagini speculari', 'Hanno la stessa rotazione ottica', 'Sono sempre epimeri'], 'Non speculari.'),
    ],
    exercises: [
      x('base', 'Contare gli stereocentri', (r) => {
        const L = [['gliceraldeide', 1], ['alanina', 1], ['treonina', 2], ['isoleucina', 2], ['glucosio (forma aperta)', 4], ['fruttosio (forma aperta)', 3], ['ribosio (forma aperta)', 3]] as const
        const [m, k] = r.pick(L)
        return {
          text: `Quanti stereocentri (carboni chirali) ha la ${m}?`,
          ask: ['Il numero di carboni con 4 sostituenti diversi', 'Il numero di atomi di carbonio', 'Il numero di gruppi OH'],
          formula: ['Stereocentro = C sp³ con 4 sostituenti diversi', 'Ogni carbonio è uno stereocentro', 'Solo i C legati a O sono stereocentri'],
          ans: { kind: 'num', v: k, u: '', tol: 0.001 }, steps: [`${m}: ${k} stereocentr${k === 1 ? 'o' : 'i'} → fino a ${2 ** k} stereoisomeri.`], hint: 'Escludi C con due H, C carbonilici e C terminali CH₂OH.',
        }
      }),
      x('intermedio', 'Relazione tra stereoisomeri', (r) => {
        const L = [['D-glucosio e L-glucosio', 'Enantiomeri'], ['D-glucosio e D-galattosio', 'Epimeri (diastereoisomeri)'], ['D-glucosio e D-mannosio', 'Epimeri (diastereoisomeri)'], ['acido maleico (cis) e fumarico (trans)', 'Diastereoisomeri geometrici'], ['L-alanina e D-alanina', 'Enantiomeri'], ['glucosio e fruttosio', 'Isomeri di struttura (di gruppo funzionale)']] as const
        const [pair, ok] = r.pick(L)
        const all = Array.from(new Set(L.map((l) => l[1] as string)))
        const wrong = all.filter((a) => a !== ok)
        return {
          text: `Che relazione c’è tra ${pair}?`,
          ask: ['Il tipo di isomeria', 'La massa molare', 'Il punto di fusione'],
          formula: ['Speculari → enantiomeri; non speculari → diastereoisomeri; un solo centro diverso → epimeri', 'Stessa formula = enantiomeri', 'Isomeri = sempre stereoisomeri'],
          ans: { kind: 'mcq', opts: [ok, wrong[0], wrong[1]] }, steps: [`${pair}: ${ok.toLowerCase()}.`], hint: 'Confronta tutti gli stereocentri.',
        }
      }),
      x('esame', 'Numero di stereoisomeri', (r) => {
        const k = r.int(1, 5)
        return {
          text: `Una molecola senza piani di simmetria ha ${k} stereocentri. Quanti stereoisomeri può avere al massimo?`,
          ask: ['Il numero massimo di stereoisomeri', 'Il numero di enantiomeri per coppia', 'Il numero di carboni'],
          formula: [R`$2^n$`, R`$2n$`, R`$n^2$`],
          ans: { kind: 'num', v: 2 ** k, u: '', tol: 0.001 }, steps: [`2^${k} = ${2 ** k} (cioè ${2 ** (k - 1)} coppie di enantiomeri)`], hint: 'Ogni centro ha 2 configurazioni.',
          errs: k > 2 ? [[2 * k, 'Hai usato 2n: le combinazioni sono 2ⁿ.']] : [],
        }
      }),
    ],
  }),

  T('c5-reattivita', 'Reattività organica: radicali, carbocationi, SN1, SN2 ed eliminazioni', [
    'Rottura omolitica e reazioni radicaliche', 'Rottura eterolitica', 'Carbocationi e carbanioni e loro stabilità', 'Effetto induttivo elettron-donatore e attrattore', 'Delocalizzazione degli elettroni', 'Nucleofili ed elettrofili biologicamente rilevanti', 'Sostituzione nucleofila SN2 e SN1', 'Reazioni di eliminazione',
  ], {
    prereq: ['c5-carbonio', 'c5-stereo'],
    concepts: [
      c('rottura', 'Rotture di legame e intermedi', 'must',
        'Omolitica: ogni atomo tiene un elettrone → radicali (reazioni a catena: iniziazione, propagazione, terminazione; es. alogenazione degli alcani, perossidazione lipidica). Eterolitica: un atomo prende entrambi gli elettroni → ioni (carbocationi, carbanioni).',
        'Radicali liberi e danno ossidativo; meccanismi ionici delle reazioni biologiche.',
        'Stabilità dei carbocationi (e dei radicali): terziario > secondario > primario > metile. Carbanioni: ordine inverso.',
        'I gruppi alchilici sono elettron-donatori (+I, iperconiugazione) e stabilizzano la carica positiva; la risonanza (delocalizzazione) stabilizza ulteriormente (carbocatione allilico o benzilico).',
        'Invertire l’ordine di stabilità dei carbocationi.'),
      c('induttivo', 'Effetto induttivo e delocalizzazione', 'must',
        'Effetto induttivo: polarizzazione dei legami σ dovuta all’elettronegatività, decresce con la distanza. −I (attrattori): alogeni, O, N, NO₂, C=O. +I (donatori): gruppi alchilici. Delocalizzazione (risonanza): elettroni π distribuiti su più atomi, stabilizza la molecola.',
        'Spiega acidità (es. acidi alogenoacetici), stabilità degli intermedi.',
        'Un gruppo −I vicino a un COOH ne aumenta l’acidità.',
        'Le strutture di risonanza non sono in equilibrio: la molecola reale è un ibrido (anione carbossilato, legame peptidico, benzene).',
        'Pensare che le forme di risonanza si interconvertano nel tempo.'),
      c('nuel', 'Nucleofili ed elettrofili', 'must',
        'Nucleofilo: ricco di elettroni, dona un doppietto (OH⁻, H₂O, NH₃, ammine, RS⁻, RO⁻, CN⁻). Elettrofilo: povero di elettroni, accetta un doppietto (H⁺, carbocationi, carbonio carbonilico, carbonio legato a un alogeno).',
        'Ogni reazione polare è un attacco di un nucleofilo su un elettrofilo.',
        'Il nucleofilo “cerca” cariche positive; l’elettrofilo “cerca” elettroni.',
        'Esempi biologici: tiolati della cisteina, imidazolo dell’istidina, S-adenosilmetionina (SAM) come elettrofilo nelle metilazioni.',
        'Chiamare nucleofilo un carbocatione.'),
      c('sn', 'SN1, SN2 ed eliminazioni', 'must',
        R`SN2: un solo stadio, attacco dal lato opposto al gruppo uscente → inversione di configurazione; $v = k[\text{RX}][\text{Nu}]$; favorita su substrati primari e metilici, nucleofili forti. SN1: due stadi via carbocatione → racemizzazione; $v = k[\text{RX}]$; favorita su substrati terziari e solventi polari protici. Eliminazione (E1/E2): si forma un alchene perdendo H e X da carboni adiacenti; prevale l’alchene più sostituito (Zaitsev); favorita da basi forti e alte temperature.`,
        'Domanda d’esame classica: prevedere il meccanismo dal substrato.',
        'Primario → SN2. Terziario → SN1 (o E1/E2 con base forte). Secondario → entrambi.',
        'Buon gruppo uscente = base debole (I⁻ > Br⁻ > Cl⁻; difosfato nelle reazioni biologiche). Le metilazioni da SAM sono SN2.',
        'Attribuire la racemizzazione all’SN2.'),
    ],
    questions: [
      q('teoria', 'rottura', 'Quale carbocatione è più stabile?', ['Terziario', 'Secondario', 'Primario', 'Metilico'], 'Più gruppi alchilici donatori.'),
      q('teoria', 'sn', 'La reazione SN2 avviene con:', ['Inversione di configurazione', 'Racemizzazione', 'Ritenzione', 'Formazione di carbocatione'], 'Attacco dal retro.'),
      q('teoria', 'sn', 'Un alogenuro terziario in solvente polare protico reagisce preferibilmente con meccanismo:', ['SN1', 'SN2', 'Radicalico', 'Addizione elettrofila'], 'Carbocatione stabile, ingombro sterico.'),
      q('teoria', 'nuel', 'Quale specie è un elettrofilo?', [R`$\text{H}^+$`, R`$\text{OH}^-$`, R`$\text{NH}_3$`, R`$\text{CN}^-$`], 'Povero di elettroni.'),
      q('teoria', 'rottura', 'La rottura omolitica di un legame genera:', ['Radicali', 'Carbocationi', 'Carbanioni', 'Coppie di ioni'], 'Un elettrone a ciascuno.'),
      q('applicazione', 'sn', 'In una SN2, raddoppiando la concentrazione del nucleofilo la velocità:', ['Raddoppia', 'Non cambia', 'Quadruplica', 'Si dimezza'], 'v = k[RX][Nu].'),
      q('teoria', 'induttivo', 'Un gruppo con effetto −I legato vicino a un acido carbossilico:', ['Ne aumenta l’acidità', 'Ne diminuisce l’acidità', 'Non ha effetto', 'Lo trasforma in base'], 'Stabilizza l’anione.'),
      q('teoria', 'sn', 'Secondo Zaitsev, in un’eliminazione si forma preferibilmente:', ['L’alchene più sostituito', 'L’alchene meno sostituito', 'Un alchino', 'Un alcol'], 'Più stabile.'),
    ],
    exercises: [
      x('base', 'Quale meccanismo?', (r) => {
        const L = [['bromometano (CH₃Br) con OH⁻ in solvente aprotico', 'SN2'], ['1-bromobutano (primario) con CN⁻', 'SN2'], ['2-bromo-2-metilpropano (terziario) in acqua', 'SN1'], ['un alogenuro terziario con una base forte e calore', 'Eliminazione (E2)'], ['cloruro di terz-butile in etanolo/acqua', 'SN1']] as const
        const [s, ok] = r.pick(L)
        const all = ['SN2', 'SN1', 'Eliminazione (E2)', 'Addizione elettrofila']
        return {
          text: `Quale meccanismo prevale per ${s}?`,
          ask: ['Il meccanismo di reazione più probabile', 'Il prodotto finale esatto', 'La velocità assoluta'],
          formula: ['Primario → SN2; terziario → SN1/E; base forte + calore → E', 'Sempre SN2', 'Sempre SN1'],
          ans: { kind: 'mcq', opts: [ok, ...all.filter((a) => a !== ok).slice(0, 2)] }, steps: [`${s}: ${ok}.`], hint: 'Guarda il grado di sostituzione del carbonio che porta l’alogeno.',
        }
      }),
      x('intermedio', 'Ordine di stabilità', (r) => {
        const L = [['(CH₃)₃C⁺', 'CH₃CH₂⁺', 'CH₃⁺'], ['(CH₃)₂CH⁺', 'CH₃CH₂⁺', 'CH₃⁺'], ['carbocatione benzilico', 'carbocatione primario', 'carbocatione metilico']] as const
        const [a, b, cc] = r.pick(L)
        return {
          text: `Quale di questi carbocationi è il più stabile?`,
          ask: ['Il carbocatione più stabile', 'Il più reattivo', 'Il più grande'],
          formula: ['Più gruppi donatori e risonanza → più stabile', 'Più piccolo → più stabile', 'Metilico è il più stabile'],
          ans: { kind: 'mcq', opts: [a, b, cc] }, steps: [`${a} è stabilizzato da ${a.includes('benzil') ? 'risonanza con l’anello' : 'effetto induttivo e iperconiugazione dei gruppi alchilici'}.`], hint: 'Terziario > secondario > primario > metile; la risonanza aiuta.',
        }
      }),
      x('esame', 'Legge cinetica delle sostituzioni', (r) => {
        const mech = r.pick(['SN1', 'SN2'] as const); const fRX = r.pick([2, 3]); const fNu = r.pick([2, 3])
        const v = mech === 'SN2' ? fRX * fNu : fRX
        return {
          text: `Una reazione procede con meccanismo ${mech}. Se la concentrazione del substrato aumenta di ${fRX} volte e quella del nucleofilo di ${fNu} volte, di quante volte aumenta la velocità?`,
          ask: ['Il fattore di aumento della velocità', 'L’ordine globale', 'La stereochimica'],
          formula: mech === 'SN2' ? [R`$v = k[\text{RX}][\text{Nu}]$`, R`$v = k[\text{RX}]$`, R`$v = k[\text{Nu}]^2$`] : [R`$v = k[\text{RX}]$`, R`$v = k[\text{RX}][\text{Nu}]$`, R`$v = k[\text{Nu}]$`],
          ans: { kind: 'num', v, u: '×', tol: 0.001 }, steps: [mech === 'SN2' ? `SN2 è bimolecolare: ${fRX}·${fNu} = ${v}` : `SN1: lo stadio lento coinvolge solo il substrato → ×${fRX}`], hint: 'Chi partecipa allo stadio lento?',
          errs: mech === 'SN1' ? [[fRX * fNu, 'Nell’SN1 il nucleofilo non compare nella legge cinetica.']] : [[fRX, 'Nell’SN2 anche il nucleofilo è nello stadio lento.']],
        }
      }),
    ],
  }),

  T('c5-alcheni-aromatici', 'Alcheni, dieni coniugati e composti aromatici', [
    'Alcheni: struttura, nomenclatura, proprietà', 'Addizione elettrofila', 'Delocalizzazione elettronica e dieni coniugati', 'Idrocarburi aromatici e benzene', 'Eterocicli aromatici: pirimidine e purine', 'Regola di Hückel', 'Sostituzione elettrofila aromatica', 'Sostituenti attivanti e disattivanti', 'Tossicità dei composti aromatici',
  ], {
    prereq: ['c5-reattivita'],
    concepts: [
      c('alch', 'Alcheni e addizione elettrofila', 'must',
        R`Doppio legame C=C (σ + π), carboni sp², planari, rotazione impedita → isomeria cis/trans. Reazione tipica: addizione elettrofila al legame π (H–X, H₂O con catalisi acida, X₂, H₂). Markovnikov: l’H si lega al carbonio che ha già più H, perché si forma il carbocatione più stabile.`,
        'Idratazioni biologiche (fumarato → malato), acidi grassi insaturi.',
        'Markovnikov = passa per il carbocatione più sostituito.',
        R`Propene + HBr → 2-bromopropano (prodotto principale). Idrogenazione: alchene + H₂ (catalizzatore) → alcano (oli → margarine, con possibili grassi trans).`,
        'Applicare Markovnikov al contrario.'),
      c('coniug', 'Dieni coniugati e delocalizzazione', 'must',
        'Doppi legami alternati a legami semplici (coniugati): gli elettroni π sono delocalizzati su tutto il sistema, che è più stabile e assorbe luce a lunghezze d’onda maggiori all’aumentare della coniugazione.',
        'Carotenoidi, retinale (visione), clorofilla, tocoferolo (antiossidanti).',
        'Più lunga la coniugazione → assorbimento nel visibile → composti colorati.',
        'I sistemi coniugati stabilizzano anche radicali: per questo i polieni (carotenoidi) sono buoni antiossidanti.',
        'Confondere dieni coniugati (alternati) con cumulati o isolati.'),
      c('arom', 'Aromaticità e regola di Hückel', 'must',
        R`Un composto è aromatico se è ciclico, planare, completamente coniugato e ha $4n + 2$ elettroni π (2, 6, 10…). Benzene: 6 elettroni π delocalizzati, molto stabile. Eterocicli aromatici: piridina, pirrolo, imidazolo, pirimidina (C, T, U), purina (A, G).`,
        'Basi azotate, amminoacidi aromatici (Phe, Tyr, Trp), farmaci.',
        'Aromatici: 6 (benzene, piridina), 10 (naftalene) elettroni π. Antiaromatici: 4n (ciclobutadiene).',
        'L’aromaticità spiega perché il benzene dà sostituzione e non addizione.',
        'Considerare aromatico qualunque anello con doppi legami (es. cicloesene).'),
      c('sear', 'Sostituzione elettrofila aromatica', 'must',
        'L’anello attacca un elettrofilo, si forma un intermedio carico (complesso σ) e la perdita di H⁺ ripristina l’aromaticità: nitrazione, alogenazione, solfonazione, alchilazione/acilazione di Friedel–Crafts. Attivanti (−OH, −NH₂, −OCH₃, alchili): reazione più veloce, orientano orto/para. Disattivanti (−NO₂, −COOH, −CHO, −CN): più lenta, meta. Gli alogeni disattivano ma orientano orto/para.',
        'Metabolismo e tossicità dei composti aromatici.',
        'Donatori di elettroni attivano, attrattori disattivano.',
        'Tossicità: il benzene è mielotossico (leucemie); gli IPA (benzo[a]pirene) vengono ossidati dai citocromi P450 a epossidi che si legano al DNA.',
        'Dire che il benzene dà facilmente addizione come gli alcheni.'),
    ],
    questions: [
      q('applicazione', 'alch', 'Propene + HBr dà come prodotto principale:', ['2-bromopropano', '1-bromopropano', 'Propano', '1,2-dibromopropano'], 'Markovnikov.'),
      q('teoria', 'arom', 'Secondo Hückel un sistema è aromatico se ha:', [R`$4n+2$ elettroni π`, R`$4n$ elettroni π`, 'Almeno 3 doppi legami qualsiasi', 'Un anello a 6 atomi'], 'Ciclico, planare, coniugato.'),
      q('teoria', 'sear', 'Il benzene reagisce tipicamente per:', ['Sostituzione elettrofila', 'Addizione elettrofila', 'Sostituzione nucleofila', 'Eliminazione'], 'Conserva l’aromaticità.'),
      q('teoria', 'sear', 'Il gruppo −OH sull’anello benzenico è:', ['Attivante, orto/para orientante', 'Disattivante, meta orientante', 'Disattivante, orto/para', 'Senza effetto'], 'Donatore per risonanza.'),
      q('teoria', 'arom', 'Le basi citosina, timina e uracile derivano da:', ['Pirimidina', 'Purina', 'Benzene', 'Imidazolo soltanto'], 'Anello a 6.'),
      q('teoria', 'coniug', 'I carotenoidi sono colorati perché:', ['Hanno un lungo sistema di doppi legami coniugati', 'Contengono metalli', 'Sono aromatici', 'Sono carichi'], 'Assorbono nel visibile.'),
      q('teoria', 'alch', 'Il doppio legame C=C impedisce la rotazione a causa:', ['Del legame π', 'Del legame σ', 'Dell’ibridazione sp³', 'Delle forze di London'], 'Sovrapposizione laterale.'),
      n('applicazione', 'arom', 'Quanti elettroni π ha il naftalene?', 10, '', '4·2 + 2.', 0.001),
    ],
    exercises: [
      x('base', 'Aromatico o no?', (r) => {
        const L = [['benzene (6 elettroni π, ciclico, planare)', 'Aromatico'], ['piridina (6 elettroni π)', 'Aromatico'], ['ciclobutadiene (4 elettroni π)', 'Antiaromatico'], ['cicloesene (un solo doppio legame)', 'Non aromatico'], ['naftalene (10 elettroni π)', 'Aromatico'], ['cicloesano', 'Non aromatico']] as const
        const [m, ok] = r.pick(L)
        const all = ['Aromatico', 'Antiaromatico', 'Non aromatico']
        return {
          text: `Il ${m} è:`,
          ask: ['La classificazione aromatica', 'Il numero di carboni', 'La polarità'],
          formula: ['Ciclico + planare + coniugato + 4n+2 elettroni π', 'Basta un anello', 'Basta avere doppi legami'],
          ans: { kind: 'mcq', opts: [ok, ...all.filter((a) => a !== ok)] }, steps: [`${m}: ${ok.toLowerCase()}.`], hint: '4n + 2 → aromatico; 4n (coniugato, planare) → antiaromatico.',
        }
      }),
      x('intermedio', 'Prodotto di Markovnikov', (r) => {
        const L = [['propene + HCl', '2-cloropropano', '1-cloropropano', 'propano'], ['2-metilpropene + HBr', '2-bromo-2-metilpropano', '1-bromo-2-metilpropano', '2-metilpropano'], ['propene + H₂O (H⁺)', '2-propanolo', '1-propanolo', 'propanale']] as const
        const [rx, ok, w1, w2] = r.pick(L)
        return {
          text: `Qual è il prodotto principale della reazione ${rx}?`,
          ask: ['Il prodotto di addizione principale', 'Il meccanismo SN2', 'Il prodotto di eliminazione'],
          formula: ['Markovnikov: H al carbonio più idrogenato, via carbocatione più stabile', 'H al carbonio meno idrogenato', 'Si forma sempre l’alcano'],
          ans: { kind: 'mcq', opts: [ok, w1, w2] }, steps: ['L’H⁺ si lega al CH₂ terminale → carbocatione più sostituito.', `Il nucleofilo si lega al carbonio più sostituito → ${ok}.`], hint: 'Quale carbocatione è più stabile?',
        }
      }),
      x('esame', 'Effetto dei sostituenti', (r) => {
        const L = [['fenolo (–OH)', 'Più veloce, orto/para'], ['anilina (–NH₂)', 'Più veloce, orto/para'], ['toluene (–CH₃)', 'Più veloce, orto/para'], ['nitrobenzene (–NO₂)', 'Più lenta, meta'], ['acido benzoico (–COOH)', 'Più lenta, meta'], ['clorobenzene (–Cl)', 'Più lenta, orto/para']] as const
        const [m, ok] = r.pick(L)
        const all = ['Più veloce, orto/para', 'Più lenta, meta', 'Più lenta, orto/para', 'Più veloce, meta']
        return {
          text: `Rispetto al benzene, la nitrazione del ${m} è:`,
          ask: ['Velocità e orientazione della SEAr', 'Il tipo di legame', 'La solubilità'],
          formula: ['Donatori attivano (o/p), attrattori disattivano (meta); alogeni: disattivano ma o/p', 'Tutti i sostituenti attivano', 'Tutti orientano in meta'],
          ans: { kind: 'mcq', opts: [ok, ...all.filter((a) => a !== ok).slice(0, 2)] }, steps: [`${m}: ${ok.toLowerCase()}.`], hint: 'Il sostituente dona o sottrae elettroni all’anello?',
        }
      }),
    ],
  }),
]
