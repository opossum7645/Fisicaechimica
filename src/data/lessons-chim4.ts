import { L } from './dsl'
import type { LessonSec } from './types'

const R = String.raw

/** Teoria completa — propedeutica biochimica (unità 7). */
export const LESSONS_CHIM4: Record<string, LessonSec[]> = {
  'c7-amminoacidi': [
    L('Struttura generale', R`Gli **α-amminoacidi** hanno un carbonio α legato a: gruppo **amminico** (–NH₂), gruppo **carbossilico** (–COOH), un **H** e una **catena laterale R** variabile. Le proteine sono formate da **20** amminoacidi standard (codificati), più selenocisteina e pirrolisina.
Abbreviazioni: a tre lettere e a una lettera (Gly G, Ala A, Val V, Leu L, Ile I, Pro P, Phe F, Trp W, Met M, Ser S, Thr T, Cys C, Tyr Y, Asn N, Gln Q, Asp D, Glu E, Lys K, Arg R, His H).`),
    L('Classificazione per catena laterale', R`• **Apolari alifatici**: glicina (R = H, la più piccola, **achirale**), alanina, valina, leucina, isoleucina, metionina (tioetere), **prolina** (catena chiusa ad anello sull’N: **imminoacido**, rompe le α-eliche).
• **Aromatici**: fenilalanina (apolare), **tirosina** (OH fenolico), **triptofano** (indolo); assorbono a **280 nm**.
• **Polari non carichi**: serina, treonina (–OH, siti di fosforilazione e O-glicosilazione), **cisteina** (–SH, ponti disolfuro), asparagina, glutammina (ammidi; Asn sito di N-glicosilazione).
• **Acidi** (carichi − a pH 7): **aspartato, glutammato**.
• **Basici** (carichi + a pH 7): **lisina, arginina, istidina** (imidazolo con pKa ~6: può essere protonato o no a pH fisiologico, importante nei siti attivi e nei tamponi).`),
    L('Stereochimica', R`Tutti tranne la glicina hanno il **Cα chirale** (treonina e isoleucina hanno anche un secondo stereocentro). Nelle proteine si trovano solo gli **L-amminoacidi**: in proiezione di Fischer, con il –COOH in alto, il gruppo **–NH₂ è a sinistra**. Nella nomenclatura R/S quasi tutti sono **S** (la cisteina è R per la priorità dello zolfo). D-amminoacidi si trovano nelle pareti batteriche.`),
    L('Proprietà acido-base e punto isoelettrico', R`In soluzione acquosa a pH fisiologico gli amminoacidi sono **zwitterioni** (ioni dipolari): –NH₃⁺ e –COO⁻. Sono solidi cristallini, solubili in acqua, con alto punto di fusione.
• pH molto acido: forma cationica (+1); pH molto basico: forma anionica (−1).
• pKa tipici: –COOH ≈ 2, –NH₃⁺ ≈ 9–10.
**Punto isoelettrico (pI)**: pH a cui la carica netta è **zero** (non migrano in campo elettrico). Per amminoacidi con catena neutra: $\mathrm{pI} = \dfrac{\mathrm pK_1 + \mathrm pK_2}{2}$ (glicina ≈ 6,0). Per acidi si media tra i due pKa più bassi (Asp ≈ 2,8); per basici tra i due più alti (Lys ≈ 9,7; Arg ≈ 10,8).
A pH < pI l’amminoacido è carico **positivamente**, a pH > pI **negativamente** (base dell’**elettroforesi**). La curva di titolazione della glicina ha due zone tampone (pH 2,3 e 9,6).`),
    L('Essenziali e non essenziali', R`**Essenziali** (devono essere assunti con la dieta): **fenilalanina, valina, treonina, triptofano, metionina, leucina, isoleucina, lisina, istidina** (mnemonico “PVT TIM HaLL”). Condizionatamente essenziali: arginina (crescita), tirosina (se manca Phe, es. fenilchetonuria), cisteina.
Funzioni anche come precursori: tirosina → catecolammine, ormoni tiroidei, melanina; triptofano → serotonina, melatonina, NAD; glutammato → GABA; istidina → istamina; glicina → eme, purine, creatina.`),
  ],

  'c7-proteine': [
    L('Il legame peptidico', R`Si forma per **condensazione** tra il –COOH di un amminoacido e l’–NH₂ del successivo, con eliminazione di **acqua** (sui ribosomi, con energia da GTP e dall’attivazione amminoacil-tRNA). È un **legame ammidico**.
Caratteristiche:
• **parziale carattere di doppio legame** per risonanza (circa 40%) → più corto di un C–N singolo;
• **planare** (i 6 atomi Cα–CO–NH–Cα giacciono nello stesso piano), **rigido**, rotazione impedita;
• quasi sempre in configurazione **trans** (eccetto talvolta prima della prolina);
• le rotazioni possibili sono attorno ai legami del Cα (angoli **φ e ψ**, diagramma di Ramachandran);
• molto stabile: l’idrolisi richiede enzimi o condizioni drastiche.
Un peptide ha un’estremità **N-terminale** (si scrive a sinistra) e una **C-terminale**; n amminoacidi → n − 1 legami peptidici.`),
    L('Struttura primaria', R`La **sequenza** degli amminoacidi, determinata dal gene. Contiene tutta l’informazione per il ripiegamento (Anfinsen). Una singola sostituzione può alterare la funzione (**anemia falciforme**: Glu6→Val nella β-globina).`),
    L('Struttura secondaria', R`Ripiegamenti locali regolari stabilizzati da **legami a idrogeno tra i gruppi C=O e N–H dello scheletro** (non delle catene laterali).
• **α-elica**: destrorsa, **3,6 residui per giro**, passo 0,54 nm; legame H tra il C=O del residuo n e l’N–H del residuo n + 4; catene laterali rivolte all’esterno. Prolina e glicina la destabilizzano. Es. cheratina, segmenti transmembrana.
• **Foglietto β**: filamenti estesi affiancati, **paralleli o antiparalleli**, con legami H tra filamenti adiacenti; catene laterali alternate sopra e sotto. Es. fibroina della seta, amiloidi.
• **Ripiegamenti (β-turn)** e anse; tripla elica del collagene (struttura particolare).`),
    L('Strutture terziaria e quaternaria', R`**Terziaria**: disposizione tridimensionale dell’intera catena, data da interazioni tra **catene laterali** anche lontane nella sequenza:
• **interazioni idrofobiche** (residui apolari al centro nelle proteine globulari solubili) — la forza principale;
• **legami a idrogeno**;
• **ponti salini** (interazioni ioniche tra Lys/Arg e Asp/Glu);
• forze di van der Waals;
• **ponti disolfuro** (covalenti, tra due cisteine; tipici delle proteine extracellulari).
Spesso organizzata in **domini** funzionali. Proteine **fibrose** (strutturali, insolubili: collagene, cheratina) vs **globulari** (enzimi, trasporto: emoglobina, albumina).
**Quaternaria**: associazione di più catene (**subunità**) con le stesse interazioni deboli (e talvolta ponti S–S). Es. **emoglobina α₂β₂** (cooperatività), anticorpi (2 catene pesanti + 2 leggere unite da ponti disolfuro), canali ionici.`),
    L('Denaturazione', R`Perdita delle strutture secondaria, terziaria e quaternaria (**la primaria resta**) con perdita della funzione: calore, pH estremi, solventi organici, detergenti, urea, metalli pesanti, agenti riducenti (rompono i ponti S–S, es. β-mercaptoetanolo). Può essere reversibile (rinaturazione) o irreversibile (aggregazione: uovo cotto).`),
  ],

  'c7-carboidrati': [
    L('Monosaccaridi', R`Formula generale $(\mathrm{CH_2O})_n$, poliidrossi-aldeidi (**aldosi**) o poliidrossi-chetoni (**chetosi**). Per numero di C: triosi (gliceraldeide, diidrossiacetone), tetrosi, **pentosi** (ribosio, desossiribosio, ribulosio), **esosi** (**glucosio**, galattosio, mannosio: aldoesosi; **fruttosio**: chetoesoso).
Stereochimica: il glucosio ha **4 stereocentri** nella forma aperta (2⁴ = 16 aldoesosi). Serie **D** o **L** secondo l’OH del C più lontano dal carbonile (C5 negli esosi) nella proiezione di Fischer: a destra = **D**. Gli zuccheri naturali sono quasi tutti **D**.`),
    L('Isomeri, epimeri, anomeri', R`• Glucosio e fruttosio: **isomeri strutturali** (aldoso/chetoso; tautomeri via enediolo).
• **Epimeri**: differiscono per un solo stereocentro — glucosio/**mannosio** (C2), glucosio/**galattosio** (C4).
• D- e L-glucosio: enantiomeri.
• **Anomeri**: le forme cicliche α e β, che differiscono al **carbonio anomerico** (C1 negli aldosi, C2 nel fruttosio).`),
    L('Ciclizzazione e mutarotazione', R`In soluzione gli esosi e i pentosi esistono quasi del tutto in forma **ciclica**: l’OH del C5 attacca il carbonile del C1 → **emiacetale** ciclico a 6 atomi (**piranosio**); il fruttosio forma per lo più un emichetale a 5 (**furanosio**) con l’OH del C5 sul C2.
Proiezione di **Haworth**: nella serie D, OH anomerico **in basso = α**, **in alto (stesso lato del CH₂OH) = β**. Nella conformazione a sedia, il β-D-glucopiranosio ha tutti i sostituenti equatoriali → più stabile.
**Mutarotazione**: in soluzione α e β si interconvertono passando per la forma aperta, fino a un equilibrio (glucosio: circa **36% α, 64% β**, < 1% aperta); il potere rotatorio cambia fino a un valore costante.`),
    L('Reazioni', R`• **Ossidazione**: il C1 aldeidico → acido aldonico (gluconico); il C6 → acido uronico (glucuronico, coniugazione dei farmaci e bilirubina). **Zuccheri riducenti**: quelli con carbonio anomerico libero (forma aperta disponibile) riducono Cu²⁺ (Fehling/Benedict) — tutti i monosaccaridi, maltosio, lattosio; **non il saccarosio**.
• **Riduzione** del carbonile → **polialcoli**: glucosio → **sorbitolo** (accumulo nel cristallino nel diabete), ribitolo, glicerolo.
• **Fosforilazione**: glucosio-6-fosfato (intrappola lo zucchero nella cellula).
• **Reazione di Maillard (glicazione non enzimatica)**: il carbonile dello zucchero reagisce con un **gruppo amminico** (lisina, N-terminale) → base di Schiff → riarrangiamento nel **prodotto di Amadori** (chetoammina stabile) → **AGE** (prodotti finali di glicazione avanzata). Esempio clinico: **emoglobina glicata HbA1c**, indice della glicemia media degli ultimi 2–3 mesi; danni vascolari nel diabete; imbrunimento dei cibi cotti.`),
    L('Legame glicosidico e disaccaridi', R`Il C anomerico (emiacetale) reagisce con un OH di un’altra molecola → **acetale**: **legame O-glicosidico** α o β (con perdita di acqua); con un N → **N-glicosidico** (nucleosidi).
| Disaccaride | Unità | Legame | Riducente |
|---|---|---|---|
| **maltosio** | Glc + Glc | α(1→4) | sì |
| **lattosio** | Gal + Glc | β(1→4) | sì |
| **saccarosio** | Glc + Fru | α1→β2 (tra i due C anomerici) | **no** |
| cellobiosio | Glc + Glc | β(1→4) | sì |
Il deficit di **lattasi** (β-galattosidasi intestinale) causa intolleranza al lattosio.`),
    L('Oligosaccaridi e amminozuccheri', R`**Oligosaccaridi** (3–10 unità) legati a proteine e lipidi formano il **glicocalice**, gli antigeni AB0, i segnali di riconoscimento. **Amminozuccheri**: l’OH del C2 è sostituito da un gruppo amminico, spesso acetilato: glucosammina, **N-acetilglucosammina** (GlcNAc, chitina e glicoproteine), galattosammina, N-acetilgalattosammina (antigene A), **acido sialico** (N-acetilneuraminico, terminale delle glicoproteine).`),
    L('Polisaccaridi', R`| | Unità | Legami | Struttura | Funzione |
|---|---|---|---|---|
| **amido**: amilosio | α-D-Glc | α(1→4) | lineare, elica | riserva vegetale |
| **amido**: amilopectina | α-D-Glc | α(1→4) + α(1→6) ogni ~24–30 | ramificata | riserva vegetale |
| **glicogeno** | α-D-Glc | α(1→4) + α(1→6) ogni ~8–12 | **più ramificato** | riserva animale (fegato, muscolo) |
| **cellulosa** | β-D-Glc | **β(1→4)** | fibre lineari con legami H | strutturale vegetale; non digeribile dall’uomo (fibra) |

Le molte ramificazioni del glicogeno danno tante estremità non riducenti → mobilizzazione rapida del glucosio.
**Glicosamminoglicani**: catene lineari di disaccaridi ripetuti (amminozucchero + acido uronico), spesso **solfatati**, carichi negativamente, idratati: **acido ialuronico**, condroitin solfato, eparan solfato, **eparina** (anticoagulante), cheratan solfato.`),
  ],

  'c7-lipidi': [
    L('Acidi grassi', R`Acidi carbossilici a **lunga catena** idrocarburica, di solito con **numero pari** di carboni (12–24). Notazione **C:n** (numero di C : doppi legami) e posizione dei doppi legami (Δ dal carbossile, ω/n- dal metile terminale).
• **Saturi**: palmitico **16:0**, stearico **18:0** — catene lineari che si impacchettano bene → **solidi** a temperatura ambiente.
• **Monoinsaturi**: oleico **18:1** (cis-Δ⁹, ω-9).
• **Polinsaturi**: linoleico **18:2** (ω-6), α-linolenico **18:3** (ω-3) — **essenziali**; arachidonico 20:4 (ω-6, precursore di prostaglandine e leucotrieni, eicosanoidi); EPA e DHA (ω-3).
I doppi legami naturali sono **cis** e creano una **piega** nella catena → impacchettamento peggiore → **punto di fusione più basso** (oli liquidi). Il punto di fusione aumenta con la lunghezza della catena e diminuisce con il numero di insaturazioni. Gli acidi grassi **trans** (idrogenazione parziale) si comportano come i saturi e sono aterogeni.`),
    L('Reazioni degli acidi grassi', R`• **Salificazione/saponificazione**: con basi → **saponi** (anfipatici, formano micelle).
• **Esterificazione** con glicerolo → gliceridi.
• **Idrogenazione** dei doppi legami (margarine).
• **Ossidazione**: in biologia **β-ossidazione** mitocondriale (acil-CoA → acetil-CoA); **perossidazione lipidica** radicalica degli insaturi (H bis-allilici facilmente strappati) → irrancidimento, danno alle membrane, malondialdeide.`),
    L('Trigliceridi', R`Esteri del **glicerolo** con **tre acidi grassi** (triacilgliceroli). **Neutri, totalmente apolari**, insolubili in acqua: forma di **riserva energetica** principale (≈ 9 kcal/g contro ≈ 4 per zuccheri e proteine; immagazzinati anidri negli adipociti). Grassi animali ricchi di saturi (solidi), oli vegetali di insaturi (liquidi; eccezioni: olio di palma, cocco). Idrolizzati dalle **lipasi** in glicerolo + acidi grassi.`),
    L('Lipidi di membrana', R`Molecole **anfipatiche**:
• **Glicerofosfolipidi**: glicerolo + 2 acidi grassi (C1 e C2) + **fosfato** in C3 legato a un **alcol** polare: **fosfatidilcolina** (lecitina), fosfatidiletanolammina, **fosfatidilserina**, fosfatidilinositolo (segnalazione), cardiolipina (mitocondri). Acido fosfatidico = senza alcol.
• **Sfingolipidi**: basati sulla **sfingosina** (amminoalcol a lunga catena) + acido grasso legato con **legame ammidico** (= **ceramide**): **sfingomielina** (con fosfocolina; guaina mielinica), **cerebrosidi** (un monosaccaride), **gangliosidi** (oligosaccaride con acido sialico; accumulo nel Tay-Sachs).
• **Glicolipidi**: lipidi con zuccheri (cerebrosidi, gangliosidi), sul foglietto esterno.`),
    L('Colesterolo', R`Sterolo: **quattro anelli condensati** (nucleo ciclopentanoperidrofenantrenico, 27 C), un **–OH in C3** (unica parte polare: debolmente anfipatico), una catena laterale in C17 e un doppio legame C5–C6. Presente solo negli **animali** (fitosteroli nelle piante). Sintetizzato dal fegato a partire da **acetil-CoA** (via dell’HMG-CoA reduttasi, bersaglio delle **statine**). Funzioni: modulatore della fluidità delle membrane, precursore. Trasportato nel sangue dalle lipoproteine (**LDL** verso i tessuti, **HDL** verso il fegato), spesso esterificato.`),
    L('Derivati del colesterolo', R`• **Ormoni steroidei**: dal pregnenolone (mitocondri) → progesterone, **cortisolo** (glucocorticoide), **aldosterone** (mineralcorticoide), **testosterone**, **estradiolo** (anello A aromatico). Lipofili: recettori intracellulari.
• **Acidi e sali biliari** (acido colico, chenodesossicolico, coniugati con glicina o taurina): sintetizzati nel fegato, emulsionano i grassi nell’intestino (micelle); principale via di eliminazione del colesterolo.
• **Vitamina D**: il 7-deidrocolesterolo nella **pelle** viene trasformato dai **raggi UVB** in colecalciferolo (D₃) → idrossilazione nel **fegato** (25-OH) e nel **rene** (1,25-diidrossi, **calcitriolo**, forma attiva) → assorbimento intestinale di Ca²⁺ e fosfato. Carenza: rachitismo, osteomalacia.`),
  ],

  'c7-nucleotidi': [
    L('Basi, nucleosidi, nucleotidi', R`• **Basi azotate**: puriniche **adenina (A), guanina (G)**; pirimidiniche **citosina (C), timina (T, solo DNA), uracile (U, solo RNA)**.
• **Nucleoside** = base + zucchero (ribosio o 2′-desossiribosio) unito con **legame β-N-glicosidico** (C1′ dello zucchero con N9 delle purine o N1 delle pirimidine): adenosina, guanosina, citidina, timidina, uridina.
• **Nucleotide** = nucleoside + uno o più **fosfati** esterificati al **5′-OH** (legame **fosfoestere**): AMP, ADP, ATP; dAMP… Fosfati α, β, γ a partire dallo zucchero.`),
    L('L’ATP', R`**Adenosina trifosfato**: adenina + ribosio + 3 fosfati, con due **legami fosfoanidridici** “ad alta energia”. L’idrolisi ATP → ADP + Pᵢ ha **ΔG°′ ≈ −30,5 kJ/mol** (ancora più negativa nelle condizioni cellulari, ~−50): repulsione tra cariche negative, stabilizzazione per risonanza e idratazione dei prodotti. ATP → AMP + PPᵢ (con idrolisi del pirofosfato) rende reazioni praticamente irreversibili.
È la “**moneta energetica**”: accoppia reazioni endoergoniche (biosintesi, trasporto attivo, contrazione), dona fosfati (chinasi), precursore di **AMPc** (secondo messaggero), parte di NAD, FAD, CoA. Rigenerato nella fosforilazione ossidativa e a livello del substrato. Altri composti ad alta energia: GTP, fosfocreatina, PEP, 1,3-bisfosfoglicerato, acetil-CoA (tioestere).`),
    L('Dinucleotidi redox', R`• **NAD⁺** (nicotinammide adenin dinucleotide, dalla vitamina **B3/niacina**): due nucleotidi uniti da ponte pirofosfato. Accetta **uno ione idruro** (H⁻ = 2 elettroni + 1 H⁺) sull’anello nicotinammidico: $\mathrm{NAD^+ + 2H^+ + 2e^- \to NADH + H^+}$. Usato nelle ossidazioni **cataboliche** (glicolisi, Krebs, deidrogenasi). **NADPH** (con un fosfato in più sul 2′ dell’adenosina) serve nelle **biosintesi riduttive** e nella difesa antiossidante. NADH assorbe a **340 nm**, NAD⁺ no (saggi spettrofotometrici).
• **FAD** (flavin adenin dinucleotide, dalla vitamina **B2/riboflavina**): accetta **2 elettroni e 2 protoni** (FADH₂), anche uno alla volta (semichinone); legato saldamente agli enzimi (flavoproteine, es. succinato deidrogenasi). FMN: solo flavina-fosfato.`),
    L('Il legame fosfodiestere', R`Negli acidi nucleici i nucleotidi sono uniti da **legami fosfodiesterici 3′→5′**: il fosfato lega il **3′-OH** di uno zucchero e il **5′-OH** del successivo. Lo scheletro zucchero-fosfato è carico negativamente; la catena ha un’estremità **5′** (fosfato) e una **3′** (OH libero); le sequenze si scrivono 5′→3′. L’RNA è più facilmente idrolizzabile in ambiente basico per la presenza del 2′-OH (attacco intramolecolare).`),
    L('DNA e RNA', R`**DNA** (modello di Watson e Crick, 1953, dai dati di Franklin):
• **doppia elica destrorsa** (forma B), due filamenti **antiparalleli** e **complementari**;
• basi all’interno, appaiate con legami a idrogeno: **A=T (2 legami)**, **G≡C (3 legami)** → il DNA ricco di GC è più stabile (temperatura di fusione più alta); sempre una purina con una pirimidina;
• impilamento delle basi (interazioni idrofobiche e di van der Waals) stabilizza l’elica;
• ~10,5 bp per giro, diametro 2 nm, solco maggiore e minore;
• **regole di Chargaff**: A = T, G = C, purine = pirimidine.
**RNA**: di solito a **singolo filamento** con ripiegamenti (forcine) per appaiamenti interni; ribosio, **uracile** al posto della timina. Tipi: mRNA, tRNA, rRNA, snRNA, miRNA… Alcuni RNA sono catalitici (**ribozimi**).
**Denaturazione** del DNA (calore, pH): separazione dei filamenti, aumento dell’assorbanza a **260 nm** (effetto ipercromico); rinaturazione per raffreddamento lento (base della PCR e dell’ibridazione).`),
  ],

  'c7-modifiche': [
    L('Modificazioni non enzimatiche', R`Reazioni spontanee che alterano le macromolecole senza catalisi enzimatica, accumulandosi con l’età e nelle malattie:
• **glicazione** (Maillard: zuccheri + gruppi amminici → Amadori → AGE; HbA1c);
• **ossidazione** da specie reattive dell’ossigeno (ROS): carbonilazione delle proteine, ossidazione della metionina, perossidazione lipidica, 8-oxo-guanina nel DNA;
• **deaminazione** (citosina → uracile; asparagina → aspartato);
• **depurinazione** del DNA (perdita di A o G per idrolisi del legame N-glicosidico: siti abasici);
• racemizzazione degli amminoacidi, carbamilazione (urea).`),
    L('Deaminazione della citosina', R`La citosina perde spontaneamente il gruppo amminico per idrolisi → **uracile**, che si appaia con **A** invece che con G: se non riparato, alla replicazione si ha la **transizione C:G → T:A**. Per questo il DNA usa la **timina** (5-metiluracile): un U nel DNA è riconosciuto come errore e rimosso dalla **uracile-DNA glicosilasi** (riparazione per escissione di basi). La deaminazione della **5-metilcitosina** produce direttamente **timina** (non riconoscibile come base estranea) → i siti **CpG metilati** sono punti caldi di mutazione.`),
    L('Il radicale idrossile', R`•OH (da Fenton, radiazioni ionizzanti, Haber-Weiss) è il radicale più reattivo: reagisce con qualsiasi molecola vicina, quasi alla velocità di diffusione.
• **Lipidi**: strappa un H **bis-allilico** dagli acidi grassi polinsaturi → radicale lipidico → con O₂ radicale perossilico → nuova catena (**perossidazione lipidica a catena**) → idroperossidi, aldeidi tossiche (malondialdeide, 4-idrossinonenale), danno di membrana.
• **Proteine**: ossidazione di cisteina, metionina, residui aromatici; formazione di gruppi carbonilici; frammentazione e aggregazione.
• **DNA**: addizione alle basi (**8-oxo-guanina**, che si appaia con A → transversioni G→T), rotture del filamento, legami crociati.`),
    L('Antiossidanti tiolici: glutatione', R`Il **glutatione** (GSH, γ-glutammil-cisteinil-glicina) è il principale antiossidante idrosolubile intracellulare (mM). Il suo **–SH** dona elettroni/H:
$$\mathrm{2GSH + H_2O_2 \to GSSG + 2H_2O}$$
(glutatione **perossidasi**, enzima al **selenio**). Il disolfuro GSSG viene ridotto dalla **glutatione reduttasi** con **NADPH** (fornito dalla via dei pentosi fosfati: deficit di **G6PD** → emolisi da stress ossidativo). Il GSH mantiene ridotti i gruppi –SH delle proteine, coniuga xenobiotici elettrofili (glutatione S-transferasi; detossificazione del paracetamolo, antidoto N-acetilcisteina) e rigenera l’ascorbato.`),
    L('Antiossidanti con doppi legami coniugati', R`• **Tocoferolo (vitamina E)**: liposolubile, si colloca nelle **membrane**; il suo OH fenolico dona un H al radicale perossilico lipidico **interrompendo la catena** di perossidazione; il radicale tocoferossile è stabilizzato per risonanza (poco reattivo) ed è rigenerato dall’**ascorbato** (vitamina C) e dal glutatione.
• **Carotenoidi** (β-carotene, licopene, luteina): lunghe catene di **doppi legami coniugati** che neutralizzano l’**ossigeno singoletto** e i radicali, assorbendo energia e dissipandola come calore; il β-carotene è precursore della vitamina A.
Altri: acido ascorbico (idrosolubile), acido urico, bilirubina, flavonoidi, enzimi (superossido dismutasi, catalasi, perossidasi).`),
  ],
}
