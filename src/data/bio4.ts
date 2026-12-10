import { T, c, q, b, x, L } from './dsl'

const uniq = (a: string[]) => Array.from(new Set(a)).slice(0, 5)

export const bio4 = [
  T('b4-mutazioni', 'Le mutazioni: tipi, cause ed effetti', [
    'Mutazioni geniche, cromosomiche e genomiche', 'Mutazioni puntiformi: sostituzioni, inserzioni, delezioni', 'Mutazioni spontanee e indotte', 'Effetti delle mutazioni sul prodotto genico', 'Mutazioni somatiche e germinali',
  ], {
    prereq: ['b3-traduzione'],
    lesson: [
      L('Livelli di mutazione', `Una **mutazione** è una variazione ereditabile della sequenza del DNA.

• **Geniche (puntiformi)**: interessano uno o pochi nucleotidi.
• **Cromosomiche (strutturali)**: delezioni, duplicazioni, **inversioni** (paracentriche/pericentriche), **traslocazioni** (reciproche o **robertsoniane**, fusione di due acrocentrici).
• **Genomiche (numeriche)**: variazioni del numero di cromosomi — **aneuploidie** (trisomie, monosomie, dovute a **non disgiunzione** in meiosi) e **poliploidie** (corredi interi in più, es. triploidia 69).

**Germinali** (nei gameti → trasmesse alla progenie) vs **somatiche** (solo nel clone di cellule derivato, es. tumori; non ereditate).`),
      L('Mutazioni puntiformi', `**Sostituzioni**:
• **transizione**: purina↔purina o pirimidina↔pirimidina (A↔G, C↔T);
• **transversione**: purina↔pirimidina.

Effetto sulla proteina:
• **silente (sinonima)**: il codone cambia ma codifica lo stesso amminoacido (spesso terza base, grazie alla degenerazione);
• **di senso (missenso)**: amminoacido diverso — conservativa o no. Es. **anemia falciforme**: GAG→GTG, Glu6→**Val** nella β-globina;
• **non senso**: si forma un **codone di stop** prematuro → proteina tronca (e mRNA spesso degradato per NMD).

**Inserzioni/delezioni** (indel): se il numero di nucleotidi **non è multiplo di 3** → **spostamento della cornice di lettura (frameshift)**: cambia tutta la sequenza a valle e spesso compare uno stop. Se multiplo di 3 → aggiunta/perdita di amminoacidi in fase (es. ΔF508 nella **fibrosi cistica**: delezione di 3 nt, perdita di una fenilalanina).

Le mutazioni in regioni regolatrici o nei siti di splicing possono alterare quantità o struttura del prodotto. Le **espansioni di triplette** (CAG nella corea di Huntington) sono mutazioni dinamiche.`),
      L('Cause', `**Spontanee**: errori di replicazione non corretti, **tautomeria** delle basi, **depurinazione**, **deaminazione** (C→U; 5-metil-C→T: i CpG sono punti caldi), danni ossidativi (8-oxo-G).

**Indotte** da **mutageni**:
• **fisici**: **UV** (dimeri di pirimidine), **radiazioni ionizzanti** (raggi X, γ: rotture a doppio filamento);
• **chimici**: analoghi di basi (5-bromouracile), agenti alchilanti, acido nitroso (deamina), **agenti intercalanti** (bromuro di etidio, acridine → frameshift);
• **biologici**: virus, trasposoni.

Il **test di Ames** valuta la mutagenicità di una sostanza con ceppi di Salmonella auxotrofi per l’istidina.`),
      L('Effetti funzionali', `• **Perdita di funzione** (loss of function): spesso **recessive** (basta una copia sana), ma possono essere dominanti per **aploinsufficienza** o **effetto dominante negativo** (la proteina mutata interferisce con quella normale, es. subunità di complessi).
• **Guadagno di funzione** (gain of function): tipicamente **dominanti** (es. attivazione di oncogeni come RAS).`),
    ],
    concepts: [
      c('puntiformi', 'Mutazioni puntiformi', 'must', 'Silenti, di senso, non senso; frameshift se indel non multiplo di 3.', 'Domande d’esame frequenti.', 'Non senso = stop prematuro; frameshift = cornice spostata.', 'Anemia falciforme Glu→Val; ΔF508 in fase.', 'Chiamare frameshift una delezione di 3 nt.'),
      c('livelli', 'Geniche, cromosomiche, genomiche', 'must', 'Puntiformi, strutturali (delezioni, inversioni, traslocazioni), numeriche (aneuploidie, poliploidie).', 'Classificazione richiesta.', 'Aneuploidia da non disgiunzione.', 'Robertsoniana = fusione di acrocentrici.', 'Confondere aneuploidia e poliploidia.'),
      c('cause', 'Mutageni', 'must', 'UV → dimeri; ionizzanti → rotture; intercalanti → frameshift; analoghi di basi.', 'Associazioni causa-effetto.', 'Spontanee: tautomeria, depurinazione, deaminazione.', 'Test di Ames.', 'Pensare che tutte le mutazioni siano dannose o indotte.'),
      c('effetti', 'Somatiche vs germinali, perdita vs guadagno', 'useful', 'Solo le germinali passano ai figli; LOF spesso recessive, GOF dominanti.', 'Ereditarietà e tumori.', 'Dominante negativo: la proteina mutata blocca la normale.', 'Aploinsufficienza.', 'Dire che una mutazione somatica si trasmette alla prole.'),
    ],
    questions: [
      q('teoria', 'puntiformi', 'Una mutazione che sostituisce un codone di un amminoacido con un codone di stop è detta:', ['non senso', 'di senso', 'silente', 'frameshift', 'transizione silente'], 'Proteina tronca.'),
      q('teoria', 'puntiformi', 'La delezione di un singolo nucleotide in un esone provoca tipicamente:', ['spostamento della cornice di lettura', 'una mutazione silente', 'la perdita di un solo amminoacido', 'una trisomia', 'una transizione'], 'Frameshift.'),
      q('teoria', 'puntiformi', 'Una transizione è la sostituzione di:', ['una purina con un’altra purina', 'una purina con una pirimidina', 'un nucleotide con due', 'un codone con uno stop', 'un cromosoma intero'], 'Es. A→G.'),
      q('teoria', 'livelli', 'La sindrome di Down da trisomia 21 libera è un esempio di mutazione:', ['genomica (aneuploidia)', 'puntiforme', 'poliploidia', 'frameshift', 'silente'], 'Non disgiunzione.'),
      q('teoria', 'cause', 'Gli agenti intercalanti come il bromuro di etidio causano soprattutto:', ['inserzioni o delezioni con frameshift', 'dimeri di timina', 'transizioni da deaminazione', 'poliploidie', 'metilazione dei CpG'], 'Si inseriscono tra le basi.'),
      q('teoria', 'cause', 'La radiazione UV danneggia il DNA principalmente formando:', ['dimeri di pirimidine', 'rotture a doppio filamento', 'legami crociati con le proteine', 'trisomie', 'basi alchilate'], 'Riparati dalla NER.'),
      q('teoria', 'effetti', 'Quale tipo di mutazione può essere trasmessa ai figli?', ['una mutazione presente nelle cellule della linea germinale', 'una mutazione in un epatocita', 'una mutazione in un linfocita maturo', 'qualsiasi mutazione somatica', 'una mutazione nei globuli rossi'], 'Solo i gameti.'),
      q('applicazione', 'puntiformi', 'Nell’anemia falciforme la sostituzione Glu→Val nella β-globina è una mutazione:', ['di senso (missenso)', 'non senso', 'frameshift', 'silente', 'cromosomica'], 'Un singolo amminoacido cambiato.'),
      q('teoria', 'puntiformi', 'Quali mutazioni NON alterano la cornice di lettura? 1) sostituzione di una base; 2) delezione di 3 nucleotidi; 3) inserzione di 1 nucleotide; 4) inserzione di 6 nucleotidi.', ['1, 2, 4', '1, 3', '2, 3, 4', '3', '1, 2, 3, 4'], 'Multipli di 3 mantengono la fase.'),
      b('teoria', 'puntiformi', 'Una sostituzione che non cambia l’amminoacido codificato è detta ____.', ['silente', 'sinonima'], 'Grazie alla degenerazione del codice.'),
      b('teoria', 'livelli', 'La fusione di due cromosomi acrocentrici a livello dei centromeri si chiama traslocazione ____.', ['robertsoniana'], 'Coinvolge 13, 14, 15, 21, 22.'),
      b('teoria', 'livelli', 'La mancata separazione di cromosomi omologhi o cromatidi in meiosi si chiama non ____.', ['disgiunzione'], 'Causa aneuploidie.'),
    ],
  }),

  T('b4-mendel', 'Mendel e l’ereditarietà dei caratteri', [
    'Leggi di Mendel', 'Dominanza, recessività, omozigosi ed eterozigosi', 'Genotipo e fenotipo', 'Dominanza incompleta e codominanza', 'Allelia multipla: gruppi sanguigni AB0', 'Geni associati e ricombinazione',
  ], {
    lesson: [
      L('Termini di base', `• **Gene**: unità ereditaria in un **locus** del cromosoma. **Allele**: forma alternativa dello stesso gene.
• **Omozigote**: due alleli uguali (AA o aa). **Eterozigote**: due alleli diversi (Aa).
• **Genotipo**: costituzione allelica. **Fenotipo**: carattere osservabile (dipende da genotipo e ambiente).
• **Dominante**: si manifesta anche in eterozigosi. **Recessivo**: solo in omozigosi.`),
      L('Le leggi di Mendel', `**1ª legge – dominanza / uniformità della F1**: incrociando due linee pure (AA × aa) tutti i figli F1 sono Aa e mostrano il fenotipo dominante.

**2ª legge – segregazione**: i due alleli di un gene si separano nella formazione dei gameti (ogni gamete ne riceve uno). F1 × F1 (Aa × Aa) → genotipi **1 AA : 2 Aa : 1 aa**, fenotipi **3 : 1**.

**3ª legge – assortimento indipendente**: alleli di geni diversi (su cromosomi diversi o molto lontani) segregano indipendentemente. Diibrido AaBb × AaBb → fenotipi **9 : 3 : 3 : 1**. AaBb produce 4 tipi di gameti in uguale proporzione (AB, Ab, aB, ab).

**Reincrocio (testcross)**: si incrocia un individuo a fenotipo dominante con un **omozigote recessivo**: se tutti i figli sono dominanti era AA; se 1:1 era Aa. AaBb × aabb → 1:1:1:1.

Regola utile: per geni indipendenti, **le probabilità si moltiplicano**. Es. probabilità di aabb da AaBb × AaBb = 1/4 × 1/4 = 1/16. Numero di gameti diversi = 2ⁿ, con n geni in eterozigosi.`),
      L('Eccezioni alla dominanza completa', `• **Dominanza incompleta**: l’eterozigote ha un fenotipo **intermedio** (bocca di leone: rosso × bianco → rosa; F2 1 rosso : 2 rosa : 1 bianco, rapporto fenotipico = genotipico).
• **Codominanza**: nell’eterozigote **si esprimono entrambi** gli alleli (gruppo sanguigno **AB**, sistema MN).`),
      L('Allelia multipla: AB0', `Il gene **I** ha tre alleli: **Iᴬ** e **Iᴮ** (codominanti tra loro, codificano glicosiltransferasi che aggiungono N-acetilgalattosammina o galattosio all’antigene H) e **i** (recessivo, enzima inattivo).

| Gruppo | Genotipi | Antigeni sui GR | Anticorpi nel plasma |
|---|---|---|---|
| A | IᴬIᴬ, Iᴬi | A | anti-B |
| B | IᴮIᴮ, Iᴮi | B | anti-A |
| AB | IᴬIᴮ | A e B | nessuno (ricevente universale) |
| 0 | ii | nessuno | anti-A e anti-B (donatore universale di GR) |

Esempio: Iᴬi × Iᴮi → figli A, B, AB, 0 ciascuno con probabilità 1/4.

Il fattore **Rh** (antigene D) è un sistema distinto: Rh+ dominante.`),
      L('Geni associati e ricombinazione', `Geni sullo **stesso cromosoma** tendono a essere ereditati insieme (**associazione**, linkage) e non seguono la 3ª legge. Il **crossing-over** in profase I (chiasmi) può separarli producendo **gameti ricombinanti**.

**Frequenza di ricombinazione** = ricombinanti / totale × 100. Più i geni sono lontani, più la frequenza è alta (massimo **50%**, equivalente all’assortimento indipendente). **1% di ricombinazione = 1 centimorgan (cM)**: base delle **mappe genetiche** (Morgan, Sturtevant).`),
    ],
    concepts: [
      c('leggi', 'Leggi di Mendel', 'must', 'Uniformità F1, segregazione (3:1), assortimento indipendente (9:3:3:1).', 'Calcoli di probabilità frequenti.', 'Probabilità di geni indipendenti si moltiplicano.', 'Testcross con l’omozigote recessivo.', 'Confondere rapporto genotipico 1:2:1 e fenotipico 3:1.'),
      c('dominanza', 'Dominanza incompleta e codominanza', 'must', 'Incompleta: fenotipo intermedio; codominanza: entrambi espressi.', 'Distinzione richiesta in esame.', 'AB è codominanza; rosa nella bocca di leone è incompleta.', 'Nella dominanza incompleta fenotipo = genotipo come rapporti.', 'Chiamare codominanza un fenotipo intermedio.'),
      c('ab0', 'Gruppi AB0', 'must', 'Tre alleli: Iᴬ, Iᴮ codominanti, i recessivo.', 'Esercizi di paternità e trasfusioni.', '0 = ii; AB = IᴬIᴮ.', 'Anticorpi naturali contro gli antigeni assenti.', 'Dire che due genitori A non possono avere un figlio 0.'),
      c('linkage', 'Associazione e ricombinazione', 'useful', 'Geni vicini sullo stesso cromosoma si ereditano insieme; crossing-over li separa.', 'Mappe genetiche.', '1% ricombinanti = 1 cM; massimo 50%.', 'Morgan in Drosophila.', 'Superare il 50% di ricombinazione.'),
    ],
    questions: [
      q('teoria', 'leggi', 'Dall’incrocio Aa × Aa (dominanza completa) il rapporto fenotipico atteso è:', ['3 : 1', '1 : 2 : 1', '1 : 1', '9 : 3 : 3 : 1', 'tutti dominanti'], 'Segregazione.'),
      q('teoria', 'leggi', 'Il reincrocio (testcross) consiste nell’incrociare un individuo a fenotipo dominante con:', ['un omozigote recessivo', 'un omozigote dominante', 'un eterozigote', 'un individuo della F1', 'un individuo qualsiasi'], 'Rivela il genotipo.'),
      q('teoria', 'dominanza', 'Il gruppo sanguigno AB è un esempio di:', ['codominanza', 'dominanza incompleta', 'epistasi', 'eredità legata all’X', 'pleiotropia'], 'Entrambi gli antigeni.'),
      q('teoria', 'dominanza', 'Piante a fiori rossi × bianchi danno una F1 tutta a fiori rosa. È un caso di:', ['dominanza incompleta', 'codominanza', 'dominanza completa', 'allelia multipla', 'associazione genica'], 'Fenotipo intermedio.'),
      q('applicazione', 'ab0', 'Una donna di gruppo A (Iᴬi) e un uomo di gruppo B (Iᴮi) possono avere figli di gruppo:', ['A, B, AB e 0', 'solo AB', 'solo A e B', 'solo A, B e AB', 'solo 0'], 'Ciascuno 1/4.'),
      q('applicazione', 'ab0', 'Un uomo di gruppo AB non può essere padre di un bambino di gruppo:', ['0', 'A', 'B', 'AB', 'A o B'], 'Trasmette sempre Iᴬ o Iᴮ.'),
      q('applicazione', 'leggi', 'Quanti tipi diversi di gameti produce un individuo AaBbCC (geni indipendenti)?', ['4', '2', '8', '6', '3'], '2² (CC omozigote).'),
      q('applicazione', 'leggi', 'Da AaBb × AaBb, qual è la probabilità di un figlio aabb?', ['1/16', '1/4', '3/16', '9/16', '1/8'], '1/4 × 1/4.'),
      q('teoria', 'linkage', 'Due geni con frequenza di ricombinazione del 12% distano:', ['12 centimorgan', '12 coppie di basi', '24 cM', '6 cM', '88 cM'], '1% = 1 cM.'),
      q('teoria', 'leggi', 'La seconda legge di Mendel (segregazione) ha la sua base cellulare:', ['nella separazione dei cromosomi omologhi in anafase I', 'nella replicazione del DNA', 'nella mitosi', 'nella citodieresi', 'nella fecondazione'], 'Un allele per gamete.'),
      b('teoria', 'leggi', 'Un individuo con due alleli diversi per lo stesso gene si dice ____.', ['eterozigote', 'eterozigoti'], 'Es. Aa.'),
      b('applicazione', 'leggi', 'Incrociando due diibridi AaBb (geni indipendenti) il rapporto fenotipico è 9:3:3:____.', ['1'], '1/16 doppio recessivo.'),
      b('teoria', 'ab0', 'Le persone di gruppo 0 hanno genotipo ____.', ['ii', 'i i', '00'], 'Omozigoti recessivi.'),
    ],
    exercises: [
      x('base', 'Probabilità in un monoibrido', (r) => {
        const cross = r.pick([['Aa', 'Aa', 1 / 4, 'aa'], ['Aa', 'aa', 1 / 2, 'aa'], ['Aa', 'Aa', 3 / 4, 'fenotipo dominante'], ['Aa', 'Aa', 1 / 2, 'Aa'], ['AA', 'Aa', 1 / 2, 'Aa']] as const)
        const pct = cross[2] * 100
        return {
          text: `Incrocio ${cross[0]} × ${cross[1]} (dominanza completa). Qual è la probabilità (in %) di un figlio ${cross[3]}?`,
          ask: [`Probabilità di ${cross[3]}`, 'Numero di figli totali', 'Probabilità di un gamete A'],
          formula: ['Quadrato di Punnett: ogni genitore dà ciascun allele con p = 1/2', 'Sommare le probabilità dei genitori', 'Sempre 3:1'],
          ans: { kind: 'num', v: pct, u: '%', tol: 0.001 },
          steps: [`Gameti: ${cross[0]} → ${cross[0][0]}, ${cross[0][1]}; ${cross[1]} → ${cross[1][0]}, ${cross[1][1]}`, `Combinazioni favorevoli → ${pct}%`], hint: 'Disegna il quadrato 2×2.',
          errs: [[75, 'Hai dato il rapporto 3:1 senza guardare il genotipo richiesto.'], [25, 'Controlla quanti riquadri del Punnett sono favorevoli.']].filter(([v]) => v !== pct) as [number, string][],
        }
      }),
      x('intermedio', 'Diibrido: probabilità combinata', (r) => {
        const a = r.pick([['Aa × Aa', 'aa', 1 / 4], ['Aa × Aa', 'A_', 3 / 4], ['Aa × aa', 'aa', 1 / 2]] as const)
        const bb = r.pick([['Bb × Bb', 'bb', 1 / 4], ['Bb × Bb', 'B_', 3 / 4], ['Bb × bb', 'Bb', 1 / 2]] as const)
        const p = a[2] * bb[2]
        const frac = `${Math.round(p * 16)}/16`
        return {
          text: `Geni A e B su cromosomi diversi. Per il gene A: ${a[0]}; per il gene B: ${bb[0]}. Qual è la probabilità di un figlio ${a[1]} ${bb[1]}?`,
          ask: ['Probabilità congiunta dei due caratteri', 'Rapporto 9:3:3:1 sempre', 'Numero di gameti'],
          formula: ['Geni indipendenti: P = P(A) × P(B)', 'P = P(A) + P(B)', 'P = 9/16 sempre'],
          ans: { kind: 'mcq', opts: uniq([frac, `${Math.round((a[2] + bb[2]) * 8)}/16`, '9/16', '1/16', '3/16', '1/2', '1/4']) },
          steps: [`P(${a[1]}) = ${a[2]}; P(${bb[1]}) = ${bb[2]}`, `P = ${a[2]} × ${bb[2]} = ${p} = ${frac}`], hint: 'Indipendenti → si moltiplicano.',
          errs: [],
        }
      }),
      x('intermedio', 'Gruppi sanguigni AB0', (r) => {
        const cs = [
          ['Iᴬi × Iᴮi', '0', 25], ['Iᴬi × Iᴮi', 'AB', 25], ['Iᴬi × Iᴬi', '0', 25], ['IᴬIᴮ × ii', 'A', 50], ['IᴬIᴮ × IᴬIᴮ', 'AB', 50], ['Iᴬi × ii', 'A', 50], ['IᴬIᴮ × Iᴬi', 'A', 50],
        ] as const
        const k = r.pick(cs)
        return {
          text: `Incrocio ${k[0]}. Qual è la probabilità (in %) che un figlio sia di gruppo ${k[1]}?`,
          ask: [`Probabilità del gruppo ${k[1]}`, 'Genotipo dei genitori', 'Probabilità del fattore Rh'],
          formula: ['Iᴬ e Iᴮ codominanti, i recessivo; quadrato di Punnett', 'Iᴬ dominante su Iᴮ', 'Gruppo 0 = Iᴬi'],
          ans: { kind: 'num', v: k[2], u: '%', tol: 0.001 },
          steps: [`Gameti di ciascun genitore con p = 1/2`, `Combinazioni che danno ${k[1]}: ${k[2]}%`], hint: 'Gruppo A = IᴬIᴬ o Iᴬi; 0 = ii.',
          errs: [],
        }
      }),
    ],
  }),

  T('b4-ambiente', 'Interazioni geniche, penetranza ed effetti ambientali', [
    'Interazione tra geni: epistasi', 'Penetranza ed espressività', 'Pleiotropia', 'Caratteri poligenici e multifattoriali', 'Influenza dell’ambiente sul fenotipo',
  ], {
    lesson: [
      L('Epistasi e interazioni', `Si ha **epistasi** quando un gene **maschera** l’effetto di un altro gene (non allelico). Esempi:
• **fenotipo Bombay**: individui hh non producono l’antigene H, precursore di A e B → appaiono di gruppo **0** anche se possiedono Iᴬ o Iᴮ;
• **albinismo**: l’assenza di melanina (cc) maschera i geni per il colore;
• colore del mantello nei labrador (gene E epistatico su B): F2 **9:3:4**. Epistasi dominante → 12:3:1; geni complementari → 9:7.`),
      L('Penetranza ed espressività', `• **Penetranza**: percentuale di individui con un dato genotipo che **manifestano** il fenotipo. Incompleta se < 100% (es. alcune mutazioni BRCA1).
• **Espressività variabile**: il fenotipo si manifesta ma con **gravità diversa** tra individui (es. neurofibromatosi, sindrome di Marfan).
• **Pleiotropia**: un **singolo gene** influenza **più caratteri** (es. Marfan: fibrillina → scheletro, occhi, aorta; fenilchetonuria).`),
      L('Caratteri poligenici e ambiente', `**Caratteri poligenici (quantitativi)**: dipendono da più geni con effetto additivo → distribuzione **continua** a campana (statura, colore della pelle). **Multifattoriali**: geni + ambiente (diabete di tipo 2, ipertensione, labio-palatoschisi).

Ambiente: temperatura (mantello del gatto siamese: enzima della tirosinasi termosensibile → estremità più scure), dieta (**fenilchetonuria**: la dieta povera di fenilalanina evita il danno neurologico), farmaci, esposizioni. **Norma di reazione**: gamma di fenotipi prodotti da un genotipo in ambienti diversi. Gemelli monozigoti permettono di stimare il contributo genetico (ereditabilità).`),
    ],
    concepts: [
      c('epistasi', 'Epistasi', 'must', 'Un gene maschera l’effetto di un altro gene non allelico.', 'Spiega rapporti 9:3:4, 9:7, 12:3:1.', 'Bombay: hh appare 0.', 'Diversa dalla dominanza, che riguarda alleli dello stesso gene.', 'Confondere epistasi e dominanza.'),
      c('penetranza', 'Penetranza, espressività, pleiotropia', 'must', 'Penetranza = % che manifesta; espressività = intensità; pleiotropia = un gene, molti effetti.', 'Domande di definizione.', 'Penetranza: “se”; espressività: “quanto”.', 'Marfan esempio di pleiotropia.', 'Scambiare penetranza ed espressività.'),
      c('poligenici', 'Caratteri poligenici e ambiente', 'useful', 'Più geni additivi → variazione continua; l’ambiente modula il fenotipo.', 'Malattie complesse.', 'Fenilchetonuria trattabile con la dieta.', 'Gatto siamese: enzima termosensibile.', 'Pensare che genotipo = fenotipo.'),
    ],
    questions: [
      q('teoria', 'epistasi', 'Si parla di epistasi quando:', ['un gene maschera l’espressione di un altro gene non allelico', 'un allele domina sull’altro dello stesso gene', 'un gene influenza più caratteri', 'due alleli si esprimono entrambi', 'un carattere dipende dall’ambiente'], 'Interazione tra geni.'),
      q('teoria', 'penetranza', 'La penetranza incompleta indica che:', ['non tutti gli individui con il genotipo mutato manifestano il fenotipo', 'il fenotipo ha gravità variabile', 'un gene ha più effetti', 'l’allele è recessivo', 'il gene è sull’X'], 'Percentuale < 100%.'),
      q('teoria', 'penetranza', 'La pleiotropia è:', ['l’effetto di un singolo gene su più caratteri fenotipici', 'il controllo di un carattere da parte di molti geni', 'la presenza di più alleli in una popolazione', 'la variazione di gravità', 'un tipo di mutazione'], 'Es. Marfan.'),
      q('teoria', 'poligenici', 'La statura umana mostra distribuzione continua perché è un carattere:', ['poligenico e influenzato dall’ambiente', 'monogenico dominante', 'legato all’X', 'mitocondriale', 'codominante'], 'Molti geni additivi.'),
      q('applicazione', 'epistasi', 'Un individuo con genotipo hh e Iᴬ Iᴮ risulterà fenotipicamente di gruppo:', ['0', 'AB', 'A', 'B', 'impossibile da determinare'], 'Fenotipo Bombay.'),
      q('teoria', 'epistasi', 'Un rapporto fenotipico 9:7 in F2 da diibrido indica:', ['geni complementari (epistasi doppia recessiva)', 'assortimento indipendente senza interazione', 'dominanza incompleta', 'geni associati completamente', 'eredità mitocondriale'], 'Entrambi i dominanti necessari.'),
      b('teoria', 'penetranza', 'La variazione della gravità di un fenotipo tra individui con lo stesso genotipo si chiama ____ variabile.', ['espressività', 'espressivita'], 'Diversa dalla penetranza.'),
      b('teoria', 'poligenici', 'I caratteri determinati da molti geni e dall’ambiente si dicono ____.', ['multifattoriali', 'multifattoriale'], 'Es. diabete di tipo 2.'),
    ],
  }),

  T('b4-cariotipo', 'Cariotipo, determinazione del sesso ed eredità legata al sesso', [
    'Il cariotipo umano', 'Cromosomi sessuali e determinazione del sesso', 'Ereditarietà legata all’X e all’Y', 'Inattivazione dell’X', 'Eredità mitocondriale', 'Principali anomalie cromosomiche',
  ], {
    lesson: [
      L('Cariotipo', `Il **cariotipo** è l’insieme dei cromosomi di una cellula, ordinati per dimensione e posizione del centromero, osservato in **metafase** (blocco con **colchicina**, colorazione a **bande G** con Giemsa).

Uomo: **46 cromosomi** = **22 coppie di autosomi** + **2 cromosomi sessuali** (XX femmina, XY maschio). Formula: 46,XX o 46,XY. Gameti: **23** cromosomi (aploidi, n).`),
      L('Determinazione del sesso', `Nei mammiferi il sesso è determinato dal **cromosoma Y**: il gene **SRY** (regione determinante il sesso) avvia lo sviluppo del **testicolo**; senza SRY la gonade diventa ovaio. Le regioni **pseudoautosomiche** di X e Y si appaiano in meiosi.

La donna produce solo gameti X; l’uomo gameti X o Y in proporzione 1:1 → è lo spermatozoo a determinare il sesso.`),
      L('Eredità legata al sesso', `**X-linked recessiva** (emofilia A, daltonismo, distrofia di Duchenne, deficit di G6PD):
• colpisce soprattutto i **maschi** (emizigoti: un solo X, XᵃY);
• **nessuna trasmissione padre → figlio maschio** (il padre dà Y al figlio);
• il padre malato trasmette l’allele a **tutte le figlie** (portatrici);
• madre portatrice (XᴬXᵃ) × padre sano: **50% dei figli maschi malati**, 50% delle figlie portatrici.

**X-linked dominante** (rachitismo ipofosfatemico): padre malato → **tutte le figlie malate**, nessun figlio.

**Y-linked (oloandrica)**: trasmessa solo di padre in figlio maschio.

**Inattivazione dell’X (ipotesi di Lyon)**: nelle femmine, all’inizio dello sviluppo embrionale, uno dei due X viene inattivato **a caso** in ogni cellula (lncRNA **Xist**) e diventa **corpo di Barr**; l’inattivazione è stabile nelle cellule figlie → le femmine sono **mosaici** (es. gatte calico). N. corpi di Barr = n. X − 1.

**Eredità mitocondriale**: il mtDNA è trasmesso **solo dalla madre** (i mitocondri dello spermatozoo sono eliminati); una madre colpita trasmette a tutti i figli, un padre colpito a nessuno. Eteroplasmia → gravità variabile (es. neuropatia ottica di Leber).`),
      L('Anomalie cromosomiche principali', `**Numeriche (aneuploidie)**, da **non disgiunzione** (rischio aumenta con l’età materna):
• **Sindrome di Down**: trisomia **21** (47,XX/XY,+21); ~4% da traslocazione robertsoniana;
• **Sindrome di Edwards**: trisomia **18**; **Patau**: trisomia **13**;
• **Sindrome di Klinefelter**: **47,XXY** (maschio, ipogonadismo, infertilità; 1 corpo di Barr);
• **Sindrome di Turner**: **45,X** (femmina, bassa statura, disgenesia gonadica; nessun corpo di Barr) — unica monosomia vitale;
• 47,XXX e 47,XYY.

**Strutturali**: delezione 5p (**cri du chat**), traslocazione 9;22 (**cromosoma Philadelphia**, leucemia mieloide cronica, gene di fusione BCR-ABL).`),
    ],
    concepts: [
      c('xlinked', 'Eredità legata all’X', 'must', 'Recessiva X: maschi colpiti, nessuna trasmissione padre→figlio.', 'Alberi e probabilità frequenti.', 'Madre portatrice: 50% dei maschi malati.', 'Padre malato: tutte le figlie portatrici.', 'Far ereditare l’X del padre ai figli maschi.'),
      c('cariotipo', 'Cariotipo e determinazione del sesso', 'must', '46 = 44 autosomi + XX/XY; SRY sul Y determina il testicolo.', 'Base della citogenetica.', 'Gameti con 23 cromosomi.', 'Metafase, colchicina, bande G.', 'Dire che l’uomo ha 23 coppie di autosomi.'),
      c('anomalie', 'Anomalie cromosomiche', 'must', 'Down +21, Edwards +18, Patau +13, Klinefelter XXY, Turner X0.', 'Associazioni tipiche.', 'Corpi di Barr = X − 1.', 'Philadelphia t(9;22).', 'Pensare che Klinefelter sia femmina.'),
      c('lyon', 'Inattivazione dell’X ed eredità mitocondriale', 'useful', 'Un X a caso inattivato (corpo di Barr); mtDNA solo materno.', 'Mosaicismo e trasmissione.', 'Xist avvia l’inattivazione.', 'Eteroplasmia mitocondriale.', 'Dire che il padre trasmette mitocondri.'),
    ],
    questions: [
      q('teoria', 'xlinked', 'Una malattia recessiva legata all’X:', ['non si trasmette mai da padre a figlio maschio', 'colpisce soprattutto le femmine', 'si trasmette solo di padre in figlio', 'richiede due copie dell’allele nei maschi', 'non compare mai nelle femmine'], 'Il padre dà l’Y ai figli.'),
      q('applicazione', 'xlinked', 'Madre portatrice di emofilia e padre sano: probabilità che un figlio MASCHIO sia emofiliaco?', ['50%', '25%', '100%', '0%', '75%'], 'Riceve uno dei due X materni.'),
      q('applicazione', 'xlinked', 'Padre daltonico e madre omozigote normale: le figlie saranno:', ['tutte portatrici sane', 'tutte daltoniche', 'metà daltoniche', 'tutte normali non portatrici', 'metà portatrici'], 'Ricevono l’X paterno.'),
      q('teoria', 'anomalie', 'La sindrome di Klinefelter ha cariotipo:', ['47,XXY', '45,X', '47,XX,+21', '47,XYY', '46,XX'], 'Maschio con un corpo di Barr.'),
      q('teoria', 'anomalie', 'La sindrome di Turner è caratterizzata da:', ['cariotipo 45,X', 'trisomia 13', 'cariotipo 47,XXY', 'delezione 5p', 'trisomia 18'], 'Monosomia vitale.'),
      q('teoria', 'cariotipo', 'Il gene responsabile della determinazione del sesso maschile si trova:', ['sul cromosoma Y (SRY)', 'sul cromosoma X', 'sul cromosoma 21', 'nel DNA mitocondriale', 'sull’autosoma 1'], 'Avvia lo sviluppo testicolare.'),
      q('teoria', 'lyon', 'Quanti corpi di Barr si osservano in una cellula 47,XXX?', ['2', '1', '3', '0', '4'], 'X − 1.'),
      q('teoria', 'lyon', 'Il DNA mitocondriale è trasmesso:', ['per via materna', 'per via paterna', 'da entrambi i genitori in parti uguali', 'solo ai figli maschi', 'secondo le leggi di Mendel'], 'Mitocondri dell’ovocita.'),
      q('teoria', 'cariotipo', 'Il cariotipo si osserva tipicamente bloccando le cellule in:', ['metafase con colchicina', 'interfase G1', 'fase S', 'telofase', 'G0'], 'Cromosomi massimamente condensati.'),
      q('teoria', 'anomalie', 'Quali sono aneuploidie? 1) trisomia 21; 2) 45,X; 3) triploidia 69,XXY; 4) 47,XXY.', ['1, 2, 4', '1, 2, 3, 4', '1, 3', '3', '2, 3'], 'La triploidia è poliploidia.'),
      b('teoria', 'cariotipo', 'Il cariotipo umano normale comprende ____ coppie di autosomi.', ['22'], 'Più XX o XY.'),
      b('teoria', 'lyon', 'Il cromosoma X inattivato visibile nel nucleo delle cellule femminili è detto corpo di ____.', ['barr'], 'Eterocromatina facoltativa.'),
      b('teoria', 'anomalie', 'La sindrome di Down è causata dalla trisomia del cromosoma ____.', ['21'], 'Rischio cresce con l’età materna.'),
    ],
    exercises: [
      x('base', 'Eredità recessiva legata all’X', (r) => {
        const cs = [
          ['madre portatrice (XᴬXᵃ) e padre sano (XᴬY)', 'un figlio maschio malato', 50],
          ['madre portatrice (XᴬXᵃ) e padre sano (XᴬY)', 'una figlia femmina malata', 0],
          ['madre portatrice (XᴬXᵃ) e padre malato (XᵃY)', 'una figlia femmina malata', 50],
          ['madre sana non portatrice (XᴬXᴬ) e padre malato (XᵃY)', 'una figlia portatrice', 100],
          ['madre sana non portatrice (XᴬXᴬ) e padre malato (XᵃY)', 'un figlio maschio malato', 0],
          ['madre portatrice (XᴬXᵃ) e padre sano (XᴬY)', 'un figlio (di sesso non noto) malato', 25],
        ] as const
        const k = r.pick(cs)
        return {
          text: `Malattia recessiva legata all’X: ${k[0]}. Qual è la probabilità (%) di ${k[1]}?`,
          ask: ['Probabilità richiesta', 'Genotipo della madre', 'Probabilità di avere un maschio'],
          formula: ['Il padre dà X alle figlie e Y ai figli; la madre un X a caso', 'Come un autosomico 3:1', 'Il padre dà X ai figli maschi'],
          ans: { kind: 'num', v: k[2], u: '%', tol: 0.001 },
          steps: ['Elenca i gameti: madre (Xᴬ o Xᵃ), padre (X o Y)', `Combinazioni favorevoli → ${k[2]}%`], hint: 'Distingui “un figlio maschio” da “un figlio” qualsiasi.',
          errs: [],
        }
      }),
      x('intermedio', 'Corpi di Barr e cromosomi', (r) => {
        const k = r.pick([['47,XXY', 1], ['45,X', 0], ['47,XXX', 2], ['46,XX', 1], ['48,XXXY', 2], ['46,XY', 0]] as const)
        return {
          text: `Quanti corpi di Barr si osservano nelle cellule somatiche di un individuo ${k[0]}?`,
          ask: ['Numero di corpi di Barr', 'Numero di autosomi', 'Sesso fenotipico'],
          formula: ['Corpi di Barr = numero di X − 1', 'Uguale al numero di X', 'Uguale al numero di Y'],
          ans: { kind: 'num', v: k[1], u: '', tol: 0.001 },
          steps: [`Cromosomi X: ${(k[0].match(/X/g) || []).length}`, `Corpi di Barr = ${k[1]}`], hint: 'Un solo X resta attivo.',
          errs: [[(k[0].match(/X/g) || []).length, 'Un X resta sempre attivo: sottrai 1.']].filter(([v]) => v !== k[1]) as [number, string][],
        }
      }),
    ],
  }),

  T('b4-alberi', 'Alberi genealogici e modalità di trasmissione', [
    'Analisi degli alberi genealogici', 'Eredità autosomica dominante', 'Eredità autosomica recessiva', 'Consanguineità e portatori',
  ], {
    prereq: ['b4-mendel', 'b4-cariotipo'],
    lesson: [
      L('Simboli', `Quadrato = maschio, cerchio = femmina, simbolo pieno = affetto, mezzo pieno o punto = portatore, linea orizzontale = unione, doppia linea = **consanguineità**, numeri romani = generazioni, freccia = **probando**.`),
      L('Autosomica dominante', `Esempi: **corea di Huntington**, acondroplasia, ipercolesterolemia familiare, neurofibromatosi, sindrome di Marfan, rene policistico dell’adulto.
• compare in **ogni generazione** (trasmissione verticale);
• ogni affetto ha di norma **un genitore affetto**;
• colpisce **maschi e femmine** in egual misura; anche **padre → figlio** maschio;
• Aa × aa → **50%** di figli affetti;
• due genitori affetti possono avere un figlio **sano** (Aa × Aa → 25% aa).`),
      L('Autosomica recessiva', `Esempi: **fibrosi cistica**, **anemia falciforme**, talassemie, **fenilchetonuria**, albinismo, malattia di Tay-Sachs.
• può **saltare generazioni** (distribuzione orizzontale, tra fratelli);
• gli affetti hanno di norma **genitori sani portatori** (Aa × Aa → **25%** affetti, 50% portatori, 25% sani non portatori);
• maschi e femmine colpiti ugualmente;
• frequente nella **consanguineità** (i parenti condividono più alleli).

Calcolo classico: un figlio **sano** di due portatori ha probabilità **2/3** di essere portatore (si esclude aa: AA 1, Aa 2).`),
      L('Come riconoscere la modalità', `1. Due genitori sani con un figlio affetto → **recessiva**. Se è una **figlia** affetta con padre sano → **autosomica** recessiva (non può essere X-recessiva).
2. Due genitori affetti con un figlio sano → **dominante**.
3. Trasmissione padre → figlio maschio → esclude l’X (autosomica o Y).
4. Prevalenza nei maschi, trasmissione tramite madri sane → **X-recessiva**.
5. Padre affetto con tutte le figlie affette e nessun figlio → **X-dominante**.
6. Trasmissione solo da madri a tutti i figli → **mitocondriale**.`),
    ],
    concepts: [
      c('ad', 'Autosomica dominante', 'must', 'Ogni generazione, 50% da Aa × aa, padre→figlio possibile.', 'Riconoscimento negli alberi.', 'Genitori affetti con figlio sano → dominante.', 'Huntington, Marfan, acondroplasia.', 'Confondere con X-dominante.'),
      c('ar', 'Autosomica recessiva', 'must', 'Salta generazioni, genitori portatori, 25% affetti.', 'Calcoli di rischio.', 'Fratello sano di un affetto: 2/3 portatore.', 'Consanguineità aumenta il rischio.', 'Usare 1/2 invece di 2/3 per il fratello sano.'),
      c('riconoscere', 'Riconoscere la modalità', 'must', 'Indizi: chi è affetto, genitori, trasmissione padre→figlio.', 'Domanda d’esame tipica sull’albero.', 'Figlia affetta da genitori sani → autosomica recessiva.', 'Mitocondriale: solo madri trasmettono.', 'Ignorare il sesso degli affetti.'),
    ],
    questions: [
      q('teoria', 'riconoscere', 'Due genitori sani hanno una figlia affetta. La modalità più probabile è:', ['autosomica recessiva', 'autosomica dominante', 'X-linked recessiva', 'Y-linked', 'X-linked dominante'], 'Il padre sano darebbe un X normale.'),
      q('teoria', 'riconoscere', 'Due genitori affetti hanno un figlio sano. La malattia è:', ['dominante', 'recessiva autosomica', 'X-linked recessiva', 'mitocondriale', 'sempre poligenica'], 'Entrambi eterozigoti.'),
      q('applicazione', 'ar', 'Due portatori sani di fibrosi cistica: probabilità che un figlio sia malato?', ['25%', '50%', '75%', '0%', '100%'], 'Aa × Aa.'),
      q('applicazione', 'ar', 'Il fratello sano di un bambino con fibrosi cistica (genitori sani) ha probabilità di essere portatore pari a:', ['2/3', '1/2', '1/4', '3/4', '1/3'], 'Escludiamo aa.'),
      q('applicazione', 'ad', 'Un uomo eterozigote per la corea di Huntington e una donna sana: probabilità di un figlio affetto?', ['50%', '25%', '100%', '0%', '75%'], 'Aa × aa.'),
      q('teoria', 'ad', 'Quali caratteristiche indicano un’eredità autosomica dominante? 1) presente in ogni generazione; 2) trasmissione padre-figlio; 3) affetti solo maschi; 4) affetti con almeno un genitore affetto.', ['1, 2, 4', '1, 2, 3, 4', '3, 4', '1, 3', '2, 3'], 'Sessi colpiti ugualmente.'),
      q('teoria', 'ar', 'La consanguineità aumenta soprattutto la frequenza di malattie:', ['autosomiche recessive', 'autosomiche dominanti', 'Y-linked', 'cromosomiche numeriche', 'da mutazioni somatiche'], 'Condivisione di alleli rari.'),
      b('teoria', 'riconoscere', 'Nell’albero genealogico l’individuo da cui parte l’indagine si chiama ____.', ['probando'], 'Indicato da una freccia.'),
      b('applicazione', 'ar', 'Due portatori sani (Aa × Aa): la probabilità di un figlio portatore è ____%.', ['50'], '2/4.'),
    ],
  }),
]
