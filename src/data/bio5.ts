import { T, c, q, b, L } from './dsl'

export const bio5 = [
  T('b5-membrane', 'Membrane biologiche: struttura e proprietà', [
    'Struttura delle membrane: modello a mosaico fluido', 'Lipidi di membrana', 'Proteine di membrana', 'Glicocalice', 'Fluidità e asimmetria',
  ], {
    prereq: ['c7-lipidi'],
    lesson: [
      L('Mosaico fluido', `Modello di **Singer e Nicolson** (1972): un **doppio strato fosfolipidico** fluido in cui sono immerse o associate **proteine** che possono muoversi lateralmente. Spessore ~5–8 nm.

I fosfolipidi sono **anfipatici**: testa polare idrofila verso l’acqua, code di acidi grassi idrofobe all’interno. Il doppio strato si forma spontaneamente per effetto idrofobico ed è **impermeabile a ioni e molecole polari grandi**.`),
      L('I lipidi', `• **Fosfoglicerolipidi**: fosfatidilcolina, fosfatidiletanolammina, **fosfatidilserina** (carica negativa, nel foglietto interno), fosfatidilinositolo (precursore di segnali: PIP₂ → IP₃ + DAG).
• **Sfingolipidi**: sfingomielina, glicolipidi (cerebrosidi, gangliosidi) — solo nel foglietto **esterno**.
• **Colesterolo** (assente nei batteri): si inserisce tra i fosfolipidi; **riduce la fluidità** ad alta temperatura e **impedisce l’irrigidimento** a bassa temperatura (tampone di fluidità); riduce la permeabilità.

**Fluidità** aumentata da: **acidi grassi insaturi** (doppi legami cis creano pieghe), **catene corte**, temperatura alta. Movimenti: diffusione laterale rapida, rotazione; il **flip-flop** (passaggio da un foglietto all’altro) è rarissimo spontaneamente ed è catalizzato da **flippasi, floppasi, scramblasi**.

**Asimmetria**: i due foglietti hanno composizione diversa; l’esposizione di fosfatidilserina sul lato esterno è un segnale di **apoptosi** (“mangiami”). **Zattere lipidiche** (lipid raft): microdomini ricchi di colesterolo e sfingolipidi.`),
      L('Le proteine', `• **Integrali (intrinseche)**: attraversano il doppio strato (**transmembrana**), con segmenti ad **α-elica idrofobica** di ~20 amminoacidi (una o più eliche) o **β-barili** (porine, nella membrana esterna di mitocondri e batteri). Si estraggono solo con detergenti.
• **Periferiche (estrinseche)**: legate in modo non covalente alle teste polari o a proteine integrali; si staccano con soluzioni saline.
• **Ancorate ai lipidi**: legate covalentemente a un lipide (acidi grassi, gruppi prenilici sul lato citosolico; ancora **GPI** sul lato esterno).

Funzioni: trasporto, recettori, enzimi, adesione, ancoraggio al citoscheletro.`),
      L('Glicocalice', `Strato di **carboidrati** legati a glicoproteine e glicolipidi, esclusivamente sulla **superficie esterna** (non citosolica) della membrana plasmatica. Funzioni: protezione, **riconoscimento cellulare** (es. antigeni AB0), adesione, legame di molecole segnale. Gli zuccheri vengono aggiunti nel RE e nel Golgi, nel lume, che è topologicamente equivalente all’esterno della cellula.`),
    ],
    concepts: [
      c('mosaico', 'Mosaico fluido e lipidi', 'must', 'Doppio strato fosfolipidico anfipatico con proteine mobili.', 'Base di tutto il trasporto.', 'Insaturi e catene corte → più fluidità; colesterolo tampona.', 'Flip-flop raro, catalizzato da flippasi.', 'Dire che il colesterolo aumenta sempre la fluidità.'),
      c('proteine-mem', 'Proteine di membrana', 'must', 'Integrali (α-eliche idrofobe, β-barili), periferiche, ancorate a lipidi.', 'Classificazione frequente.', 'Integrali si estraggono solo con detergenti.', 'Ancora GPI sul lato esterno.', 'Confondere periferiche e integrali.'),
      c('asimmetria', 'Asimmetria e glicocalice', 'must', 'Foglietti diversi; zuccheri solo sul lato esterno.', 'Riconoscimento e apoptosi.', 'Fosfatidilserina interna; esposta = apoptosi.', 'Lipid raft.', 'Mettere il glicocalice sul lato citosolico.'),
    ],
    questions: [
      q('teoria', 'mosaico', 'Quale fattore aumenta la fluidità della membrana?', ['la presenza di acidi grassi insaturi', 'l’aumento della lunghezza delle catene', 'l’abbassamento della temperatura', 'la saturazione delle code', 'la rimozione delle insaturazioni'], 'Le pieghe cis impediscono l’impaccamento.'),
      q('teoria', 'mosaico', 'Il colesterolo nelle membrane animali:', ['agisce da tampone della fluidità', 'aumenta sempre la fluidità', 'è presente solo nel foglietto esterno', 'è una proteina integrale', 'è assente nella membrana plasmatica'], 'Effetto dipendente dalla temperatura.'),
      q('teoria', 'proteine-mem', 'I segmenti transmembrana tipici delle proteine integrali sono:', ['α-eliche di circa 20 amminoacidi idrofobici', 'foglietti β idrofili', 'sequenze ricche di lisina', 'catene di zuccheri', 'ripetizioni KDEL'], 'Attraversano ~3 nm idrofobici.'),
      q('teoria', 'asimmetria', 'Il glicocalice si trova:', ['sulla faccia extracellulare della membrana plasmatica', 'sulla faccia citosolica', 'nel nucleo', 'all’interno del doppio strato', 'solo nei batteri'], 'Glicoproteine e glicolipidi.'),
      q('teoria', 'asimmetria', 'La comparsa di fosfatidilserina sul foglietto esterno è segnale di:', ['apoptosi', 'mitosi', 'esocitosi costitutiva', 'differenziamento', 'fecondazione'], 'Riconosciuta dai macrofagi.'),
      q('teoria', 'mosaico', 'Il movimento di un fosfolipide da un foglietto all’altro (flip-flop):', ['è raro spontaneamente ed è catalizzato da flippasi', 'è il movimento più rapido', 'non avviene mai', 'avviene grazie alle acquaporine', 'richiede il proteasoma'], 'Contrasta l’asimmetria.'),
      q('teoria', 'proteine-mem', 'Quali affermazioni sulle membrane sono corrette? 1) i fosfolipidi sono anfipatici; 2) le proteine possono diffondere lateralmente; 3) i due foglietti sono identici; 4) i glicolipidi sono sul foglietto esterno.', ['1, 2, 4', '1, 2, 3, 4', '1, 3', '2, 3', '3, 4'], 'Membrana asimmetrica.'),
      b('teoria', 'mosaico', 'Il modello di membrana proposto da Singer e Nicolson si chiama a mosaico ____.', ['fluido'], '1972.'),
      b('teoria', 'mosaico', 'Le molecole con una parte idrofila e una idrofoba si dicono ____.', ['anfipatiche', 'anfipatici', 'anfifiliche'], 'Es. fosfolipidi.'),
    ],
  }),

  T('b5-trasporto', 'Trasporto attraverso le membrane', [
    'Diffusione semplice e osmosi', 'Diffusione facilitata: canali e trasportatori', 'Trasporto attivo primario: pompe', 'Trasporto attivo secondario: simporto e antiporto', 'Potenziale di membrana',
  ], {
    prereq: ['b5-membrane', 'c2-osmosi'],
    lesson: [
      L('Trasporto passivo', `Segue il **gradiente elettrochimico** e non consuma energia direttamente.

• **Diffusione semplice**: attraverso il doppio strato, per molecole **piccole e apolari** (O₂, CO₂, N₂, ormoni steroidei) e in parte per piccole polari non cariche (acqua, urea, etanolo). Velocità proporzionale al gradiente, **non saturabile**.
• **Osmosi**: diffusione dell’**acqua** verso la soluzione a concentrazione di soluti più alta, anche tramite **acquaporine**. Globulo rosso in soluzione **ipotonica** → si gonfia e lisa (emolisi); **ipertonica** → raggrinzisce (crenazione); **isotonica** (NaCl 0,9%) → invariato.
• **Diffusione facilitata** con proteine:
  – **canali**: pori idrofili, molto veloci, **selettivi**, spesso a cancello (**voltaggio-dipendenti**, **ligando-dipendenti**, meccanosensibili). Es. canali K⁺, Na⁺, acquaporine.
  – **trasportatori (carrier)**: legano il soluto e cambiano conformazione; **saturabili** (cinetica tipo Michaelis-Menten, Vmax) e specifici. Es. **GLUT** per il glucosio.`),
      L('Trasporto attivo primario', `Contro gradiente, usando direttamente **ATP**.

**Pompa Na⁺/K⁺ (ATPasi di tipo P)**: per ogni ATP idrolizzato porta **3 Na⁺ fuori** e **2 K⁺ dentro**; si fosforila su un residuo di aspartato. È **elettrogenica** (porta fuori una carica positiva netta) e mantiene i gradienti di Na⁺ e K⁺, il volume cellulare, il potenziale di riposo. Inibita dalla **ouabaina/digitale**. Consuma circa 1/3 dell’ATP di una cellula a riposo.

Altre: **Ca²⁺-ATPasi** (SERCA del reticolo, PMCA della membrana) che tengono basso il Ca²⁺ citosolico; **pompa H⁺/K⁺** dello stomaco; **ATPasi di tipo V** (acidificano lisosomi ed endosomi); trasportatori **ABC** (es. **CFTR**, canale Cl⁻ della fibrosi cistica; MDR che espelle farmaci).`),
      L('Trasporto attivo secondario', `Usa l’energia del gradiente di un altro ione (di solito **Na⁺**, creato dalla pompa Na⁺/K⁺):
• **simporto** (cotrasporto, stesso verso): **SGLT** Na⁺/glucosio nell’intestino e nel tubulo renale — il glucosio entra **contro** gradiente;
• **antiporto** (verso opposto): scambiatore **Na⁺/Ca²⁺** (NCX), Na⁺/H⁺.

Nell’enterocita il glucosio entra dal lato apicale con SGLT1 (attivo secondario) ed esce dal lato basolaterale con GLUT2 (diffusione facilitata).`),
      L('Potenziale di membrana', `A riposo l’interno è **negativo** (circa **−70 mV** nei neuroni) perché la membrana è molto permeabile al **K⁺** (canali di perdita) che esce secondo gradiente, lasciando cariche negative. Concentrazioni tipiche: K⁺ alto dentro (~140 mM), Na⁺ alto fuori (~145 mM), Ca²⁺ bassissimo nel citosol (~0,1 µM).`),
    ],
    concepts: [
      c('passivo', 'Diffusione semplice e facilitata', 'must', 'Semplice: piccole apolari; facilitata: canali (veloci) e carrier (saturabili).', 'Domande di confronto.', 'Solo i carrier sono saturabili.', 'GLUT = diffusione facilitata.', 'Dire che la diffusione facilitata consuma ATP.'),
      c('pompa', 'Pompa Na⁺/K⁺ e trasporto attivo primario', 'must', '3 Na⁺ fuori, 2 K⁺ dentro per ATP; elettrogenica.', 'Domanda d’esame classica.', 'Contro gradiente con ATP.', 'Inibita da ouabaina; ATPasi di tipo P.', 'Invertire 3 e 2 o i versi.'),
      c('secondario', 'Trasporto attivo secondario', 'must', 'Simporto e antiporto sfruttano il gradiente di Na⁺.', 'Assorbimento del glucosio.', 'SGLT simporto Na⁺/glucosio; NCX antiporto.', 'Indirettamente dipende dalla pompa Na⁺/K⁺.', 'Chiamarlo trasporto passivo.'),
      c('osmosi', 'Osmosi e tonicità', 'must', 'L’acqua va verso la soluzione più concentrata in soluti.', 'Domande sui globuli rossi.', 'Ipotonica → emolisi; ipertonica → crenazione.', 'NaCl 0,9% isotonico.', 'Confondere iper- e ipotonica.'),
    ],
    questions: [
      q('teoria', 'pompa', 'La pompa Na⁺/K⁺-ATPasi, per ogni ATP idrolizzato, trasporta:', ['3 Na⁺ fuori e 2 K⁺ dentro la cellula', '2 Na⁺ fuori e 3 K⁺ dentro', '3 Na⁺ dentro e 2 K⁺ fuori', '1 Na⁺ fuori e 1 K⁺ dentro', '3 K⁺ fuori e 2 Na⁺ dentro'], 'Elettrogenica.'),
      q('teoria', 'passivo', 'Quale caratteristica distingue i trasportatori (carrier) dalla diffusione semplice?', ['la saturabilità', 'il consumo obbligatorio di ATP', 'il trasporto contro gradiente', 'la mancanza di specificità', 'l’assenza di proteine'], 'Numero limitato di trasportatori.'),
      q('teoria', 'passivo', 'Quale molecola attraversa il doppio strato lipidico per diffusione semplice più facilmente?', ['O₂', 'glucosio', 'Na⁺', 'ATP', 'proteine'], 'Piccola e apolare.'),
      q('teoria', 'secondario', 'Il trasportatore SGLT dell’epitelio intestinale è un esempio di:', ['simporto (trasporto attivo secondario)', 'antiporto passivo', 'canale ionico', 'pompa ATPasi', 'diffusione semplice'], 'Usa il gradiente di Na⁺.'),
      q('applicazione', 'osmosi', 'Globuli rossi posti in acqua distillata:', ['si gonfiano fino a lisarsi', 'raggrinziscono', 'rimangono invariati', 'si dividono', 'perdono la membrana senza cambiare volume'], 'Soluzione ipotonica.'),
      q('teoria', 'pompa', 'La digitale (ouabaina) inibisce:', ['la pompa Na⁺/K⁺', 'i canali del Ca²⁺', 'le acquaporine', 'il GLUT4', 'la pompa protonica vacuolare'], 'Usata nello scompenso cardiaco.'),
      q('teoria', 'passivo', 'Le acquaporine permettono:', ['il passaggio rapido di acqua', 'il trasporto attivo di ioni', 'l’endocitosi', 'l’esportazione di mRNA', 'il passaggio di protoni contro gradiente'], 'Canali per l’acqua.'),
      q('teoria', 'pompa', 'Il potenziale di membrana a riposo è negativo all’interno principalmente perché:', ['la membrana è molto permeabile al K⁺ che tende a uscire', 'il Na⁺ entra liberamente', 'il Cl⁻ è pompato fuori', 'gli ioni Ca²⁺ sono concentrati nel citosol', 'la pompa Na⁺/K⁺ porta dentro più cariche positive'], 'Canali K⁺ di perdita.'),
      q('teoria', 'secondario', 'Quali sono trasporti attivi? 1) pompa Na⁺/K⁺; 2) SGLT; 3) GLUT; 4) SERCA.', ['1, 2, 4', '1, 2, 3, 4', '1, 3', '2, 3', '3, 4'], 'GLUT è diffusione facilitata.'),
      b('teoria', 'secondario', 'Un trasportatore che muove due soluti in direzioni opposte si chiama ____.', ['antiporto', 'antiporter'], 'Es. Na⁺/Ca²⁺.'),
      b('teoria', 'osmosi', 'Una soluzione con la stessa osmolarità del citoplasma si dice ____.', ['isotonica'], 'NaCl 0,9%.'),
      b('teoria', 'passivo', 'I canali che si aprono in risposta a variazioni del potenziale di membrana si dicono ____-dipendenti.', ['voltaggio', 'voltaggio dipendenti', 'potenziale'], 'Es. canali Na⁺ del potenziale d’azione.'),
      b('applicazione', 'pompa', 'Per ogni ATP la pompa Na⁺/K⁺ esporta ____ ioni sodio.', ['3', 'tre'], 'E importa 2 K⁺.'),
    ],
  }),

  T('b5-smistamento-nucleo', 'Smistamento delle proteine e trasporto nucleo-citoplasma', [
    'Compartimenti cellulari e smistamento delle proteine', 'Il nucleo e l’involucro nucleare', 'Il complesso del poro nucleare', 'Importazione ed esportazione nucleare: importine, esportine, Ran', 'Il nucleolo',
  ], {
    lesson: [
      L('Tre modi di smistamento', `Tutte le proteine (tranne poche codificate dal mtDNA) iniziano la sintesi su **ribosomi citosolici**. La destinazione dipende da **segnali di smistamento** nella sequenza:

1. **Trasporto attraverso i pori** (gated): citosol ↔ nucleo; le proteine restano **ripiegate**.
2. **Trasporto transmembrana** con **traslocatori**: citosol → RE, mitocondri, perossisomi; la proteina in genere è **srotolata**.
3. **Trasporto vescicolare**: RE → Golgi → lisosomi, membrana, esterno.

Senza alcun segnale la proteina **resta nel citosol**.

Segnali principali: peptide segnale idrofobico N-terminale (RE), **KDEL** C-terminale (ritenzione nel RE), **NLS** ricco in lisine/arginine (nucleo), **NES** ricco in leucine (esportazione nucleare), α-elica anfipatica N-terminale (mitocondri), **SKL** C-terminale (perossisomi), **mannosio-6-fosfato** (lisosomi).`),
      L('L’involucro nucleare', `Due membrane (**interna** ed **esterna**, separate dallo spazio perinucleare, che è **continuo con il lume del RE**; la membrana esterna è continua con il RE e ha ribosomi). La faccia interna è rivestita dalla **lamina nucleare**: rete di **lamine** (filamenti intermedi A, B, C) che dà forma al nucleo e ancora la cromatina. La fosforilazione delle lamine da parte di CDK1 provoca il **disassemblaggio** dell’involucro in mitosi. Mutazioni della lamina A → **progeria**.`),
      L('Il poro nucleare', `Il **complesso del poro nucleare** (NPC) è un’enorme struttura (~120 MDa nei vertebrati) formata da circa 30 tipi di **nucleoporine** in simmetria ottagonale. Il canale centrale è riempito da nucleoporine con ripetizioni **FG** (fenilalanina-glicina) disordinate, che formano una barriera: le **piccole molecole** (< ~40–60 kDa) passano per diffusione; le grandi passano solo legate a **recettori di trasporto** che interagiscono con le FG.`),
      L('Importine, esportine e Ran', `**Ran** è una piccola GTPasi. Nel **nucleo** prevale **Ran-GTP** (il **RanGEF**, RCC1, è legato alla cromatina); nel **citosol** prevale **Ran-GDP** (il **RanGAP** è citosolico). Questo gradiente dà la **direzionalità**.

**Importazione**: l’**importina** lega la proteina con **NLS** nel citosol → attraversa il poro → nel nucleo **Ran-GTP** si lega all’importina e fa **rilasciare il carico** → importina–Ran-GTP torna nel citosol, dove l’idrolisi del GTP (RanGAP) libera l’importina.

**Esportazione**: l’**esportina** lega il carico con **NES** **insieme a Ran-GTP** nel nucleo → nel citosol l’idrolisi del GTP fa dissociare il complesso.

Il costo energetico è l’idrolisi del **GTP** di Ran. Gli mRNA usano un recettore diverso (NXF1), indipendente da Ran.`),
      L('Il nucleolo', `Regione **non delimitata da membrana**, organizzata attorno alle **NOR** (geni degli rRNA dei cromosomi acrocentrici). Qui la **RNA pol I** trascrive il 45S, avviene la maturazione degli rRNA (snoRNA) e l’**assemblaggio delle subunità ribosomali** con le proteine importate e il 5S. Tre zone: centro fibrillare, componente fibrillare densa, componente granulare. Scompare in mitosi.`),
    ],
    concepts: [
      c('segnali', 'Segnali di smistamento', 'must', 'Peptide segnale (RE), KDEL, NLS, NES, segnale mitocondriale, SKL, M6P.', 'Associazioni d’esame.', 'Senza segnale la proteina resta nel citosol.', 'Gated, transmembrana, vescicolare.', 'Confondere KDEL e M6P.'),
      c('ran', 'Importine, esportine e Ran', 'must', 'Ran-GTP nel nucleo, Ran-GDP nel citosol; importine con NLS, esportine con NES.', 'Meccanismo tipicamente chiesto.', 'Ran-GTP libera il carico dell’importina.', 'RanGEF in nucleo, RanGAP nel citosol.', 'Dire che il trasporto nucleare usa ATP per ogni passaggio o che le proteine si srotolano.'),
      c('involucro', 'Involucro, pori e nucleolo', 'must', 'Doppia membrana continua col RE, lamina, NPC con nucleoporine FG; nucleolo senza membrana.', 'Struttura del nucleo.', 'Fosforilazione delle lamine → disassemblaggio in mitosi.', 'Piccole molecole diffondono liberamente.', 'Mettere una membrana attorno al nucleolo.'),
    ],
    questions: [
      q('teoria', 'ran', 'Nel nucleo il legame di Ran-GTP all’importina provoca:', ['il rilascio della proteina importata', 'l’ingresso dell’importina nel RE', 'la degradazione del carico', 'la fosforilazione delle lamine', 'l’esportazione dell’mRNA'], 'Direzionalità del trasporto.'),
      q('teoria', 'ran', 'La concentrazione di Ran-GTP è maggiore:', ['nel nucleo, perché il RanGEF è legato alla cromatina', 'nel citosol, perché il RanGAP è nucleare', 'nel lume del RE', 'nello spazio perinucleare', 'nei mitocondri'], 'Gradiente di Ran.'),
      q('teoria', 'segnali', 'Una proteina con un segnale di localizzazione nucleare (NLS) viene riconosciuta da:', ['importine', 'esportine con Ran-GDP', 'SRP', 'recettori del mannosio-6-fosfato', 'TOM/TIM'], 'Ricco in Lys/Arg.'),
      q('teoria', 'involucro', 'La lamina nucleare è formata da:', ['filamenti intermedi (lamine)', 'microtubuli', 'microfilamenti di actina', 'nucleoporine FG', 'istoni'], 'Supporto dell’involucro.'),
      q('teoria', 'involucro', 'Lo spazio perinucleare è in continuità con:', ['il lume del reticolo endoplasmatico', 'il citosol', 'il nucleoplasma', 'la matrice mitocondriale', 'lo spazio extracellulare direttamente'], 'Membrana esterna continua con il RE.'),
      q('teoria', 'involucro', 'Il nucleolo:', ['non è delimitato da membrana ed è sede della biogenesi dei ribosomi', 'è circondato da una doppia membrana', 'contiene il DNA mitocondriale', 'sintetizza le proteine', 'è presente solo nei procarioti'], 'Organizzato attorno alle NOR.'),
      q('teoria', 'segnali', 'Una proteina sintetizzata nel citosol e priva di qualsiasi segnale di smistamento:', ['resta nel citosol', 'va nel RE', 'viene secreta', 'va nel nucleo', 'va nei lisosomi'], 'Destinazione di default.'),
      q('teoria', 'segnali', 'Quali trasporti avvengono con proteine srotolate attraverso traslocatori? 1) citosol → RE; 2) citosol → mitocondri; 3) citosol → nucleo; 4) Golgi → lisosoma.', ['1, 2', '1, 2, 3', '3, 4', '1, 2, 3, 4', '2, 4'], 'Nucleo: proteine ripiegate; lisosoma: vescicole.'),
      b('teoria', 'involucro', 'Le proteine che costituiscono il complesso del poro nucleare si chiamano ____.', ['nucleoporine'], 'Alcune con ripetizioni FG.'),
      b('teoria', 'ran', 'La piccola GTPasi che conferisce direzionalità al trasporto nucleare è ____.', ['ran'], 'GTP nel nucleo.'),
      b('teoria', 'segnali', 'Il segnale che fa uscire una proteina dal nucleo si indica con la sigla ____.', ['nes'], 'Ricco in leucine.'),
    ],
  }),

  T('b5-mitocondri', 'Mitocondri: struttura, importazione e funzioni', [
    'Struttura dei mitocondri', 'Il genoma mitocondriale', 'Importazione delle proteine nei mitocondri', 'Respirazione cellulare e produzione di ATP', 'Origine endosimbiotica', 'Dinamica mitocondriale',
  ], {
    lesson: [
      L('Struttura', `Due membrane:
• **esterna**: permeabile a molecole < 5 kDa grazie alle **porine** (β-barili);
• **interna**: molto impermeabile (contiene **cardiolipina**), ripiegata in **creste**, sede della **catena respiratoria** e dell’**ATP sintasi**.
Compartimenti: **spazio intermembrana** e **matrice** (enzimi del **ciclo di Krebs**, della β-ossidazione, piruvato deidrogenasi, mtDNA, ribosomi 70S-simili).`),
      L('Genoma mitocondriale', `DNA **circolare** a doppio filamento di **16.569 bp** nell’uomo, in molte copie per mitocondrio. Codifica **37 geni**: **13 polipeptidi** della catena respiratoria/ATP sintasi, **22 tRNA**, **2 rRNA**. Senza introni, quasi senza regioni intergeniche; codice leggermente diverso (UGA = Trp). Tutte le altre ~1.500 proteine mitocondriali sono **codificate nel nucleo** e importate. Eredità **materna**; alto tasso di mutazione; **eteroplasmia**.`),
      L('Importazione delle proteine', `Le proteine destinate alla matrice hanno una **sequenza segnale N-terminale** che forma un’**α-elica anfipatica** con cariche positive. Sono importate **post-traduzionalmente**, mantenute **srotolate** dalle HSP70 citosoliche.

1. **TOM** (traslocasi della membrana esterna) riconosce il segnale.
2. **TIM23** (membrana interna) trasferisce la catena nella matrice; serve il **potenziale di membrana** (la matrice è negativa e attira il segnale positivo).
3. La **HSP70 mitocondriale** tira la catena dentro usando **ATP**.
4. La **peptidasi del segnale della matrice** rimuove il segnale; le chaperonine **HSP60** aiutano il ripiegamento.

Le proteine della membrana interna multipasso usano **TIM22**; le β-barile della membrana esterna usano **SAM**.`),
      L('Respirazione e ATP', `Glicolisi (citosol): glucosio → 2 piruvato. Il piruvato entra nella matrice → **acetil-CoA** (piruvato deidrogenasi) → **ciclo di Krebs**, che produce NADH, FADH₂, GTP e CO₂.

**Catena di trasporto degli elettroni** (complessi I–IV, ubichinone, citocromo c) nella membrana interna: gli elettroni passano da NADH/FADH₂ all’**O₂** (accettore finale → H₂O). L’energia pompa **protoni** dalla matrice allo **spazio intermembrana** → **gradiente elettrochimico** (forza motrice protonica).

**Teoria chemiosmotica (Mitchell)**: i protoni rientrano attraverso l’**ATP sintasi** (F₀F₁), che ruota e sintetizza ATP da ADP + Pᵢ (**fosforilazione ossidativa**). Resa ~30–32 ATP per glucosio. Disaccoppianti (**termogenina/UCP1** nel grasso bruno, 2,4-dinitrofenolo) dissipano il gradiente in calore.

Altre funzioni: **apoptosi** (rilascio del citocromo c), regolazione del Ca²⁺, sintesi dell’eme e dei centri Fe-S, prima parte del ciclo dell’urea, steroidogenesi.`),
      L('Endosimbiosi e dinamica', `**Teoria endosimbiotica (Margulis)**: i mitocondri derivano da un **α-proteobatterio** inglobato da una cellula ancestrale. Prove: doppia membrana, **DNA circolare** proprio, ribosomi **70S-simili** sensibili ad alcuni antibiotici, divisione per **scissione**, cardiolipina, porine simili a quelle batteriche.

I mitocondri formano una rete dinamica: **fusione** (mitofusine, OPA1) e **fissione** (**Drp1**). I mitocondri danneggiati sono eliminati per **mitofagia** (PINK1/Parkin).`),
    ],
    concepts: [
      c('struttura-mito', 'Struttura e genoma mitocondriale', 'must', 'Due membrane, creste, matrice; mtDNA circolare 16,5 kb, 37 geni (13 proteine).', 'Domande frequenti.', 'Membrana interna impermeabile con catena respiratoria.', 'La maggior parte delle proteine è nucleare.', 'Dire che il mtDNA codifica tutte le proteine mitocondriali.'),
      c('import-mito', 'Importazione TOM/TIM', 'must', 'Segnale N-terminale ad α-elica anfipatica positiva; TOM → TIM23; HSP70 e potenziale di membrana.', 'Smistamento.', 'Proteine srotolate, post-traduzionale.', 'Peptidasi della matrice rimuove il segnale.', 'Confondere con l’importazione co-traduzionale nel RE.'),
      c('ossfos', 'Fosforilazione ossidativa', 'must', 'Catena respiratoria pompa H⁺ fuori dalla matrice; ATP sintasi li fa rientrare.', 'Funzione principale.', 'O₂ accettore finale di elettroni.', 'Disaccoppianti → calore.', 'Mettere la glicolisi nel mitocondrio.'),
      c('endosimbiosi', 'Endosimbiosi e dinamica', 'useful', 'Origine da α-proteobatterio; fusione, fissione, mitofagia.', 'Prove frequenti in esame.', 'DNA circolare, ribosomi 70S, scissione.', 'Drp1 per la fissione.', 'Pensare che i mitocondri si formino de novo.'),
    ],
    questions: [
      q('teoria', 'struttura-mito', 'Il DNA mitocondriale umano:', ['è circolare e codifica 13 proteine della fosforilazione ossidativa, 22 tRNA e 2 rRNA', 'è lineare con telomeri', 'codifica tutte le proteine mitocondriali', 'è organizzato in nucleosomi come il nucleare', 'è ereditato dal padre'], '16.569 bp.'),
      q('teoria', 'import-mito', 'Le proteine destinate alla matrice mitocondriale hanno di solito:', ['una sequenza N-terminale ad α-elica anfipatica con cariche positive', 'la sequenza KDEL', 'un NLS', 'un segnale C-terminale SKL', 'mannosio-6-fosfato'], 'Riconosciuta da TOM.'),
      q('teoria', 'import-mito', 'Le proteine vengono importate nei mitocondri:', ['post-traduzionalmente e in forma srotolata', 'co-traduzionalmente tramite SRP', 'già ripiegate attraverso pori come quelli nucleari', 'tramite vescicole dal Golgi', 'solo durante la mitosi'], 'HSP70 le mantiene srotolate.'),
      q('teoria', 'ossfos', 'Durante il trasporto degli elettroni i protoni vengono pompati:', ['dalla matrice allo spazio intermembrana', 'dallo spazio intermembrana alla matrice', 'dal citosol alla matrice', 'nel lume delle creste verso il citosol', 'dalla matrice al citosol direttamente'], 'Crea il gradiente.'),
      q('teoria', 'ossfos', 'L’accettore finale degli elettroni nella catena respiratoria è:', ['l’ossigeno', 'il NAD⁺', 'il citocromo c', 'l’ubichinone', 'la CO₂'], 'Si forma acqua.'),
      q('teoria', 'endosimbiosi', 'Quale NON è una prova dell’origine endosimbiotica dei mitocondri?', ['la presenza di istoni sul loro DNA', 'il DNA circolare', 'i ribosomi simili a quelli batterici', 'la doppia membrana', 'la divisione per scissione'], 'Il mtDNA non ha istoni.'),
      q('teoria', 'struttura-mito', 'Il ciclo di Krebs avviene:', ['nella matrice mitocondriale', 'nello spazio intermembrana', 'nel citosol', 'nella membrana esterna', 'nel RE liscio'], 'La glicolisi è citosolica.'),
      q('teoria', 'endosimbiosi', 'La fissione mitocondriale è mediata principalmente dalla GTPasi:', ['Drp1', 'Ran', 'Rab5', 'Sar1', 'Ras'], 'Simile alla dinamina.'),
      b('teoria', 'ossfos', 'L’enzima che sintetizza ATP sfruttando il flusso di protoni si chiama ATP ____.', ['sintasi', 'sintetasi'], 'F₀F₁.'),
      b('teoria', 'struttura-mito', 'I ripiegamenti della membrana mitocondriale interna si chiamano ____.', ['creste'], 'Aumentano la superficie.'),
      b('teoria', 'import-mito', 'Il complesso traslocatore della membrana mitocondriale esterna è indicato con la sigla ____.', ['tom'], 'Translocase of the outer membrane.'),
    ],
  }),

  T('b5-perossisomi', 'Perossisomi', [
    'Struttura e funzioni dei perossisomi', 'Biogenesi dei perossisomi', 'Malattie perossisomiali',
  ], {
    lesson: [
      L('Struttura e funzioni', `Organelli a **singola membrana**, senza DNA né ribosomi, contenenti enzimi ossidativi (spesso in un nucleo cristallino).

• **Ossidasi** che usano O₂ e producono **perossido di idrogeno** (H₂O₂): RH₂ + O₂ → R + H₂O₂.
• **Catalasi**: decompone l’H₂O₂ (2 H₂O₂ → 2 H₂O + O₂) o lo usa per ossidare altri substrati (etanolo, fenoli: **detossificazione** nel fegato e nel rene).
• **β-ossidazione degli acidi grassi a catena molto lunga** (VLCFA) e ramificati, che poi viene completata nei mitocondri.
• Sintesi dei **plasmalogeni** (fosfolipidi della mielina) e di acidi biliari.`),
      L('Biogenesi', `I perossisomi si formano per **crescita e divisione** di perossisomi preesistenti, oppure **de novo** da vescicole che gemmano dal RE. Le proteine della matrice sono sintetizzate su ribosomi **citosolici** e importate **post-traduzionalmente** in forma **ripiegata** (anche come oligomeri), riconosciute grazie al segnale C-terminale **SKL** (Ser-Lys-Leu, PTS1) dal recettore **Pex5**. Le proteine implicate sono chiamate **perossine** (Pex).`),
      L('Malattie', `Difetti delle perossine → **sindrome di Zellweger** (perossisomi “vuoti”, gravissimo danno neurologico, epatico e renale). Difetto di un trasportatore di VLCFA → **adrenoleucodistrofia legata all’X** (accumulo di acidi grassi a catena molto lunga, demielinizzazione).`),
    ],
    concepts: [
      c('perossisoma', 'Perossisomi', 'must', 'Singola membrana; ossidasi producono H₂O₂, catalasi lo degrada; β-ossidazione dei VLCFA.', 'Confronto con lisosomi e mitocondri.', 'Segnale SKL, import di proteine ripiegate.', 'Zellweger, adrenoleucodistrofia.', 'Attribuire ai perossisomi DNA o ATP sintasi.'),
    ],
    questions: [
      q('teoria', 'perossisoma', 'L’enzima caratteristico dei perossisomi che decompone il perossido di idrogeno è:', ['catalasi', 'idrolasi acida', 'ATP sintasi', 'β-galattosidasi', 'proteasoma'], 'H₂O₂ → H₂O + O₂.'),
      q('teoria', 'perossisoma', 'Nei perossisomi avviene:', ['la β-ossidazione degli acidi grassi a catena molto lunga', 'la sintesi di ATP per fosforilazione ossidativa', 'la glicosilazione N-legata', 'la sintesi degli rRNA', 'la glicolisi'], 'Poi completata nei mitocondri.'),
      q('teoria', 'perossisoma', 'Le proteine della matrice perossisomiale sono importate grazie al segnale:', ['SKL C-terminale', 'KDEL', 'mannosio-6-fosfato', 'NLS', 'peptide segnale N-terminale idrofobico'], 'Riconosciuto da Pex5.'),
      q('teoria', 'perossisoma', 'La sindrome di Zellweger è dovuta a:', ['difetti della biogenesi dei perossisomi', 'mancanza di un enzima lisosomiale', 'mutazioni del mtDNA', 'trisomia 13', 'difetti della lamina nucleare'], 'Perossine alterate.'),
      q('teoria', 'perossisoma', 'Quali affermazioni sui perossisomi sono corrette? 1) singola membrana; 2) contengono DNA proprio; 3) producono H₂O₂; 4) importano proteine ripiegate.', ['1, 3, 4', '1, 2, 3, 4', '2, 3', '1, 2', '2, 4'], 'Niente DNA.'),
      b('teoria', 'perossisoma', 'Le ossidasi perossisomiali producono perossido di ____.', ['idrogeno'], 'H₂O₂.'),
      b('teoria', 'perossisoma', 'Le proteine coinvolte nella biogenesi dei perossisomi si chiamano ____.', ['perossine', 'pex'], 'Pex5 lega SKL.'),
    ],
  }),

  T('b5-secretoria', 'Reticolo endoplasmatico e apparato di Golgi', [
    'Il reticolo endoplasmatico rugoso e liscio', 'Importazione co-traduzionale: SRP, traslocone', 'Proteine di membrana e topologia', 'Modificazioni nel RE: glicosilazione, ponti disolfuro, controllo qualità', 'L’apparato di Golgi e le sue funzioni',
  ], {
    lesson: [
      L('RE rugoso e liscio', `**RER**: cisterne appiattite con **ribosomi** sulla faccia citosolica; sintesi di proteine **secrete**, di **membrana**, dei **lisosomi**, del RE e del Golgi. Abbondante in plasmacellule, cellule pancreatiche acinose.

**REL**: tubuli senza ribosomi; **sintesi dei lipidi** (fosfolipidi, colesterolo, ormoni steroidei), **detossificazione** (citocromi P450 nel fegato), metabolismo del glicogeno (glucosio-6-fosfatasi), **deposito di Ca²⁺** (reticolo sarcoplasmatico nel muscolo).`),
      L('Ipotesi del segnale (importazione co-traduzionale)', `1. La traduzione inizia su ribosomi liberi. Emerge il **peptide segnale** N-terminale (~8–15 aa idrofobici).
2. La **SRP** (particella di riconoscimento del segnale, ribonucleoproteina) lo lega e **arresta temporaneamente** la traduzione.
3. SRP si lega al **recettore della SRP** sulla membrana del RE (entrambi legano **GTP**).
4. Il ribosoma viene trasferito al **traslocone** (**Sec61**), un canale acquoso; la traduzione riprende e la catena entra nel lume.
5. La **peptidasi del segnale** taglia il peptide segnale.

Per le **proteine transmembrana**: sequenze di **inizio** e di **stop del trasferimento** (α-eliche idrofobiche) escono lateralmente dal traslocone nel doppio strato. La **topologia** stabilita nel RE si conserva: il lume del RE corrisponde all’**esterno** della cellula.`),
      L('Modificazioni nel RE', `• **N-glicosilazione**: un oligosaccaride preformato (14 zuccheri, su **dolicolo fosfato**) viene trasferito dall’**oligosaccaril-transferasi** a un’**asparagina** nella sequenza Asn-X-Ser/Thr.
• **Ponti disolfuro**: formati dalla **proteina disolfuro isomerasi** (PDI), favoriti dall’ambiente ossidante del lume.
• **Ripiegamento** con chaperoni (**BiP**, **calnexina/calreticolina** che riconoscono glicoproteine monoglucosilate).
• **Controllo di qualità**: proteine mal ripiegate trattenute; se persistono → retrotraslocate nel citosol, ubiquitinate e degradate dal proteasoma (**ERAD**). L’accumulo attiva la **risposta alle proteine mal ripiegate** (UPR) → più chaperoni, meno traduzione, apoptosi se prolungata.
• Aggiunta di **ancore GPI**; assemblaggio di oligomeri.

Le proteine residenti nel lume del RE hanno il segnale **KDEL** e vengono **recuperate** dal Golgi da un recettore KDEL con vescicole **COPI**.`),
      L('Apparato di Golgi', `Pile di cisterne con polarità: faccia **cis** (rivolta al RE, riceve, rete cis-Golgi) → **mediale** → faccia **trans** e **rete trans-Golgi (TGN)** che smista.

Funzioni:
• **modifica degli oligosaccaridi** N-legati (rimozione di mannosi, aggiunta di N-acetilglucosammina, galattosio, **acido sialico**);
• **O-glicosilazione** su **serina/treonina**;
• sintesi di **proteoglicani** (aggiunta di glicosamminoglicani) e di **sfingomielina** e glicolipidi;
• **fosforilazione del mannosio** (mannosio-6-fosfato) sugli enzimi lisosomiali (nel cis-Golgi);
• **taglio proteolitico** di precursori (proinsulina → insulina, nelle vescicole);
• **smistamento** nel TGN verso lisosomi, membrana, secrezione costitutiva o regolata.

Il trasporto attraverso le cisterne avviene secondo il modello della **maturazione delle cisterne** (con trasporto retrogrado COPI degli enzimi residenti).`),
    ],
    concepts: [
      c('srp', 'SRP e importazione co-traduzionale', 'must', 'Peptide segnale → SRP arresta la traduzione → recettore SRP → traslocone Sec61 → peptidasi del segnale.', 'Domanda classica.', 'Co-traduzionale, a differenza di mitocondri e perossisomi.', 'Proteine di membrana con sequenze di stop del trasferimento.', 'Dire che SRP porta la proteina finita al RE.'),
      c('modifiche-re', 'Modificazioni e controllo qualità nel RE', 'must', 'N-glicosilazione su Asn, PDI, BiP, calnexina, ERAD, UPR, KDEL.', 'Destino delle proteine.', 'N-glicosilazione nel RE, O-glicosilazione nel Golgi.', 'Oligosaccaride preformato su dolicolo.', 'Mettere la N-glicosilazione iniziale nel Golgi.'),
      c('golgi', 'Apparato di Golgi', 'must', 'Cis → trans; modifica zuccheri, O-glicosilazione, M6P, smistamento nel TGN.', 'Funzioni frequenti.', 'TGN smista verso lisosomi, membrana, secrezione.', 'Maturazione delle cisterne.', 'Confondere faccia cis e trans.'),
      c('rel', 'RE liscio', 'useful', 'Lipidi, steroidi, P450, Ca²⁺.', 'Funzioni metaboliche.', 'Reticolo sarcoplasmatico = REL del muscolo.', 'Abbondante in fegato e ghiandole steroidee.', 'Attribuire al REL la sintesi delle proteine secrete.'),
    ],
    questions: [
      q('teoria', 'srp', 'La particella di riconoscimento del segnale (SRP):', ['lega il peptide segnale e arresta temporaneamente la traduzione', 'taglia il peptide segnale nel lume', 'trasporta mRNA fuori dal nucleo', 'aggiunge oligosaccaridi', 'riconosce la sequenza KDEL'], 'Poi si lega al recettore sul RE.'),
      q('teoria', 'modifiche-re', 'La N-glicosilazione inizia nel RE con il trasferimento di un oligosaccaride su un residuo di:', ['asparagina', 'serina', 'treonina', 'lisina', 'cisteina'], 'Sequenza Asn-X-Ser/Thr.'),
      q('teoria', 'golgi', 'La O-glicosilazione delle proteine avviene principalmente:', ['nel Golgi su serina e treonina', 'nel RE su asparagina', 'nel citosol su lisine', 'nei lisosomi', 'nel nucleo'], 'Diversa dalla N-glicosilazione.'),
      q('teoria', 'modifiche-re', 'Le proteine solubili residenti nel lume del RE sono riconosciute e recuperate grazie alla sequenza:', ['KDEL', 'SKL', 'NLS', 'mannosio-6-fosfato', 'NES'], 'Recettore KDEL, vescicole COPI.'),
      q('teoria', 'rel', 'Quale funzione è propria del reticolo endoplasmatico liscio?', ['sintesi di lipidi e detossificazione', 'sintesi delle proteine secrete', 'glicosilazione N-legata iniziale', 'formazione degli rRNA', 'degradazione delle proteine ubiquitinate'], 'P450 nel fegato.'),
      q('teoria', 'modifiche-re', 'Le proteine mal ripiegate nel RE vengono eliminate tramite:', ['retrotraslocazione nel citosol e degradazione nel proteasoma (ERAD)', 'secrezione costitutiva', 'trasporto ai perossisomi', 'idrolisi nel lume del RE da catalasi', 'esportazione nel nucleo'], 'Ubiquitinate nel citosol.'),
      q('teoria', 'golgi', 'L’aggiunta di mannosio-6-fosfato agli enzimi lisosomiali avviene:', ['nel cis-Golgi', 'nel lisosoma', 'nel citosol', 'nel nucleo', 'nella membrana plasmatica'], 'Segnale per i lisosomi.'),
      q('teoria', 'srp', 'Il canale attraverso cui la catena nascente entra nel lume del RE è:', ['il traslocone Sec61', 'il poro nucleare', 'TOM', 'un’acquaporina', 'la clatrina'], 'Canale acquoso.'),
      q('teoria', 'golgi', 'Quali processi avvengono nell’apparato di Golgi? 1) modifica degli oligosaccaridi N-legati; 2) O-glicosilazione; 3) taglio del peptide segnale; 4) smistamento nel TGN.', ['1, 2, 4', '1, 2, 3, 4', '1, 3', '2, 3', '3, 4'], 'Il peptide segnale è tagliato nel RE.'),
      b('teoria', 'srp', 'L’enzima che rimuove il peptide segnale nel lume del RE è la peptidasi del ____.', ['segnale'], 'Dopo l’ingresso della catena.'),
      b('teoria', 'modifiche-re', 'L’enzima che catalizza la formazione e il riarrangiamento dei ponti disolfuro nel RE è la proteina disolfuro ____.', ['isomerasi'], 'PDI.'),
      b('teoria', 'golgi', 'La faccia del Golgi rivolta verso il RE si chiama faccia ____.', ['cis'], 'La trans è rivolta alla membrana.'),
    ],
  }),

  T('b5-vescicole-endocitosi', 'Trasporto vescicolare, secrezione, endocitosi e lisosomi', [
    'Vescicole rivestite: clatrina, COPI, COPII', 'Rab e SNARE: specificità della fusione', 'Esocitosi costitutiva e regolata', 'Endocitosi mediata da recettori, fagocitosi, pinocitosi', 'Lisosomi e smistamento degli enzimi lisosomiali', 'Malattie da accumulo lisosomiale',
  ], {
    prereq: ['b5-secretoria'],
    lesson: [
      L('Vescicole rivestite', `Il rivestimento proteico seleziona il carico e curva la membrana:
• **COPII**: dal **RE al Golgi** (anterogrado); GTPasi **Sar1**.
• **COPI**: **retrogrado** dal Golgi al RE e tra cisterne; GTPasi **ARF**.
• **Clatrina** (con **adattine/AP**): dalla **membrana plasmatica** (endocitosi) e dal **TGN** verso gli endosomi/lisosomi. La clatrina forma una gabbia a **trischeli**; la **dinamina** (GTPasi) strozza il collo della vescicola.

Dopo il distacco il rivestimento si perde.`),
      L('Rab e SNARE', `• Le **Rab** (piccole GTPasi, forma attiva con GTP) marcano l’identità di ogni compartimento e, tramite effettori (proteine di attracco), permettono l’**attracco** (tethering) della vescicola giusta.
• Le **SNARE** mediano la **fusione**: **v-SNARE** sulla vescicola (sinaptobrevina) + **t-SNARE** sulla membrana bersaglio (sintassina, SNAP-25) si avvolgono a spirale e avvicinano le membrane. Dopo la fusione sono separate da **NSF** (ATPasi). Le **tossine botulinica e tetanica** tagliano le SNARE bloccando il rilascio di neurotrasmettitori.`),
      L('Esocitosi', `• **Costitutiva**: continua, in tutte le cellule; porta lipidi e proteine di membrana e secerne componenti della matrice. È la via di **default** dal TGN.
• **Regolata**: solo in cellule specializzate; proteine concentrate in **granuli/vescicole di secrezione** che si fondono con la membrana solo in risposta a un **segnale**, spesso un aumento di **Ca²⁺** citosolico (neurotrasmettitori, insulina, enzimi pancreatici, istamina).

Le cellule polarizzate (epiteli) smistano verso membrana **apicale** o **basolaterale**.`),
      L('Endocitosi', `• **Fagocitosi**: ingestione di grandi particelle (batteri, cellule apoptotiche) da parte di macrofagi e neutrofili; guidata da **actina** e recettori; forma il **fagosoma**.
• **Pinocitosi/macropinocitosi**: assunzione non selettiva di liquido.
• **Endocitosi mediata da recettori** (clatrina): selettiva ed efficiente. Esempio: **LDL** (colesterolo). Il recettore LDL si raggruppa nelle fossette rivestite → vescicola → **endosoma precoce** (pH ~6) dove l’acidità fa staccare le LDL → il recettore viene **riciclato** alla membrana, le LDL vanno al **lisosoma** dove il colesterolo viene liberato. Difetti del recettore → **ipercolesterolemia familiare**. Il ferro entra con la transferrina in modo simile.
• **Caveole**: invaginazioni con caveolina, indipendenti dalla clatrina.

Percorso: endosoma precoce (smistamento, riciclo) → endosoma tardivo/**corpi multivescicolari** → lisosoma.`),
      L('Lisosomi', `Organelli a singola membrana con ~50 **idrolasi acide** (proteasi come le catepsine, nucleasi, lipasi, glicosidasi, fosfatasi) attive a **pH ~4,5–5**, mantenuto da una **pompa protonica ATPasi di tipo V**. Il pH acido protegge il citosol: se un enzima fuoriesce è poco attivo a pH 7,2. Le proteine di membrana lisosomiali sono molto glicosilate (protezione dall’autodigestione).

**Smistamento degli enzimi**: nel cis-Golgi gli enzimi lisosomiali ricevono il **mannosio-6-fosfato** (M6P; GlcNAc-fosfotransferasi). Nel **TGN** sono legati dai **recettori del M6P** → vescicole di clatrina → endosomi; l’acidità li stacca, il fosfato viene rimosso e il recettore torna al Golgi.

**Malattie da accumulo lisosomiale**: deficit di un’idrolasi → accumulo del substrato (**Tay-Sachs**: esosaminidasi A, gangliosidi GM2; **Gaucher**: glucocerebrosidasi; **Pompe**: glicogeno; mucopolisaccaridosi). **Malattia delle cellule I** (mucolipidosi II): manca la fosfotransferasi → nessun M6P → gli enzimi vengono **secreti** fuori dalla cellula invece di raggiungere i lisosomi.`),
    ],
    concepts: [
      c('rivestimenti', 'Clatrina, COPI, COPII', 'must', 'COPII RE→Golgi; COPI retrogrado; clatrina da membrana e TGN.', 'Associazione tipica.', 'Dinamina stacca le vescicole di clatrina.', 'Sar1 e ARF regolano l’assemblaggio.', 'Invertire COPI e COPII.'),
      c('snare', 'Rab e SNARE', 'must', 'Rab danno identità e attracco; v-/t-SNARE fondono le membrane.', 'Specificità del traffico.', 'Tossina botulinica taglia le SNARE.', 'NSF separa i complessi SNARE.', 'Dire che le SNARE sono GTPasi.'),
      c('endocitosi', 'Endocitosi e LDL', 'must', 'Fagocitosi, pinocitosi, endocitosi mediata da recettori con clatrina.', 'Esempio LDL molto chiesto.', 'Il recettore viene riciclato; le LDL vanno al lisosoma.', 'Ipercolesterolemia familiare.', 'Pensare che il recettore LDL venga degradato a ogni ciclo.'),
      c('lisosomi', 'Lisosomi e M6P', 'must', 'Idrolasi acide a pH 5 (pompa V-ATPasi); M6P nel cis-Golgi, recettori nel TGN.', 'Malattie da accumulo.', 'Cellule I: senza M6P, enzimi secreti.', 'Tay-Sachs, Gaucher, Pompe.', 'Attribuire il pH acido a una pompa Na⁺/K⁺.'),
      c('esocitosi', 'Esocitosi costitutiva e regolata', 'useful', 'Costitutiva continua; regolata in granuli, scatenata da Ca²⁺.', 'Secrezione ormonale e sinaptica.', 'Default dal TGN = costitutiva.', 'Smistamento apicale/basolaterale.', 'Dire che tutte le cellule hanno secrezione regolata.'),
    ],
    questions: [
      q('teoria', 'rivestimenti', 'Le vescicole che trasportano proteine dal RE al Golgi sono rivestite da:', ['COPII', 'COPI', 'clatrina', 'caveolina', 'lamine'], 'Trasporto anterogrado.'),
      q('teoria', 'rivestimenti', 'La dinamina:', ['è una GTPasi che strozza il collo delle vescicole di clatrina', 'è la proteina del rivestimento COPII', 'è una SNARE della vescicola', 'è un enzima lisosomiale', 'trasporta mRNA'], 'Distacco della vescicola.'),
      q('teoria', 'snare', 'La fusione specifica tra vescicola e membrana bersaglio è mediata da:', ['proteine SNARE complementari (v-SNARE e t-SNARE)', 'clatrina', 'importine', 'SRP', 'ubiquitina'], 'Avvolgimento a spirale.'),
      q('teoria', 'lisosomi', 'Gli enzimi lisosomiali vengono indirizzati ai lisosomi grazie a:', ['mannosio-6-fosfato riconosciuto da recettori nel trans-Golgi', 'la sequenza KDEL', 'il segnale SKL', 'un NLS', 'la clatrina che lega direttamente gli enzimi'], 'Via del M6P.'),
      q('teoria', 'lisosomi', 'Il pH acido del lume lisosomiale è mantenuto da:', ['una pompa protonica ATP-dipendente (ATPasi di tipo V)', 'la pompa Na⁺/K⁺', 'canali per il Cl⁻ soltanto', 'la catalasi', 'l’ATP sintasi mitocondriale'], 'pH ~5.'),
      q('applicazione', 'lisosomi', 'Nella malattia delle cellule I gli enzimi lisosomiali:', ['vengono secreti all’esterno della cellula perché privi di M6P', 'si accumulano nel nucleo', 'sono degradati nel proteasoma', 'restano nel RE per KDEL', 'funzionano normalmente nei lisosomi'], 'Manca la fosfotransferasi.'),
      q('teoria', 'endocitosi', 'Nell’endocitosi delle LDL, il recettore:', ['si stacca dalle LDL nell’endosoma acido e torna alla membrana', 'viene degradato insieme alle LDL nel lisosoma', 'resta legato alle LDL nel citosol', 'entra nel nucleo', 'viene secreto'], 'Riciclo.'),
      q('teoria', 'esocitosi', 'La secrezione regolata si differenzia da quella costitutiva perché:', ['avviene solo in risposta a uno stimolo, spesso un aumento di Ca²⁺', 'è presente in tutte le cellule ed è continua', 'non richiede vescicole', 'avviene dal RE direttamente', 'trasporta solo lipidi'], 'Es. insulina.'),
      q('teoria', 'lisosomi', 'La malattia di Tay-Sachs è dovuta al deficit di:', ['esosaminidasi A lisosomiale', 'catalasi perossisomiale', 'distrofina', 'CFTR', 'telomerasi'], 'Accumulo di GM2.'),
      q('teoria', 'snare', 'Quali affermazioni sulle Rab sono corrette? 1) sono GTPasi; 2) marcano l’identità delle membrane; 3) formano la gabbia della vescicola; 4) favoriscono l’attracco.', ['1, 2, 4', '1, 2, 3, 4', '3', '1, 3', '2, 3'], 'La gabbia è la clatrina.'),
      b('teoria', 'endocitosi', 'L’ingestione di grandi particelle come i batteri da parte dei macrofagi si chiama ____.', ['fagocitosi'], 'Forma il fagosoma.'),
      b('teoria', 'rivestimenti', 'La proteina che forma un rivestimento a gabbia di trischeli sulle vescicole endocitiche è la ____.', ['clatrina'], 'Con le adattine.'),
      b('teoria', 'lisosomi', 'Gli enzimi lisosomiali sono idrolasi attive a pH ____.', ['acido', '5', '4,5', '4.5'], 'Circa 4,5–5.'),
    ],
  }),

  T('b5-autofagia', 'Autofagia', [
    'Autofagia: definizione e funzioni', 'Macroautofagia e formazione dell’autofagosoma', 'Regolazione: mTOR e digiuno', 'Autofagia selettiva: mitofagia',
  ], {
    prereq: ['b5-vescicole-endocitosi'],
    lesson: [
      L('Che cos’è', `L’**autofagia** (“mangiare se stessi”) è il processo con cui la cellula **degrada componenti propri** (organelli danneggiati, aggregati proteici, citoplasma) nei **lisosomi**. Funzioni: **riciclo di nutrienti** durante il **digiuno**, rimozione di organelli vecchi o danneggiati, controllo qualità, difesa contro patogeni intracellulari (xenofagia). Studiata da **Ohsumi** (Nobel 2016).

Tipi: **macroautofagia** (la principale), **microautofagia** (il lisosoma ingloba direttamente porzioni di citoplasma), **autofagia mediata da chaperoni** (HSP70 porta proteine con motivo KFERQ al recettore LAMP-2A).`),
      L('Macroautofagia', `1. **Inizio**: una membrana a doppio foglio (**fagoforo**, derivata soprattutto dal RE) circonda una porzione di citoplasma; complesso ULK1 e chinasi lipidica PI3K di classe III (Vps34/Beclina-1).
2. **Allungamento**: proteine **ATG** e coniugazione di **LC3** (Atg8) a fosfatidiletanolammina (LC3-II, marcatore dell’autofagosoma).
3. Chiusura → **autofagosoma**, organello a **doppia membrana**.
4. Fusione con il **lisosoma** → **autolisosoma**: degradazione e rilascio di amminoacidi, acidi grassi, zuccheri nel citosol.`),
      L('Regolazione e forme selettive', `• **mTORC1** (attivo con nutrienti abbondanti e insulina) **inibisce** l’autofagia fosforilando ULK1. **Digiuno**, carenza di amminoacidi o **rapamicina** inibiscono mTOR → **attivano** l’autofagia. Anche l’**AMPK** (sensore di bassa energia, AMP alto) la attiva.
• **Mitofagia**: i mitocondri depolarizzati accumulano **PINK1** che recluta l’ubiquitina ligasi **Parkin** → ubiquitinazione → riconoscimento da recettori che legano LC3. Difetti → forme di **Parkinson**.
• Altre: perossifagia, ER-fagia, aggrefagia.`),
    ],
    concepts: [
      c('autofagia', 'Autofagia', 'must', 'Autofagosoma a doppia membrana + lisosoma → degradazione di componenti propri.', 'Riciclo durante il digiuno.', 'mTOR attivo inibisce; digiuno/rapamicina attivano.', 'LC3-II marcatore; PINK1/Parkin per la mitofagia.', 'Confondere autofagia con apoptosi o con endocitosi.'),
    ],
    questions: [
      q('teoria', 'autofagia', 'L’autofagosoma è:', ['una vescicola a doppia membrana che racchiude componenti citoplasmatici', 'un lisosoma primario', 'una vescicola rivestita di clatrina', 'un endosoma precoce', 'un granulo di secrezione'], 'Poi si fonde con il lisosoma.'),
      q('teoria', 'autofagia', 'L’autofagia viene stimolata da:', ['digiuno e inibizione di mTOR', 'abbondanza di nutrienti e insulina', 'attivazione costitutiva di mTORC1', 'aumento dell’ATP', 'alte concentrazioni di amminoacidi'], 'Riciclo di nutrienti.'),
      q('teoria', 'autofagia', 'La rimozione selettiva dei mitocondri danneggiati si chiama:', ['mitofagia', 'fagocitosi', 'esocitosi', 'pinocitosi', 'transcitosi'], 'PINK1/Parkin.'),
      q('teoria', 'autofagia', 'Quale proteina è un marcatore della membrana dell’autofagosoma?', ['LC3-II', 'clatrina', 'Ran', 'lamina A', 'caveolina'], 'Coniugata a fosfatidiletanolammina.'),
      b('teoria', 'autofagia', 'La struttura che si forma dalla fusione tra autofagosoma e lisosoma si chiama ____.', ['autolisosoma', 'autofagolisosoma'], 'Sede della degradazione.'),
      b('teoria', 'autofagia', 'La chinasi che, attiva in presenza di nutrienti, inibisce l’autofagia è ____.', ['mtor', 'mtorc1'], 'Bersaglio della rapamicina.'),
    ],
  }),

  T('b5-citoscheletro', 'Il citoscheletro e le proteine motrici', [
    'Filamenti intermedi', 'Microtubuli e centrosoma', 'Microfilamenti di actina', 'Proteine motrici: miosine, chinesine, dineine', 'Ciglia e flagelli', 'Contrazione muscolare',
  ], {
    lesson: [
      L('Tre sistemi di filamenti', `| | Diametro | Subunità | Polarità | Funzioni |
|---|---|---|---|---|
| **Microfilamenti** | ~7 nm | **actina** G (lega ATP) | sì (+/−) | forma, cortex, movimento, citodieresi, microvilli |
| **Filamenti intermedi** | ~10 nm | proteine fibrose varie | **no** | **resistenza meccanica** |
| **Microtubuli** | ~25 nm | dimeri **α/β-tubulina** (legano GTP) | sì (+/−) | trasporto, fuso mitotico, ciglia, flagelli |`),
      L('Filamenti intermedi', `Formati da proteine fibrose con dominio ad α-elica avvolto a spirale (dimeri → tetrameri antiparalleli → filamento a corda). **Non polarizzati**, nessuna proteina motrice li usa, molto stabili e resistenti alla trazione. Tipi specifici di tessuto:
• **cheratine** (epiteli; ancorate a **desmosomi** ed **emidesmosomi**);
• **vimentina** (cellule mesenchimali, fibroblasti);
• **desmina** (muscolo);
• **neurofilamenti** (neuroni);
• **lamine** (nucleo, in tutte le cellule).
Mutazioni delle cheratine → epidermolisi bollosa semplice.`),
      L('Microtubuli', `Cilindri cavi di **13 protofilamenti** di dimeri α/β-tubulina. Estremità **+** (β-tubulina esposta, crescita rapida) ed estremità **−** ancorata al **centrosoma** (**MTOC**), dove la **γ-tubulina** forma il complesso di nucleazione. Il centrosoma contiene due **centrioli** (9 triplette di microtubuli) circondati dal materiale pericentriolare.

**Instabilità dinamica**: la tubulina lega **GTP**; se l’aggiunta è più rapida dell’idrolisi, l’estremità + ha un “cappuccio di GTP” e cresce; se il cappuccio si perde (tubulina-GDP) il microtubulo si depolimerizza rapidamente (**catastrofe**), poi può riprendere (**salvataggio**). Proteine MAP (es. **tau** nei neuroni) li stabilizzano.

Farmaci: **colchicina** e **vinblastina/vincristina** impediscono la polimerizzazione; **taxolo** (paclitaxel) stabilizza i microtubuli; tutti bloccano la mitosi (antitumorali).`),
      L('Microfilamenti di actina', `L’**actina G** (globulare) con **ATP** polimerizza in **actina F** (filamentosa): due filamenti avvolti a elica. Estremità + (barbed, crescita rapida) e −. **Treadmilling**: aggiunta al + e perdita al −.

Proteine associate: **profilina** (favorisce la polimerizzazione), **timosina** (sequestra monomeri), **cofilina** (depolimerizza), **complesso Arp2/3** (nuclea filamenti ramificati nel lamellipodio), **formine** (filamenti lineari, filopodi), proteine di legame trasversale (fimbrina nei microvilli, filamina nelle reti). Regolazione da piccole GTPasi **Rho** (fibre da stress), **Rac** (lamellipodi), **Cdc42** (filopodi).

Funzioni: corteccia sotto la membrana, **microvilli**, **migrazione cellulare** (protrusione, adesione, contrazione), **anello contrattile** della citodieresi, fagocitosi. Farmaci: citocalasine (bloccano la polimerizzazione), falloidina (stabilizza).`),
      L('Proteine motrici', `Convertono l’energia dell’**ATP** in movimento:
• **Miosine**: si muovono sui **filamenti di actina**, quasi tutte verso l’estremità **+**. Miosina II: contrazione muscolare e anello contrattile; miosina V: trasporto di vescicole.
• **Chinesine**: sui **microtubuli** verso l’estremità **+** (dal centro verso la periferia: trasporto **anterogrado** negli assoni).
• **Dineine**: sui **microtubuli** verso l’estremità **−** (verso il centrosoma: trasporto **retrogrado**); dineina ciliare per il battito delle ciglia.`),
      L('Ciglia e flagelli', `Struttura dell’**assonema**: **9 coppie di microtubuli periferiche + 2 centrali** (“**9+2**”), con bracci di **dineina** che fanno scorrere le coppie l’una sull’altra (piegamento grazie ai ponti di nexina). Originano da un **corpo basale** (9 triplette, “9+0”, come il centriolo). Ciglia primarie immobili (9+0) con funzione sensoriale. Difetti della dineina → **discinesia ciliare primaria** (sindrome di Kartagener: infezioni respiratorie, infertilità maschile, situs inversus). Flagello batterico: struttura completamente diversa (flagellina, motore rotante a protoni).`),
      L('Contrazione muscolare', `Unità contrattile: **sarcomero** (tra due linee Z): filamenti **sottili** (actina + tropomiosina + troponina) e **spessi** (miosina II).

**Modello dello scorrimento dei filamenti**: le teste di miosina si legano all’actina, compiono il **colpo di forza** (rilascio di ADP + Pᵢ), si staccano legando **ATP** (senza ATP restano attaccate: **rigor mortis**), idrolizzano ATP e si ricaricano. Il sarcomero si accorcia (banda I e zona H si accorciano, **banda A invariata**).

Regolazione nel muscolo scheletrico: il potenziale d’azione libera **Ca²⁺** dal **reticolo sarcoplasmatico**; il Ca²⁺ si lega alla **troponina C** → la **tropomiosina** si sposta e scopre i siti di legame della miosina sull’actina. Rilassamento: SERCA ricapta il Ca²⁺. Nel muscolo liscio la regolazione avviene tramite **calmodulina** e chinasi della catena leggera della miosina.`),
    ],
    concepts: [
      c('tre', 'Tre tipi di filamenti', 'must', 'Microfilamenti (actina, 7 nm), intermedi (10 nm, meccanici), microtubuli (tubulina, 25 nm).', 'Confronto classico.', 'Solo gli intermedi non sono polarizzati né usati dai motori.', 'Lamine = filamenti intermedi nucleari.', 'Scambiare i diametri o le subunità.'),
      c('microtubuli', 'Microtubuli e instabilità dinamica', 'must', 'α/β-tubulina con GTP; + cresce, − al centrosoma; catastrofe e salvataggio.', 'Fuso mitotico e farmaci.', 'Colchicina depolimerizza, taxolo stabilizza.', 'γ-tubulina nuclea; tau è una MAP.', 'Dire che la tubulina lega ATP.'),
      c('motori', 'Proteine motrici', 'must', 'Miosine su actina; chinesine verso +, dineine verso − dei microtubuli.', 'Trasporto intracellulare.', 'Chinesina anterograda, dineina retrograda.', 'Miosina II nel muscolo e nell’anello contrattile.', 'Associare la chinesina all’actina.'),
      c('ciglia', 'Ciglia e flagelli', 'must', 'Assonema 9+2 con dineina; corpo basale 9×3.', 'Struttura spesso chiesta.', 'Kartagener: dineina difettosa.', 'Ciglia primarie 9+0 sensoriali.', 'Dire che i flagelli batterici sono 9+2.'),
      c('contrazione', 'Contrazione muscolare', 'must', 'Scorrimento actina–miosina; Ca²⁺ su troponina sposta la tropomiosina.', 'Collegamento con fisiologia.', 'ATP serve al distacco; banda A costante.', 'Rigor mortis senza ATP.', 'Pensare che i filamenti si accorcino.'),
      c('actina', 'Microfilamenti di actina', 'useful', 'Actina G-ATP → F; Arp2/3, formine, cofilina; Rho, Rac, Cdc42.', 'Migrazione e citodieresi.', 'Treadmilling.', 'Microvilli con actina in fasci.', 'Mettere i microtubuli nei microvilli.'),
    ],
    questions: [
      q('teoria', 'tre', 'Quale componente del citoscheletro conferisce principalmente resistenza meccanica e non è polarizzato?', ['filamenti intermedi', 'microtubuli', 'microfilamenti di actina', 'fuso mitotico', 'centrioli'], 'Nessun motore li percorre.'),
      q('teoria', 'microtubuli', 'I microtubuli sono formati da:', ['dimeri di α- e β-tubulina che legano GTP', 'monomeri di actina che legano ATP', 'cheratine', 'lamine', 'miosina II'], '13 protofilamenti.'),
      q('teoria', 'motori', 'La chinesina trasporta vescicole lungo i microtubuli:', ['verso l’estremità +', 'verso l’estremità −', 'lungo i filamenti di actina', 'lungo i filamenti intermedi', 'in entrambe le direzioni indifferentemente'], 'Trasporto anterogrado.'),
      q('teoria', 'ciglia', 'L’assonema di ciglia e flagelli eucariotici ha struttura:', ['9 coppie periferiche + 2 microtubuli centrali', '9 triplette senza centrali', '13 protofilamenti', '9 + 0 sempre', 'filamenti di actina disposti a spirale'], 'Con bracci di dineina.'),
      q('teoria', 'microtubuli', 'Il taxolo blocca la mitosi perché:', ['stabilizza i microtubuli impedendone la depolimerizzazione', 'impedisce la polimerizzazione dell’actina', 'degrada la tubulina', 'inibisce la dineina', 'blocca la sintesi di DNA'], 'La colchicina fa l’opposto.'),
      q('teoria', 'contrazione', 'Nel muscolo scheletrico il Ca²⁺ avvia la contrazione legandosi a:', ['troponina C', 'tropomiosina direttamente', 'miosina II', 'calmodulina', 'actina G'], 'La tropomiosina si sposta.'),
      q('teoria', 'contrazione', 'Durante la contrazione del sarcomero rimane costante la lunghezza:', ['della banda A', 'della banda I', 'della zona H', 'del sarcomero', 'della distanza tra le linee Z'], 'Corrisponde ai filamenti spessi.'),
      q('teoria', 'tre', 'Le cheratine sono:', ['filamenti intermedi delle cellule epiteliali', 'proteine dei microtubuli', 'proteine motrici', 'filamenti intermedi del nucleo', 'monomeri di actina'], 'Ancorate ai desmosomi.'),
      q('teoria', 'contrazione', 'Il legame dell’ATP alla testa della miosina provoca:', ['il distacco della miosina dall’actina', 'il colpo di forza', 'il legame del Ca²⁺ alla troponina', 'la polimerizzazione dell’actina', 'il rigor mortis'], 'Senza ATP la miosina resta legata.'),
      q('teoria', 'motori', 'Quali proteine si muovono sui microtubuli? 1) chinesine; 2) dineine; 3) miosine; 4) tubuline.', ['1, 2', '1, 2, 3', '3', '1, 2, 4', '2, 3'], 'Le miosine usano l’actina.'),
      b('teoria', 'microtubuli', 'Il principale centro di organizzazione dei microtubuli nelle cellule animali è il ____.', ['centrosoma'], 'Contiene due centrioli.'),
      b('teoria', 'motori', 'La proteina motrice che porta il carico verso l’estremità − dei microtubuli è la ____.', ['dineina'], 'Trasporto retrogrado.'),
      b('teoria', 'actina', 'Il complesso che nuclea filamenti di actina ramificati nel lamellipodio si chiama Arp____.', ['2/3', '23', '2-3'], 'Arp2/3.'),
      b('teoria', 'tre', 'I filamenti intermedi che rivestono la faccia interna dell’involucro nucleare sono le ____.', ['lamine'], 'Presenti in tutte le cellule.'),
    ],
  }),
]
