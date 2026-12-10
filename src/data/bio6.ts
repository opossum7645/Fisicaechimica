import { T, c, q, b, L } from './dsl'

export const bio6 = [
  T('b6-matrice', 'La matrice extracellulare', [
    'Composizione della matrice extracellulare', 'Collagene', 'Elastina', 'Glicosamminoglicani e proteoglicani', 'Fibronectina e laminina', 'Lamina basale',
  ], {
    lesson: [
      L('Componenti', `La **matrice extracellulare** (MEC) è la rete di macromolecole secrete dalle cellule (soprattutto **fibroblasti** nel connettivo; osteoblasti, condroblasti) che riempie gli spazi tra le cellule. Funzioni: sostegno meccanico, resistenza a trazione e compressione, ancoraggio, migrazione, **segnalazione** (lega e presenta fattori di crescita).

Tre classi di componenti: **proteine fibrose strutturali** (collagene, elastina), **glicosamminoglicani e proteoglicani** (gel idratato), **glicoproteine adesive** (fibronectina, laminina).`),
      L('Collagene', `Proteina più abbondante dei mammiferi (~25% delle proteine totali). Ogni molecola è una **tripla elica** di tre catene α sinistrorse avvolte in un superavvolgimento destrorso; sequenza ripetuta **Gly-X-Y** (la **glicina** ogni tre residui, piccolissima, sta al centro dell’elica; X e Y spesso **prolina** e **idrossiprolina**).

Sintesi:
1. nel **RE**: catene pro-α; **idrossilazione** di prolina e lisina (prolil- e lisil-idrossilasi, richiedono **vitamina C**: carenza → **scorbuto**), glicosilazione, formazione della tripla elica (**procollagene** con propeptidi alle estremità);
2. **Golgi** → secrezione;
3. **all’esterno**: le **procollagene peptidasi** tagliano i propeptidi → **tropocollagene**, che si autoassembla in **fibrille**; la **lisil ossidasi** forma legami crociati covalenti → fibre resistenti.

Tipi: **I** (osso, tendini, pelle; il più abbondante), **II** (cartilagine), **III** (fibre reticolari), **IV** (rete non fibrillare della **lamina basale**). Malattie: **osteogenesi imperfetta** (tipo I), **sindrome di Ehlers-Danlos**.`),
      L('Elastina', `Proteina idrofobica, ricca di glicina e prolina, **poco idrossilata e non glicosilata**, organizzata in fibre e lamine elastiche con legami crociati (desmosina) e un’impalcatura di microfibrille di **fibrillina** (mutata nella **sindrome di Marfan**). Si comporta come una **molla**: si allunga e ritorna, conferendo **elasticità** ad arterie (aorta), polmoni, pelle.`),
      L('Glicosamminoglicani e proteoglicani', `**GAG**: lunghe catene polisaccaridiche **non ramificate** di **unità disaccaridiche ripetute** (uno zucchero amminico + acido uronico), con molti gruppi **solfato** e **carbossile** → fortemente **negativi**. Attirano cationi e **acqua** formando un **gel idratato** che resiste alla **compressione** (cartilagine).

Esempi: **acido ialuronico** (non solfatato, enorme, non legato a proteine, sintetizzato sulla membrana), condroitin solfato, eparan solfato, dermatan solfato, cheratan solfato, eparina.

**Proteoglicani**: un **core proteico** a cui sono legati covalentemente GAG (nel Golgi), es. **aggrecano** (cartilagine) che a sua volta si associa all’acido ialuronico formando aggregati giganti.`),
      L('Glicoproteine adesive e lamina basale', `• **Fibronectina**: dimero con domini che legano collagene, eparina e le **integrine** delle cellule (sequenza **RGD**: Arg-Gly-Asp); guida l’adesione e la **migrazione** cellulare (embrione, guarigione delle ferite).
• **Laminina**: grande glicoproteina a croce, componente principale della **lamina basale**.

**Lamina basale**: sottile strato specializzato di MEC (~40–120 nm) sotto gli **epiteli** e attorno a cellule muscolari, adipose e di Schwann. Composta da **collagene IV**, **laminina**, **nidogeno**, **perlecano** (proteoglicano). Funzioni: supporto, **filtro** (glomerulo renale), polarità, barriera alla migrazione (superata dai tumori invasivi), guida alla rigenerazione.

La MEC è rimodellata dalle **metalloproteasi della matrice** (MMP).`),
    ],
    concepts: [
      c('collagene', 'Collagene', 'must', 'Tripla elica Gly-X-Y; idrossilazione con vitamina C nel RE; tipi I, II, III, IV.', 'Domande frequenti.', 'Glicina ogni 3 residui; propeptidi tagliati fuori dalla cellula.', 'Lisil ossidasi forma legami crociati.', 'Dire che l’idrossilazione avviene nella matrice o che il tipo IV è fibrillare.'),
      c('gag', 'GAG e proteoglicani', 'must', 'Polisaccaridi ripetuti negativi che trattengono acqua → resistenza alla compressione.', 'Proprietà della cartilagine.', 'Acido ialuronico non solfatato e non legato a proteine.', 'Aggrecano.', 'Confondere GAG con glicogeno.'),
      c('adesive', 'Fibronectina, laminina e lamina basale', 'must', 'Fibronectina lega integrine (RGD); lamina basale: collagene IV + laminina.', 'Adesione e migrazione.', 'Lamina basale sotto gli epiteli.', 'MMP rimodellano la matrice.', 'Mettere il collagene I nella lamina basale.'),
      c('elastina', 'Elastina e fibrillina', 'useful', 'Fibre elastiche per aorta, polmoni, pelle; fibrillina mutata nel Marfan.', 'Proprietà meccaniche.', 'Poco idrossilata, non glicosilata.', 'Legami crociati di desmosina.', 'Attribuire elasticità al collagene.'),
    ],
    questions: [
      q('teoria', 'collagene', 'La sequenza ripetuta caratteristica del collagene è:', ['Gly-X-Y, con X e Y spesso prolina e idrossiprolina', 'Arg-Gly-Asp', 'Lys-Asp-Glu-Leu', 'Ser-Lys-Leu', 'Asn-X-Ser/Thr'], 'Glicina ogni tre residui.'),
      q('teoria', 'collagene', 'La carenza di vitamina C (scorbuto) altera il collagene perché:', ['la vitamina C è necessaria all’idrossilazione di prolina e lisina', 'blocca la trascrizione del gene', 'impedisce il taglio dei propeptidi', 'inibisce la secrezione', 'degrada la glicina'], 'Prolil-idrossilasi.'),
      q('teoria', 'adesive', 'La lamina basale contiene soprattutto:', ['collagene di tipo IV e laminina', 'collagene di tipo I ed elastina', 'cheratina e vimentina', 'actina e miosina', 'acido ialuronico libero e fibrina'], 'Con nidogeno e perlecano.'),
      q('teoria', 'gag', 'I glicosamminoglicani conferiscono resistenza alla compressione perché:', ['sono carichi negativamente e trattengono molta acqua', 'formano tripla elica', 'si legano covalentemente all’actina', 'sono idrofobici', 'sono ramificati come il glicogeno'], 'Gel idratato.'),
      q('teoria', 'adesive', 'La fibronectina interagisce con le cellule tramite:', ['integrine che riconoscono la sequenza RGD', 'caderine', 'recettori del mannosio-6-fosfato', 'connessine', 'selettine soltanto'], 'Adesione e migrazione.'),
      q('teoria', 'gag', 'Quale glicosamminoglicano non è solfatato e non è legato covalentemente a un core proteico?', ['acido ialuronico', 'condroitin solfato', 'eparan solfato', 'cheratan solfato', 'dermatan solfato'], 'Sintetizzato sulla membrana.'),
      q('teoria', 'collagene', 'Quali passaggi della sintesi del collagene avvengono fuori dalla cellula? 1) taglio dei propeptidi; 2) formazione dei legami crociati; 3) idrossilazione della prolina; 4) assemblaggio della tripla elica.', ['1, 2', '1, 2, 3', '3, 4', '1, 2, 3, 4', '2, 4'], 'Idrossilazione ed elica nel RE.'),
      b('teoria', 'collagene', 'Il collagene più abbondante, presente in osso, tendini e pelle, è di tipo ____.', ['i', '1', 'primo'], 'Fibrillare.'),
      b('teoria', 'elastina', 'La sindrome di Marfan è dovuta a mutazioni del gene della ____.', ['fibrillina'], 'Microfibrille delle fibre elastiche.'),
      b('teoria', 'gag', 'Un core proteico con catene di GAG legate covalentemente forma un ____.', ['proteoglicano'], 'Es. aggrecano.'),
    ],
  }),

  T('b6-giunzioni', 'Giunzioni cellulari e molecole di adesione', [
    'Molecole di adesione: caderine, integrine, selectine, Ig-CAM', 'Giunzioni occludenti (tight junctions)', 'Giunzioni aderenti e desmosomi', 'Emidesmosomi e contatti focali', 'Giunzioni comunicanti (gap junctions)',
  ], {
    lesson: [
      L('Molecole di adesione', `• **Caderine**: adesione **cellula-cellula** **omofilica** (E-caderina con E-caderina), **Ca²⁺-dipendente**; collegate all’actina (giunzioni aderenti) o ai filamenti intermedi (desmosomi). La perdita di E-caderina favorisce le **metastasi**.
• **Integrine**: eterodimeri **α/β**, adesione **cellula-matrice** (fibronectina, laminina, collagene); dipendono da cationi bivalenti (Mg²⁺/Mn²⁺); trasmettono segnali in entrambe le direzioni (inside-out e outside-in).
• **Selectine**: legano **carboidrati**, Ca²⁺-dipendenti; adesione transitoria dei leucociti all’endotelio (rotolamento) nell’infiammazione.
• **Superfamiglia delle immunoglobuline** (Ig-CAM, es. N-CAM, ICAM): adesione Ca²⁺-indipendente.`),
      L('Giunzioni occludenti', `Le **tight junctions** (zonula occludens) sigillano lo spazio tra cellule epiteliali adiacenti, vicino alla superficie **apicale**. Proteine: **claudine** e **occludina** (transmembrana), ZO-1 (collegamento all’actina).
Funzioni: **barriera** al passaggio di soluti tra le cellule (via paracellulare) e **recinto** che mantiene la **polarità** (separa i domini apicale e basolaterale della membrana). Es. epitelio intestinale, barriera emato-encefalica.`),
      L('Giunzioni di ancoraggio', `| Giunzione | Adesione | Proteine transmembrana | Citoscheletro |
|---|---|---|---|
| **Giunzioni aderenti** (zonula adherens) | cellula–cellula | **caderine** | **actina** (via catenine) |
| **Desmosomi** (macula adherens) | cellula–cellula | caderine desmosomiali (desmogleina, desmocollina) | **filamenti intermedi** (cheratine) via placche (desmoplachina) |
| **Emidesmosomi** | cellula–**lamina basale** | **integrine** (α6β4) | **filamenti intermedi** |
| **Contatti focali** | cellula–matrice | **integrine** | **actina** (talina, vinculina) |

I desmosomi danno resistenza meccanica a epidermide e cuore. Autoanticorpi contro la desmogleina → **pemfigo** (vescicole intraepidermiche).`),
      L('Giunzioni comunicanti', `Le **gap junctions** sono canali che collegano direttamente i citoplasmi di cellule adiacenti. Ogni cellula fornisce un **connessone** (emicanale) formato da **6 connessine**; due connessoni allineati formano il canale (~1,5 nm), che lascia passare **ioni e piccole molecole** < ~1 kDa (AMPc, Ca²⁺, IP₃, ATP), **non** proteine né acidi nucleici.

Funzioni: **accoppiamento elettrico** (contrazione sincrona del **cuore**, muscolo liscio; sinapsi elettriche), coordinamento metabolico. Si chiudono con alto Ca²⁺ o pH basso (isolano le cellule danneggiate).`),
    ],
    concepts: [
      c('giunzioni', 'Tipi di giunzioni', 'must', 'Occludenti (sigillo), ancoraggio (aderenti, desmosomi, emidesmosomi), comunicanti (gap).', 'Domande d’associazione.', 'Desmosomi ed emidesmosomi → filamenti intermedi; aderenti e contatti focali → actina.', 'Emidesmosomi e contatti focali usano integrine.', 'Collegare i desmosomi all’actina.'),
      c('cam', 'Molecole di adesione', 'must', 'Caderine (cellula-cellula, Ca²⁺, omofiliche), integrine (cellula-matrice), selectine (zuccheri), Ig-CAM.', 'Base delle giunzioni.', 'Integrine = eterodimeri α/β.', 'Perdita di E-caderina → metastasi.', 'Dire che le integrine legano cellula a cellula tramite caderine.'),
      c('gap', 'Gap junctions', 'must', 'Connessoni di 6 connessine; passano ioni e piccole molecole < 1 kDa.', 'Accoppiamento elettrico del cuore.', 'Non passano proteine.', 'Chiuse da Ca²⁺ alto.', 'Confonderle con le tight junctions.'),
      c('tight', 'Tight junctions', 'must', 'Claudine e occludina sigillano lo spazio paracellulare e mantengono la polarità.', 'Funzione degli epiteli.', 'Barriera + recinto.', 'Barriera emato-encefalica.', 'Attribuire loro comunicazione tra citoplasmi.'),
    ],
    questions: [
      q('teoria', 'giunzioni', 'I desmosomi collegano cellule adiacenti attraverso:', ['caderine desmosomiali ancorate ai filamenti intermedi', 'integrine ancorate all’actina', 'connessine', 'claudine e occludina', 'selectine legate ai microtubuli'], 'Resistenza meccanica.'),
      q('teoria', 'gap', 'Le giunzioni comunicanti sono formate da:', ['connessoni costituiti da sei connessine', 'claudine', 'caderine', 'integrine', 'laminina'], 'Canali tra citoplasmi.'),
      q('teoria', 'tight', 'Le giunzioni occludenti:', ['impediscono il passaggio paracellulare e mantengono la polarità di membrana', 'permettono il passaggio di ioni tra citoplasmi', 'ancorano la cellula alla lamina basale', 'legano i microtubuli', 'sono formate da integrine'], 'Claudine e occludina.'),
      q('teoria', 'cam', 'Le caderine mediano un’adesione:', ['cellula-cellula omofilica e Ca²⁺-dipendente', 'cellula-matrice tramite RGD', 'eterofilica con carboidrati', 'indipendente dal calcio', 'solo tra leucociti ed endotelio'], 'Es. E-caderina.'),
      q('teoria', 'giunzioni', 'Gli emidesmosomi ancorano le cellule epiteliali:', ['alla lamina basale tramite integrine', 'alle cellule vicine tramite caderine', 'ai vasi sanguigni tramite selectine', 'tra loro con connessine', 'al nucleo tramite lamine'], 'Collegati ai filamenti intermedi.'),
      q('teoria', 'gap', 'Attraverso le gap junctions possono passare:', ['ioni e piccole molecole come AMPc', 'proteine', 'mRNA', 'interi organelli', 'cromosomi'], 'Limite ~1 kDa.'),
      q('teoria', 'giunzioni', 'Quali strutture sono collegate ai filamenti di actina? 1) giunzioni aderenti; 2) contatti focali; 3) desmosomi; 4) emidesmosomi.', ['1, 2', '3, 4', '1, 3', '2, 4', '1, 2, 3, 4'], 'Desmosomi ed emidesmosomi → filamenti intermedi.'),
      q('applicazione', 'gap', 'La contrazione sincrona delle cellule del miocardio dipende in modo diretto da:', ['giunzioni comunicanti', 'giunzioni occludenti', 'emidesmosomi', 'selectine', 'lamina basale'], 'Accoppiamento elettrico.'),
      b('teoria', 'cam', 'I recettori eterodimerici α/β che legano la matrice extracellulare si chiamano ____.', ['integrine'], 'Collegano matrice e citoscheletro.'),
      b('teoria', 'tight', 'Le principali proteine transmembrana delle giunzioni occludenti sono occludina e ____.', ['claudine', 'claudina'], 'Sigillano.'),
      b('teoria', 'gap', 'Ogni connessone è formato da ____ connessine.', ['6', 'sei'], 'Esamero.'),
    ],
  }),

  T('b6-segnali-recettori', 'Segnalazione cellulare: tipi di segnali, recettori e proteine G', [
    'Tipi di comunicazione: endocrina, paracrina, autocrina, contatto', 'Recettori intracellulari', 'Recettori canale', 'Recettori accoppiati a proteine G', 'Secondi messaggeri: AMPc, IP₃, DAG, Ca²⁺', 'Amplificazione e spegnimento del segnale',
  ], {
    lesson: [
      L('Tipi di segnalazione', `• **Endocrina**: ormoni nel sangue verso bersagli lontani (insulina, ormoni tiroidei).
• **Paracrina**: mediatori locali verso cellule vicine (fattori di crescita, istamina, NO).
• **Autocrina**: la cellula risponde al segnale che essa stessa secerne (linfociti T con IL-2, tumori).
• **Sinaptica**: neurotrasmettitori su una cellula specifica.
• **Contatto diretto** (iuxtacrina): molecole di membrana (es. **Notch–Delta**) o gap junctions.

Fasi: **ricezione** (il ligando si lega al recettore specifico) → **trasduzione** (cascata intracellulare, con amplificazione) → **risposta** (metabolica, trascrizionale, citoscheletrica) → **spegnimento**. La stessa molecola può dare risposte diverse in cellule diverse (acetilcolina: contrazione del muscolo scheletrico, rallentamento del cuore).`),
      L('Recettori intracellulari', `Ligandi **piccoli e idrofobici** che attraversano la membrana: ormoni **steroidei** (cortisolo, estrogeni, testosterone), ormoni **tiroidei**, **vitamina D**, acido retinoico. I recettori (citosolici o nucleari) sono **fattori di trascrizione** della superfamiglia dei recettori nucleari: legato l’ormone (il recettore dei glucocorticoidi si stacca da HSP90 nel citosol), entrano nel nucleo, si legano a **elementi di risposta** sul DNA e regolano la trascrizione → risposte **lente** ma durature.

Eccezione gassosa: l’**ossido nitrico** (NO) diffonde e attiva la **guanilato ciclasi** solubile → **GMPc** → rilassamento della muscolatura liscia vasale (vasodilatazione; principio d’azione della nitroglicerina e, potenziando il GMPc, del sildenafil).`),
      L('Recettori di membrana: tre classi', `1. **Recettori canale (ionotropici)**: il ligando apre un canale ionico (es. **recettore nicotinico** dell’acetilcolina nella giunzione neuromuscolare, GABA-A). Risposta in millisecondi.
2. **Recettori accoppiati a proteine G** (GPCR): **7 eliche transmembrana**; la famiglia più grande (adrenalina, glucagone, rodopsina, odori, molti farmaci).
3. **Recettori con attività enzimatica** o associati a enzimi: soprattutto **recettori tirosin-chinasici** (RTK) — vedi argomento successivo.`),
      L('Proteine G e secondi messaggeri', `La proteina G **eterotrimerica** (α, β, γ) inattiva ha **GDP** legato alla subunità α. Il recettore attivato agisce da **GEF**: fa scambiare **GDP con GTP** → **Gα-GTP** si separa da **βγ** e attiva un effettore. La subunità α ha attività **GTPasica intrinseca**: idrolizzando il GTP si spegne e si riassocia (le proteine **RGS** accelerano lo spegnimento).

**Via dell’AMPc**:
• **Gs** stimola l’**adenilato ciclasi** → **AMPc** da ATP → attiva la **PKA** (proteina chinasi A: l’AMPc lega le subunità regolatrici liberando quelle catalitiche) → fosforilazione di enzimi (es. glicogenolisi nel fegato con adrenalina/glucagone) e del fattore di trascrizione **CREB**.
• **Gi** inibisce l’adenilato ciclasi.
• La **fosfodiesterasi** degrada AMPc in AMP (inibita dalla caffeina).
• **Tossina colerica**: blocca Gs nello stato attivo (ADP-ribosilazione) → AMPc altissimo negli enterociti → perdita di Cl⁻ e acqua (diarrea). **Tossina della pertosse**: blocca Gi nello stato inattivo.

**Via dei fosfoinositidi**:
• **Gq** attiva la **fosfolipasi C-β**, che idrolizza **PIP₂** in **IP₃** + **DAG**.
• **IP₃** (solubile) apre i canali del **Ca²⁺** del **RE** → Ca²⁺ citosolico ↑.
• **DAG** (resta in membrana) + Ca²⁺ attivano la **PKC** (proteina chinasi C).
• Il Ca²⁺ agisce anche tramite **calmodulina** (→ CaM-chinasi).

**Amplificazione**: un recettore attiva molte proteine G, ogni adenilato ciclasi produce molte molecole di AMPc, ogni chinasi fosforila molti bersagli.

**Spegnimento/desensibilizzazione**: idrolisi del GTP, fosfodiesterasi, fosfatasi, pompe del Ca²⁺; fosforilazione del recettore da parte delle **GRK** e legame dell’**arrestina** → disaccoppiamento ed endocitosi del recettore.`),
    ],
    concepts: [
      c('tipi-segnale', 'Tipi di segnalazione', 'must', 'Endocrina, paracrina, autocrina, sinaptica, per contatto.', 'Definizioni richieste.', 'Autocrina: la cellula risponde al proprio segnale.', 'Notch–Delta per contatto.', 'Confondere paracrina e autocrina.'),
      c('intracellulari', 'Recettori intracellulari', 'must', 'Steroidi, tiroidei, vitamina D: recettori = fattori di trascrizione.', 'Distinzione idrofobico/idrofilo.', 'Risposta lenta e duratura.', 'NO → guanilato ciclasi → GMPc.', 'Dire che l’insulina ha un recettore nucleare.'),
      c('gpcr', 'GPCR e proteine G', 'must', '7 TM; Gα scambia GDP→GTP; GTPasi intrinseca la spegne.', 'Domanda d’esame frequente.', 'Gs↑AMPc, Gi↓AMPc, Gq→PLC.', 'Tossina colerica: Gs sempre attiva.', 'Pensare che la proteina G sia attiva con GDP.'),
      c('secondi', 'Secondi messaggeri', 'must', 'AMPc → PKA; PIP₂ → IP₃ (Ca²⁺ dal RE) + DAG (PKC).', 'Cascate tipiche.', 'IP₃ apre canali Ca²⁺ del RE; DAG resta in membrana.', 'Fosfodiesterasi degrada AMPc.', 'Invertire i ruoli di IP₃ e DAG.'),
    ],
    questions: [
      q('teoria', 'gpcr', 'I recettori accoppiati a proteine G hanno tipicamente:', ['sette segmenti transmembrana', 'un solo segmento transmembrana con attività tirosin-chinasica', 'un poro ionico formato da 5 subunità', 'localizzazione nucleare', 'dodici segmenti transmembrana'], 'Serpentine.'),
      q('teoria', 'gpcr', 'Una proteina G eterotrimerica viene attivata quando:', ['la subunità α scambia GDP con GTP', 'la subunità α idrolizza GTP', 'si lega a βγ', 'viene fosforilata dalla PKA', 'lega l’AMPc'], 'Il recettore agisce da GEF.'),
      q('teoria', 'secondi', 'La fosfolipasi C idrolizza il PIP₂ producendo:', ['IP₃ e DAG', 'AMPc e PPᵢ', 'GMPc', 'acido arachidonico e glicerolo', 'Ca²⁺ e PKC'], 'Via Gq.'),
      q('teoria', 'secondi', 'L’IP₃ agisce:', ['aprendo canali del Ca²⁺ nella membrana del RE', 'attivando direttamente la PKA', 'restando nella membrana con la PKC', 'legandosi al DNA', 'inibendo l’adenilato ciclasi'], 'Ca²⁺ citosolico ↑.'),
      q('teoria', 'secondi', 'L’AMPc attiva la protein chinasi A:', ['legandosi alle subunità regolatrici e liberando quelle catalitiche', 'fosforilandola', 'legandosi al DNA', 'idrolizzando GTP', 'aprendo canali del calcio'], 'PKA tetramerica.'),
      q('applicazione', 'gpcr', 'La tossina colerica provoca diarrea perché:', ['mantiene Gs costitutivamente attiva aumentando l’AMPc', 'inattiva Gi', 'blocca la fosfolipasi C', 'distrugge le tight junctions', 'inibisce la pompa Na⁺/K⁺'], 'ADP-ribosilazione di Gαs.'),
      q('teoria', 'intracellulari', 'Il cortisolo agisce su:', ['un recettore intracellulare che funziona da fattore di trascrizione', 'un recettore tirosin-chinasico', 'un recettore canale', 'un GPCR accoppiato a Gs', 'le gap junctions'], 'Steroide lipofilo.'),
      q('teoria', 'tipi-segnale', 'La segnalazione in cui una cellula risponde a molecole che essa stessa secerne si chiama:', ['autocrina', 'paracrina', 'endocrina', 'sinaptica', 'iuxtacrina'], 'Es. IL-2 nei linfociti T.'),
      q('teoria', 'secondi', 'Quali meccanismi spengono il segnale di un GPCR? 1) idrolisi del GTP da parte di Gα; 2) fosfodiesterasi; 3) arrestina; 4) adenilato ciclasi.', ['1, 2, 3', '1, 2, 3, 4', '4', '1, 4', '2, 4'], 'L’adenilato ciclasi produce AMPc.'),
      q('teoria', 'intracellulari', 'L’ossido nitrico provoca vasodilatazione attivando:', ['la guanilato ciclasi solubile con produzione di GMPc', 'la PKC', 'l’adenilato ciclasi tramite Gi', 'un RTK', 'la fosfolipasi C'], 'Rilassamento della muscolatura liscia.'),
      b('teoria', 'secondi', 'L’enzima che converte ATP in AMP ciclico è l’adenilato ____.', ['ciclasi'], 'Attivata da Gs.'),
      b('teoria', 'secondi', 'Il diacilglicerolo, insieme al Ca²⁺, attiva la proteina chinasi ____.', ['c', 'pkc'], 'PKC.'),
      b('teoria', 'secondi', 'L’enzima che degrada l’AMPc in AMP è la ____.', ['fosfodiesterasi'], 'Inibita dalla caffeina.'),
    ],
  }),

  T('b6-rtk', 'Recettori tirosin-chinasici, Ras e vie delle MAP chinasi', [
    'Recettori tirosin-chinasici', 'Domini SH2 e proteine adattatrici', 'La via Ras–MAPK', 'La via PI3K–Akt', 'Altre vie: JAK-STAT, TGF-β, Wnt, Notch', 'Segnalazione e cancro',
  ], {
    prereq: ['b6-segnali-recettori'],
    lesson: [
      L('Recettori tirosin-chinasici', `Ligandi: **fattori di crescita** (EGF, PDGF, FGF, VEGF, NGF) e **insulina**. Ogni recettore ha un dominio extracellulare di legame, **un solo segmento transmembrana** e un dominio **tirosin-chinasico** citosolico.

Attivazione:
1. il ligando induce la **dimerizzazione** dei recettori (il recettore dell’insulina è già un dimero legato da ponti disolfuro);
2. **autofosforilazione crociata** (trans) su **tirosine** dei domini citosolici;
3. le fosfotirosine diventano siti di attracco per proteine con domini **SH2** (o PTB).`),
      L('Via Ras–MAPK', `• La proteina adattatrice **Grb2** (SH2 + SH3) lega la fosfotirosina e recluta **Sos**, un **GEF** per Ras.
• **Ras** è una piccola **GTPasi monomerica** ancorata alla membrana da un lipide: Sos fa scambiare GDP con **GTP** → **Ras-GTP attiva**. Si spegne idrolizzando il GTP con l’aiuto delle **GAP** (es. neurofibromina).
• Ras-GTP attiva la cascata delle **MAP chinasi**: **Raf** (MAPKKK) → **MEK** (MAPKK) → **ERK** (MAPK), ciascuna fosforila e attiva la successiva.
• ERK entra nel nucleo e fosforila **fattori di trascrizione** (es. Elk-1) → espressione di geni precoci (Fos, Myc) → **ciclina D** → **proliferazione**.

**Ras mutato** (es. G12V) non idrolizza il GTP → **sempre attivo** → oncogene mutato in ~30% dei tumori umani. Anche **BRAF** V600E (melanoma).`),
      L('Via PI3K–Akt', `La **PI3K** (fosfatidilinositolo 3-chinasi) reclutata dal recettore fosforila il PIP₂ in **PIP₃** sulla membrana. PIP₃ recluta **Akt** (PKB), che viene attivata da altre chinasi (PDK1, mTORC2).

Akt promuove la **sopravvivenza** (fosforila e inattiva la proteina pro-apoptotica **Bad**), la **crescita** (attiva **mTORC1**) e, nella risposta all’**insulina**, la traslocazione di **GLUT4** alla membrana (muscolo, tessuto adiposo) e la sintesi di glicogeno.

La fosfatasi **PTEN** riconverte PIP₃ in PIP₂: è un **oncosoppressore** (spesso perso nei tumori).`),
      L('Altre vie', `• **JAK-STAT**: recettori delle **citochine** (interferoni, eritropoietina) privi di attività chinasica propria, associati a chinasi **JAK**; le JAK fosforilano i **STAT**, che dimerizzano ed entrano nel nucleo come fattori di trascrizione.
• **TGF-β**: recettori **serina/treonina chinasi** che fosforilano le proteine **Smad** → nucleo; effetto spesso **antiproliferativo**.
• **Wnt/β-catenina**: senza Wnt la β-catenina è degradata (complesso con APC); con Wnt si accumula, entra nel nucleo e attiva geni (mutazioni di **APC** nel tumore del colon).
• **Notch**: il ligando Delta su una cellula vicina provoca il taglio proteolitico di Notch; il frammento intracellulare va nel nucleo (inibizione laterale nello sviluppo).
• **Hedgehog**: importante nello sviluppo embrionale.`),
      L('Segnalazione e cancro', `Molti **proto-oncogeni** codificano componenti delle vie di segnalazione: fattori di crescita (sis), recettori (**HER2/ErbB2**, EGFR), trasduttori (**Ras**, Raf, Src), fattori di trascrizione (**Myc**). Mutazioni di **guadagno di funzione** (dominanti, basta un allele) li trasformano in **oncogeni**. Bersagli di farmaci: trastuzumab (anti-HER2), **imatinib** (inibitore della chinasi BCR-ABL nella leucemia mieloide cronica), inibitori di EGFR e BRAF.`),
    ],
    concepts: [
      c('rtk', 'Recettori tirosin-chinasici', 'must', 'Dimerizzazione → autofosforilazione di tirosine → attracco di proteine SH2.', 'Fattori di crescita e insulina.', 'Un solo segmento transmembrana.', 'Recettore dell’insulina già dimerico.', 'Confondere RTK e GPCR.'),
      c('ras', 'Ras e MAP chinasi', 'must', 'Grb2–Sos → Ras-GTP → Raf → MEK → ERK → trascrizione e proliferazione.', 'Via classica d’esame e oncologia.', 'Ras mutato non idrolizza GTP: sempre attivo.', 'GAP spengono Ras, GEF (Sos) lo accendono.', 'Dire che Ras è una proteina G eterotrimerica.'),
      c('pi3k', 'PI3K–Akt', 'must', 'PIP₃ → Akt → sopravvivenza, crescita, GLUT4.', 'Insulina e tumori.', 'PTEN la spegne ed è oncosoppressore.', 'Akt inattiva Bad, attiva mTORC1.', 'Confondere PIP₃ con IP₃.'),
      c('altre-vie', 'JAK-STAT, TGF-β, Wnt, Notch', 'useful', 'Citochine → JAK/STAT; TGF-β → Smad; Wnt → β-catenina; Notch tagliato.', 'Panoramica delle vie.', 'STAT sono fattori di trascrizione.', 'APC mutato nel tumore del colon.', 'Attribuire ai recettori delle citochine attività chinasica propria.'),
    ],
    questions: [
      q('teoria', 'rtk', 'L’attivazione di un recettore tirosin-chinasico prevede:', ['dimerizzazione e autofosforilazione crociata su tirosine', 'scambio GDP/GTP sulla subunità α', 'apertura di un canale ionico', 'ingresso del recettore nel nucleo', 'idrolisi del PIP₂ da parte del recettore'], 'Siti di attracco SH2.'),
      q('teoria', 'ras', 'Ras è:', ['una piccola GTPasi monomerica attiva quando lega GTP', 'una proteina G eterotrimerica', 'un recettore tirosin-chinasico', 'una fosfolipasi', 'un fattore di trascrizione nucleare'], 'Attivata da Sos.'),
      q('teoria', 'ras', 'L’ordine corretto della cascata MAP chinasi attivata da Ras è:', ['Raf → MEK → ERK', 'MEK → Raf → ERK', 'ERK → MEK → Raf', 'PKA → PKC → ERK', 'Akt → mTOR → Raf'], 'MAPKKK → MAPKK → MAPK.'),
      q('applicazione', 'ras', 'Una mutazione che impedisce a Ras di idrolizzare il GTP:', ['rende Ras costitutivamente attivo favorendo la proliferazione', 'inattiva permanentemente Ras', 'blocca la via PI3K', 'aumenta l’apoptosi', 'non ha effetto'], 'Oncogene.'),
      q('teoria', 'rtk', 'Le proteine che riconoscono le fosfotirosine dei recettori attivati possiedono domini:', ['SH2', 'a dita di zinco', 'bromodomini', 'PH che legano solo PIP₂ citosolico', 'KDEL'], 'Es. Grb2.'),
      q('teoria', 'pi3k', 'La proteina chinasi Akt promuove:', ['sopravvivenza cellulare e traslocazione di GLUT4', 'l’apoptosi', 'la degradazione dell’insulina', 'l’apertura dei canali del Ca²⁺ del RE', 'l’idrolisi del GTP di Ras'], 'Attivata da PIP₃.'),
      q('teoria', 'pi3k', 'PTEN è un oncosoppressore perché:', ['defosforila il PIP₃ spegnendo la via PI3K–Akt', 'attiva Ras', 'fosforila ERK', 'stabilizza la β-catenina', 'è una chinasi dei recettori'], 'Spesso perso nei tumori.'),
      q('teoria', 'altre-vie', 'Nella via JAK-STAT, le proteine STAT:', ['dimerizzano dopo fosforilazione e agiscono come fattori di trascrizione', 'sono chinasi dei recettori', 'degradano le citochine', 'sono GPCR', 'aprono canali ionici'], 'Recettori delle citochine.'),
      q('teoria', 'ras', 'Quali componenti fanno parte della via Ras–MAPK? 1) Grb2; 2) Sos; 3) adenilato ciclasi; 4) ERK.', ['1, 2, 4', '1, 2, 3, 4', '3, 4', '1, 3', '2, 3'], 'L’adenilato ciclasi appartiene alla via dei GPCR.'),
      b('teoria', 'ras', 'La proteina Sos funziona da fattore di scambio del nucleotide guaninico, sigla ____.', ['gef'], 'Attiva Ras.'),
      b('teoria', 'pi3k', 'La PI3K produce sulla membrana il fosfolipide ____.', ['pip3', 'pip₃', 'fosfatidilinositolo trisfosfato'], 'Recluta Akt.'),
      b('teoria', 'rtk', 'I geni normali che, mutati per guadagno di funzione, diventano oncogeni si chiamano ____.', ['protooncogeni', 'proto-oncogeni', 'proto oncogeni'], 'Es. RAS, HER2, MYC.'),
    ],
  }),
]
