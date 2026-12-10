import { T, c, q, b, x, L } from './dsl'

const COD: Record<string, string> = { AUG: 'Met', UUU: 'Phe', UUC: 'Phe', GCU: 'Ala', GGC: 'Gly', AAA: 'Lys', GAU: 'Asp', UGG: 'Trp', CCC: 'Pro', UCA: 'Ser', CAU: 'His', GAA: 'Glu' }
const COMP: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G' }

const uniq = (a: string[]) => Array.from(new Set(a)).slice(0, 5)

export const bio3 = [
  T('b3-replicazione', 'La replicazione del DNA e la riparazione', [
    'La replicazione del DNA', 'Meccanismo semiconservativo', 'Forcella replicativa, filamento guida e ritardato', 'Le DNA polimerasi', 'Replicazione delle estremità dei cromosomi lineari: la telomerasi', 'Meccanismi di riparazione del DNA',
  ], {
    prereq: ['b1-acidinucleici'],
    lesson: [
      L('Semiconservativa', `Ogni nuova doppia elica contiene **un filamento parentale e uno neosintetizzato** (esperimento di **Meselson e Stahl**, con azoto pesante ¹⁵N e leggero ¹⁴N: dopo una generazione tutto il DNA ha densità intermedia; dopo due, metà intermedio e metà leggero).`),
      L('Origini e forcella', `La replicazione parte dalle **origini** (una nei batteri, migliaia negli eucarioti) e procede in modo **bidirezionale** con due **forcelle replicative**.

Proteine principali, nell’ordine d’azione:
• **elicasi**: apre la doppia elica rompendo i legami a idrogeno (usa ATP);
• **proteine SSB** (RPA negli eucarioti): stabilizzano il DNA a singolo filamento;
• **topoisomerasi** (girasi nei batteri): eliminano la tensione di superavvolgimento a monte della forcella;
• **primasi**: sintetizza un breve **primer a RNA** (le DNA polimerasi non possono iniziare da zero);
• **DNA polimerasi**: allunga il primer;
• **DNA ligasi**: sigilla le interruzioni formando il legame fosfodiesterico mancante.`),
      L('Filamento guida e ritardato', `Le DNA polimerasi sintetizzano **solo in direzione 5′→3′**, aggiungendo nucleotidi all’estremità **3′-OH**, e leggono lo stampo 3′→5′. Poiché i due filamenti sono antiparalleli:

• **filamento guida (leading)**: sintetizzato in modo **continuo**, nella stessa direzione in cui avanza la forcella;
• **filamento ritardato (lagging)**: sintetizzato in modo **discontinuo** in **frammenti di Okazaki** (100–200 nt negli eucarioti, 1000–2000 nei batteri), ognuno con il suo primer. I primer vengono poi rimossi (RNasi H / attività 5′→3′ esonucleasica della Pol I nei batteri), le lacune riempite e i frammenti uniti dalla **ligasi**.

L’energia per il legame viene dall’idrolisi del **pirofosfato** dei dNTP (desossinucleosidi trifosfato).`),
      L('Le DNA polimerasi', `**Batteri**: Pol III è la replicasi principale (alta processività grazie alla **pinza scorrevole**); Pol I rimuove i primer e riempie le lacune.

**Eucarioti**: Pol α (con primasi, inizia), **Pol ε** (filamento guida), **Pol δ** (filamento ritardato); la pinza scorrevole è **PCNA**. Pol γ replica il DNA mitocondriale.

**Correzione di bozze (proofreading)**: molte polimerasi hanno attività **esonucleasica 3′→5′** che rimuove il nucleotide sbagliato appena inserito. L’errore finale è di circa 1 su 10⁹–10¹⁰ basi grazie anche al mismatch repair.`),
      L('Estremità dei cromosomi lineari', `Dopo la rimozione dell’ultimo primer sul filamento ritardato rimane un tratto non replicato all’estremità 5′ del nuovo filamento → accorciamento. La **telomerasi** (trascrittasi inversa con RNA stampo) allunga il filamento 3′ protrudente; la primasi/polimerasi completa poi il filamento complementare.`),
      L('Riparazione del DNA', `Il DNA subisce danni continui (depurinazione, deaminazione della citosina in uracile, dimeri di timina da **UV**, ossidazione, rotture). Sistemi principali:

• **Riparazione diretta**: es. fotoliasi (non nell’uomo), MGMT che rimuove alchili dalla guanina.
• **Excisione di basi (BER)**: una **DNA glicosilasi** rimuove la singola base danneggiata (es. uracile); endonucleasi AP, polimerasi, ligasi.
• **Excisione di nucleotidi (NER)**: rimuove un tratto di filamento contenente lesioni ingombranti come i **dimeri di pirimidine da UV**. Difetti → **xeroderma pigmentoso**.
• **Mismatch repair (MMR)**: corregge errori di appaiamento sfuggiti al proofreading, riconoscendo il filamento neosintetizzato. Difetti → **sindrome di Lynch** (tumore del colon ereditario non poliposico).
• **Rotture a doppio filamento**: **ricombinazione omologa** (fedele, usa il cromatide fratello come stampo, in S/G2; BRCA1/2) oppure **giunzione delle estremità non omologhe (NHEJ)**, rapida ma soggetta a errori.`),
    ],
    concepts: [
      c('forcella', 'Forcella replicativa', 'must', 'Elicasi, SSB, topoisomerasi, primasi, polimerasi, ligasi.', 'Domande frequenti su “quale enzima fa cosa”.', 'Polimerasi solo 5′→3′ e serve un primer con 3′-OH.', 'Okazaki sul ritardato; ligasi li unisce.', 'Dire che la ligasi apre la doppia elica o che la polimerasi sintetizza 3′→5′.'),
      c('semicons', 'Replicazione semiconservativa', 'must', 'Ogni figlia: un filamento vecchio, uno nuovo.', 'Meselson–Stahl.', 'Dopo 2 generazioni in ¹⁴N: 50% ibrido, 50% leggero.', 'Esclude i modelli conservativo e dispersivo.', 'Pensare che una doppia elica sia tutta nuova.'),
      c('ripara', 'Riparazione del DNA', 'must', 'BER (basi), NER (dimeri UV), MMR (appaiamenti errati), HR/NHEJ (rotture doppie).', 'Associazioni con malattie.', 'UV → NER → xeroderma pigmentoso; MMR → Lynch; HR → BRCA.', 'La ricombinazione omologa usa il cromatide fratello.', 'Confondere NER e BER.'),
      c('polim', 'DNA polimerasi e fedeltà', 'useful', 'Proofreading 3′→5′ esonucleasico.', 'Spiega la bassa frequenza di errori.', 'Pol ε guida, Pol δ ritardato, PCNA pinza.', 'Pol III e Pol I nei batteri.', 'Confondere attività 3′→5′ esonucleasica con la sintesi.'),
    ],
    questions: [
      q('teoria', 'forcella', 'Quale enzima unisce i frammenti di Okazaki?', ['DNA ligasi', 'DNA elicasi', 'primasi', 'topoisomerasi', 'telomerasi'], 'Forma il legame fosfodiesterico.'),
      q('teoria', 'forcella', 'La primasi sintetizza:', ['un breve innesco di RNA', 'un innesco di DNA', 'l’intero filamento ritardato', 'le ripetizioni telomeriche', 'proteine SSB'], 'La polimerasi allunga da un 3′-OH.'),
      q('teoria', 'forcella', 'Il filamento ritardato è sintetizzato in modo discontinuo perché:', ['la DNA polimerasi sintetizza solo in direzione 5′→3′ e i filamenti sono antiparalleli', 'manca l’elicasi su quel filamento', 'la primasi è assente', 'è stampo per l’RNA', 'contiene uracile'], 'Frammenti di Okazaki.'),
      q('teoria', 'semicons', 'Nell’esperimento di Meselson e Stahl, dopo due generazioni in ¹⁴N si osservano:', ['50% DNA ibrido e 50% DNA leggero', '100% DNA ibrido', '100% DNA pesante', '25% pesante, 50% ibrido, 25% leggero', '100% DNA leggero'], 'Semiconservativa.'),
      q('teoria', 'ripara', 'I dimeri di timina indotti dai raggi UV sono riparati principalmente da:', ['riparazione per escissione di nucleotidi (NER)', 'mismatch repair', 'giunzione di estremità non omologhe', 'telomerasi', 'DNA primasi'], 'Difetti: xeroderma pigmentoso.'),
      q('teoria', 'ripara', 'La sindrome di Lynch è associata a difetti di:', ['mismatch repair', 'NER', 'telomerasi', 'topoisomerasi', 'DNA ligasi'], 'Cancro colorettale ereditario non poliposico.'),
      q('teoria', 'polim', 'L’attività di correzione di bozze delle DNA polimerasi è un’attività:', ['esonucleasica 3′→5′', 'endonucleasica di restrizione', 'polimerasica 3′→5′', 'elicasica', 'ligasica'], 'Rimuove il nucleotide errato.'),
      q('teoria', 'forcella', 'Quali affermazioni sulla replicazione sono corrette? 1) è semiconservativa; 2) negli eucarioti parte da molte origini; 3) la polimerasi richiede un innesco; 4) la polimerasi sintetizza 3′→5′.', ['1, 2, 3', '1, 2, 3, 4', '2, 3, 4', '1, 4', '3, 4'], 'Sintesi sempre 5′→3′.'),
      q('teoria', 'ripara', 'Le rotture a doppio filamento in fase G2 sono riparate fedelmente tramite:', ['ricombinazione omologa con il cromatide fratello', 'NHEJ esclusivamente', 'escissione di basi', 'fotoliasi', 'mismatch repair'], 'BRCA1/2 coinvolti.'),
      b('teoria', 'forcella', 'I brevi frammenti di DNA del filamento ritardato si chiamano frammenti di ____.', ['okazaki'], 'Ciascuno con il proprio primer.'),
      b('teoria', 'forcella', 'L’enzima che srotola la doppia elica rompendo i legami a idrogeno è la ____.', ['elicasi'], 'Usa ATP.'),
      b('teoria', 'forcella', 'La DNA polimerasi aggiunge nucleotidi all’estremità ____ del filamento in crescita.', ["3'", '3', '3′', "3'-oh", '3′-oh'], 'Direzione 5′→3′.'),
      b('teoria', 'ripara', 'L’enzima che rimuove una singola base danneggiata nella BER si chiama DNA ____.', ['glicosilasi'], 'Crea un sito AP.'),
    ],
    exercises: [
      x('base', 'Filamento complementare', (r) => {
        const s = Array.from({ length: 6 }, () => r.pick(['A', 'T', 'G', 'C'])).join('')
        const comp = s.split('').reverse().map((ch) => COMP[ch]).join('')
        const wrong = s.split('').map((ch) => COMP[ch]).join('')
        return {
          text: `Il filamento di DNA 5′-${s}-3′ fa da stampo. Scrivi il filamento complementare in direzione 5′→3′.`,
          ask: ['Il complementare letto 5′→3′', 'Il trascritto di mRNA', 'La sequenza amminoacidica'],
          formula: ['Complementare (A–T, G–C) e antiparallelo: si rovescia', 'Solo complementare, stesso verso', 'Uguale allo stampo'],
          ans: { kind: 'mcq', opts: uniq([comp, wrong, s, s.split('').reverse().join(''), comp.replace(/T/g, 'U'), comp.slice(1) + comp[0], wrong.slice(1) + wrong[0]]) },
          steps: [`Complementare base per base: 3′-${wrong}-5′`, `Letto da 5′ a 3′: 5′-${comp}-3′`], hint: 'Antiparallelo: ricorda di invertire il verso.',
          errs: [],
        }
      }),
    ],
  }),

  T('b3-geni-procarioti', 'Il gene e la regolazione nei procarioti: l’operone lac', [
    'Il gene: definizione', 'Struttura e regolazione dei geni procariotici', 'L’operone del lattosio',
  ], {
    lesson: [
      L('Cos’è un gene', `Un **gene** è un segmento di DNA che contiene l’informazione per un prodotto funzionale (una **catena polipeptidica** o un **RNA** funzionale come rRNA, tRNA, miRNA), comprensivo delle sequenze necessarie alla sua espressione (promotore, regioni regolatrici).`),
      L('Geni procariotici', `• Promotore riconosciuto dalla **RNA polimerasi** con il **fattore σ** (sequenze −10 “TATAAT” e −35).
• Geni spesso organizzati in **operoni**: più geni a funzione correlata, sotto un unico promotore, trascritti in un **mRNA policistronico**.
• **Niente introni**, niente nucleo: **trascrizione e traduzione sono accoppiate** (i ribosomi iniziano a tradurre mentre l’mRNA è ancora in sintesi).
• Terminazione Rho-dipendente o Rho-indipendente (forcina ricca in GC).`),
      L('L’operone lac (Jacob e Monod)', `Componenti: **promotore**, **operatore**, tre geni strutturali **lacZ** (β-galattosidasi: scinde il lattosio in glucosio + galattosio), **lacY** (permeasi), **lacA** (transacetilasi). Il gene **lacI**, con promotore proprio, codifica il **repressore**, prodotto costitutivamente.

**Regolazione negativa (inducibile)**:
• **senza lattosio**: il repressore si lega all’**operatore** e blocca la RNA polimerasi → geni spenti;
• **con lattosio**: l’**allolattosio** (induttore) si lega al repressore, ne cambia la conformazione e lo stacca dall’operatore → trascrizione possibile.

**Regolazione positiva (repressione da catabolita)**: quando il **glucosio è basso**, l’**AMPc** sale e si lega alla proteina **CAP** (CRP); il complesso CAP–AMPc si lega vicino al promotore e **aumenta** il legame della RNA polimerasi.

Risultato: **trascrizione massima solo con lattosio presente E glucosio assente**. Con entrambi presenti, livello basso (il batterio preferisce il glucosio).

Confronto: l’operone **trp** è **reprimibile**: il triptofano (corepressore) attiva il repressore che spegne l’operone quando il triptofano abbonda.`),
    ],
    concepts: [
      c('lac', 'Operone lac', 'must', 'Repressore su operatore; allolattosio induce; CAP–AMPc attiva se manca glucosio.', 'Tipico quesito a combinazioni di condizioni.', 'Massima espressione: lattosio sì, glucosio no.', 'lacI ha promotore proprio ed è costitutivo.', 'Dire che il repressore si lega al promotore o che il glucosio attiva l’operone.'),
      c('operone', 'Operoni e geni procariotici', 'must', 'Più geni, un promotore, mRNA policistronico; trascrizione e traduzione accoppiate.', 'Differenza chiave dagli eucarioti.', 'Nessun introne, fattore σ per il promotore.', 'trp: operone reprimibile.', 'Attribuire splicing ai batteri.'),
    ],
    questions: [
      q('teoria', 'lac', 'In E. coli l’operone lac è trascritto al massimo quando:', ['il lattosio è presente e il glucosio è assente', 'sono presenti sia lattosio sia glucosio', 'il glucosio è presente e il lattosio assente', 'mancano entrambi', 'il repressore è legato all’operatore'], 'Induzione + attivazione CAP.'),
      q('teoria', 'lac', 'Il repressore lac si lega a:', ['operatore', 'promotore di lacZ come fattore σ', 'gene lacI', 'ribosoma', 'AMPc'], 'Impedisce la trascrizione.'),
      q('teoria', 'lac', 'L’induttore naturale dell’operone lac è:', ['l’allolattosio', 'il glucosio', 'l’AMPc', 'il triptofano', 'il galattosio-6-fosfato'], 'Isomero del lattosio.'),
      q('teoria', 'lac', 'Il complesso CAP–AMPc:', ['aumenta il legame della RNA polimerasi al promotore quando il glucosio è scarso', 'reprime l’operone in assenza di lattosio', 'scinde il lattosio', 'è codificato da lacY', 'è un fattore di terminazione'], 'Regolazione positiva.'),
      q('teoria', 'operone', 'Un mRNA policistronico:', ['contiene l’informazione per più polipeptidi', 'contiene introni', 'ha un cappuccio 5′', 'è tipico dei geni nucleari umani', 'non viene tradotto'], 'Tipico degli operoni.'),
      q('applicazione', 'lac', 'Un mutante con repressore incapace di legare l’allolattosio (in assenza di glucosio) avrà l’operone:', ['sempre spento, anche con lattosio', 'sempre acceso', 'acceso solo con glucosio', 'acceso solo senza lattosio', 'regolato normalmente'], 'Il repressore resta sull’operatore.'),
      q('applicazione', 'lac', 'Un mutante privo di operatore funzionale (repressore normale) mostra:', ['espressione costitutiva di lacZ, Y, A', 'nessuna espressione', 'espressione solo con allolattosio', 'espressione solo con glucosio', 'espressione del solo lacI'], 'Il repressore non può legarsi.'),
      q('teoria', 'operone', 'Nei batteri trascrizione e traduzione:', ['possono avvenire contemporaneamente nel citoplasma', 'sono separate dall’involucro nucleare', 'avvengono nel nucleolo', 'richiedono lo splicing', 'avvengono nei mitocondri'], 'Accoppiamento.'),
      b('teoria', 'lac', 'Il gene lacZ codifica l’enzima β-____.', ['galattosidasi'], 'Idrolizza il lattosio.'),
      b('teoria', 'lac', 'Il tratto di DNA a cui si lega il repressore si chiama ____.', ['operatore'], 'Tra promotore e geni strutturali.'),
      b('teoria', 'operone', 'La subunità della RNA polimerasi batterica che riconosce il promotore è il fattore ____.', ['sigma', 'σ'], 'Sequenze −10 e −35.'),
    ],
  }),

  T('b3-trascrizione-euc', 'Geni eucariotici, RNA polimerasi e regolazione della trascrizione', [
    'Struttura e regolazione dei geni eucariotici', 'Le RNA polimerasi eucariotiche', 'Fattori generali di trascrizione', 'Elementi regolativi: enhancer e silencer', 'Fattori di trascrizione specifici',
  ], {
    lesson: [
      L('Struttura del gene eucariotico', `Un gene eucariotico codificante comprende:
• **promotore core** (es. **TATA box** ~−25/−30, iniziatore) dove si assembla l’apparato basale;
• elementi prossimali (CAAT box, GC box);
• **esoni** (presenti nell’mRNA maturo) e **introni** (rimossi con lo splicing);
• **5′ UTR** e **3′ UTR** (non tradotte, ma presenti nell’mRNA), segnale di poliadenilazione (AAUAAA);
• **elementi regolatori distali**: **enhancer** (aumentano la trascrizione) e **silencer** (la riducono), che funzionano **a distanza** (anche decine di kb), **indipendentemente dall’orientamento** e da monte o valle del gene, grazie al ripiegamento del DNA ad ansa.

I geni eucariotici sono di norma **monocistronici**.`),
      L('Le tre RNA polimerasi', `• **RNA pol I** (nucleolo): rRNA 28S, 18S, 5,8S (precursore 45S).
• **RNA pol II** (nucleoplasma): **mRNA**, la maggior parte di snRNA, miRNA. La coda C-terminale (CTD) della sua subunità maggiore viene fosforilata durante inizio ed allungamento e coordina la maturazione.
• **RNA pol III**: **tRNA**, **rRNA 5S**, U6 snRNA, altri piccoli RNA.

Le RNA polimerasi **non richiedono primer**, sintetizzano 5′→3′ usando come stampo il filamento antisenso (stampo); l’RNA ha la stessa sequenza del filamento codificante (con U al posto di T). La **α-amanitina** inibisce soprattutto la pol II.`),
      L('Fattori generali e specifici', `**Fattori generali di trascrizione** (per pol II: TFIIA, B, D, E, F, H): necessari per qualsiasi promotore. **TFIID** contiene **TBP** che lega la TATA box e piega il DNA; **TFIIH** ha attività elicasica e **chinasica** (fosforila la CTD, permettendo l’avvio). Insieme alla polimerasi formano il **complesso di preinizio**.

**Fattori di trascrizione specifici** (attivatori/repressori): proteine con un **dominio di legame al DNA** (motivi elica-giro-elica, dita di zinco, cerniera di leucine, elica-ansa-elica) e un **dominio di attivazione**. Legano enhancer/silencer e agiscono tramite il **Mediatore** e reclutando coattivatori (es. HAT) o corepressori (HDAC). Esempi: recettori degli ormoni steroidei, p53, CREB. La combinazione di fattori presenti in una cellula determina il suo profilo di espressione → **differenziamento**.`),
    ],
    concepts: [
      c('polimerasi', 'RNA polimerasi I, II, III', 'must', 'I: rRNA grandi; II: mRNA; III: tRNA e 5S rRNA.', 'Associazione tipica d’esame.', '5S rRNA è della pol III, non della I.', 'α-amanitina blocca la pol II.', 'Attribuire i tRNA alla pol II.'),
      c('enhancer', 'Enhancer e silencer', 'must', 'Elementi distali, attivi a distanza e in qualsiasi orientamento.', 'Regolazione tessuto-specifica.', 'Agiscono tramite fattori specifici e ansa del DNA.', 'Mediatore collega attivatori e polimerasi.', 'Pensare che un enhancer debba stare subito a monte del promotore.'),
      c('fattori', 'Fattori di trascrizione', 'must', 'Generali (TFII…, TBP su TATA) e specifici (attivatori, repressori).', 'Inizio della trascrizione.', 'TFIIH fosforila la CTD della pol II.', 'Domini: dita di zinco, leucine zipper, HTH, HLH.', 'Confondere fattori generali e specifici.'),
    ],
    questions: [
      q('teoria', 'polimerasi', 'Quale RNA polimerasi trascrive i geni che codificano proteine?', ['RNA polimerasi II', 'RNA polimerasi I', 'RNA polimerasi III', 'primasi', 'trascrittasi inversa'], 'Produce pre-mRNA.'),
      q('teoria', 'polimerasi', 'L’rRNA 5S è sintetizzato da:', ['RNA polimerasi III', 'RNA polimerasi I', 'RNA polimerasi II', 'RNA polimerasi mitocondriale', 'telomerasi'], 'Separato dal precursore 45S.'),
      q('teoria', 'enhancer', 'Un enhancer:', ['può agire a grande distanza dal promotore e in entrambi gli orientamenti', 'deve trovarsi esattamente a −25', 'è un tratto di mRNA', 'è un introne obbligatoriamente', 'lega direttamente i ribosomi'], 'Il DNA si ripiega ad ansa.'),
      q('teoria', 'fattori', 'La TATA box è riconosciuta da:', ['TBP, componente di TFIID', 'TFIIH', 'il fattore σ', 'la proteina CAP', 'il repressore lac'], 'Inizio dell’assemblaggio.'),
      q('teoria', 'fattori', 'La fosforilazione del dominio C-terminale (CTD) della RNA polimerasi II è operata da:', ['TFIIH', 'TBP', 'TFIIB', 'il Mediatore', 'la poli(A) polimerasi'], 'Attività chinasica.'),
      q('teoria', 'polimerasi', 'Quali caratteristiche sono comuni alle RNA polimerasi? 1) sintesi 5′→3′; 2) non richiedono primer; 3) usano ribonucleotidi; 4) hanno proofreading efficiente come la DNA pol III.', ['1, 2, 3', '1, 2, 3, 4', '2, 4', '1, 4', '3, 4'], 'Il loro tasso di errore è più alto.'),
      q('teoria', 'fattori', 'Un motivo strutturale di legame al DNA dei fattori di trascrizione è:', ['dita di zinco', 'foglietto β-barile di porina', 'dominio SH2', 'sequenza KDEL', 'segnale di localizzazione mitocondriale'], 'Anche leucine zipper, HTH, HLH.'),
      b('teoria', 'polimerasi', 'L’RNA polimerasi I è localizzata nel ____.', ['nucleolo'], 'Trascrive gli rRNA grandi.'),
      b('teoria', 'enhancer', 'Gli elementi regolatori che riducono la trascrizione a distanza si chiamano ____.', ['silencer', 'silenziatori'], 'Opposti agli enhancer.'),
      b('teoria', 'fattori', 'Il complesso proteico che collega gli attivatori legati all’enhancer alla RNA polimerasi II è il ____.', ['mediatore'], 'Coattivatore.'),
    ],
  }),

  T('b3-maturazione-rna', 'Maturazione, splicing ed esportazione dell’RNA', [
    'Maturazione dell’RNA', 'Il cappuccio 5′ e la poliadenilazione', 'Lo splicing e lo splicing alternativo', 'Esportazione degli mRNA', 'Maturazione di rRNA e tRNA', 'RNA non codificanti: miRNA',
  ], {
    lesson: [
      L('Cappuccio e coda', `Il pre-mRNA (trascritto primario) viene modificato **co-trascrizionalmente** nel nucleo:

• **Cappuccio 5′**: una **7-metilguanosina** legata con un ponte **5′-5′ trifosfato**. Protegge dalle esonucleasi, serve all’esportazione e al riconoscimento da parte del ribosoma (eIF4E).
• **Poliadenilazione 3′**: il trascritto viene tagliato ~20 nt a valle del segnale **AAUAAA** e la **poli(A) polimerasi** aggiunge **senza stampo** ~200 adenine. Coda poli(A) → stabilità, esportazione, traduzione.`),
      L('Splicing', `Gli **introni** vengono rimossi e gli **esoni** uniti dallo **spliceosoma**, formato da **snRNP** (U1, U2, U4, U5, U6: snRNA + proteine).

Sequenze riconosciute: sito 5′ (**GU**), **punto di ramificazione** (una **A**), sito 3′ (**AG**) — regola GU-AG. Meccanismo in due **transesterificazioni**: l’OH 2′ dell’A di ramificazione attacca il sito 5′ formando un **cappio (lariat)**; poi l’OH 3′ dell’esone a monte attacca il sito 3′ e unisce gli esoni. Esistono anche introni **autocatalitici** (ribozimi).

**Splicing alternativo**: da un solo gene si ottengono diversi mRNA (esclusione/inclusione di esoni, siti alternativi) → **più proteine da un gene**; spiega perché ~20.000 geni producono molte più proteine. È regolato in modo tessuto-specifico.`),
      L('Esportazione', `Solo gli mRNA maturi (cappuccio, poli(A), splicing completo, marcati da proteine come il complesso EJC) escono dal nucleo attraverso i **pori nucleari**, con il recettore **NXF1/TAP** (esportazione degli mRNA **indipendente da Ran**). Gli altri RNA (tRNA, subunità ribosomali) usano esportine Ran-dipendenti.`),
      L('rRNA e tRNA', `**rRNA**: la pol I produce nel nucleolo un precursore **45S** che viene tagliato in **18S, 5,8S, 28S** e modificato (metilazioni del 2′-OH, pseudouridine) grazie agli **snoRNA**. Il 5S arriva dalla pol III. Le subunità ribosomali si assemblano nel nucleolo con le proteine ribosomali importate dal citoplasma e vengono esportate: **40S** (18S) e **60S** (28S + 5,8S + 5S). Ribosoma eucariotico **80S**; batterico **70S** (30S + 50S).

**tRNA**: tagliati alle estremità (RNasi P, ribozima), aggiunta della sequenza **CCA** al 3′ (sito di attacco dell’amminoacido), rimozione di eventuali introni, molte basi modificate.`),
      L('miRNA', `I **microRNA** (~22 nt) sono RNA non codificanti che regolano l’espressione **post-trascrizionale**: trascritti come pri-miRNA (pol II) → tagliati nel nucleo da **Drosha** (pre-miRNA a forcina) → esportati (esportina 5) → tagliati da **Dicer** nel citoplasma → un filamento caricato sul complesso **RISC** (proteina **Argonauta**). Si appaiano (spesso parzialmente) alla **3′ UTR** dell’mRNA bersaglio e ne **inibiscono la traduzione** o ne causano la **degradazione**. Un miRNA può regolare centinaia di mRNA. Gli siRNA agiscono in modo simile ma con appaiamento perfetto (taglio).`),
    ],
    concepts: [
      c('cap', 'Cappuccio 5′ e coda poli(A)', 'must', '7-metilguanosina con legame 5′-5′; poli(A) senza stampo dopo AAUAAA.', 'Stabilità, esportazione, traduzione.', 'Entrambi aggiunti nel nucleo durante la trascrizione.', 'eIF4E lega il cappuccio.', 'Dire che la coda poli(A) è codificata nel gene.'),
      c('splicing', 'Splicing e splicing alternativo', 'must', 'Spliceosoma (snRNP) rimuove introni; GU…A…AG; lariat.', 'Più proteine da un gene.', 'Esoni restano, introni via.', 'Introni autocatalitici = ribozimi.', 'Pensare che lo splicing avvenga nel citoplasma.'),
      c('mirna', 'miRNA', 'must', 'Drosha → Dicer → RISC; legano la 3′ UTR e reprimono.', 'Regolazione post-trascrizionale.', 'Non codificano proteine.', 'Argonauta è il cuore del RISC.', 'Dire che i miRNA attivano la traduzione.'),
      c('rrna', 'Maturazione di rRNA e tRNA', 'useful', '45S → 18S, 5,8S, 28S nel nucleolo; tRNA con CCA al 3′.', 'Biogenesi dei ribosomi.', '80S = 40S + 60S; 70S = 30S + 50S.', 'snoRNA guidano le modifiche.', 'Sommare i coefficienti S come se fossero masse.'),
    ],
    questions: [
      q('teoria', 'splicing', 'Lo splicing alternativo consente di:', ['ottenere più proteine diverse da un unico gene', 'aggiungere la coda poli(A)', 'replicare il DNA', 'correggere le mutazioni', 'esportare i tRNA'], 'Combinazioni diverse di esoni.'),
      q('teoria', 'splicing', 'Lo spliceosoma è costituito da:', ['snRNA e proteine (snRNP)', 'solo proteine enzimatiche', 'rRNA 28S', 'miRNA e Argonauta', 'DNA e istoni'], 'U1, U2, U4, U5, U6.'),
      q('teoria', 'cap', 'Il cappuccio 5′ dell’mRNA eucariotico è:', ['una 7-metilguanosina legata con ponte trifosfato 5′-5′', 'una sequenza di adenine', 'una sequenza CCA', 'una timina metilata', 'una tripletta AUG'], 'Protegge e permette l’inizio della traduzione.'),
      q('teoria', 'cap', 'La coda poli(A):', ['è aggiunta senza stampo dalla poli(A) polimerasi dopo il taglio a valle di AAUAAA', 'è codificata da una sequenza di timine nel gene', 'è aggiunta nel citoplasma dai ribosomi', 'si trova all’estremità 5′', 'è tipica dei tRNA'], 'Circa 200 A.'),
      q('teoria', 'mirna', 'I microRNA regolano l’espressione genica principalmente:', ['legando la 3′ UTR degli mRNA bersaglio e inibendone traduzione o stabilità', 'legando gli enhancer del DNA', 'tagliando gli introni', 'aggiungendo il cappuccio', 'metilando gli istoni'], 'Tramite RISC.'),
      q('teoria', 'mirna', 'Nella biogenesi dei miRNA, l’enzima citoplasmatico che produce il duplex maturo è:', ['Dicer', 'Drosha', 'RNasi P', 'poli(A) polimerasi', 'trascrittasi inversa'], 'Drosha agisce nel nucleo.'),
      q('teoria', 'rrna', 'La subunità maggiore del ribosoma eucariotico contiene gli rRNA:', ['28S, 5,8S e 5S', '18S e 5S', '16S e 23S', '28S e 18S', 'solo 5,8S'], 'Subunità 60S.'),
      q('teoria', 'rrna', 'All’estremità 3′ di tutti i tRNA maturi si trova la sequenza:', ['CCA', 'AUG', 'AAUAAA', 'GU', 'TTAGGG'], 'Lega l’amminoacido.'),
      q('teoria', 'splicing', 'Quali eventi avvengono nel nucleo? 1) aggiunta del cappuccio; 2) splicing; 3) poliadenilazione; 4) traduzione.', ['1, 2, 3', '1, 2, 3, 4', '2, 3', '1, 4', '4'], 'La traduzione è citoplasmatica.'),
      b('teoria', 'splicing', 'La struttura ramificata formata dall’introne durante lo splicing si chiama ____.', ['lariat', 'cappio'], 'Grazie al 2′-OH della A di ramificazione.'),
      b('teoria', 'splicing', 'Le sequenze dell’RNA che vengono rimosse durante lo splicing si chiamano ____.', ['introni', 'introne'], 'Gli esoni rimangono.'),
      b('teoria', 'rrna', 'Il precursore degli rRNA 18S, 5,8S e 28S nell’uomo ha coefficiente di sedimentazione ____S.', ['45'], 'Trascritto dalla pol I.'),
    ],
  }),

  T('b3-traduzione', 'Codice genetico, tRNA, ribosomi e sintesi proteica', [
    'Il codice genetico', 'Struttura e funzione dei tRNA', 'Le amminoacil-tRNA sintetasi', 'I ribosomi', 'Inizio, allungamento e terminazione della traduzione', 'Controllo della traduzione',
  ], {
    lesson: [
      L('Il codice genetico', `Ogni **codone** è una **tripletta** di nucleotidi dell’mRNA. Le combinazioni sono 4³ = **64**: **61 codificano amminoacidi**, **3 sono di stop** (**UAA, UAG, UGA**). **AUG** è il codone di inizio e codifica la **metionina**.

Proprietà:
• **degenerato (ridondante)**: più codoni per lo stesso amminoacido (es. 6 per Leu, Ser, Arg; solo 1 per Met e Trp);
• **non ambiguo**: ogni codone indica un solo amminoacido;
• **senza sovrapposizioni e senza virgole**: letto in modo continuo a partire dal codone d’inizio (**cornice di lettura**);
• **quasi universale** (eccezioni nei mitocondri, es. UGA = Trp).

**Vacillamento (wobble)**: la terza base del codone può appaiarsi in modo non canonico con la prima base dell’anticodone (es. G–U, inosina), quindi bastano meno di 61 tRNA.`),
      L('tRNA e amminoacil-tRNA sintetasi', `Il **tRNA** (~75–90 nt) ha struttura secondaria a **trifoglio** e terziaria a **L**: **anticodone** (si appaia antiparallelamente al codone) e **estremità 3′-CCA** a cui si lega l’amminoacido.

Le **amminoacil-tRNA sintetasi** (una per ciascuno dei 20 amminoacidi) attaccano l’amminoacido giusto al tRNA giusto con un legame **estere** ad alta energia, usando **ATP** (amminoacil-AMP intermedio). Sono il vero “traduttore” del codice e hanno attività di correzione. Un errore di carica non viene riconosciuto dal ribosoma.`),
      L('Ribosomi', `Ribonucleoproteine: eucariotici **80S** (40S + 60S), procariotici **70S** (30S + 50S); mitocondri con ribosomi simili ai batterici.

Tre siti: **A** (amminoacil, ingresso del nuovo tRNA), **P** (peptidil, tRNA con la catena), **E** (exit). L’attività **peptidil-transferasica** è svolta dall’**rRNA** della subunità maggiore (28S negli eucarioti, 23S nei batteri): il ribosoma è un **ribozima**.`),
      L('Le tre fasi', `**Inizio (eucarioti)**: la subunità 40S con **Met-tRNAᵢ** e i fattori **eIF** si lega al **cappuccio 5′**, scorre (scanning) fino al primo AUG in buon contesto (sequenza di **Kozak**); si unisce la 60S → il Met-tRNAᵢ è nel sito **P**. Nei batteri il ribosoma si posiziona grazie alla sequenza di **Shine-Dalgarno** e l’amminoacido iniziale è la **formil-metionina**.

**Allungamento**: l’amminoacil-tRNA entra in A (con **eEF1A-GTP**); si forma il **legame peptidico** (la catena passa dal tRNA in P all’amminoacido in A); **traslocazione** di un codone (con **eEF2-GTP**). La catena cresce dal **N-terminale al C-terminale**, l’mRNA è letto **5′→3′**.

**Terminazione**: un codone di stop in A è riconosciuto dai **fattori di rilascio** (eRF1), non da un tRNA; viene idrolizzato il legame con l’ultimo tRNA e la proteina è rilasciata.

Più ribosomi su uno stesso mRNA formano un **poliribosoma**.

Antibiotici che colpiscono i ribosomi batterici: tetracicline (sito A), cloramfenicolo, eritromicina, streptomicina.`),
      L('Controllo della traduzione', `• Fosforilazione di **eIF2** (stress, mancanza di nutrienti) → blocco globale dell’inizio.
• Via **mTOR**: in presenza di nutrienti e fattori di crescita fosforila 4E-BP che libera eIF4E → aumento della traduzione.
• Proteine che legano elementi nelle UTR: es. **ferro** — le IRP legano gli **IRE**: nella 5′ UTR della ferritina bloccano la traduzione (quando il ferro è scarso), nella 3′ UTR del recettore della transferrina stabilizzano l’mRNA.
• **miRNA** e stabilità dell’mRNA (lunghezza della coda poli(A)).
• **Decadimento mediato da nonsenso** (NMD): degrada gli mRNA con codoni di stop prematuri.`),
    ],
    concepts: [
      c('codice', 'Codice genetico', 'must', '64 codoni: 61 senso, 3 stop; AUG = Met e inizio; degenerato, non ambiguo.', 'Domande e calcoli frequenti.', 'Stop: UAA, UAG, UGA.', 'Wobble sulla terza base.', 'Confondere degenerato con ambiguo.'),
      c('trna', 'tRNA e sintetasi', 'must', 'Anticodone e 3′-CCA; sintetasi caricano l’amminoacido con ATP.', 'Fedeltà della traduzione.', 'Una sintetasi per amminoacido.', 'Forma a L, trifoglio in 2D.', 'Pensare che sia il ribosoma a scegliere l’amminoacido.'),
      c('ribosoma', 'Ribosoma e fasi della traduzione', 'must', 'Siti A, P, E; peptidil-transferasi è rRNA; inizio, allungamento, terminazione.', 'Meccanismo centrale.', 'Lettura 5′→3′; proteina N→C; stop riconosciuto dai fattori di rilascio.', 'Kozak negli eucarioti, Shine-Dalgarno nei batteri.', 'Dire che uno stop è letto da un tRNA.'),
      c('controllo', 'Controllo della traduzione', 'useful', 'eIF2-P, mTOR/eIF4E, IRE/IRP, miRNA, NMD.', 'Regolazione rapida.', 'Ferritina: IRE nella 5′ UTR.', 'NMD elimina mRNA con stop prematuro.', 'Pensare che la regolazione avvenga solo in trascrizione.'),
    ],
    questions: [
      q('teoria', 'codice', 'Il codice genetico si dice degenerato perché:', ['più codoni possono codificare lo stesso amminoacido', 'un codone codifica più amminoacidi', 'cambia tra tutti gli organismi', 'i codoni si sovrappongono', 'è formato da coppie di basi'], 'Ridondanza.'),
      q('teoria', 'codice', 'Quale dei seguenti è un codone di stop?', ['UGA', 'AUG', 'UGG', 'GUA', 'AAU'], 'Insieme a UAA e UAG.'),
      q('teoria', 'trna', 'L’amminoacido viene legato al tRNA:', ['all’estremità 3′ CCA dall’amminoacil-tRNA sintetasi', 'all’anticodone dal ribosoma', 'all’estremità 5′ dalla peptidil-transferasi', 'dal fattore di rilascio', 'dalla RNA polimerasi III'], 'Legame estere, consumo di ATP.'),
      q('teoria', 'ribosoma', 'L’attività peptidil-transferasica del ribosoma è dovuta:', ['all’rRNA della subunità maggiore', 'a una proteina della subunità minore', 'al tRNA nel sito E', 'all’eIF4E', 'al fattore di rilascio'], 'Il ribosoma è un ribozima.'),
      q('teoria', 'ribosoma', 'Durante l’allungamento, il nuovo amminoacil-tRNA entra nel sito:', ['A', 'P', 'E', 'di Shine-Dalgarno', 'del cappuccio'], 'Poi traslocazione.'),
      q('teoria', 'ribosoma', 'Il codone di stop è riconosciuto da:', ['fattori di rilascio proteici', 'un tRNA specifico', 'l’amminoacil-tRNA sintetasi', 'la subunità 40S da sola', 'un miRNA'], 'eRF1.'),
      q('teoria', 'ribosoma', 'La catena polipeptidica viene sintetizzata:', ['dall’N-terminale al C-terminale leggendo l’mRNA 5′→3′', 'dal C-terminale all’N-terminale', 'leggendo l’mRNA 3′→5′', 'in direzione casuale', 'solo nel nucleo'], 'Direzionalità.'),
      q('teoria', 'controllo', 'La fosforilazione del fattore eIF2 provoca:', ['inibizione globale dell’inizio della traduzione', 'attivazione della trascrizione', 'aumento dello splicing', 'degradazione del DNA', 'rilascio della proteina dal ribosoma'], 'Risposta allo stress.'),
      q('applicazione', 'codice', 'Una mutazione che trasforma il codone UGG (Trp) in UGA provoca:', ['una proteina tronca (mutazione non senso)', 'una sostituzione conservativa', 'nessun effetto (silente)', 'uno spostamento della cornice di lettura', 'una proteina più lunga'], 'UGA è stop.'),
      q('teoria', 'codice', 'Quanti codoni codificano amminoacidi?', ['61', '64', '20', '60', '3'], '64 − 3 stop.'),
      b('teoria', 'codice', 'Il codone di inizio AUG codifica l’amminoacido ____.', ['metionina', 'met'], 'Nei batteri formil-metionina.'),
      b('teoria', 'ribosoma', 'Il complesso di più ribosomi che traducono contemporaneamente lo stesso mRNA si chiama ____.', ['poliribosoma', 'polisoma'], 'Aumenta la resa.'),
      b('teoria', 'trna', 'La regione del tRNA che si appaia al codone si chiama ____.', ['anticodone'], 'Appaiamento antiparallelo.'),
      b('applicazione', 'codice', 'Un mRNA con 300 nucleotidi codificanti (dall’AUG allo stop incluso) produce un polipeptide di ____ amminoacidi.', ['99'], '300/3 = 100 codoni, l’ultimo è lo stop.'),
    ],
    exercises: [
      x('base', 'Dal DNA alla proteina', (r) => {
        const keys = Object.keys(COD)
        const cods = [ 'AUG', r.pick(keys.filter((k) => k !== 'AUG')), r.pick(keys.filter((k) => k !== 'AUG')) ]
        const mrna = cods.join('')
        const templ = mrna.split('').map((ch) => ({ A: 'T', U: 'A', G: 'C', C: 'G' } as Record<string, string>)[ch]).reverse().join('')
        const pep = cods.map((k) => COD[k]).join('-')
        const swapped = [cods[0], cods[2], cods[1]].map((k) => COD[k]).join('-')
        const pool = ['Gly', 'Ala', 'Lys', 'Ser', 'Pro']
        return {
          text: `Il filamento stampo di un gene contiene la sequenza 5′-${templ}-3′. Quale tripeptide viene prodotto? (Codici: ${cods.map((k) => `${k}=${COD[k]}`).join(', ')})`,
          ask: ['Il peptide prodotto', 'La sequenza dell’mRNA in 3′→5′', 'L’anticodone del primo tRNA'],
          formula: ['mRNA complementare e antiparallelo allo stampo, letto 5′→3′ a triplette', 'mRNA uguale allo stampo con U al posto di T', 'Leggere lo stampo 5′→3′'],
          ans: { kind: 'mcq', opts: uniq([pep, swapped, `${COD[cods[2]]}-${COD[cods[1]]}-Met`, ...pool.map((p) => `Met-${p}-${COD[cods[2]]}`), 'Met-Trp-Lys']) },
          steps: [`mRNA (complementare e antiparallelo): 5′-${mrna}-3′`, `Triplette: ${cods.join(' ')} → ${pep}`], hint: 'Lo stampo è antiparallelo all’mRNA.',
          errs: [],
        }
      }),
      x('intermedio', 'Lunghezza del polipeptide', (r) => {
        const aa = r.int(50, 400)
        return {
          text: `Un mRNA maturo ha una regione codificante, dall’AUG al codone di stop compreso, di ${3 * (aa + 1)} nucleotidi. Quanti amminoacidi avrà il polipeptide?`,
          ask: ['Numero di amminoacidi', 'Numero di codoni', 'Numero di legami peptidici'],
          formula: ['(nucleotidi/3) − 1 per lo stop', 'nucleotidi/3', 'nucleotidi × 3'],
          ans: { kind: 'num', v: aa, u: '', tol: 0.001 },
          steps: [`Codoni: ${3 * (aa + 1)}/3 = ${aa + 1}`, `Lo stop non codifica: ${aa} amminoacidi`], hint: 'Lo stop non ha un amminoacido.',
          errs: [[aa + 1, 'Hai contato anche il codone di stop.'], [aa - 1, 'Hai calcolato i legami peptidici.']],
        }
      }),
    ],
  }),

  T('b3-folding-degradazione', 'Ripiegamento, chaperoni e degradazione delle proteine', [
    'Ripiegamento delle proteine', 'Le chaperonine e le HSP', 'Degradazione delle proteine: ubiquitina e proteasoma',
  ], {
    prereq: ['c7-proteine'],
    lesson: [
      L('Ripiegamento', `La struttura tridimensionale nativa è determinata dalla **sequenza** amminoacidica (esperimento di **Anfinsen** con la ribonucleasi: denaturata e rinaturata ritrova la funzione). Il ripiegamento è guidato soprattutto dall’**effetto idrofobico** (residui apolari all’interno) e stabilizzato da legami H, ponti salini, ponti disolfuro.

Nella cellula l’affollamento e la sintesi graduale rendono probabile l’**aggregazione** di segmenti idrofobici esposti: per questo servono gli chaperoni.`),
      L('Chaperoni e chaperonine', `• **HSP70** (heat shock proteins, aumentano in caso di stress termico): legano segmenti idrofobici delle catene nascenti, **cicli di legame e rilascio ATP-dipendenti**; agiscono già durante la traduzione.
• **Chaperonine** (**HSP60**; GroEL/GroES nei batteri, TRiC/CCT negli eucarioti): grandi **cilindri cavi** in cui la proteina si ripiega isolata, con consumo di **ATP**.
• Nel RE: BiP (una HSP70), calnexina/calreticulina (lectine).

Gli chaperoni **non contengono informazione sterica** sulla forma finale: impediscono interazioni sbagliate. Le proteine mal ripiegate in modo persistente vengono degradate; gli aggregati sono alla base di malattie come Alzheimer, Parkinson, prioni.`),
      L('Ubiquitina–proteasoma', `**Ubiquitina**: piccola proteina (76 aa) legata covalentemente alle **lisine** della proteina bersaglio da una cascata di tre enzimi:
• **E1** (attivante, usa ATP) → **E2** (coniugante) → **E3** (**ligasi**, riconosce il substrato: dà la specificità).

Una catena di **poliubiquitina** (≥4, legate tramite K48) è il segnale per il **proteasoma 26S**: un nucleo cilindrico **20S** con attività proteolitiche all’interno + cappucci regolatori **19S** che riconoscono l’ubiquitina, la rimuovono, srotolano la proteina con ATP e la introducono nel cilindro. Prodotti: brevi peptidi (riciclati, o presentati su MHC I).

Usi: eliminazione di proteine mal ripiegate (anche quelle del RE, via **ERAD**), regolazione di proteine a vita breve (**cicline**, p53 tramite MDM2, IκB). La **monoubiquitinazione** invece segnala endocitosi o smistamento.`),
    ],
    concepts: [
      c('chaperoni', 'Chaperoni e chaperonine', 'must', 'HSP70 legano segmenti idrofobici; chaperonine (HSP60) fanno da camera di ripiegamento; servono ATP.', 'Ripiegamento corretto.', 'Non determinano la forma, impediscono errori.', 'Indotte dallo shock termico.', 'Dire che gli chaperoni contengono l’informazione della struttura.'),
      c('ubiquitina', 'Ubiquitina e proteasoma', 'must', 'E1–E2–E3 legano ubiquitina alle lisine; poliubiquitina → proteasoma 26S.', 'Degradazione regolata.', 'E3 dà specificità; il proteasoma usa ATP.', 'Cicline e p53 degradate così.', 'Confondere proteasoma e lisosoma.'),
    ],
    questions: [
      q('teoria', 'ubiquitina', 'Il segnale principale per la degradazione da parte del proteasoma 26S è:', ['una catena di poliubiquitina legata a lisine della proteina', 'un gruppo mannosio-6-fosfato', 'la sequenza KDEL', 'un segnale di localizzazione nucleare', 'un’ancora GPI'], 'Riconosciuta dal cappuccio 19S.'),
      q('teoria', 'ubiquitina', 'La specificità per il substrato nella cascata di ubiquitinazione è data principalmente da:', ['ubiquitina ligasi E3', 'enzima E1', 'proteasoma 20S', 'chaperonina', 'catepsina'], 'Molte E3 diverse.'),
      q('teoria', 'chaperoni', 'Le chaperonine:', ['formano camere in cui le proteine si ripiegano consumando ATP', 'degradano le proteine', 'trasportano proteine nel nucleo', 'tagliano il peptide segnale', 'aggiungono zuccheri'], 'HSP60, GroEL.'),
      q('teoria', 'chaperoni', 'Le HSP70 riconoscono nelle proteine nascenti:', ['segmenti idrofobici esposti', 'il cappuccio 5′', 'le sequenze KDEL', 'residui di mannosio-6-fosfato', 'catene di ubiquitina'], 'Prevengono l’aggregazione.'),
      q('teoria', 'ubiquitina', 'Quali affermazioni sul proteasoma sono corrette? 1) degrada proteine poliubiquitinate; 2) richiede ATP; 3) è racchiuso da membrana; 4) produce brevi peptidi.', ['1, 2, 4', '1, 2, 3, 4', '1, 3', '2, 3', '3, 4'], 'Il proteasoma non è un organello.'),
      b('teoria', 'chaperoni', 'Le proteine prodotte in risposta allo shock termico sono indicate con la sigla ____.', ['hsp'], 'Heat shock proteins.'),
      b('teoria', 'ubiquitina', 'Il complesso proteolitico citosolico che degrada le proteine marcate da ubiquitina si chiama ____.', ['proteasoma'], '26S.'),
    ],
  }),
]
