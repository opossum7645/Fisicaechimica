import { T, c, q, b, L } from './dsl'

export const bio2 = [
  T('b2-cromosomi', 'Il cromosoma eucariotico: centromeri e telomeri', [
    'I cromosomi lineari delle cellule eucariotiche', 'Organizzazione minimale di un cromosoma eucariotico', 'Il DNA centromerico', 'Il DNA telomerico',
  ], {
    lesson: [
      L('Cromosomi lineari', `Il genoma nucleare eucariotico è suddiviso in più **cromosomi lineari** (nell’uomo 46 = 23 coppie). Ogni cromosoma è una **singola molecola di DNA** lunghissima associata a proteine (cromatina).

Dopo la replicazione (fase S) ogni cromosoma è formato da **due cromatidi fratelli** identici, tenuti uniti dalla **coesina** e più strettamente al **centromero**.

Classificazione per posizione del centromero: **metacentrico** (al centro), **submetacentrico**, **acrocentrico** (quasi a un’estremità: nell’uomo 13, 14, 15, 21, 22, con bracci corti che portano i geni degli rRNA) e telocentrico (assente nell’uomo).`),
      L('Gli elementi minimi di un cromosoma', `Perché un cromosoma lineare sia replicato e trasmesso correttamente servono tre elementi di sequenza:

• **origini di replicazione** (molte per cromosoma), da cui parte la sintesi del DNA;
• un **centromero**, su cui si monta il **cinetocore** che aggancia i microtubuli del fuso: garantisce la segregazione;
• due **telomeri**, alle estremità: proteggono i capi e risolvono il problema della replicazione delle estremità.

Questo è stato dimostrato con i **cromosomi artificiali di lievito** (YAC).`),
      L('DNA centromerico', `Nell’uomo il centromero è costituito da lunghe ripetizioni in tandem di **DNA α-satellite** (unità di ~171 bp), organizzate in **eterocromatina**. L’identità del centromero è però soprattutto **epigenetica**: è marcata dalla variante istonica **CENP-A** (che sostituisce H3 nei nucleosomi centromerici), su cui si assembla il cinetocore.`),
      L('DNA telomerico e telomerasi', `I telomeri umani sono ripetizioni in tandem della sequenza **TTAGGG** (migliaia di copie), con un’estremità 3′ a singolo filamento che forma un’ansa (**T-loop**) protetta dal complesso **shelterina**: così le estremità non vengono scambiate per rotture del DNA.

**Problema della replicazione delle estremità**: sul filamento ritardato, dopo la rimozione dell’ultimo primer a RNA, la DNA polimerasi non può completare l’estremità → a ogni divisione i telomeri si accorciano.

La **telomerasi** è una **trascrittasi inversa** ribonucleoproteica: contiene un **RNA stampo** e allunga l’estremità 3′ aggiungendo ripetizioni TTAGGG. È attiva in cellule germinali, staminali e nella maggior parte dei **tumori**; quasi assente nelle cellule somatiche, i cui telomeri si accorciano fino a indurre **senescenza replicativa** (limite di Hayflick).`),
    ],
    concepts: [
      c('elementi', 'Elementi del cromosoma', 'must', 'Origini di replicazione, centromero, telomeri.', 'Base di replicazione e segregazione.', 'Centromero → cinetocore → fuso; telomeri → protezione delle estremità.', 'Dimostrato con i cromosomi artificiali di lievito.', 'Pensare che ci sia una sola origine di replicazione per cromosoma eucariotico.'),
      c('telomerasi', 'Telomeri e telomerasi', 'must', 'TTAGGG ripetuto; la telomerasi è una trascrittasi inversa con RNA stampo.', 'Senescenza, tumori, invecchiamento.', 'Senza telomerasi i telomeri si accorciano a ogni ciclo.', 'Shelterina e T-loop proteggono le estremità dalla risposta al danno.', 'Dire che la telomerasi usa il DNA come stampo.'),
      c('centromero', 'Centromero', 'useful', 'DNA α-satellite eterocromatico; identità epigenetica data da CENP-A.', 'Collegamento con cinetocore e mitosi.', 'CENP-A sostituisce H3 nei nucleosomi centromerici.', 'Il cinetocore lega i microtubuli tramite NDC80.', 'Confondere centromero e cinetocore.'),
    ],
    questions: [
      q('teoria', 'telomerasi', 'La telomerasi è:', ['una trascrittasi inversa ribonucleoproteica che usa un proprio RNA come stampo', 'una DNA polimerasi DNA-dipendente', 'un’esonucleasi che accorcia i telomeri', 'un enzima che rimuove i primer', 'una topoisomerasi'], 'Aggiunge TTAGGG.'),
      q('teoria', 'telomerasi', 'In assenza di telomerasi, a ogni ciclo di replicazione i telomeri:', ['si accorciano', 'si allungano', 'restano invariati', 'si fondono tra loro', 'vengono metilati'], 'Problema della replicazione delle estremità.'),
      q('teoria', 'elementi', 'Quali elementi di sequenza sono indispensabili per un cromosoma eucariotico funzionale? 1) origini di replicazione; 2) centromero; 3) telomeri; 4) operatore.', ['1, 2, 3', '1, 2, 3, 4', '2, 3', '1, 3', '1, 4'], 'L’operatore è un elemento dei procarioti.'),
      q('teoria', 'centromero', 'L’identità del centromero è definita soprattutto dalla presenza di:', ['nucleosomi con la variante istonica CENP-A', 'istone H1', 'sequenze TTAGGG', 'metilazione delle isole CpG dei promotori', 'geni per gli rRNA'], 'Marca epigenetica.'),
      q('teoria', 'elementi', 'I cromosomi acrocentrici umani hanno il centromero:', ['molto vicino a un’estremità', 'esattamente al centro', 'assente', 'in posizione submetacentrica', 'duplicato'], 'Es. 13, 14, 15, 21, 22.'),
      q('applicazione', 'telomerasi', 'Un’elevata attività telomerasica è tipica di:', ['cellule tumorali e cellule germinali', 'neuroni maturi', 'globuli rossi', 'fibroblasti in coltura senescenti', 'cellule muscolari scheletriche differenziate'], 'Permette proliferazione illimitata.'),
      b('teoria', 'telomerasi', 'La sequenza ripetuta dei telomeri umani è ____.', ['ttaggg'], 'Ripetuta migliaia di volte.'),
      b('teoria', 'telomerasi', 'L’arresto proliferativo dovuto all’accorciamento dei telomeri si chiama senescenza ____.', ['replicativa'], 'Limite di Hayflick.'),
      b('teoria', 'centromero', 'La struttura proteica che si assembla sul centromero e lega i microtubuli è il ____.', ['cinetocore'], 'Indispensabile alla segregazione.'),
    ],
  }),

  T('b2-cromatina', 'Cromatina, nucleosomi ed epigenetica', [
    'I nucleosomi e le proteine istoniche', 'L’istone H1 e la fibra di 30 nm', 'Eucromatina ed eterocromatina', 'La metilazione del DNA', 'Il rimodellamento della cromatina', 'Modificazioni post-traduzionali degli istoni ed epigenetica: l’acetilazione', 'Le condensine e il ripiegamento della cromatina',
  ], {
    lesson: [
      L('Il nucleosoma', `L’unità base della cromatina è il **nucleosoma**: circa **147 bp** di DNA avvolte per ~1,65 giri attorno a un **ottamero istonico** formato da due copie ciascuno di **H2A, H2B, H3 e H4** (due dimeri H2A–H2B e un tetramero H3–H4).

Gli istoni sono piccole proteine **basiche**, ricche di **lisine e arginine** (cariche positive) che interagiscono con i fosfati negativi del DNA. Le loro **code N-terminali** sporgono dal nucleosoma e sono il bersaglio delle modificazioni epigenetiche.

Tra un nucleosoma e l’altro c’è il **DNA linker** (fino a ~80 bp): l’insieme appare come “collana di perle” (**fibra da 10/11 nm**).`),
      L('H1 e la fibra di 30 nm', `L’**istone H1** è l’istone **linker**: **non fa parte dell’ottamero**; si lega al DNA linker nel punto di entrata/uscita dal nucleosoma e favorisce la compattazione in una fibra di circa **30 nm** (modelli a **solenoide** o a zig-zag).

Livelli successivi: anse (loop) ancorate a uno scaffold proteico, domini topologici, fino al cromosoma mitotico, compattato circa 10.000 volte.`),
      L('Eucromatina ed eterocromatina', `• **Eucromatina**: meno condensata, ricca di geni, **trascrizionalmente attiva**, in genere acetilata.
• **Eterocromatina**: molto condensata, povera di geni attivi, replica tardi.
  – **costitutiva**: sempre condensata in tutte le cellule (centromeri, telomeri, DNA satellite); marcata da **H3K9 metilata** e dalla proteina **HP1**;
  – **facoltativa**: condensata solo in certe cellule o fasi (es. il **cromosoma X inattivato** nelle femmine, corpo di Barr, mediato dal lncRNA **Xist**).`),
      L('Metilazione del DNA', `Le **DNA metiltransferasi** (DNMT) aggiungono un metile al C5 della **citosina** nei dinucleotidi **CpG**. La metilazione delle **isole CpG** dei promotori **silenzia** i geni (impedisce il legame dei fattori di trascrizione e recluta proteine che legano i CpG metilati e deacetilasi).

È **ereditabile** attraverso le divisioni: DNMT1 riconosce il DNA emimetilato dopo la replicazione e copia lo schema sul nuovo filamento. Ruoli: imprinting genomico, inattivazione dell’X, silenziamento di trasposoni; alterata nei tumori.`),
      L('Modificazioni istoniche, epigenetica e rimodellamento', `L’**epigenetica** studia le modificazioni ereditabili dell’espressione genica **senza cambiare la sequenza** del DNA.

• **Acetilazione** delle lisine (istone acetiltransferasi, **HAT**): neutralizza la carica positiva, allenta il contatto con il DNA e crea siti per proteine con **bromodomini** → cromatina aperta, **trascrizione attiva**. Le **deacetilasi** (HDAC) hanno effetto opposto.
• **Metilazione** degli istoni: effetto dipendente dal residuo (H3K4me3 → attivo; H3K9me3, H3K27me3 → repressivo).
• Fosforilazione, ubiquitinazione: altri “segni” del **codice istonico**.

**Rimodellamento**: complessi **ATP-dipendenti** (es. SWI/SNF) fanno scivolare, espellono o scambiano i nucleosomi, rendendo il DNA accessibile ai fattori di trascrizione.`),
      L('Condensine e coesine', `Sono complessi **SMC** ad anello che usano ATP:

• **coesine**: tengono uniti i cromatidi fratelli dalla fase S fino all’anafase (tagliate dalla **separasi**); in interfase formano anse di cromatina;
• **condensine**: in mitosi estrudono anse di DNA e compattano i cromosomi, rendendoli corti e rigidi per la segregazione.`),
    ],
    concepts: [
      c('nucleosoma', 'Nucleosoma e H1', 'must', 'Ottamero (2× H2A, H2B, H3, H4) + ~147 bp; H1 è esterno, lega il DNA linker.', 'Domanda d’esame tipica su H1.', 'H1 = istone linker, NON nell’ottamero; favorisce la fibra di 30 nm (solenoide).', 'Istoni basici per lisine e arginine.', 'Mettere H1 nell’ottamero.'),
      c('eteroeu', 'Eucromatina ed eterocromatina', 'must', 'Eucromatina aperta e attiva; eterocromatina compatta (costitutiva o facoltativa).', 'Domande di confronto.', 'Costitutiva: centromeri e telomeri; facoltativa: X inattivo.', 'H3K9me3 e HP1 marcano l’eterocromatina.', 'Dire che l’eterocromatina è sempre la stessa in tutte le cellule.'),
      c('epi', 'Epigenetica: acetilazione e metilazione', 'must', 'Acetilazione istoni → attivazione; metilazione CpG → silenziamento.', 'Regolazione genica ereditabile senza cambiare sequenza.', 'HAT accende, HDAC spegne; DNMT metila le citosine dei CpG.', 'DNMT1 mantiene lo schema dopo la replicazione.', 'Pensare che la metilazione del DNA cambi la sequenza.'),
      c('smc', 'Condensine, coesine, rimodellamento', 'useful', 'Condensine compattano in mitosi; coesine tengono uniti i cromatidi; complessi ATP-dipendenti spostano nucleosomi.', 'Collegamento con mitosi.', 'Separasi taglia la coesina all’anafase.', 'SWI/SNF è un rimodellatore.', 'Confondere condensina e coesina.'),
    ],
    questions: [
      q('teoria', 'nucleosoma', 'L’istone H1:', ['si lega al DNA linker e favorisce la compattazione in fibre di ordine superiore', 'fa parte dell’ottamero nucleosomico con H3', 'forma un dimero con H2A al centro del nucleosoma', 'sostituisce H3 nel centromero', 'è un enzima che acetila le lisine'], 'Istone linker.'),
      q('teoria', 'nucleosoma', 'L’ottamero istonico del nucleosoma contiene:', ['due copie ciascuno di H2A, H2B, H3 e H4', 'una copia di ciascun istone incluso H1', 'otto copie di H1', 'quattro copie di H3 e quattro di H4', 'H1, H2A, H3 e CENP-A'], 'Dimeri H2A–H2B e tetramero H3–H4.'),
      q('teoria', 'epi', 'L’acetilazione delle code istoniche:', ['riduce l’interazione istoni–DNA e favorisce la trascrizione', 'aumenta la carica positiva degli istoni', 'è tipica dell’eterocromatina costitutiva', 'consiste nell’aggiunta di metili alle citosine', 'è irreversibile'], 'Neutralizza le lisine.'),
      q('teoria', 'epi', 'La metilazione del DNA nei mammiferi avviene principalmente:', ['sulle citosine dei dinucleotidi CpG', 'sulle adenine', 'sulle lisine degli istoni', 'sull’uracile', 'sui fosfati dello scheletro'], 'Silenzia i promotori.'),
      q('teoria', 'eteroeu', 'Il cromosoma X inattivo nelle cellule femminili è un esempio di:', ['eterocromatina facoltativa', 'eterocromatina costitutiva', 'eucromatina', 'DNA satellite', 'cromosoma acrocentrico'], 'Corpo di Barr.'),
      q('teoria', 'smc', 'I complessi che compattano i cromosomi durante la mitosi sono:', ['le condensine', 'le coesine', 'le separasi', 'le topoisomerasi I', 'le istone acetilasi'], 'Proteine SMC.'),
      q('teoria', 'epi', 'Una modificazione epigenetica:', ['modifica l’espressione genica in modo ereditabile senza alterare la sequenza del DNA', 'è una mutazione puntiforme', 'consiste sempre in una delezione', 'non è mai trasmessa alle cellule figlie', 'riguarda solo il DNA mitocondriale'], 'Definizione.'),
      q('teoria', 'smc', 'Il rimodellamento della cromatina da parte di complessi come SWI/SNF richiede:', ['idrolisi di ATP', 'GTP', 'metilazione del DNA', 'RNA polimerasi III', 'ubiquitina'], 'Fanno scivolare o espellere nucleosomi.'),
      b('teoria', 'nucleosoma', 'Il secondo livello di organizzazione della cromatina, di circa 30 nm, è rappresentato nel modello classico dal ____.', ['solenoide'], 'Favorito da H1.'),
      b('teoria', 'nucleosoma', 'Gli istoni sono proteine ____ ricche di lisina e arginina.', ['basiche'], 'Cariche positive.'),
      b('teoria', 'epi', 'Gli enzimi che rimuovono i gruppi acetile dagli istoni si chiamano ____.', ['deacetilasi', 'hdac', 'istone deacetilasi'], 'Reprimono la trascrizione.'),
    ],
  }),

  T('b2-genoma', 'Il genoma umano: sequenze uniche, ripetute ed elementi mobili', [
    'Organizzazione e caratteristiche delle sequenze del genoma umano', 'Sequenze singole e famiglie geniche (globine, RNA ribosomiali)', 'Sequenze ripetute in tandem: minisatelliti e microsatelliti', 'Sequenze ripetute intersperse: LINE, SINE, retrovirus endogeni', 'Gli elementi mobili del DNA',
  ], {
    lesson: [
      L('Il genoma umano in numeri', `Genoma aploide di circa **3,1 miliardi di bp**, ~**20.000 geni** codificanti proteine. Solo l’**1–2%** del genoma codifica proteine (esoni); il resto comprende introni, regioni regolatrici, geni per RNA non codificanti e soprattutto **sequenze ripetute** (oltre il 50%).`),
      L('Sequenze uniche e famiglie geniche', `La maggior parte dei geni codificanti sono **sequenze a copia singola**.

Le **famiglie geniche** sono gruppi di geni simili derivati da **duplicazione** di un gene ancestrale e successiva divergenza:
• **globine**: cluster dell’α-globina (cromosoma 16) e della β-globina (cromosoma 11), con geni espressi in momenti diversi dello sviluppo (embrionale, fetale, adulto) e **pseudogeni** (copie non funzionanti);
• **geni degli rRNA**: centinaia di copie ripetute in tandem (unità che producono il precursore 45S → 18S, 5,8S, 28S) sui bracci corti dei cromosomi acrocentrici **13, 14, 15, 21, 22**, dove formano le **regioni organizzatrici del nucleolo** (NOR). Il gene del 5S rRNA è separato (cromosoma 1).`),
      L('Ripetizioni in tandem', `Unità ripetute una dopo l’altra:

• **DNA satellite**: grandi blocchi di ripetizioni (es. α-satellite dei centromeri);
• **minisatelliti** (VNTR): unità di ~10–100 bp; anche i telomeri sono ripetizioni in tandem;
• **microsatelliti** (STR): unità di **1–6 bp** (es. CA ripetuto). Molto polimorfici nel numero di ripetizioni → usati nel **profilo genetico** forense e nei test di paternità. Le **espansioni** di triplette ripetute causano malattie (Huntington, X fragile).`),
      L('Ripetizioni intersperse ed elementi mobili', `Sparse in tutto il genoma, derivano da **elementi trasponibili**:

• **Retrotrasposoni** (si spostano con un intermedio a RNA, “copia e incolla”):
  – **LINE** (es. L1, ~6 kb, ~17% del genoma): **autonomi**, codificano trascrittasi inversa ed endonucleasi;
  – **SINE** (es. **Alu**, ~300 bp, ~10%): **non autonomi**, usano gli enzimi dei LINE;
  – **retrovirus endogeni** (LTR, ~8%): resti di infezioni retrovirali nella linea germinale.
• **Trasposoni a DNA** (“taglia e incolla” con una **trasposasi**): ~3%, oggi inattivi nell’uomo.

Gli elementi mobili possono causare **mutazioni** per inserzione, favorire ricombinazioni anomale e sono stati motori dell’evoluzione del genoma.`),
    ],
    concepts: [
      c('famiglie', 'Famiglie geniche', 'must', 'Geni simili nati per duplicazione: globine, geni degli rRNA.', 'Esempi esplicitamente nel programma.', 'Geni rRNA in tandem sui cromosomi acrocentrici 13, 14, 15, 21, 22 → nucleolo.', 'I pseudogeni sono copie non funzionanti.', 'Pensare che ogni rRNA abbia un solo gene.'),
      c('tandem', 'Mini- e microsatelliti', 'must', 'Ripetizioni in tandem: minisatelliti (~10–100 bp), microsatelliti (1–6 bp).', 'Profili genetici, malattie da espansione.', 'Microsatelliti = STR, molto polimorfici.', 'Le espansioni di triplette causano Huntington ed X fragile.', 'Confondere ripetizioni in tandem e intersperse.'),
      c('mobili', 'LINE, SINE, retrovirus endogeni', 'must', 'Retrotrasposoni: LINE autonomi, SINE (Alu) non autonomi, retrovirus endogeni.', 'Composizione del genoma.', 'LINE codificano la trascrittasi inversa; SINE la prendono in prestito.', 'I trasposoni a DNA usano una trasposasi.', 'Dire che le Alu sono LINE.'),
    ],
    questions: [
      q('teoria', 'mobili', 'Le sequenze Alu sono:', ['SINE non autonome che sfruttano gli enzimi dei LINE per trasporsi', 'LINE autonomi che codificano trascrittasi inversa', 'microsatelliti dinucleotidici', 'geni per gli rRNA', 'sequenze telomeriche'], 'SINE da ~300 bp.'),
      q('teoria', 'tandem', 'I microsatelliti sono:', ['ripetizioni in tandem di unità di 1–6 bp', 'elementi trasponibili a DNA', 'retrovirus endogeni', 'geni a copia singola', 'ripetizioni intersperse di 6 kb'], 'Usati nei profili genetici.'),
      q('teoria', 'famiglie', 'I geni per gli rRNA 18S, 5,8S e 28S nell’uomo si trovano:', ['in copie ripetute in tandem sui cromosomi acrocentrici', 'in copia singola sul cromosoma X', 'nel DNA mitocondriale soltanto', 'dispersi come elementi Alu', 'sul cromosoma Y'], 'Formano le NOR.'),
      q('teoria', 'mobili', 'I retrotrasposoni si spostano nel genoma:', ['tramite un intermedio a RNA retrotrascritto in DNA', 'con un meccanismo taglia-e-incolla mediato da trasposasi', 'solo durante la meiosi', 'tramite plasmidi', 'senza alcun enzima'], 'Copia e incolla.'),
      q('teoria', 'famiglie', 'La famiglia genica delle globine è nata principalmente per:', ['duplicazioni geniche seguite da divergenza', 'trasferimento orizzontale', 'endosimbiosi', 'splicing alternativo', 'traslocazioni bilanciate'], 'Geni espressi in fasi diverse dello sviluppo.'),
      q('teoria', 'mobili', 'Quale frazione approssimativa del genoma umano codifica proteine?', ['1–2%', '25%', '50%', '75%', '98%'], 'La maggior parte è non codificante.'),
      b('teoria', 'famiglie', 'I geni per gli rRNA partecipano all’organizzazione del ____.', ['nucleolo'], 'Regioni organizzatrici nucleolari.'),
      b('teoria', 'mobili', 'Le sequenze ripetute intersperse lunghe e autonome si chiamano ____.', ['line'], 'Codificano trascrittasi inversa.'),
      b('teoria', 'famiglie', 'Le copie di geni divenute non funzionanti si chiamano ____.', ['pseudogeni', 'pseudogene'], 'Es. nei cluster delle globine.'),
    ],
  }),
]
