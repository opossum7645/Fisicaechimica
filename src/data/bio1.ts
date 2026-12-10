import { T, c, q, b, x, L } from './dsl'

export const bio1 = [
  T('b1-vita', 'Albero della vita, teoria cellulare e proprietà dei viventi', [
    'L’albero della vita: batteri, archei, eucarioti', 'Gli organismi e la teoria cellulare', 'Le proprietà fondamentali della materia vivente',
  ], {
    lesson: [
      L('L’albero della vita', `Tutti gli organismi discendono da un antenato comune universale (LUCA) e sono classificati in **tre domini**: **Bacteria** (eubatteri), **Archaea** (archei) ed **Eukarya** (eucarioti).

• Batteri e archei sono **procarioti**: niente nucleo, niente organelli delimitati da membrana, DNA di solito circolare nel citoplasma (nucleoide).
• Gli archei, pur essendo procarioti, per molti aspetti molecolari (RNA polimerasi complessa, istoni, inizio della traduzione) sono più vicini agli eucarioti che ai batteri; le loro membrane hanno lipidi con legami **etere** invece che estere e molti vivono in ambienti estremi.
• Gli eucarioti comprendono protisti, funghi, piante e animali: cellule con nucleo e sistema di endomembrane.

L’albero è costruito confrontando sequenze molto conservate, soprattutto l’**rRNA 16S/18S** della subunità minore del ribosoma.`),
      L('La teoria cellulare', `Formulata nell’Ottocento (Schleiden, Schwann, Virchow), afferma che:

• tutti gli organismi viventi sono formati da una o più **cellule**;
• la cellula è l’**unità strutturale e funzionale** della vita;
• ogni cellula deriva da una cellula preesistente (*omnis cellula e cellula*).

Corollario moderno: l’informazione ereditaria (DNA) passa da una cellula all’altra durante la divisione. I **virus** non sono cellule e non rientrano nella teoria cellulare: non hanno metabolismo proprio e si replicano solo dentro una cellula ospite.`),
      L('Proprietà fondamentali dei viventi', `Un sistema è vivo se presenta insieme:

• **organizzazione** e compartimentazione (membrane);
• **metabolismo**: trasformazione di materia ed energia (catabolismo e anabolismo);
• **omeostasi**: mantenimento di condizioni interne stabili;
• **crescita e riproduzione**, con trasmissione di informazione ereditaria;
• **risposta agli stimoli** e adattamento;
• **evoluzione** delle popolazioni per selezione naturale.

La vita è un sistema **aperto** lontano dall’equilibrio termodinamico: si mantiene ordinata consumando energia e aumentando l’entropia dell’ambiente.`),
    ],
    concepts: [
      c('domini', 'I tre domini', 'must', 'Bacteria, Archaea ed Eukarya; batteri e archei sono procarioti.', 'Domande di classificazione e differenze procarioti/eucarioti.', 'Archei = procarioti, ma con molti tratti molecolari simili agli eucarioti (istoni, RNA polimerasi complessa).', 'L’albero si basa sul confronto dell’rRNA della subunità minore del ribosoma.', 'Considerare gli archei un tipo di batterio.'),
      c('teoria', 'Teoria cellulare', 'must', 'Ogni essere vivente è fatto di cellule; la cellula è l’unità della vita; ogni cellula nasce da un’altra cellula.', 'Base concettuale di tutta la biologia.', '“Omnis cellula e cellula” (Virchow).', 'I virus non sono cellule: sono parassiti endocellulari obbligati.', 'Dire che i virus sono gli organismi più semplici.'),
      c('proprieta', 'Proprietà dei viventi', 'useful', 'Organizzazione, metabolismo, omeostasi, crescita, riproduzione, risposta a stimoli, evoluzione.', 'Distinguere vivente e non vivente.', 'Servono tutte insieme; nessuna da sola basta.', 'I viventi sono sistemi aperti, lontani dall’equilibrio.', 'Pensare che la sola capacità di replicarsi definisca la vita.'),
    ],
    questions: [
      q('teoria', 'domini', 'Quale affermazione sugli archei è corretta?', ['Sono procarioti ma condividono con gli eucarioti alcuni aspetti dell’apparato di trascrizione', 'Possiedono un nucleo delimitato da doppia membrana', 'Hanno membrane con fosfolipidi legati da legami estere identici ai batteri', 'Sono un sottogruppo dei batteri Gram positivi', 'Non possiedono ribosomi'], 'Procarioti, ma con RNA polimerasi e istoni simili agli eucarioti; lipidi con legami etere.'),
      q('teoria', 'teoria', 'Quale enunciato fa parte della teoria cellulare?', ['Ogni cellula deriva da una cellula preesistente', 'Le cellule possono originarsi spontaneamente dalla materia inanimata', 'I virus sono le cellule più semplici', 'Solo gli eucarioti sono formati da cellule', 'La cellula non è l’unità funzionale dei viventi'], 'Omnis cellula e cellula.'),
      q('teoria', 'teoria', 'I virus non rientrano nella teoria cellulare perché:', ['non sono cellule e si replicano solo all’interno di una cellula ospite', 'sono procarioti privi di parete', 'possiedono solo RNA', 'sono più grandi dei batteri', 'non contengono proteine'], 'Parassiti endocellulari obbligati, senza metabolismo proprio.'),
      q('teoria', 'proprieta', 'Il mantenimento di condizioni interne stabili al variare dell’ambiente si chiama:', ['omeostasi', 'metabolismo', 'anabolismo', 'evoluzione', 'differenziamento'], 'Definizione.'),
      q('teoria', 'domini', 'Quale molecola si usa classicamente per costruire l’albero filogenetico universale?', ['L’rRNA della subunità minore del ribosoma', 'L’emoglobina', 'Il DNA mitocondriale', 'L’insulina', 'Il collagene'], 'rRNA 16S (procarioti) / 18S (eucarioti), presente in tutti.'),
      b('teoria', 'domini', 'Batteri e archei sono organismi ____, privi di nucleo.', ['procarioti', 'procariotici'], 'Pro = prima, karyon = nucleo.'),
      b('teoria', 'proprieta', 'L’insieme delle reazioni chimiche di un organismo si chiama ____.', ['metabolismo'], 'Catabolismo + anabolismo.'),
    ],
  }),

  T('b1-virus', 'I virus', [
    'Caratteristiche generali dei virus', 'Acido nucleico, capside e involucro', 'Classi di virus animali', 'Ciclo litico e lisogenico dei batteriofagi', 'Ciclo di un virus animale', 'Ciclo dei retrovirus', 'Entrata e uscita dei virus dalla cellula animale',
  ], {
    lesson: [
      L('Che cosa è un virus', `Un virus è un **parassita endocellulare obbligato**: fuori da una cellula è una particella inerte (**virione**) che non ha metabolismo, ribosomi né produzione di ATP. Dentro la cellula ospite sfrutta i suoi enzimi e i suoi ribosomi per replicarsi.

Il virione è formato da:
• **genoma**: DNA **oppure** RNA (mai entrambi), a singolo o doppio filamento, lineare o circolare, intero o segmentato (es. influenza);
• **capside**: involucro proteico fatto di subunità (capsomeri), a simmetria **icosaedrica** o **elicoidale**; capside + acido nucleico = **nucleocapside**;
• **envelope** (pericapside), presente solo nei virus *rivestiti*: doppio strato lipidico preso dalla membrana dell’ospite durante l’uscita, con glicoproteine virali che riconoscono i recettori (es. HIV, influenza, SARS-CoV-2). I virus rivestiti sono sensibili a detergenti ed etanolo; i virus *nudi* (es. adenovirus, poliovirus) sono più resistenti.`),
      L('Classi di virus animali (Baltimore)', `La classificazione di Baltimore si basa sul tipo di genoma e su come si arriva all’mRNA:

• I: **dsDNA** (herpesvirus, adenovirus, papillomavirus);
• II: **ssDNA** (parvovirus);
• III: **dsRNA** (rotavirus);
• IV: **ssRNA(+)**: il genoma funziona direttamente da mRNA (poliovirus, coronavirus);
• V: **ssRNA(−)**: serve una RNA polimerasi RNA-dipendente portata nel virione per fare l’mRNA (influenza, morbillo, rabbia);
• VI: **ssRNA(+) retrovirus**: retrotrascrizione in DNA (HIV);
• VII: **dsDNA con intermedio a RNA** (virus dell’epatite B).`),
      L('Batteriofagi: ciclo litico e lisogenico', `I **batteriofagi** infettano i batteri iniettando il genoma (il capside resta fuori).

• **Ciclo litico**: il fago usa subito la cellula per produrre nuovi virioni, che vengono liberati con la **lisi** (rottura) del batterio. Il batterio muore.
• **Ciclo lisogenico**: il DNA del fago si **integra** nel cromosoma batterico come **profago** e viene replicato insieme a esso, senza produrre virioni. Uno stimolo (es. danno al DNA, UV) può indurne l’**excisione** e il passaggio al ciclo litico. I batteri lisogeni possono acquisire nuovi geni (es. tossina difterica, colerica: *conversione lisogenica*).

I fagi sono anche lo strumento della **trasduzione** (trasferimento di geni tra batteri).`),
      L('Ciclo di un virus animale; entrata e uscita', `Tappe: **adsorbimento** (legame a un recettore specifico, che determina il tropismo) → **penetrazione** → **scapsidazione** (rilascio del genoma) → **sintesi** di proteine e genomi → **assemblaggio** → **rilascio**.

Entrata:
• virus rivestiti: **fusione** dell’envelope con la membrana plasmatica, oppure **endocitosi** seguita da fusione con la membrana dell’endosoma (spesso innescata dal pH acido, es. influenza);
• virus nudi: endocitosi e rottura/poro nella membrana endosomiale.

Uscita:
• virus rivestiti: **gemmazione** dalla membrana, che fornisce l’envelope (la cellula può sopravvivere a lungo);
• virus nudi: di solito **lisi** cellulare.`),
      L('I retrovirus', `Hanno due copie di **ssRNA(+)** e portano nel virione la **trascrittasi inversa** (DNA polimerasi RNA-dipendente) e l’**integrasi**.

1. Dopo l’entrata, la trascrittasi inversa copia l’RNA in **DNA a doppio filamento** (cDNA).
2. L’integrasi inserisce il DNA nel genoma dell’ospite: è il **provirus**, che viene trascritto dalla RNA polimerasi II della cellula.
3. Gli mRNA virali producono proteine (gag, pol, env) e nuovi genomi; i virioni gemmano dalla membrana.

La trascrittasi inversa non ha attività di correzione: alta frequenza di mutazione (variabilità di HIV). Le sequenze di **retrovirus endogeni** sono resti di antiche integrazioni nella linea germinale e costituiscono circa l’8% del genoma umano.`),
    ],
    concepts: [
      c('struttura', 'Struttura del virione', 'must', 'Genoma (DNA o RNA) + capside proteico; i virus rivestiti hanno anche un envelope lipidico derivato dall’ospite.', 'Domande su componenti e differenze virus nudi/rivestiti.', 'Mai DNA e RNA insieme; nessun ribosoma, nessun metabolismo.', 'L’envelope si forma per gemmazione e porta glicoproteine virali che legano i recettori.', 'Pensare che l’envelope sia prodotto dal virus ex novo.'),
      c('fagi', 'Ciclo litico e lisogenico', 'must', 'Litico: produzione di virioni e lisi. Lisogenico: integrazione come profago, replicato con il cromosoma batterico.', 'Domanda classica di confronto.', 'Profago = DNA fagico integrato; può essere indotto a entrare nel ciclo litico.', 'La conversione lisogenica può rendere patogeno un batterio (tossina difterica).', 'Dire che nel ciclo lisogenico la cellula viene distrutta subito.'),
      c('retro', 'Retrovirus', 'must', 'RNA → DNA con la trascrittasi inversa; il DNA si integra come provirus grazie all’integrasi.', 'HIV, retrovirus endogeni, terapie antiretrovirali.', 'Trascrittasi inversa = DNA polimerasi RNA-dipendente, senza correzione di bozze.', 'Il provirus è trascritto dalla RNA polimerasi II dell’ospite.', 'Confondere trascrittasi inversa e RNA polimerasi RNA-dipendente dei virus (−).'),
      c('entrata', 'Entrata e uscita', 'useful', 'Entrata per fusione o endocitosi; uscita per gemmazione (rivestiti) o lisi (nudi).', 'Meccanismi di infezione.', 'Il recettore cellulare determina il tropismo.', 'Il pH acido dell’endosoma attiva la fusione di molti virus (influenza).', 'Dire che i virus nudi escono per gemmazione.'),
    ],
    questions: [
      q('teoria', 'struttura', 'L’envelope (pericapside) dei virus rivestiti:', ['deriva da membrane della cellula ospite e contiene glicoproteine virali', 'è costituito solo da proteine virali', 'è una parete di peptidoglicano', 'è presente in tutti i virus', 'contiene il genoma virale'], 'Acquisito per gemmazione.'),
      q('teoria', 'fagi', 'Nel ciclo lisogenico di un batteriofago:', ['il genoma virale si integra nel cromosoma batterico come profago', 'la cellula batterica viene lisata immediatamente', 'il fago si replica nel nucleo', 'il genoma virale viene degradato', 'si formano subito centinaia di virioni'], 'Integrazione e replicazione silente.'),
      q('teoria', 'retro', 'La trascrittasi inversa dei retrovirus è:', ['una DNA polimerasi RNA-dipendente', 'una RNA polimerasi DNA-dipendente', 'una RNA polimerasi RNA-dipendente', 'un’integrasi', 'una proteasi'], 'Sintetizza DNA usando RNA come stampo.'),
      q('applicazione', 'struttura', 'Un virus rivestito, rispetto a uno nudo, è in genere:', ['più sensibile a detergenti e alcol', 'più resistente nell’ambiente', 'privo di genoma', 'capace di metabolismo autonomo', 'dotato di ribosomi'], 'L’envelope lipidico è facilmente danneggiato.'),
      q('teoria', 'retro', 'Dopo l’integrasi, il DNA retrovirale inserito nel genoma dell’ospite si chiama:', ['provirus', 'profago', 'plasmide', 'trasposone', 'capside'], 'Profago è il termine per i fagi.'),
      q('teoria', 'struttura', 'Considera le affermazioni sui virus: 1) possono avere genoma a RNA; 2) possiedono ribosomi propri; 3) si replicano solo dentro cellule; 4) possono avere genoma segmentato. Quali sono corrette?', ['1, 3, 4', '1, 2, 3', '2, 3', '1, 2, 3, 4', '3, 4'], 'I virus non hanno ribosomi.'),
      q('teoria', 'entrata', 'I virus con envelope escono tipicamente dalla cellula per:', ['gemmazione dalla membrana', 'lisi osmotica obbligatoria', 'esocitosi di lisosomi', 'fagocitosi inversa', 'divisione binaria'], 'Così acquisiscono l’envelope.'),
      q('teoria', 'struttura', 'Nei virus a RNA a polarità negativa il virione deve contenere:', ['una RNA polimerasi RNA-dipendente', 'la trascrittasi inversa', 'ribosomi', 'la DNA ligasi', 'il fattore sigma'], 'Il genoma (−) non è traducibile: va copiato in mRNA (+).'),
      b('teoria', 'struttura', 'L’involucro proteico che racchiude il genoma virale si chiama ____.', ['capside'], 'Formato da capsomeri.'),
      b('teoria', 'retro', 'L’enzima retrovirale che inserisce il DNA virale nel genoma ospite è l’____.', ['integrasi'], 'Forma il provirus.'),
      b('teoria', 'fagi', 'Il DNA di un batteriofago integrato nel cromosoma batterico si chiama ____.', ['profago'], 'Ciclo lisogenico.'),
    ],
  }),

  T('b1-procarioti', 'La cellula procariotica e il trasferimento genico orizzontale', [
    'Membrana plasmatica, parete, membrana esterna, capsula', 'Fimbrie, pili e flagelli', 'Batteri Gram positivi e Gram negativi: la colorazione di Gram', 'Eubatteri e archeobatteri', 'Trasformazione, coniugazione e trasduzione',
  ], {
    lesson: [
      L('Struttura della cellula batterica', `Dall’interno all’esterno:

• **nucleoide**: cromosoma circolare a doppio filamento, non separato da membrana; spesso **plasmidi** (piccoli DNA circolari extracromosomici, con geni ad es. di resistenza agli antibiotici);
• **ribosomi 70S** (subunità 30S + 50S), bersaglio di molti antibiotici;
• **membrana plasmatica**: doppio strato fosfolipidico senza colesterolo; vi avvengono catena respiratoria e sintesi di ATP (i batteri non hanno mitocondri);
• **parete cellulare** di **peptidoglicano** (mureina): catene di zuccheri (NAG-NAM) unite da ponti peptidici; dà forma e resiste alla pressione osmotica. È il bersaglio di penicilline e lisozima;
• **membrana esterna** (solo nei Gram negativi) con **lipopolisaccaride** (LPS, endotossina) e porine;
• **capsula**: strato polisaccaridico esterno che protegge dalla fagocitosi (fattore di virulenza).`),
      L('Appendici: fimbrie, pili, flagelli', `• **Fimbrie**: corti filamenti proteici numerosi, servono all’**adesione** a superfici e cellule ospiti.
• **Pilo sessuale** (pilo F): più lungo, uno o pochi; mette in contatto due batteri nella **coniugazione**.
• **Flagello batterico**: filamento di **flagellina** ruotato da un motore alla base alimentato dal **gradiente di protoni**, non dall’ATP; struttura completamente diversa dal flagello eucariotico (che è fatto di microtubuli 9+2 e usa dineina e ATP).`),
      L('Gram positivi e Gram negativi', `La **colorazione di Gram**: cristal violetto → lugol (fissa) → decolorazione con alcol → safranina (contrasto).

• **Gram positivi**: parete di peptidoglicano **spessa**, senza membrana esterna; trattengono il cristal violetto → **viola**. Contengono acidi teicoici. (es. *Staphylococcus*, *Streptococcus*).
• **Gram negativi**: peptidoglicano **sottile** nello spazio periplasmico + **membrana esterna** con LPS; l’alcol decolora → appaiono **rosa/rossi** con la safranina. (es. *E. coli*, *Salmonella*).

La membrana esterna rende i Gram negativi meno permeabili a molti antibiotici; l’LPS scatena febbre e shock settico.`),
      L('Trasferimento genico orizzontale', `È il passaggio di geni tra batteri **non per discendenza** (verticale) ma tra cellule già esistenti. **Non è riproduzione** (i batteri si riproducono per scissione binaria): è una fonte di **variabilità genetica**, ad esempio per la diffusione delle resistenze agli antibiotici.

• **Trasformazione**: il batterio **competente** assorbe DNA nudo libero nell’ambiente (esperimento di Griffith con pneumococchi).
• **Coniugazione**: trasferimento diretto di DNA (di solito un **plasmide F** o di resistenza) da una cellula donatrice F⁺ a una ricevente F⁻ attraverso il **pilo sessuale**; nei ceppi **Hfr** il fattore F è integrato e può trascinare geni cromosomici.
• **Trasduzione**: il DNA batterico viene trasportato da un **batteriofago** (generalizzata o specializzata).`),
    ],
    concepts: [
      c('parete', 'Parete e Gram', 'must', 'Gram+: peptidoglicano spesso, viola. Gram−: peptidoglicano sottile + membrana esterna con LPS, rosa.', 'Domanda classica.', 'Membrana esterna con LPS = Gram negativo.', 'La penicillina blocca la sintesi del peptidoglicano; il lisozima lo idrolizza.', 'Invertire i colori o pensare che i Gram− non abbiano peptidoglicano.'),
      c('appendici', 'Appendici batteriche', 'useful', 'Fimbrie = adesione; pilo sessuale = coniugazione; flagello = movimento con motore a protoni.', 'Associazioni struttura–funzione.', 'Il flagello batterico ruota ed è fatto di flagellina.', 'Il flagello eucariotico è un assonema di microtubuli 9+2 che si piega grazie alla dineina.', 'Confondere flagello batterico ed eucariotico.'),
      c('hgt', 'Trasformazione, coniugazione, trasduzione', 'must', 'Trasformazione: DNA libero. Coniugazione: contatto tramite pilo. Trasduzione: tramite fago.', 'Frequente nelle domande a combinazione.', 'Non è riproduzione, è variabilità genetica.', 'Diffonde le resistenze agli antibiotici tramite plasmidi.', 'Dire che il trasferimento orizzontale è un modo di riprodursi.'),
    ],
    questions: [
      q('teoria', 'parete', 'I batteri Gram negativi si distinguono dai Gram positivi perché possiedono:', ['una membrana esterna contenente lipopolisaccaride', 'una parete di peptidoglicano più spessa', 'un nucleo', 'mitocondri', 'flagelli di microtubuli'], 'Peptidoglicano sottile + membrana esterna.'),
      q('teoria', 'hgt', 'Il trasferimento di DNA batterico mediato da un batteriofago si chiama:', ['trasduzione', 'trasformazione', 'coniugazione', 'transfezione', 'trascrizione'], 'Il fago fa da vettore.'),
      q('teoria', 'hgt', 'Nella coniugazione batterica il DNA passa:', ['attraverso un ponte formato dal pilo sessuale tra due cellule', 'dal DNA libero nell’ambiente', 'tramite un virus', 'per fusione dei nuclei', 'durante la scissione binaria'], 'Contatto diretto F⁺ → F⁻.'),
      q('teoria', 'appendici', 'Il flagello batterico:', ['è un filamento di flagellina mosso da un motore alimentato dal gradiente protonico', 'ha la struttura 9+2 di microtubuli', 'si muove grazie alla dineina', 'serve all’adesione alle superfici', 'è presente solo nei Gram positivi'], 'Diverso dal flagello eucariotico.'),
      q('teoria', 'parete', 'Quale struttura protegge molti batteri patogeni dalla fagocitosi?', ['La capsula', 'Il pilo sessuale', 'Il nucleoide', 'Il ribosoma 70S', 'Il plasmide'], 'Strato polisaccaridico esterno.'),
      q('teoria', 'hgt', 'Nei procarioti il trasferimento genico orizzontale: 1) può avvenire per trasformazione; 2) è il loro principale modo di riprodursi; 3) aumenta la variabilità genetica; 4) può diffondere resistenze agli antibiotici. Quali sono corrette?', ['1, 3, 4', '1, 2, 3', '2, 4', '1, 2, 3, 4', '3, 4'], 'La riproduzione è la scissione binaria.'),
      q('teoria', 'parete', 'Nella colorazione di Gram, i Gram positivi appaiono viola perché:', ['lo spesso strato di peptidoglicano trattiene il complesso cristal violetto–iodio', 'la membrana esterna assorbe la safranina', 'non vengono decolorati perché non hanno parete', 'hanno lipopolisaccaride', 'possiedono il nucleo'], 'L’alcol non riesce a decolorarli.'),
      q('teoria', 'parete', 'I ribosomi batterici hanno coefficiente di sedimentazione:', ['70S', '80S', '60S', '40S', '90S'], '30S + 50S.'),
      b('teoria', 'hgt', 'L’assunzione di DNA libero dall’ambiente da parte di un batterio si chiama ____.', ['trasformazione'], 'Batterio competente.'),
      b('teoria', 'parete', 'La parete batterica è formata da ____.', ['peptidoglicano', 'mureina'], 'Bersaglio delle penicilline.'),
      b('teoria', 'parete', 'I piccoli DNA circolari extracromosomici dei batteri si chiamano ____.', ['plasmidi', 'plasmide'], 'Portano spesso geni di resistenza.'),
    ],
  }),

  T('b1-eucarioti', 'La cellula eucariotica, endomembrane ed endosimbiosi', [
    'Il sistema delle endomembrane', 'L’origine del nucleo', 'L’endosimbiosi e l’origine dei mitocondri', 'Dagli organismi unicellulari ai pluricellulari complessi',
  ], {
    lesson: [
      L('Organizzazione della cellula eucariotica', `La cellula eucariotica è **compartimentalizzata**: membrane interne delimitano ambienti con funzioni diverse.

Il **sistema delle endomembrane** comprende involucro nucleare, **reticolo endoplasmatico** (rugoso e liscio), **apparato di Golgi**, **endosomi**, **lisosomi**, vescicole e membrana plasmatica: sono collegati da flussi di vescicole e il loro **lume è topologicamente equivalente all’esterno della cellula**.

**Non** fanno parte del sistema delle endomembrane mitocondri, cloroplasti e (in gran parte) perossisomi, che importano proteine direttamente dal citosol.

Altri elementi: citoscheletro (microtubuli, actina, filamenti intermedi), ribosomi 80S, centrosoma.`),
      L('Origine del nucleo e delle endomembrane', `L’ipotesi più accettata è che il nucleo e il sistema di endomembrane derivino da **invaginazioni della membrana plasmatica** di un antenato procariotico: le invaginazioni attorno al DNA hanno formato l’**involucro nucleare** (per questo è una **doppia membrana** in continuità con il RE), altre hanno dato origine al RE e al Golgi.`),
      L('Endosimbiosi', `Secondo la **teoria endosimbiotica** (Lynn Margulis), **mitocondri** e **cloroplasti** derivano da procarioti inglobati da una cellula ospite e mai digeriti:

• mitocondri ← α-proteobatteri aerobi; cloroplasti ← cianobatteri.

Prove:
• **doppia membrana** (l’interna deriva dal batterio, l’esterna dalla vescicola dell’ospite);
• **DNA proprio circolare**, senza istoni;
• **ribosomi di tipo 70S** e sensibilità ad antibiotici antibatterici;
• si dividono per **scissione** e non si formano ex novo;
• la membrana interna contiene **cardiolipina**, tipica dei batteri.

Nel tempo gran parte dei geni dell’endosimbionte è passata nel nucleo: oggi la maggior parte delle proteine mitocondriali è codificata dal nucleo e importata.`),
      L('Dagli unicellulari ai pluricellulari', `La pluricellularità complessa richiede:

• **adesione** stabile tra cellule (caderine, giunzioni) e con la **matrice extracellulare**;
• **comunicazione** (segnali paracrini, endocrini, giunzioni comunicanti);
• **differenziamento**: cellule con lo stesso genoma esprimono geni diversi (regolazione genica, epigenetica);
• **divisione del lavoro** e controllo della proliferazione e della morte (apoptosi).

Le **cellule staminali** mantengono la capacità di autorinnovarsi e di differenziare.`),
    ],
    concepts: [
      c('endomembrane', 'Sistema delle endomembrane', 'must', 'Involucro nucleare, RE, Golgi, endosomi, lisosomi, vescicole, membrana plasmatica.', 'Domande su quali organelli ne fanno parte.', 'Mitocondri e perossisomi NON fanno parte del sistema delle endomembrane.', 'Il lume di RE e Golgi è topologicamente equivalente all’esterno della cellula.', 'Includere i mitocondri nelle endomembrane.'),
      c('endosimbiosi', 'Teoria endosimbiotica', 'must', 'Mitocondri e cloroplasti derivano da batteri inglobati.', 'Domande sulle prove.', 'Doppia membrana, DNA circolare, ribosomi 70S, divisione per scissione.', 'La maggior parte dei geni mitocondriali è migrata nel nucleo.', 'Dire che il DNA mitocondriale codifica tutte le proteine mitocondriali.'),
      c('pluri', 'Pluricellularità', 'useful', 'Richiede adesione, comunicazione, differenziamento e controllo di proliferazione e morte.', 'Collegamento con unità 6 e 7.', 'Stesso genoma, espressione genica diversa.', 'Le staminali si autorinnovano e differenziano.', 'Pensare che cellule diverse abbiano DNA diverso.'),
    ],
    questions: [
      q('teoria', 'endosimbiosi', 'Quale dato NON supporta l’origine endosimbiotica dei mitocondri?', ['Possiedono il reticolo endoplasmatico', 'Hanno DNA circolare proprio', 'Hanno ribosomi simili a quelli batterici', 'Sono delimitati da una doppia membrana', 'Si dividono per scissione'], 'I mitocondri non contengono RE.'),
      q('teoria', 'endomembrane', 'Quale organello NON appartiene al sistema delle endomembrane?', ['Mitocondrio', 'Apparato di Golgi', 'Lisosoma', 'Reticolo endoplasmatico', 'Endosoma'], 'Importa proteine dal citosol e ha origine endosimbiotica.'),
      q('teoria', 'endomembrane', 'Il lume del reticolo endoplasmatico è topologicamente equivalente:', ['all’ambiente extracellulare', 'al citosol', 'alla matrice mitocondriale', 'al nucleoplasma', 'allo spazio intermembrana dei mitocondri'], 'Ciò che è nel lume viene secreto all’esterno.'),
      q('teoria', 'endosimbiosi', 'I mitocondri derivano secondo la teoria endosimbiotica da:', ['α-proteobatteri aerobi', 'cianobatteri', 'archei metanogeni', 'virus a DNA', 'funghi unicellulari'], 'I cloroplasti dai cianobatteri.'),
      q('teoria', 'endomembrane', 'L’involucro nucleare è formato da:', ['due membrane in continuità con il reticolo endoplasmatico', 'una sola membrana', 'una parete proteica', 'una membrana con peptidoglicano', 'due membrane in continuità con i mitocondri'], 'Origine da invaginazioni.'),
      b('teoria', 'endosimbiosi', 'La teoria che spiega l’origine di mitocondri e cloroplasti si chiama teoria ____.', ['endosimbiotica', 'dellendosimbiosi', 'endosimbionte'], 'Margulis.'),
      b('teoria', 'endosimbiosi', 'Il lipide della membrana mitocondriale interna tipico dei batteri è la ____.', ['cardiolipina'], 'Prova di origine batterica.'),
    ],
  }),

  T('b1-macromolecole', 'Macromolecole: carboidrati, lipidi, proteine ed enzimi', [
    'Zuccheri e carboidrati', 'Lipidi', 'Amminoacidi, legame peptidico e struttura delle proteine', 'Domini proteici e siti attivi', 'Enzimi: concetti di base e classi (chinasi/fosfatasi, ubiquitinasi/deubiquitinasi, acetilasi/deacetilasi)', 'Modificazioni post-traduzionali: fosforilazione, acetilazione, glicosilazione, aggiunta di lipidi',
  ], {
    lesson: [
      L('Carboidrati e lipidi (in sintesi biologica)', `**Carboidrati**: monosaccaridi (glucosio, fruttosio, galattosio, ribosio, desossiribosio), disaccaridi (saccarosio, lattosio, maltosio) e polisaccaridi: **glicogeno** (riserva animale, α1→4 con ramificazioni α1→6), **amido** (riserva vegetale), **cellulosa** (strutturale, β1→4). Funzioni: energia, riserva, struttura, riconoscimento (glicocalice, glicoproteine).

**Lipidi**: idrofobici o anfipatici.
• **trigliceridi**: riserva energetica;
• **fosfolipidi** e **sfingolipidi**: anfipatici, formano il doppio strato delle membrane;
• **colesterolo**: regola la fluidità delle membrane, precursore di ormoni steroidei;
• lipidi come segnali (fosfoinositidi, eicosanoidi, ormoni steroidei).`),
      L('Proteine: struttura e domini', `Polimeri di 20 **amminoacidi** uniti da **legami peptidici** (ammidici, planari). Livelli strutturali: **primaria** (sequenza) → **secondaria** (α-elica, foglietto β, legami H dello scheletro) → **terziaria** (ripiegamento 3D, interazioni tra catene laterali e ponti disolfuro) → **quaternaria** (più subunità).

Un **dominio** è una porzione della proteina che si ripiega in modo indipendente e svolge una funzione (es. dominio SH2 che lega fosfotirosine, dominio chinasico, dominio di legame al DNA). Le proteine sono spesso **modulari**: combinano domini diversi.

Il **sito attivo** di un enzima è la tasca in cui si lega il substrato e avviene la catalisi; la sua specificità dipende dalla forma e dai residui che lo formano (modello dell’**adattamento indotto**).`),
      L('Enzimi', `Gli enzimi sono catalizzatori biologici (quasi sempre proteine; alcuni RNA: **ribozimi**). Abbassano l’**energia di attivazione** senza modificare ΔG né l’equilibrio, sono **specifici** e possono essere **regolati** (allosteria, modificazioni covalenti, inibitori).

Coppie di enzimi “scrittori/cancellatori” molto importanti in biologia cellulare:
• **chinasi** (aggiungono un fosfato da ATP su Ser, Thr o Tyr) / **fosfatasi** (lo rimuovono);
• **ubiquitina ligasi** (E1 attivante, E2 coniugante, E3 ligasi che riconosce il bersaglio) / **deubiquitinasi** (DUB);
• **acetiltransferasi** (es. HAT sulle lisine degli istoni) / **deacetilasi** (HDAC).

Questo permette di accendere e spegnere rapidamente e reversibilmente l’attività delle proteine.`),
      L('Modificazioni post-traduzionali', `Dopo la sintesi, le proteine possono essere modificate covalentemente:

• **Fosforilazione** su Ser/Thr/Tyr: cambia conformazione e attività, crea siti di legame (es. per domini SH2). Reversibile (chinasi/fosfatasi).
• **Acetilazione** delle lisine (es. sugli istoni): neutralizza la carica positiva, favorisce una cromatina più aperta e la trascrizione.
• **Glicosilazione**: *N*-glicosilazione (su asparagina, inizia nel RE con un oligosaccaride preformato su dolicolo) e *O*-glicosilazione (su Ser/Thr, nel Golgi); importante per ripiegamento, stabilità, smistamento e riconoscimento.
• **Aggiunta di lipidi** (lipidazione): miristoilazione, palmitoilazione, prenilazione (es. Ras), ancora **GPI**: ancorano le proteine alle membrane.
• **Ubiquitinazione**: catene di ubiquitina (lisina 48) segnalano la degradazione al proteasoma; la monoubiquitinazione segnala ad es. l’endocitosi.
• Taglio proteolitico (es. proinsulina → insulina), ponti disolfuro (nel RE).`),
    ],
    concepts: [
      c('enzimi', 'Enzimi e classi regolatorie', 'must', 'Catalizzatori specifici che abbassano Ea; coppie chinasi/fosfatasi, ubiquitina ligasi/DUB, acetilasi/deacetilasi.', 'Molte domande di biologia cellulare ruotano su queste coppie.', 'Chinasi aggiunge fosfato (da ATP); fosfatasi lo toglie.', 'Le E3 ubiquitina ligasi conferiscono la specificità del bersaglio.', 'Dire che gli enzimi cambiano l’equilibrio di reazione.'),
      c('ptm', 'Modificazioni post-traduzionali', 'must', 'Fosforilazione, acetilazione, glicosilazione, lipidazione, ubiquitinazione.', 'Regolano attività, localizzazione e degradazione.', 'Lipidazione → ancoraggio alla membrana; poliubiquitina (K48) → proteasoma.', 'N-glicosilazione inizia nel RE su Asn; O-glicosilazione nel Golgi su Ser/Thr.', 'Pensare che la glicosilazione avvenga nel citosol per le proteine secrete.'),
      c('domini', 'Domini e siti attivi', 'useful', 'Domini = unità di ripiegamento e funzione; sito attivo = dove avviene la catalisi.', 'Proteine modulari della segnalazione.', 'SH2 lega fosfotirosine.', 'Adattamento indotto: il sito attivo si modella sul substrato.', 'Confondere dominio e subunità.'),
    ],
    questions: [
      q('teoria', 'enzimi', 'Una chinasi:', ['trasferisce un gruppo fosfato dall’ATP a una proteina bersaglio', 'rimuove gruppi fosfato da una proteina', 'aggiunge ubiquitina', 'rimuove gruppi acetile dagli istoni', 'idrolizza legami peptidici'], 'La fosfatasi fa il contrario.'),
      q('teoria', 'ptm', 'L’aggiunta di gruppi lipidici (es. palmitoilazione, prenilazione) a una proteina serve principalmente a:', ['ancorarla alle membrane', 'indirizzarla al nucleo', 'degradarla al proteasoma', 'aumentarne la solubilità in acqua', 'secernerla per esocitosi regolata'], 'Es. Ras prenilata.'),
      q('teoria', 'ptm', 'La N-glicosilazione delle proteine della via secretoria inizia:', ['nel reticolo endoplasmatico, su residui di asparagina', 'nel citosol, su serine', 'nel nucleo', 'nei lisosomi', 'nei mitocondri'], 'Trasferimento di un oligosaccaride preformato.'),
      q('teoria', 'enzimi', 'L’acetilazione delle lisine istoniche ha in genere l’effetto di:', ['ridurre la carica positiva degli istoni e favorire la trascrizione', 'compattare la cromatina in eterocromatina', 'metilare il DNA', 'degradare gli istoni', 'bloccare la replicazione'], 'Cromatina più aperta.'),
      q('teoria', 'enzimi', 'Un ribozima è:', ['un RNA dotato di attività catalitica', 'un enzima che degrada RNA', 'un ribosoma batterico', 'una proteina che lega RNA', 'un enzima che sintetizza RNA'], 'Es. rRNA del ribosoma (peptidil-transferasi).'),
      q('teoria', 'ptm', 'La poliubiquitinazione di una proteina su lisina 48 dell’ubiquitina indica in genere:', ['la sua degradazione da parte del proteasoma', 'la sua secrezione', 'l’importazione nel nucleo', 'l’attivazione enzimatica permanente', 'l’inserimento nella membrana mitocondriale'], 'Segnale di degradazione.'),
      q('teoria', 'domini', 'Un dominio proteico è:', ['una regione della proteina che si ripiega autonomamente e svolge una funzione', 'una subunità di una proteina quaternaria', 'la sequenza segnale', 'un legame disolfuro', 'un amminoacido modificato'], 'Le proteine sono spesso modulari.'),
      b('teoria', 'enzimi', 'Gli enzimi che rimuovono gruppi fosfato dalle proteine si chiamano ____.', ['fosfatasi'], 'Antagoniste delle chinasi.'),
      b('teoria', 'ptm', 'Gli enzimi che rimuovono l’ubiquitina dalle proteine sono le ____.', ['deubiquitinasi', 'dub'], 'DUB.'),
      b('teoria', 'enzimi', 'La regione dell’enzima in cui si lega il substrato si chiama sito ____.', ['attivo'], 'Adattamento indotto.'),
    ],
  }),

  T('b1-acidinucleici', 'Nucleotidi, DNA, RNA e basi del metabolismo', [
    'I nucleotidi e gli acidi nucleici', 'Il modello di Watson e Crick: la doppia elica', 'Gli RNA: struttura e funzioni; RNA codificanti e non codificanti', 'Metabolismo: anabolismo e catabolismo', 'Reazioni di condensazione e di idrolisi',
  ], {
    lesson: [
      L('Nucleotidi e acidi nucleici', `Un **nucleotide** = **base azotata** + **pentoso** (ribosio nell’RNA, 2′-desossiribosio nel DNA) + uno o più **fosfati**. Senza fosfato è un **nucleoside**.

Basi: **purine** (doppio anello: adenina, guanina) e **pirimidine** (anello singolo: citosina, timina nel DNA, uracile nell’RNA).

I nucleotidi si uniscono con **legami fosfodiesterici** tra il 3′-OH di uno zucchero e il 5′-fosfato del successivo: la catena ha una **polarità 5′→3′** e uno scheletro zucchero-fosfato carico negativamente.`),
      L('La doppia elica di Watson e Crick (1953)', `Basata sui dati di diffrazione di Rosalind Franklin e sulle regole di Chargaff:

• due filamenti **antiparalleli** avvolti in un’elica **destrorsa** (forma B), con circa **10,5 coppie di basi per giro**, diametro ~2 nm;
• scheletri zucchero-fosfato all’esterno, basi all’interno;
• appaiamento **complementare**: **A=T** con 2 legami a idrogeno, **G≡C** con 3 (più stabile);
• solchi maggiore e minore, dove le proteine leggono la sequenza.

Regola di Chargaff per DNA a doppio filamento: **A = T e G = C**, quindi purine = pirimidine. Esempio: se in un DNA ci sono 55 T e 75 G, allora A = 55 e C = 75 → totale 260 nucleotidi.

La complementarità spiega la **replicazione semiconservativa**: ogni filamento fa da stampo.`),
      L('Gli RNA', `L’RNA è di solito a **singolo filamento**, con ribosio (2′-OH, più reattivo e meno stabile) e **uracile**; si ripiega formando strutture secondarie (forcine) per appaiamenti interni.

**RNA codificanti**: **mRNA**, che porta l’informazione per le proteine.

**RNA non codificanti** (ncRNA):
• **rRNA**: struttura e catalisi del ribosoma (ribozima);
• **tRNA**: adattatori che portano gli amminoacidi;
• **snRNA**: nello spliceosoma;
• **snoRNA**: modificano gli rRNA nel nucleolo;
• **miRNA** e **siRNA**: silenziamento post-trascrizionale (RNA interference);
• **lncRNA** (lunghi non codificanti): regolazione della cromatina e dell’espressione (es. Xist nell’inattivazione dell’X).`),
      L('Metabolismo, condensazione e idrolisi', `Il **metabolismo** è l’insieme delle reazioni chimiche della cellula:

• **catabolismo**: degradazione di molecole complesse in semplici, **libera energia** (esoergonico), spesso ossidativo (es. glicolisi, respirazione);
• **anabolismo**: sintesi di molecole complesse da semplici, **richiede energia** (endoergonico) e spesso potere riducente (NADPH).

L’ATP fa da “moneta energetica” che accoppia i due.

I polimeri biologici si formano per **condensazione** (o disidratazione): unendo due monomeri si elimina una molecola d’acqua (legame glicosidico, peptidico, fosfodiesterico, estere). Si degradano per **idrolisi**, che consuma una molecola d’acqua per ogni legame spezzato.`),
    ],
    concepts: [
      c('dna', 'Doppia elica e Chargaff', 'must', 'Filamenti antiparalleli, elica destrorsa, A=T (2 H) e G≡C (3 H).', 'Esercizi di conteggio delle basi (come all’esame).', 'Nel DNA a doppio filamento A = T e G = C, quindi A+G = C+T = 50%.', 'Più G-C → temperatura di fusione maggiore.', 'Applicare Chargaff a un singolo filamento o all’RNA.'),
      c('rna', 'Tipi di RNA', 'must', 'mRNA codificante; rRNA, tRNA, snRNA, snoRNA, miRNA, siRNA, lncRNA non codificanti.', 'Domande di associazione RNA–funzione.', 'miRNA → silenziamento; snRNA → splicing; rRNA → catalisi della traduzione.', 'L’rRNA della subunità maggiore catalizza il legame peptidico.', 'Considerare l’rRNA codificante.'),
      c('metab', 'Anabolismo, catabolismo, condensazione, idrolisi', 'must', 'Catabolismo libera energia; anabolismo la consuma. Condensazione elimina acqua; idrolisi la consuma.', 'Concetti di base richiesti esplicitamente.', 'Polimerizzazione = condensazione; digestione = idrolisi.', 'Ogni legame idrolizzato consuma una molecola d’acqua.', 'Invertire condensazione e idrolisi.'),
    ],
    questions: [
      q('teoria', 'dna', 'Nel modello di Watson e Crick i due filamenti del DNA sono:', ['antiparalleli e tenuti insieme da legami a idrogeno tra basi complementari', 'paralleli e legati covalentemente', 'uniti da legami fosfodiesterici tra le basi', 'avvolti in un’elica sinistrorsa con le basi all’esterno', 'identici nella sequenza'], 'Complementari e antiparalleli.'),
      q('applicazione', 'dna', 'In un DNA a doppio filamento la citosina è il 18% delle basi. La percentuale di adenina è:', ['32%', '18%', '36%', '64%', '82%'], 'G = 18%, A = T = (100 − 36)/2 = 32%.'),
      q('teoria', 'rna', 'I microRNA (miRNA):', ['regolano negativamente l’espressione genica legandosi a mRNA bersaglio', 'codificano piccole proteine regolatorie', 'fanno parte dello spliceosoma', 'trasportano amminoacidi al ribosoma', 'catalizzano la formazione del legame peptidico'], 'Silenziamento post-trascrizionale.'),
      q('teoria', 'metab', 'La formazione di un legame peptidico tra due amminoacidi è una reazione di:', ['condensazione', 'idrolisi', 'ossidazione', 'isomerizzazione', 'fosforilazione'], 'Si libera acqua.'),
      q('teoria', 'metab', 'Il catabolismo:', ['degrada molecole complesse liberando energia', 'sintetizza macromolecole consumando ATP', 'avviene solo nei mitocondri', 'non coinvolge enzimi', 'è sinonimo di anabolismo'], 'Esoergonico.'),
      q('teoria', 'rna', 'Quale RNA NON è codificante?', ['tRNA', 'mRNA della β-globina', 'mRNA dell’insulina', 'mRNA dell’actina', 'mRNA policistronico batterico'], 'Il tRNA è un adattatore.'),
      b('applicazione', 'dna', 'Un DNA a doppio filamento contiene 40 adenine e 60 guanine. Il numero totale di nucleotidi è ____.', ['200'], 'A=T=40, G=C=60 → 200.'),
      b('teoria', 'dna', 'Tra guanina e citosina si formano ____ legami a idrogeno.', ['3', 'tre'], 'A–T ne forma 2.'),
      b('teoria', 'metab', 'La rottura di un legame con consumo di una molecola d’acqua si chiama ____.', ['idrolisi'], 'Inverso della condensazione.'),
      b('teoria', 'dna', 'Il legame che unisce i nucleotidi di un filamento si chiama legame ____.', ['fosfodiestere', 'fosfodiesterico'], '3′–5′.'),
    ],
    exercises: [
      x('base', 'Conteggio dei nucleotidi (Chargaff)', (r) => {
        const t = r.int(20, 90); const gg = r.int(20, 90)
        return {
          text: `Una molecola di DNA a doppio filamento contiene ${t} nucleotidi con timina e ${gg} con guanina. Quanti nucleotidi contiene in totale?`,
          ask: ['Il numero totale di nucleotidi', 'Il numero di legami fosfodiesterici', 'La percentuale di adenina'],
          formula: ['A = T e G = C (Chargaff), poi somma', 'Totale = T + G', 'Totale = T × G'],
          ans: { kind: 'num', v: 2 * (t + gg), u: '', tol: 0.001 },
          steps: [`A = T = ${t}; C = G = ${gg}`, `Totale = ${t} + ${t} + ${gg} + ${gg} = ${2 * (t + gg)}`], hint: 'Ogni base ha la sua complementare nell’altro filamento.',
          errs: [[t + gg, 'Hai contato un solo filamento: nel DNA a doppio filamento A = T e G = C.']],
        }
      }),
      x('intermedio', 'Percentuali di basi', (r) => {
        const pc = r.int(12, 38)
        return {
          text: `In un DNA a doppio filamento la citosina rappresenta il ${pc}% delle basi. Qual è la percentuale di timina?`,
          ask: ['La percentuale di timina', 'La percentuale di guanina', 'Il numero di legami H'],
          formula: ['C = G, A = T, somma 100%', 'T = C', 'T = 100 − C'],
          ans: { kind: 'num', v: (100 - 2 * pc) / 2, u: '%', tol: 0.001 },
          steps: [`G = C = ${pc}% → G + C = ${2 * pc}%`, `A + T = ${100 - 2 * pc}% → T = ${(100 - 2 * pc) / 2}%`], hint: 'Prima la coppia G–C.',
          errs: [[100 - pc, 'Devi togliere anche la guanina e dividere tra A e T.'], [pc, 'La timina non è complementare alla citosina.']],
        }
      }),
    ],
  }),
]
