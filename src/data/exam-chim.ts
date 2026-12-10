import { q, n, b } from './dsl'
import type { Question } from './types'

/** Domande in stile prova ufficiale (5 opzioni, combinazioni, completamenti) — Chimica e Propedeutica Biochimica. */
export const EXAM_CHIM: Record<string, Question[]> = {
  'c1-atomo': [
    n('applicazione', 'atomo', 'Quanti neutroni contiene il nuclide ⁴⁰Ca (Z = 20)?', 20, '', 'A − Z = 40 − 20.', 0.001),
    q('teoria', 'nq', 'Il numero massimo di elettroni nel livello n = 3 è:', ['18', '8', '9', '32', '6'], '2n².'),
    q('teoria', 'config', 'Secondo la regola di Hund, nei tre orbitali 2p l’azoto ha:', ['tre elettroni spaiati con spin parallelo', 'una coppia e un elettrone spaiato', 'tutti gli elettroni appaiati', 'due elettroni spaiati', 'nessun elettrone spaiato'], 'Massima molteplicità.'),
    q('teoria', 'atomo', 'Due isotopi dello stesso elemento differiscono per:', ['il numero di neutroni', 'il numero di protoni', 'il numero atomico', 'le proprietà chimiche', 'il numero di elettroni nell’atomo neutro'], 'Stesso Z.'),
  ],
  'c1-periodica': [
    q('teoria', 'proprieta', 'Lungo un periodo, da sinistra a destra, il raggio atomico:', ['diminuisce', 'aumenta', 'resta costante', 'prima aumenta poi diminuisce', 'dipende solo dal numero di massa'], 'Cresce la carica nucleare efficace.'),
    q('teoria', 'proprieta', 'L’elemento più elettronegativo è:', ['fluoro', 'ossigeno', 'cloro', 'azoto', 'cesio'], 'χ = 4,0.'),
    q('teoria', 'tavola', 'Gli elementi dello stesso gruppo hanno in comune:', ['la configurazione elettronica esterna', 'il numero atomico', 'il numero di livelli occupati', 'la massa atomica', 'il numero di neutroni'], 'Proprietà chimiche simili.'),
  ],
  'c1-mole': [
    n('applicazione', 'mole', 'Qual è la massa molecolare dello ione acetato CH₃COO⁻ (C = 12, H = 1, O = 16)?', 59, 'u', '2·12 + 3·1 + 2·16 = 59.', 0.001),
    n('applicazione', 'mole', 'Quante moli sono contenute in 90 g di glucosio (MM = 180)?', 0.5, 'mol', '90/180.', 0.001),
    q('teoria', 'mole', 'Secondo il principio di Avogadro, volumi uguali di gas diversi nelle stesse condizioni di T e p contengono:', ['lo stesso numero di molecole', 'la stessa massa', 'lo stesso numero di atomi', 'la stessa densità', 'lo stesso numero di elettroni'], 'Base della mole.'),
    q('applicazione', 'mole', 'In 2 moli di H₂O sono contenuti circa:', ['3,6 × 10²⁴ atomi', '1,2 × 10²⁴ atomi', '6,0 × 10²³ atomi', '36 atomi', '1,8 × 10²⁴ atomi'], '2 · 3 · 6,02 × 10²³.'),
  ],
  'c1-legami': [
    q('teoria', 'tipi', 'Nello ione ammonio NH₄⁺ uno dei legami N–H è:', ['dativo (di coordinazione)', 'ionico', 'metallico', 'a idrogeno', 'π'], 'Il doppietto dell’N lega H⁺.'),
    q('teoria', 'geom', 'Quale molecola è apolare pur avendo legami polari?', ['CO₂', 'H₂O', 'NH₃', 'HCl', 'CH₃OH'], 'Geometria lineare: i dipoli si annullano.'),
    q('teoria', 'ibrid', 'Il carbonio del gruppo carbonilico è ibridato:', ['sp²', 'sp³', 'sp', 'dsp²', 'non è ibridato'], 'Trigonale planare.'),
    b('teoria', 'sigmapi', 'Un doppio legame carbonio-carbonio è formato da un legame σ e un legame ____.', ['π', 'pi', 'pi greco'], 'Impedisce la rotazione.'),
  ],
  'c1-interazioni': [
    q('teoria', 'hbond', 'Il legame a idrogeno si forma tra un H legato a:', ['F, O o N e un doppietto di un altro atomo F, O o N', 'C e un atomo di carbonio', 'un metallo e un non metallo', 'S e un altro S', 'qualsiasi atomo e un catione'], 'Atomi piccoli ed elettronegativi.'),
    q('teoria', 'solidi', 'Il diamante è un solido:', ['covalente reticolare', 'ionico', 'molecolare', 'metallico', 'amorfo'], 'Rete di legami covalenti.'),
  ],
  'c1-nox': [
    q('applicazione', 'nox', 'Il numero di ossidazione dello zolfo in H₂SO₄ è:', ['+6', '+4', '−2', '+2', '+8'], '2(+1) + S + 4(−2) = 0.'),
    q('applicazione', 'nox', 'Il numero di ossidazione dell’idrogeno in NaH è:', ['−1', '+1', '0', '+2', '−2'], 'Idruro metallico.'),
    q('teoria', 'nomencl', 'L’anidride solforica reagendo con l’acqua forma:', ['acido solforico', 'acido solforoso', 'acido solfidrico', 'idrossido di zolfo', 'solfato di idrogeno gassoso'], 'SO₃ + H₂O → H₂SO₄.'),
  ],
  'c1-gas-liquidi': [
    q('teoria', 'liquidi', 'La tensione di vapore di un liquido:', ['aumenta con la temperatura', 'diminuisce con la temperatura', 'dipende dalla quantità di liquido', 'è massima allo zero assoluto', 'non dipende dalla natura del liquido'], 'Più molecole energetiche evaporano.'),
    q('teoria', 'liquidi', 'Un liquido bolle quando:', ['la sua pressione di vapore eguaglia la pressione esterna', 'raggiunge 100 °C', 'tutte le molecole hanno la stessa energia', 'la pressione esterna è nulla', 'evapora in superficie'], 'In montagna bolle prima.'),
    q('applicazione', 'leggi', 'A temperatura costante, una massa di gas passa da 1 atm a 4 atm. Il volume:', ['diventa 1/4', 'quadruplica', 'raddoppia', 'si dimezza', 'resta invariato'], 'Boyle.'),
    b('teoria', 'leggi', 'Durante l’inspirazione il volume della gabbia toracica aumenta e la pressione alveolare ____.', ['diminuisce', 'cala', 'scende'], 'Boyle.'),
  ],
  'c1-termo': [
    q('teoria', 'G', 'Una reazione con ΔH < 0 e ΔS > 0 è:', ['spontanea a qualsiasi temperatura', 'mai spontanea', 'spontanea solo ad alta T', 'spontanea solo a bassa T', 'all’equilibrio'], 'ΔG sempre negativo.'),
    q('teoria', 'G', 'Un processo endoergonico ha:', ['ΔG > 0', 'ΔG < 0', 'ΔH < 0', 'ΔS > 0', 'ΔG = 0'], 'Non spontaneo.'),
    q('teoria', 'H', 'Una reazione esotermica:', ['cede calore all’ambiente', 'assorbe calore', 'ha ΔH > 0', 'è sempre spontanea', 'ha sempre ΔS > 0'], 'ΔH < 0.'),
  ],
  'c2-soluzioni': [
    q('teoria', 'dalton', 'La legge di Dalton afferma che in una miscela di gas:', ['la pressione totale è la somma delle pressioni parziali', 'la solubilità di un gas è proporzionale alla sua pressione', 'il volume è proporzionale alla temperatura', 'i gas diffondono con velocità inversa alla radice della massa', 'pV è costante'], 'p_i = χ_i p_tot.'),
    q('teoria', 'henry', 'La legge di Henry spiega:', ['l’embolia gassosa nei subacquei che risalgono rapidamente', 'l’abbassamento crioscopico', 'la pressione osmotica', 'l’effetto tampone', 'la regola dell’ottetto'], 'Solubilità ∝ pressione parziale.'),
    q('teoria', 'miscele', 'Quale delle seguenti sostanze è un elettrolita forte?', ['cloruro di sodio', 'glucosio', 'urea', 'etanolo', 'acido acetico'], 'Completamente dissociato.'),
    b('teoria', 'miscele', 'Le soluzioni che conducono la corrente perché contengono ioni sono dette soluzioni ____.', ['elettrolitiche', 'di elettroliti'], 'NaCl, KCl…'),
  ],
  'c2-concentrazioni': [
    q('applicazione', 'conc', 'Si sciolgono 10 g di soluto in 90 g di acqua. La concentrazione è:', ['10% p/p', '11,1% p/p', '9% p/p', '10% p/V', '1% p/p'], '10/(10+90).'),
    n('applicazione', 'conc', 'Quante moli di NaCl ci sono in 500 mL di soluzione 0,2 M?', 0.1, 'mol', 'n = M · V.', 0.001),
    n('applicazione', 'dil', '100 mL di HCl 1 M vengono diluiti a 500 mL. La nuova molarità è:', 0.2, 'M', 'M₁V₁ = M₂V₂.', 0.001),
    n('applicazione', 'eq', 'Quanti milliequivalenti corrispondono a 2 mmol di Ca²⁺?', 4, 'mEq', 'mEq = mmol × carica.', 0.001),
  ],
  'c2-colligative': [
    q('teoria', 'def', 'Le proprietà colligative dipendono:', ['dal numero di particelle di soluto', 'dalla natura chimica del soluto', 'dalla massa molare del solvente soltanto', 'dal colore della soluzione', 'dalla carica del solvente'], 'Definizione.'),
    q('applicazione', 'ebcr', 'A parità di molalità, quale soluzione ha il punto di congelamento più basso?', ['CaCl₂', 'NaCl', 'glucosio', 'urea', 'saccarosio'], 'i = 3.'),
    q('teoria', 'raoult', 'Aggiungendo un soluto non volatile a un solvente, la pressione di vapore:', ['diminuisce', 'aumenta', 'resta uguale', 'si annulla', 'raddoppia'], 'Raoult.'),
  ],
  'c2-osmosi': [
    n('applicazione', 'pressione', 'Qual è l’osmolarità (Osm/L) di una soluzione 0,1 M di CaCl₂?', 0.3, 'Osm/L', '3 particelle × 0,1.', 0.001),
    q('teoria', 'tonicita', 'La soluzione fisiologica (NaCl 0,9%) rispetto ai globuli rossi è:', ['isotonica', 'ipotonica', 'ipertonica', 'emolizzante', 'iperosmotica'], '~300 mOsm/L.'),
    q('applicazione', 'tonicita', 'Globuli rossi immersi in una soluzione ipertonica:', ['perdono acqua e raggrinziscono', 'si gonfiano e scoppiano', 'non cambiano', 'assorbono sali', 'si dividono'], 'Crenazione.'),
    q('teoria', 'pressione', 'Un calo delle proteine plasmatiche (ipoalbuminemia) favorisce:', ['edema per riduzione della pressione oncotica', 'disidratazione cellulare', 'aumento della pressione oncotica', 'emolisi', 'alcalosi'], 'L’acqua passa nell’interstizio.'),
  ],
  'c3-reazioni': [
    n('applicazione', 'stechio', 'Nella reazione 2H₂ + O₂ → 2H₂O si mettono a reagire 4 mol di H₂ e 3 mol di O₂. Quante moli di acqua si formano?', 4, 'mol', 'H₂ limitante: 4 mol → 4 mol H₂O.', 0.001),
    q('teoria', 'cons', 'In una reazione chimica bilanciata si conservano:', ['il numero di atomi di ciascun elemento e la carica totale', 'il numero di molecole', 'il volume totale', 'il numero di moli', 'lo stato fisico'], 'Lavoisier.'),
    b('teoria', 'stechio', 'Il reagente che si esaurisce per primo e determina la quantità di prodotto si chiama reagente ____.', ['limitante'], 'Gli altri sono in eccesso.'),
    n('applicazione', 'stechio', 'Bilanciando C₃H₈ + O₂ → CO₂ + H₂O con i coefficienti minimi interi, il coefficiente dell’O₂ è:', 5, '', 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O.', 0.001),
  ],
  'c3-cinetica': [
    q('teoria', 'arrhenius', 'Secondo l’equazione di Arrhenius, all’aumentare della temperatura la costante cinetica:', ['aumenta esponenzialmente', 'diminuisce', 'resta costante', 'aumenta linearmente', 'si annulla'], 'k = A e^(−Ea/RT).'),
    q('teoria', 'cat', 'Un catalizzatore:', ['abbassa l’energia di attivazione senza modificare la costante di equilibrio', 'sposta l’equilibrio verso i prodotti', 'aumenta il ΔG della reazione', 'viene consumato nella reazione', 'rende spontanea una reazione con ΔG > 0'], 'Accelera diretta e inversa.'),
    q('applicazione', 'vel', 'Per v = k[A]²[B], se [A] raddoppia e [B] resta uguale la velocità:', ['quadruplica', 'raddoppia', 'resta uguale', 'triplica', 'diventa 8 volte'], 'Secondo ordine in A.'),
  ],
  'c3-equilibrio': [
    q('teoria', 'lechat', 'Per una reazione esotermica all’equilibrio, un aumento di temperatura:', ['sposta l’equilibrio verso i reagenti e diminuisce K', 'aumenta K', 'non modifica l’equilibrio', 'sposta verso i prodotti', 'raddoppia la velocità solo della reazione diretta'], 'Il calore è un “prodotto”.'),
    q('teoria', 'K', 'La costante di equilibrio di una reazione dipende:', ['solo dalla temperatura', 'dalle concentrazioni iniziali', 'dalla pressione', 'dalla presenza di catalizzatori', 'dal volume del recipiente'], 'Le concentrazioni cambiano, K no.'),
    q('applicazione', 'Q', 'Se il quoziente di reazione Q è maggiore di K, la reazione:', ['procede verso i reagenti', 'procede verso i prodotti', 'è all’equilibrio', 'si ferma', 'diventa irreversibile'], 'Q deve diminuire.'),
    q('applicazione', 'lechat', 'Per N₂ + 3H₂ ⇌ 2NH₃, un aumento di pressione:', ['sposta l’equilibrio verso NH₃', 'sposta verso N₂ e H₂', 'non ha effetto', 'cambia K', 'blocca la reazione'], 'Meno moli di gas a destra.'),
  ],
  'c3-kps': [
    q('teoria', 'kps', 'Il prodotto di solubilità Kps è:', ['una costante di equilibrio eterogeneo', 'la massa di sale disciolta', 'una costante di velocità', 'sempre maggiore di 1', 'indipendente dalla temperatura'], 'Il solido non compare.'),
    q('teoria', 'ione', 'L’aggiunta di NaCl a una soluzione satura di AgCl:', ['diminuisce la solubilità di AgCl', 'aumenta la solubilità di AgCl', 'non ha effetto', 'aumenta Kps', 'scioglie il precipitato'], 'Effetto dello ione comune.'),
    q('applicazione', 'kps', 'Per un sale del tipo AB₂ con solubilità s, Kps vale:', ['4s³', 's²', '2s²', 's³', '2s³'], 's·(2s)².'),
  ],
  'c4-ph': [
    q('teoria', 'teorie', 'Secondo Brønsted-Lowry una base è:', ['un accettore di protoni', 'un donatore di protoni', 'un accettore di doppietti elettronici', 'una sostanza che libera OH⁻ in acqua', 'un donatore di elettroni spaiati'], 'Lewis parla di doppietti.'),
    q('teoria', 'kw', 'L’autoprotolisi dell’acqua è descritta da:', ['2H₂O ⇌ H₃O⁺ + OH⁻', 'H₂O ⇌ H₂ + ½O₂', 'H₂O + H⁺ → H₃O⁺', 'H₂O ⇌ 2H⁺ + O²⁻', 'H₂O + OH⁻ → H₃O₂⁻'], 'Kw = 10⁻¹⁴.'),
    n('applicazione', 'forti', 'Qual è il pH di una soluzione 0,001 M di NaOH?', 11, '', 'pOH 3 → pH 11.', 0.001),
    q('teoria', 'teorie', 'Quale coppia è acido-base coniugata?', ['NH₄⁺ / NH₃', 'HCl / NaOH', 'H₃O⁺ / OH⁻', 'H₂SO₄ / SO₄²⁻', 'H₂CO₃ / CO₃²⁻'], 'Differiscono per un solo H⁺.'),
    b('teoria', 'teorie', 'Un acido e la base che si forma quando esso cede un protone costituiscono una coppia acido-base ____.', ['coniugata'], 'Brønsted.'),
  ],
  'c4-deboli': [
    q('teoria', 'poli', 'L’acido fosforico H₃PO₄ ha:', ['tre costanti di dissociazione', 'una sola costante', 'due costanti', 'nessuna costante perché è forte', 'quattro costanti'], 'Triprotico.'),
    n('applicazione', 'phdeb', 'Un acido debole 0,1 M ha Ka = 10⁻⁵. Il pH vale circa:', 3, '', '[H⁺] = √(10⁻⁶) = 10⁻³.', 0.001),
    q('teoria', 'ka', 'Fra due acidi deboli è più forte quello con:', ['pKa minore', 'pKa maggiore', 'Ka minore', 'massa molare maggiore', 'più atomi di ossigeno'], 'pKa = −log Ka.'),
    q('applicazione', 'phdeb', 'Una soluzione di acetato di sodio in acqua è:', ['basica', 'acida', 'neutra', 'tampone a pH 7', 'fortemente acida'], 'L’acetato è una base debole.'),
  ],
  'c4-tamponi': [
    q('applicazione', 'hh', 'Un tampone acetico contiene acido e acetato in concentrazioni uguali (pKa 4,76). Il pH è:', ['4,76', '7', '9,24', '2,38', '5,76'], 'log 1 = 0.'),
    q('teoria', 'sangue', 'Il principale tampone del plasma è:', ['CO₂/bicarbonato', 'fosfato', 'acetato', 'ammoniaca/ammonio', 'citrato'], 'Sistema aperto.'),
    q('teoria', 'sangue', 'L’iperventilazione provoca:', ['alcalosi respiratoria', 'acidosi respiratoria', 'acidosi metabolica', 'alcalosi metabolica', 'nessuna variazione di pH'], 'Si elimina CO₂.'),
    n('applicazione', 'hh', 'In un tampone con pKa 6,8 il rapporto [base]/[acido] è 10. Il pH vale:', 7.8, '', '6,8 + log 10.', 0.002),
  ],
  'c4-redox': [
    q('teoria', 'redox', 'In una reazione redox, l’ossidante:', ['acquista elettroni e si riduce', 'cede elettroni e si ossida', 'aumenta il proprio numero di ossidazione', 'è sempre l’ossigeno', 'non cambia numero di ossidazione'], 'Accettore di elettroni.'),
    n('applicazione', 'redox', 'Nella semireazione MnO₄⁻ → Mn²⁺, quanti elettroni acquista il manganese?', 5, '', 'Da +7 a +2.', 0.001),
    q('teoria', 'cella', 'In una pila, al catodo avviene:', ['la riduzione', 'l’ossidazione', 'la neutralizzazione', 'l’elettrolisi', 'la dissociazione del ponte salino'], 'Catodo positivo nella pila.'),
    q('teoria', 'nernst', 'La relazione tra energia libera e f.e.m. è:', ['ΔG = −nFΔE', 'ΔG = nFΔE', 'ΔG = −RT/ΔE', 'ΔG = ΔE/nF', 'ΔG = −nRTΔE'], 'ΔE > 0 ↔ spontanea.'),
  ],
  'c5-carbonio': [
    q('teoria', 'alcani', 'La formula generale degli alcani a catena aperta è:', ['CₙH₂ₙ₊₂', 'CₙH₂ₙ', 'CₙH₂ₙ₋₂', 'CₙHₙ', 'CₙH₂ₙ₊₁'], 'Saturi.'),
    q('teoria', 'alcani', 'Il cicloesano nella conformazione a sedia:', ['non presenta tensione d’anello', 'è planare', 'ha angoli di 120°', 'è molto instabile', 'non può avere sostituenti equatoriali'], 'Angoli ~109,5°.'),
    b('teoria', 'iupac', 'Il nome IUPAC di CH₃CH(CH₃)CH₂CH₃ è 2-metil____.', ['butano'], 'Catena principale di 4 C.'),
  ],
  'c5-stereo': [
    q('teoria', 'conv', 'Gli amminoacidi delle proteine, in proiezione di Fischer con il carbossile in alto, hanno il gruppo amminico:', ['a sinistra (serie L)', 'a destra (serie D)', 'in basso', 'in alto', 'sul piano'], 'L-amminoacidi.'),
    q('teoria', 'chir', 'Due enantiomeri differiscono per:', ['il verso di rotazione della luce polarizzata', 'il punto di fusione', 'la solubilità in acqua', 'la formula bruta', 'la massa molecolare'], 'Proprietà fisiche uguali in ambiente achirale.'),
    q('teoria', 'diast', 'D-glucosio e D-galattosio sono:', ['epimeri al C4', 'enantiomeri', 'anomeri', 'isomeri di struttura', 'identici'], 'Differiscono per un solo stereocentro.'),
    n('applicazione', 'chir', 'Quanti stereoisomeri può avere al massimo una molecola con 3 centri chirali?', 8, '', '2³.', 0.001),
  ],
  'c5-reattivita': [
    q('teoria', 'rottura', 'Il carbocatione più stabile è:', ['terziario', 'secondario', 'primario', 'metilico', 'vinilico'], 'Effetto induttivo e iperconiugazione.'),
    q('teoria', 'sn', 'La reazione SN2 su un carbonio chirale avviene con:', ['inversione di configurazione', 'racemizzazione', 'ritenzione', 'formazione di carbocatione', 'eliminazione'], 'Attacco dal retro.'),
    q('teoria', 'sn', 'Gli alogenuri terziari non danno SN2 a causa:', ['dell’ingombro sterico', 'della mancanza di gruppo uscente', 'dell’instabilità del carbocatione', 'della loro bassa polarità', 'dell’assenza di H in β'], 'Il nucleofilo non accede al C.'),
    b('teoria', 'nuel', 'Una specie ricca di elettroni che attacca centri poveri di elettroni si chiama ____.', ['nucleofilo', 'nucleofila'], 'Base di Lewis.'),
  ],
  'c5-alcheni-aromatici': [
    q('applicazione', 'alch', 'L’idratazione del propene in ambiente acido dà principalmente:', ['2-propanolo', '1-propanolo', 'propanale', 'acetone', 'acido propanoico'], 'Markovnikov.'),
    q('teoria', 'arom', 'Secondo la regola di Hückel un composto ciclico planare coniugato è aromatico se ha:', ['4n + 2 elettroni π', '4n elettroni π', 'un numero dispari di elettroni', 'solo legami singoli', 'almeno un eteroatomo'], 'Benzene: 6.'),
    q('teoria', 'sear', 'Il benzene reagisce tipicamente per:', ['sostituzione elettrofila', 'addizione elettrofila', 'sostituzione nucleofila', 'eliminazione', 'addizione radicalica'], 'Conserva l’aromaticità.'),
    q('teoria', 'arom', 'Quali basi azotate sono purine? 1) adenina; 2) guanina; 3) citosina; 4) timina.', ['1, 2', '3, 4', '1, 3', '2, 4', '1, 2, 3, 4'], 'Pirimidine: C, T, U.'),
  ],
  'c6-alcoli': [
    q('teoria', 'reaz', 'L’ossidazione di un alcol secondario produce:', ['un chetone', 'un’aldeide', 'un acido carbossilico', 'un etere', 'un alchene'], 'Nessun H oltre a quello sul C.'),
    q('teoria', 'fenoli', 'Il fenolo è più acido dell’etanolo perché:', ['lo ione fenossido è stabilizzato per risonanza', 'ha più atomi di ossigeno', 'è più volatile', 'forma legami a idrogeno più forti', 'il benzene è basico'], 'Carica delocalizzata.'),
    q('teoria', 'alc', 'La disidratazione di un alcol in ambiente acido a caldo porta a:', ['un alchene', 'un chetone', 'un acido', 'un estere', 'un’ammina'], 'Eliminazione.'),
    b('teoria', 'alc', 'L’ossidazione di due gruppi tiolici (–SH) forma un ponte ____.', ['disolfuro', 'disolfurico'], 'Cistina.'),
  ],
  'c6-ammine': [
    q('teoria', 'amm', 'Le ammine alifatiche sono basi più forti dell’anilina perché:', ['nell’anilina il doppietto dell’azoto è delocalizzato sull’anello', 'l’anilina ha più idrogeni', 'le ammine alifatiche sono aromatiche', 'l’anilina è un sale', 'l’azoto dell’anilina è sp³'], 'Risonanza.'),
    q('teoria', 'reaz', 'Le ammine secondarie reagendo con l’acido nitroso formano:', ['nitrosammine, potenzialmente cancerogene', 'ammidi', 'sali di diazonio stabili', 'immine', 'nitrili'], 'R₂N–N=O.'),
    b('teoria', 'amm', 'Il catione quaternario (CH₃)₃N⁺CH₂CH₂OH si chiama ____.', ['colina'], 'Parte della lecitina e dell’acetilcolina.'),
  ],
  'c6-carbonili': [
    q('teoria', 'addiz', 'Aldeide + alcol, in rapporto 1:1, forma:', ['un emiacetale', 'un acetale', 'un estere', 'un’immina', 'un etere'], 'Addizione nucleofila.'),
    q('teoria', 'alfa', 'La condensazione aldolica richiede:', ['almeno un idrogeno in α al carbonile', 'un gruppo carbossilico', 'un alcol terziario', 'un catalizzatore metallico', 'un anello aromatico'], 'Formazione dell’enolato.'),
    q('teoria', 'alfa', 'Il fosfoenolpiruvato è un esempio di:', ['forma enolica bloccata dal fosfato (tautomeria cheto-enolica)', 'emiacetale', 'base di Schiff', 'tioestere', 'lattone'], 'Composto ad alta energia.'),
    q('teoria', 'addiz', 'Aldeide + ammina primaria forma:', ['un’immina (base di Schiff)', 'un’ammide', 'un emiacetale', 'un nitrile', 'un’enammina terziaria'], 'Con perdita di acqua.'),
  ],
  'c6-acidi': [
    q('teoria', 'deriv', 'Quale derivato degli acidi carbossilici è il meno reattivo verso la sostituzione nucleofila acilica?', ['ammide', 'anidride', 'tioestere', 'estere', 'acil fosfato'], 'Stabilizzata per risonanza.'),
    q('teoria', 'ester', 'La condensazione di Claisen avviene tra esteri che possiedono:', ['un idrogeno in α', 'un gruppo amminico', 'un doppio legame coniugato', 'un anello aromatico', 'un gruppo ossidrilico in β'], 'Si forma l’enolato.'),
    q('teoria', 'ester', 'L’idrolisi basica di un estere (saponificazione):', ['è irreversibile e produce un carbossilato e un alcol', 'è reversibile', 'produce un’ammide', 'richiede catalisi acida', 'produce un’anidride'], 'Il carbossilato non reagisce con l’alcol.'),
    b('teoria', 'deriv', 'L’acetil-CoA contiene un legame ____ ad alta energia.', ['tioestere', 'tioesterico'], 'C(=O)–S.'),
  ],
  'c7-amminoacidi': [
    q('teoria', 'strutt', 'L’unico amminoacido proteico privo di centro chirale è:', ['glicina', 'alanina', 'prolina', 'serina', 'cisteina'], 'R = H.'),
    q('applicazione', 'acidobase', 'A un pH inferiore al punto isoelettrico, un amminoacido ha carica netta:', ['positiva', 'negativa', 'nulla', 'variabile a caso', 'sempre −2'], 'Gruppi protonati.'),
    q('teoria', 'strutt', 'Quali amminoacidi hanno catena laterale carica positivamente a pH 7? 1) lisina; 2) arginina; 3) aspartato; 4) glutammato.', ['1, 2', '3, 4', '1, 3', '2, 4', '1, 2, 3, 4'], 'Asp e Glu sono acidi.'),
    n('applicazione', 'acidobase', 'Un amminoacido con pKa₁ = 2,4 e pKa₂ = 9,6 (catena neutra) ha pI pari a:', 6, '', '(2,4 + 9,6)/2.', 0.001),
    b('teoria', 'acidobase', 'A pH fisiologico un amminoacido con catena neutra si trova in forma di ione dipolare o ____.', ['zwitterione', 'zwitterion'], 'NH₃⁺ e COO⁻.'),
  ],
  'c7-proteine': [
    q('teoria', 'pept', 'Il legame peptidico:', ['è planare e ha parziale carattere di doppio legame', 'permette la libera rotazione', 'è un legame estere', 'è un legame a idrogeno', 'è un legame ionico'], 'Risonanza.'),
    q('teoria', 'livelli', 'La struttura secondaria delle proteine è stabilizzata da:', ['legami a idrogeno tra i gruppi dello scheletro peptidico', 'ponti disolfuro', 'interazioni tra catene laterali lontane', 'legami ionici tra subunità', 'legami peptidici'], 'α-elica e foglietto β.'),
    q('teoria', 'livelli', 'L’emoglobina, formata da quattro subunità, possiede struttura:', ['quaternaria', 'solo primaria', 'solo secondaria', 'solo terziaria', 'fibrosa'], 'α₂β₂.'),
  ],
  'c7-carboidrati': [
    q('teoria', 'glicos', 'Quale disaccaride NON è riducente?', ['saccarosio', 'maltosio', 'lattosio', 'cellobiosio', 'isomaltosio'], 'Legame tra i due C anomerici.'),
    q('teoria', 'ciclo', 'Il fenomeno per cui gli anomeri α e β del glucosio si interconvertono in soluzione si chiama:', ['mutarotazione', 'racemizzazione', 'tautomeria', 'epimerizzazione enzimatica', 'idrolisi'], 'Passa per la forma aperta.'),
    q('teoria', 'glicos', 'Il legame glicosidico è chimicamente:', ['un acetale', 'un estere', 'un’ammide', 'un emiacetale', 'un etere semplice tra C non anomerici'], 'Dall’emiacetale + alcol.'),
    b('teoria', 'glicos', 'La cellulosa è formata da glucosio unito con legami β(1→____).', ['4'], 'Non digeribile dall’uomo.'),
  ],
  'c7-lipidi': [
    q('teoria', 'chol', 'Il colesterolo è formato da:', ['quattro anelli condensati con un ossidrile', 'glicerolo e tre acidi grassi', 'sfingosina e un acido grasso', 'una catena di isoprene lineare', 'glicerolo e due acidi grassi con fosfato'], 'Struttura steroidea.'),
    q('teoria', 'ag', 'Un doppio legame cis in un acido grasso:', ['abbassa il punto di fusione', 'innalza il punto di fusione', 'rende la catena rettilinea', 'rende l’acido grasso saturo', 'non ha effetti fisici'], 'Piega la catena.'),
    q('teoria', 'trig', 'I trigliceridi sono:', ['esteri del glicerolo con tre acidi grassi', 'ammidi della sfingosina', 'fosfolipidi', 'steroidi', 'glicolipidi'], 'Riserva energetica.'),
  ],
  'c7-nucleotidi': [
    q('teoria', 'dna', 'Nel DNA la coppia G≡C è unita da:', ['tre legami a idrogeno', 'due legami a idrogeno', 'un legame covalente', 'un ponte disolfuro', 'quattro legami a idrogeno'], 'A=T: due.'),
    q('teoria', 'nucl', 'In un nucleotide la base è legata allo zucchero con un legame:', ['N-glicosidico', 'fosfodiesterico', 'peptidico', 'O-glicosidico', 'estere carbossilico'], 'C1′–N.'),
    q('teoria', 'nucl', 'Il NAD⁺ accetta nelle ossidazioni:', ['uno ione idruro (2 elettroni e 1 protone)', 'un solo elettrone', 'due protoni senza elettroni', 'un gruppo fosfato', 'una molecola di ossigeno'], 'NADH + H⁺.'),
    n('applicazione', 'dna', 'Un DNA a doppio filamento contiene il 30% di adenina. Qual è la percentuale di guanina?', 20, '%', 'A = T = 30 → G + C = 40 → G = 20.', 0.001),
  ],
  'c7-modifiche': [
    q('teoria', 'danni', 'La deaminazione spontanea della citosina produce:', ['uracile', 'timina', 'guanina', 'ipoxantina', 'adenina'], 'Riconosciuto dalla uracile-DNA glicosilasi.'),
    q('teoria', 'antiox', 'Il glutatione svolge la funzione antiossidante grazie al gruppo:', ['tiolico della cisteina', 'carbossilico del glutammato', 'amminico della glicina', 'fenolico', 'fosfato'], 'GSH → GSSG.'),
    q('teoria', 'antiox', 'Il tocoferolo (vitamina E) protegge soprattutto:', ['i lipidi delle membrane dalla perossidazione', 'il DNA nucleare dalla deaminazione', 'le proteine dalla glicazione', 'l’RNA dall’idrolisi', 'il glucosio dall’ossidazione'], 'Liposolubile, interrompe le catene radicaliche.'),
  ],
}
