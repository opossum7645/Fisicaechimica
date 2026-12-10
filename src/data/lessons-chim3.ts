import { L } from './dsl'
import type { LessonSec } from './types'

const R = String.raw

/** Teoria completa — chimica organica (unità 5–6). */
export const LESSONS_CHIM3: Record<string, LessonSec[]> = {
  'c5-carbonio': [
    L('Il carbonio', R`Configurazione 1s² 2s² 2p², **tetravalente** (4 legami covalenti), elettronegatività media (2,5) → legami covalenti stabili con C, H, O, N, S. Forma catene lineari, ramificate e anelli. Ibridazioni: **sp³** (tetraedrico, legami singoli), **sp²** (trigonale, un doppio legame), **sp** (lineare, triplo legame o due doppi).
Classificazione dei C: **primario** (legato a 1 C), **secondario** (2), **terziario** (3), **quaternario** (4).`),
    L('Rappresentazioni', R`Formula **bruta** (C₂H₆O) → non distingue gli isomeri; formula di **struttura** (di Lewis), **condensata** (CH₃CH₂OH), **a scheletro (zig-zag)**: i vertici sono C, gli H sui C sono sottintesi; **proiezioni** (cuneo-tratteggio, Fischer, Newman, Haworth).`),
    L('Idrocarburi', R`• **Saturi** (solo legami singoli): **alcani** CₙH₂ₙ₊₂, **cicloalcani** CₙH₂ₙ.
• **Insaturi**: **alcheni** (C=C, CₙH₂ₙ), **alchini** (C≡C, CₙH₂ₙ₋₂).
• **Aromatici**: benzene e derivati.
• **Eterociclici**: anelli con atomi diversi dal C (N, O, S): pirrolo, piridina, furano, imidazolo, purine, pirimidine.`),
    L('Nomenclatura IUPAC', R`1. Trova la **catena più lunga** (o quella con il gruppo funzionale principale e più legami multipli).
2. Numera in modo che gruppo principale, legami multipli e sostituenti abbiano i **numeri più bassi**.
3. Nome = posizioni e nomi dei sostituenti (in ordine **alfabetico**, con di-, tri-) + radice + suffisso.
Radici: met (1), et (2), prop (3), but (4), pent (5), es (6), ept (7), ott (8), non (9), dec (10). Suffissi: -ano, -ene, -ino, -olo (alcoli), -ale (aldeidi), -one (chetoni), acido -oico, -ammina. Sostituenti: metil-, etil-, isopropil-, cloro-, idrossi- …
Es. CH₃CH(CH₃)CH₂CH₃ = **2-metilbutano**.`),
    L('Alcani e cicloalcani', R`Apolari, insolubili in acqua, meno densi; interazioni solo di London → punto di ebollizione cresce con la lunghezza della catena, diminuisce con le ramificazioni. Da C1 a C4 gas, da C5 liquidi, dai ~C17 solidi. Poco reattivi (“paraffine”).
**Conformazioni**: rotazione libera attorno ai legami σ (sfalsata più stabile dell’eclissata). **Cicloesano**: conformazione a **sedia** priva di tensione (sostituenti ingombranti in posizione **equatoriale**), anche a barca.
**Tensione d’anello** (di Baeyer): nel ciclopropano (angoli 60°) e ciclobutano (~90°) gli angoli si discostano da 109,5° → anelli instabili e reattivi; cicloesano privo di tensione.`),
    L('Reazioni degli alcani', R`• **Combustione** (ossidazione completa): $\mathrm{CH_4 + 2O_2 \to CO_2 + 2H_2O}$ + calore; incompleta → CO.
• **Alogenazione radicalica** con luce/calore: $\mathrm{CH_4 + Cl_2 \to CH_3Cl + HCl}$ (meccanismo a catena: inizio, propagazione, terminazione).`),
  ],

  'c5-stereo': [
    L('Tipi di isomeria', R`**Isomeri**: stessa formula bruta, diversa struttura.
• **Strutturali (costituzionali)**: diverso ordine di legame — di catena (butano/isobutano), di posizione (1-propanolo/2-propanolo), di gruppo funzionale (etanolo/dimetiletere; aldeide/chetone; glucosio/fruttosio).
• **Stereoisomeri**: stessa connettività, diversa disposizione nello spazio:
  – **conformazionali** (interconvertibili per rotazione, non separabili);
  – **configurazionali**: enantiomeri e diastereoisomeri (incluse le forme cis/trans).`),
    L('Chiralità ed enantiomeri', R`Un **carbonio chirale** (stereocentro) è legato a **4 gruppi diversi**. Una molecola chirale non è sovrapponibile alla sua immagine speculare.
**Enantiomeri**: immagini speculari non sovrapponibili. Hanno **le stesse proprietà fisiche** (p.f., solubilità) tranne il verso della **rotazione della luce polarizzata** (uguale in valore, opposta in segno) e il comportamento con altre molecole chirali (enzimi, recettori: talidomide).
Con n stereocentri: massimo **2ⁿ stereoisomeri**. Le forme **meso** hanno stereocentri ma un piano di simmetria interno → achirali (acido meso-tartarico).`),
    L('Diastereoisomeri, epimeri, racemi', R`• **Diastereoisomeri**: stereoisomeri **non** speculari; proprietà fisiche e chimiche **diverse**. Comprendono gli isomeri **cis/trans** (geometrici) di alcheni e cicloalcani.
• **Epimeri**: diastereoisomeri che differiscono per la configurazione di **un solo** stereocentro (D-glucosio e D-galattosio al C4; D-glucosio e D-mannosio al C2). Gli **anomeri** α e β sono epimeri al carbonio anomerico.
• **Miscela racemica**: 50% di ciascun enantiomero → **otticamente inattiva**.`),
    L('Attività ottica', R`Le sostanze chirali ruotano il piano della luce polarizzata (polarimetro): **destrogire (+, d)** in senso orario, **levogire (−, l)** antiorario. **Potere rotatorio specifico** $[\alpha] = \dfrac{\alpha}{l\cdot c}$ (caratteristico della sostanza). Il segno (+/−) **non** si ricava da D/L o R/S: si misura.`),
    L('R/S e Fischer (D/L)', R`**Cahn-Ingold-Prelog**: priorità per **numero atomico** del primo atomo (a parità, si confrontano gli atomi successivi; doppi legami contano doppio). Con il gruppo a priorità più bassa **lontano** dall’osservatore: 1→2→3 orario = **R**, antiorario = **S**.
**Proiezione di Fischer**: catena verticale con il C più ossidato in alto; linee orizzontali = legami verso l’osservatore, verticali = lontano.
**D/L**: riferimento alla gliceraldeide; si guarda lo stereocentro **più lontano dal gruppo principale**: OH (o NH₂) a **destra = D**, a **sinistra = L**. Gli **zuccheri naturali sono D**, gli **amminoacidi delle proteine sono L** (tutti S tranne la cisteina, che è R; la glicina è achirale).`),
  ],

  'c5-reattivita': [
    L('Rottura dei legami', R`• **Omolitica**: ogni atomo prende un elettrone → **radicali** (specie con elettrone spaiato, molto reattive). Favorita da luce, calore, perossidi; legami poco polari. Reazioni a catena (alogenazione degli alcani, perossidazione lipidica).
• **Eterolitica**: un atomo prende entrambi gli elettroni → **ioni** (carbocatione + anione, o carbanione + catione). Tipica di legami polari, in solventi polari.`),
    L('Carbocationi, carbanioni, radicali', R`• **Carbocatione**: C con 3 legami e carica +, ibridato **sp²**, planare, orbitale p vuoto (elettrofilo). Stabilità: **terziario > secondario > primario > metile**, per effetto induttivo donatore e iperconiugazione degli alchili; ancora più stabili se coniugati (allilico, benzilico) per **risonanza**. Possono **trasporsi** per dare un carbocatione più stabile.
• **Radicali**: stessa scala di stabilità (terziario > secondario > primario).
• **Carbanione**: C con coppia libera e carica −; stabilità **opposta** (metile > primario > secondario > terziario), stabilizzato da gruppi elettron-attrattori e risonanza (enolati).`),
    L('Effetti elettronici', R`• **Effetto induttivo** (attraverso i legami σ, diminuisce con la distanza): **attrattori (−I)**: F, Cl, Br, O, N, NO₂, C=O, CN; **donatori (+I)**: gruppi alchilici, ioni negativi. Spiega l’acidità crescente: acido acetico (pKa 4,8) < cloroacetico (2,9) < tricloroacetico (0,7).
• **Effetto mesomerico (risonanza)**: delocalizzazione di elettroni π o doppietti; le strutture limite differiscono solo per la posizione degli elettroni; l’ibrido reale è più stabile di ciascuna. Esempi: ione carbossilato (due O equivalenti), benzene, legame peptidico, fenossido, ione enolato.`),
    L('Nucleofili ed elettrofili', R`• **Nucleofilo** (“ama i nuclei”): ricco di elettroni, dona un doppietto (base di Lewis): OH⁻, RO⁻, CN⁻, NH₃, ammine, H₂O, **tioli/tiolati (RS⁻, cisteina, glutatione)**, alcoli, carbanioni/enolati, alogenuri.
• **Elettrofilo**: povero di elettroni, accetta un doppietto: H⁺, carbocationi, C carbonilico (δ+), C legato ad alogeno, Br₂ polarizzato, gruppi fosforici dell’ATP.
La **nucleofilicità** aumenta con la carica negativa (OH⁻ > H₂O) e, nei solventi protici, scendendo nel gruppo (I⁻ > Br⁻ > Cl⁻; RS⁻ > RO⁻). **Gruppi uscenti** buoni sono basi deboli: I⁻ > Br⁻ > Cl⁻ ≫ F⁻; H₂O, tosilato, pirofosfato; OH⁻ è un cattivo gruppo uscente (va protonato).`),
    L('SN2 e SN1', R`| | **SN2** | **SN1** |
|---|---|---|
| Meccanismo | **uno stadio**, concertato: il nucleofilo attacca dal lato opposto al gruppo uscente | **due stadi**: formazione del **carbocatione** (lento), poi attacco del nucleofilo |
| Cinetica | 2° ordine: $v = k[RX][Nu]$ | 1° ordine: $v = k[RX]$ |
| Substrato | **metile > primario** > secondario; terziario no (ingombro **sterico**) | **terziario** > secondario (stabilità del carbocatione) |
| Stereochimica | **inversione** di configurazione (Walden) | **racemizzazione** (attacco dai due lati del carbocatione planare) |
| Nucleofilo | forte | anche debole (solvolisi) |
| Solvente | polare aprotico | polare protico |

Esempio biologico: la **S-adenosilmetionina** trasferisce gruppi metilici con meccanismo SN2.`),
    L('Eliminazioni', R`Formano un **doppio legame** perdendo una piccola molecola (HX, H₂O) da C adiacenti.
• **E2**: un passaggio, base forte, H e gruppo uscente in posizione anti-periplanare.
• **E1**: passa per il carbocatione, compete con SN1, favorita dal calore.
**Regola di Zaitsev**: si forma di preferenza l’alchene **più sostituito** (più stabile). La **disidratazione degli alcoli** in ambiente acido e a caldo è una eliminazione (E1 per alcoli secondari/terziari). Ad alte temperature e con basi forti e ingombranti l’eliminazione prevale sulla sostituzione.`),
  ],

  'c5-alcheni-aromatici': [
    L('Alcheni', R`C=C con carboni **sp²**, geometria planare, angoli 120°, legame σ + π; **niente rotazione** → isomeria **cis/trans** (o Z/E) quando ciascun C ha due sostituenti diversi. Nomenclatura: suffisso **-ene** con la posizione del doppio legame (but-2-ene). Gli acidi grassi naturali insaturi sono in genere **cis**; i trans si formano nell’idrogenazione industriale parziale.`),
    L('Addizione elettrofila', R`Il legame π, ricco di elettroni, attacca un elettrofilo:
• **idroalogenazione** con HX;
• **idratazione** con H₂O in ambiente acido → **alcol**;
• **alogenazione** con Br₂ (decolorazione: test degli insaturi) → dibromuro;
• **idrogenazione** catalitica (Pt, Pd, Ni) con H₂ → alcano (oli → margarine).
Meccanismo (HX): H⁺ si lega al C del doppio legame formando il **carbocatione più stabile**, poi attacca X⁻.
**Regola di Markovnikov**: l’H si lega al carbonio che **ha già più idrogeni**; X (o OH) va al carbonio **più sostituito**. Es. propene + H₂O (H⁺) → **2-propanolo**.
Nel metabolismo l’idratazione del fumarato a malato (fumarasi) è un’addizione di acqua a un doppio legame.`),
    L('Dieni coniugati e delocalizzazione', R`Doppi legami alternati a singoli (C=C–C=C): gli orbitali p si sovrappongono lungo tutta la catena → elettroni π **delocalizzati**, maggiore stabilità e assorbimento della luce a lunghezze d’onda maggiori (più coniugazione → colore): **β-carotene**, retinale (visione), clorofilla, eme. Dieni isolati e cumulati non hanno questa stabilizzazione.`),
    L('Aromaticità e benzene', R`Il **benzene** C₆H₆: anello planare di 6 C sp², 6 elettroni π delocalizzati su tutto l’anello, legami tutti uguali (139 pm, intermedi tra singolo e doppio), molto stabile (energia di risonanza ~150 kJ/mol). Non dà addizione ma **sostituzione** (preserva l’aromaticità).
**Regola di Hückel**: un composto è aromatico se è **ciclico, planare, completamente coniugato** e ha **4n + 2 elettroni π** (n = 0, 1, 2…: 2, 6, 10…). Benzene (6), naftalene (10), pirrolo (6, incluso il doppietto dell’N), piridina (6), imidazolo, furano. Ciclobutadiene (4) e cicloottatetraene (8, non planare) **non** sono aromatici.`),
    L('Eterocicli: purine e pirimidine', R`• **Pirimidina**: anello a 6 con 2 N (posizioni 1 e 3). Basi pirimidiniche: **citosina, timina, uracile** (un anello).
• **Purina**: pirimidina fusa con imidazolo (due anelli, 4 N). Basi puriniche: **adenina, guanina** (anche ipoxantina, xantina, **acido urico** prodotto finale del catabolismo delle purine nell’uomo, caffeina).
Sono aromatiche, planari, si impilano nella doppia elica. Il **pirrolo** forma le porfirine (eme); l’**imidazolo** è nella catena laterale dell’istidina.`),
    L('Sostituzione elettrofila aromatica', R`Meccanismo: l’elettrofilo attacca l’anello → **ione arenio** (carbocatione stabilizzato per risonanza, perde l’aromaticità) → perdita di H⁺ → ripristino dell’aromaticità. Reazioni: alogenazione (Br₂/FeBr₃), **nitrazione** (HNO₃/H₂SO₄ → NO₂⁺), solfonazione, alchilazione e acilazione di Friedel-Crafts (AlCl₃).
**Sostituenti già presenti**:
• **attivanti**, orto/para-orientanti: –OH, –NH₂, –OR, alchili (donano elettroni);
• **disattivanti**, meta-orientanti: –NO₂, –CN, –COOH, –CHO, –SO₃H (attraggono elettroni);
• gli **alogeni** sono disattivanti ma **orto/para-orientanti**.`),
    L('Tossicità degli aromatici', R`Il benzene è **cancerogeno** (leucemie): viene ossidato dai citocromi P450 a **epossidi** elettrofili che reagiscono con il DNA. Gli **idrocarburi policiclici aromatici** (benzo[a]pirene del fumo di sigaretta e della carne bruciata) diventano diolo-epossidi che formano addotti con la guanina. Ammine aromatiche (coloranti) → tumori della vescica.`),
  ],

  'c6-alcoli': [
    L('Alcoli e tioli: struttura e proprietà', R`**Alcoli** R–OH (suffisso **-olo**): primari, secondari, terziari secondo il C che porta l’OH. Formano **legami a idrogeno** → punti di ebollizione alti rispetto agli alcani; i piccoli (metanolo, etanolo, propanolo) sono **miscibili con l’acqua**, la solubilità cala con la catena. Debolmente acidi (pKa ~16, meno dell’acqua) e debolmente basici.
**Tioli** R–SH (suffisso **-tiolo**, mercaptani): S meno elettronegativo → legami H deboli, punti di ebollizione più bassi, odore sgradevole; **più acidi** degli alcoli (pKa ~10; cisteina ~8,3) e **ottimi nucleofili**. Si ossidano facilmente a **disolfuri** (R–S–S–R), reazione reversibile: $\mathrm{2RSH \rightleftharpoons RSSR + 2H^+ + 2e^-}$ (ponti disolfuro tra cisteine).`),
    L('Reazioni degli alcoli', R`• **Ossidazione**: alcol **primario → aldeide → acido carbossilico**; **secondario → chetone**; **terziario: non si ossida** (manca l’H sul C). Ossidanti: K₂Cr₂O₇, KMnO₄; in biologia **deidrogenasi con NAD⁺**.
• **Disidratazione** (H₂SO₄, calore) → alchene (eliminazione; Zaitsev); a temperatura più bassa può dare eteri.
• **Sostituzione nucleofila**: con HX → alogenuri (l’OH va protonato per uscire come acqua).
• Con acidi carbossilici → **esteri**; con acido fosforico → esteri fosforici (zuccheri fosfati).`),
    L('Etanolo', R`CH₃CH₂OH, prodotto dalla **fermentazione alcolica** dei lieviti. Nel fegato: **alcol deidrogenasi** (NAD⁺) → **acetaldeide** (tossica, responsabile di molti effetti dell’alcol) → **aldeide deidrogenasi** → **acetato** → acetil-CoA. Il **metanolo** viene ossidato a **formaldeide** e **acido formico** (cecità, acidosi); antidoto: etanolo o fomepizolo che competono per l’alcol deidrogenasi. Il **glicole etilenico** dà acido ossalico (calcoli renali).`),
    L('Fenoli', R`OH legato direttamente a un anello aromatico. **Più acidi degli alcoli** (fenolo pKa ≈ 10 vs etanolo ≈ 16) perché lo **ione fenossido** è stabilizzato per **risonanza** (la carica negativa è delocalizzata sull’anello). Gruppi elettron-attrattori (NO₂) aumentano l’acidità (picrico, pKa ~0,4); gruppi donatori la riducono. Fenoli biologici: **tirosina**, catecolammine (catecolo), estrogeni, **tocoferolo** (antiossidante), flavonoidi; ossidati danno **chinoni**.`),
    L('Alcoli e tioli di rilevanza biologica', R`Glicerolo (trigliceridi, fosfolipidi), colesterolo (alcol secondario), inositolo, sorbitolo (zucchero ridotto, cataratta diabetica), serina e treonina, retinolo; tioli: **cisteina**, **glutatione** (γ-Glu-Cys-Gly, principale antiossidante cellulare), **coenzima A** (CoA-SH, forma tioesteri), acido lipoico; disolfuri: cistina, ponti disolfuro delle proteine secrete (insulina, anticorpi).`),
    L('Eteri, tioeteri, epossidi', R`• **Eteri** R–O–R′: poco reattivi, non fanno legami H tra loro (bollono più in basso degli alcoli isomeri), buoni solventi; dietiletere era un anestetico.
• **Tioeteri** (solfuri) R–S–R′: la **metionina**; S-adenosilmetionina (SAM) donatore di metili.
• **Epossidi**: eteri ciclici a 3 atomi, **molto tensionati e reattivi** con i nucleofili (apertura dell’anello). Sono intermedi del metabolismo dei xenobiotici (P450) e possono legare il DNA (benzo[a]pirene diolo-epossido); l’epossido idrolasi li trasforma in dioli. Squalene epossido nella sintesi del colesterolo.`),
  ],

  'c6-ammine': [
    L('Struttura e nomenclatura', R`Derivati dell’ammoniaca in cui uno o più H sono sostituiti da gruppi organici:
• **primarie** R–NH₂, **secondarie** R₂NH, **terziarie** R₃N (il criterio è il numero di C legati all’**azoto**, non come negli alcoli);
• **sali di ammonio quaternario** R₄N⁺ (colina).
N **sp³**, geometria piramidale, un doppietto libero. Nomenclatura: suffisso **-ammina** (metilammina, dimetilammina, trimetilammina); aromatiche: **anilina**. Primarie e secondarie formano legami H (punti di ebollizione tra alcani e alcoli); le piccole sono solubili in acqua; odore di pesce (trimetilammina).`),
    L('Basicità', R`Il doppietto dell’azoto accetta un protone: $\mathrm{RNH_2 + H_2O \rightleftharpoons RNH_3^+ + OH^-}$.
• Ammine alifatiche (pKa dell’acido coniugato ~10–11) **più basiche dell’ammoniaca** (9,25) grazie all’effetto donatore degli alchili.
• **Ammine aromatiche** (anilina, pKa ~4,6) **molto meno basiche**: il doppietto è delocalizzato nell’anello.
• Le **ammidi** non sono basiche (doppietto in risonanza con il C=O).
• A **pH fisiologico** le ammine alifatiche sono quasi tutte **protonate** (R–NH₃⁺): ciò aumenta la solubilità di molti farmaci. Nell’imidazolo dell’istidina (pKa ~6) e nella piridina il N è meno basico.`),
    L('Nucleofilicità, alchilazione, sali', R`Il doppietto libero rende le ammine buoni **nucleofili**: reagiscono con alogenuri alchilici (SN2) dando ammine più sostituite fino ai sali di ammonio quaternario (**alchilazione**), con aldeidi/chetoni (**immine**), con derivati degli acidi (**ammidi**).
Con gli acidi formano **sali di ammonio** solubili in acqua (cloridrati dei farmaci, es. morfina cloridrato); la base libera si riottiene con NaOH.`),
    L('Nitrosammine', R`Le ammine **secondarie** reagiscono con l’**acido nitroso** (formato dai nitriti in ambiente acido, es. nello stomaco: conservanti delle carni, fumo) dando **N-nitrosammine** R₂N–N=O. Sono **cancerogene**: attivate metabolicamente producono ioni diazonio/carbocationi alchilanti che legano il DNA (alchilazione della guanina). La vitamina C ne riduce la formazione.`),
    L('Ammine biologiche', R`• **Colina** (CH₃)₃N⁺–CH₂CH₂OH: sale quaternario, componente della **fosfatidilcolina** e della sfingomielina; con acido acetico forma l’**acetilcolina** (neurotrasmettitore).
• **Ammine biogene** da decarbossilazione degli amminoacidi: **istamina** (da istidina), **serotonina** (da triptofano), **dopamina, noradrenalina, adrenalina** (catecolammine, da tirosina), **GABA** (da glutammato).
• Poliammine (putrescina, spermidina), etanolammina (fosfatidiletanolammina), basi azotate, alcaloidi (nicotina, morfina, caffeina), urea (diammide).`),
  ],

  'c6-carbonili': [
    L('Gruppo carbonilico', R`C=O con C **sp²**, planare: legame **polarizzato** (C δ+, O δ−) → il carbonio è **elettrofilo**, l’ossigeno debolmente basico.
• **Aldeidi** R–CHO (suffisso **-ale**): carbonile in fondo alla catena (formaldeide/metanale, acetaldeide/etanale, gliceraldeide).
• **Chetoni** R–CO–R′ (suffisso **-one**): carbonile interno (acetone/propanone, diidrossiacetone).
Polari ma senza H legato all’O → non formano legami H tra loro: bollono **più in basso degli alcoli** e più in alto degli alcani; i piccoli sono solubili in acqua (accettano legami H).`),
    L('Ossidazione e riduzione', R`• Le **aldeidi si ossidano facilmente** ad acidi carbossilici (anche con ossidanti blandi: **reattivo di Tollens** → specchio d’argento; **Fehling/Benedict** → Cu₂O rosso: test degli **zuccheri riducenti**). I **chetoni** resistono all’ossidazione.
• **Riduzione** (NaBH₄, LiAlH₄, H₂/catalizzatore; in biologia **NADH/NADPH**): aldeide → **alcol primario**; chetone → **alcol secondario**. Es. piruvato → lattato (lattato deidrogenasi).`),
    L('Addizione nucleofila', R`Il nucleofilo attacca il C carbonilico dal sopra o dal sotto del piano → il C diventa **sp³** (intermedio tetraedrico), l’O prende H⁺. Le **aldeidi sono più reattive** dei chetoni (meno ingombro sterico, meno effetto donatore degli alchili).
Nucleofili: H₂O (idrati), **alcoli** (emiacetali), **ammine** (immine), HCN (cianidrine), idruri, carbanioni/enolati.`),
    L('Emiacetali e acetali', R`• Aldeide + alcol → **emiacetale**; chetone + alcol → **emichetale** (reversibili, catalisi acida o basica). Hanno un C legato a –OH e –OR.
• Emiacetale + secondo alcol (H⁺, con eliminazione di acqua) → **acetale** (chetale): C legato a due –OR; stabili in ambiente basico, idrolizzati in acido.
Nei **monosaccaridi** la reazione è **intramolecolare**: l’OH del C5 attacca il C1 del glucosio → **anello piranosico** (emiacetale ciclico); il fruttosio (chetone) forma un emichetale furanosico. Il **legame glicosidico** è un acetale.`),
    L('Immine (basi di Schiff)', R`Aldeide/chetone + **ammina primaria** → carbinolammina → **immina** R₂C=N–R′ + H₂O (reversibile; massima velocità a pH ~4–5). Esempi biologici: **piridossal fosfato** (vitamina B6) lega gli amminoacidi come base di Schiff nelle **transaminazioni**; il **retinale** si lega a una lisina dell’opsina (rodopsina); la glicazione non enzimatica delle proteine inizia con una base di Schiff (glucosio + lisina → prodotto di Amadori, HbA1c).`),
    L('H in α, enoli e condensazione aldolica', R`Gli H sul carbonio adiacente al carbonile (**carbonio α**) sono **acidi** (pKa ~19–20): la base li strappa formando un **enolato** stabilizzato per risonanza, un forte nucleofilo al C.
**Condensazione aldolica**: l’enolato di una molecola attacca il carbonile di un’altra → **β-idrossi-aldeide/chetone (aldolo)**; per riscaldamento può disidratarsi a composto carbonilico α,β-insaturo. Serve almeno un H in α nel donatore. In biologia: **aldolasi** della glicolisi (scissione retro-aldolica del fruttosio-1,6-bisfosfato) e gluconeogenesi; sintesi del citrato (condensazione di tipo aldolico/Claisen).`),
    L('Tautomeria cheto-enolica', R`Equilibrio tra forma **chetonica** (C=O con H in α) e forma **enolica** (C=C–OH) per spostamento di un H e di un doppio legame: sono **isomeri strutturali** (tautomeri), non strutture di risonanza. Di solito prevale la forma chetonica.
Esempi: **fosfoenolpiruvato** (PEP: bloccato in forma enolica dal fosfato; l’idrolisi libera piruvato che tautomerizza alla forma chetonica → ΔG molto negativo, per questo il PEP è un composto ad altissima energia); **acido urico** (forma lattamica/lattimica); basi azotate (**citosina**, guanina, timina: le rare forme enoliche/imminiche causano appaiamenti errati e mutazioni); isomerizzazioni degli zuccheri (glucosio ⇌ fruttosio via enediolo).`),
    L('Chinoni', R`Dichetoni ciclici coniugati ottenuti per **ossidazione degli idrochinoni** (difenoli): idrochinone ⇌ chinone + 2H⁺ + 2e⁻ (sistema redox reversibile). L’**ubichinone (coenzima Q)** trasporta elettroni e protoni nella catena respiratoria (Q → semichinone → QH₂ ubichinolo); la **vitamina K** (naftochinone) serve alla carbossilazione dei fattori della coagulazione; plastochinone nella fotosintesi.`),
  ],

  'c6-acidi': [
    L('Acidi carbossilici', R`Gruppo **carbossilico** –COOH (carbonile + ossidrile). Nomenclatura: **acido …-oico** (acido metanoico = formico, etanoico = **acetico**, propanoico, butanoico = butirrico); anione: **-ato** (acetato, lattato, piruvato, citrato).
Formano **dimeri** con legami H → punti di ebollizione alti. **Acidi deboli** (pKa ~3–5), ma molto più acidi degli alcoli perché lo **ione carbossilato** è stabilizzato per **risonanza** (carica distribuita sui due O). Gruppi elettron-attrattori vicini aumentano l’acidità (acido lattico 3,9 < piruvico 2,5). A pH fisiologico sono in forma **carbossilato** (–COO⁻).`),
    L('Derivati', R`Sostituendo l’–OH con un altro gruppo:
| Derivato | Gruppo | Esempi biologici |
|---|---|---|
| **anidride** | –CO–O–CO– | anidridi fosforiche dell’ATP (fosfoanidridi), acilfosfati misti |
| **acil fosfato** | –CO–O–PO₃²⁻ | 1,3-bisfosfoglicerato, acil-adenilati |
| **tioestere** | –CO–S–R | **acetil-CoA**, acil-CoA |
| **estere** | –CO–O–R | trigliceridi, fosfolipidi, acetilcolina |
| **ammide** | –CO–NH– | **legame peptidico**, urea, glutammina |

**Reattività** decrescente (verso la sostituzione nucleofila acilica): **anidridi / acilfosfati > tioesteri > esteri > ammidi** > carbossilati. Più il gruppo uscente è una base debole, più il derivato è reattivo; le ammidi sono stabilissime per risonanza.`),
    L('Salificazione e decarbossilazione', R`• Con le basi formano **sali**: acido + NaOH → carbossilato di sodio + H₂O. I sali degli acidi grassi sono i **saponi** (saponificazione dei trigliceridi con NaOH).
• **Decarbossilazione** (perdita di CO₂): facile per i **β-chetoacidi** (acetoacetato → acetone + CO₂, corpi chetonici) e per gli α-chetoacidi con enzimi (piruvato deidrogenasi, ciclo di Krebs); decarbossilazione degli amminoacidi → ammine biogene.`),
    L('Sostituzione nucleofila acilica', R`Meccanismo **addizione-eliminazione**: il nucleofilo attacca il C carbonilico formando un **intermedio tetraedrico**, poi viene espulso il gruppo uscente e si riforma il C=O. Il risultato è la sostituzione del gruppo legato all’acile. Un derivato più reattivo si trasforma in uno meno reattivo (anidride → estere → ammide), non viceversa (senza energia).`),
    L('Esteri: Fischer, idrolisi, transesterificazione', R`• **Esterificazione di Fischer**: acido carbossilico + alcol ⇌ estere + acqua, **catalisi acida**, reversibile (spostata con eccesso di alcol o rimozione dell’acqua).
• **Idrolisi acida**: reversibile (inverso di Fischer).
• **Idrolisi basica (saponificazione)**: **irreversibile**, produce il carbossilato + alcol.
• **Transesterificazione**: estere + alcol → nuovo estere + nuovo alcol (biodiesel; trasferimenti di acili nelle cellule).
Gli esteri hanno odori fruttati (aromi).`),
    L('Condensazione di Claisen', R`Analoga all’aldolica per gli **esteri** (o tioesteri): l’**enolato** di un estere (serve un **H in α**) attacca il carbonile di un’altra molecola di estere; l’intermedio tetraedrico espelle l’alcossido → **β-chetoestere**.
Esempi biologici: **2 acetil-CoA → acetoacetil-CoA** (tiolasi: corpi chetonici, colesterolo); sintesi degli acidi grassi (malonil-ACP con decarbossilazione); la reazione inversa (scissione tiolitica) è l’ultimo passaggio della **β-ossidazione**. La citrato sintasi esegue una condensazione di tipo Claisen tra acetil-CoA e ossalacetato.`),
    L('Lattoni e ammidi', R`• **Lattoni**: **esteri ciclici** formati per esterificazione intramolecolare di un idrossiacido (γ- e δ-lattoni a 5 e 6 atomi sono stabili). Esempi: **acido ascorbico** (vitamina C, γ-lattone), gluconolattone (via dei pentosi fosfati), lattoni di alcuni antibiotici (macrolidi).
• **Ammidi**: legame C–N con **parziale carattere di doppio legame** (risonanza) → planare, rotazione impedita, non basica. **Idrolisi delle ammidi** molto lenta: richiede acidi o basi forti a caldo, oppure **enzimi (proteasi, peptidasi)**. I **lattami** sono ammidi cicliche (β-lattamici: penicilline).`),
  ],
}
