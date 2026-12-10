import { q, n, b, L } from './dsl'
import type { LessonSec, Question } from './types'

/** Sezioni di teoria aggiuntive per i punti più richiesti nella prova del 10 dicembre. */
export const EXTRA_LESSON_BIO: Record<string, LessonSec[]> = {
  'b5-membrane': [
    L('Flippasi, floppasi, scramblasi', `L’asimmetria della membrana plasmatica è mantenuta da trasportatori di lipidi:
• **flippasi** (ATPasi di **tipo P4**, ATP-dipendenti): portano specifici fosfolipidi, soprattutto **fosfatidilserina** e fosfatidiletanolammina, dal foglietto **extracellulare** a quello **citosolico**;
• **floppasi** (molte sono trasportatori **ABC**, ATP-dipendenti): spostano lipidi in senso opposto, verso il foglietto esterno;
• **scramblasi**: **non** usano ATP, rimescolano i lipidi nei due sensi annullando l’asimmetria. Si attivano con l’aumento di Ca²⁺ o con il taglio da parte delle caspasi → la fosfatidilserina compare all’esterno (apoptosi, attivazione delle piastrine).
Nel RE, dove si sintetizzano i fosfolipidi sul foglietto citosolico, le scramblasi distribuiscono i lipidi tra i due foglietti.`),
    L('Fosfoinositidi e identità delle membrane', `Il **fosfatidilinositolo** (PI) può essere fosforilato da chinasi lipidiche specifiche sulle posizioni 3, 4 e 5 dell’inositolo. Ogni compartimento ha un fosfoinositide prevalente che **recluta proteine specifiche** (con domini PH, FYVE, PX):
• **PI(4,5)P₂**: membrana plasmatica (endocitosi con clatrina, ancoraggio dell’actina, substrato della fosfolipasi C);
• **PI(3,4,5)P₃**: membrana plasmatica dopo attivazione della PI3K (recluta Akt);
• **PI(4)P**: Golgi;
• **PI(3)P**: endosomi precoci (recluta proteine con dominio FYVE) e autofagosomi;
• **PI(3,5)P₂**: endosomi tardivi e lisosomi.
Insieme alle **Rab**, i fosfoinositidi sono il “codice postale” che definisce l’identità delle membrane nel traffico vescicolare.`),
  ],
  'b5-mitocondri': [
    L('Tutte le vie di importazione', `| Destinazione | Traslocatori |
|---|---|
| matrice | TOM → **TIM23** (+ HSP70 mitocondriale, potenziale di membrana) |
| membrana interna, proteine multipasso (es. trasportatore ADP/ATP) | TOM → piccole TIM dello spazio intermembrana → **TIM22** |
| membrana interna dal lato della matrice | **OXA**: inserisce nella membrana interna proteine **codificate dal mtDNA** (sintetizzate dai ribosomi mitocondriali) e alcune importate già arrivate nella matrice |
| spazio intermembrana | TOM → **MIA** (sistema che forma ponti disolfuro) |
| membrana esterna, proteine β-barile (porine) | TOM → piccole TIM → **SAM** |

OXA è quindi la traslocasi che lavora “dall’interno”: prende le catene nascenti dalla matrice e le inserisce nella membrana interna.`),
  ],
  'b5-vescicole-endocitosi': [
    L('Transcitosi', `Nelle cellule epiteliali **polarizzate** alcune molecole vengono internalizzate su un lato della cellula, trasportate in vescicole attraverso il citoplasma e rilasciate sul lato opposto, **senza essere degradate**.
Esempio classico: le **IgA** polimeriche (dimeriche) prodotte dalle plasmacellule nella lamina propria si legano al **recettore per le immunoglobuline polimeriche (pIgR)** sulla membrana **basolaterale** dell’enterocita → endocitosi → endosomi → membrana **apicale** → il recettore viene tagliato e la sua parte extracellulare resta legata alle IgA come **componente secretoria** → IgA secretorie nel lume intestinale, nella saliva, nel latte. Anche le IgG materne passano nel neonato per transcitosi (recettore FcRn).
Le piccole molecole (glucosio, steroidi, NO) non usano la transcitosi: attraversano per trasportatori o per diffusione.`),
  ],
  'b5-secretoria': [
    L('Risposta alle proteine mal ripiegate (UPR)', `Quando nel RE si accumulano proteine mal ripiegate, tre sensori della membrana del RE (normalmente tenuti inattivi da **BiP**) avviano la **UPR**:
• **PERK** (chinasi): fosforila **eIF2α** → **riduzione della sintesi proteica generale** (meno carico nel RE);
• **IRE1** (chinasi ed endoribonucleasi): esegue uno splicing non convenzionale dell’mRNA di **XBP1** → fattore di trascrizione che induce **chaperoni** ed enzimi dell’**ERAD**;
• **ATF6**: migra al Golgi dove viene tagliato dalle proteasi **S1P e S2P** (proteolisi intramembrana) → il frammento citosolico va nel nucleo e induce **chaperoni**.
Risultato: **meno sintesi proteica, più chaperoni, più degradazione** delle proteine mal ripiegate. Se lo stress persiste, la UPR induce **apoptosi**. Le proteine non vengono “spedite” al Golgi né il RE viene distrutto.
Nota: la **signal peptide peptidase** (SPP) degrada nella membrana i peptidi segnale già tagliati; le S1P/S2P attivano fattori come ATF6 e SREBP (sintesi del colesterolo).`),
  ],
  'b5-citoscheletro': [
    L('Migrazione cellulare e chemiotassi', `Una cellula migra in quattro fasi ripetute:
1. **protrusione** del margine anteriore (lamellipodi con actina ramificata da **Arp2/3**, filopodi con **formine**), controllata da **Rac** e **Cdc42**;
2. **adesione** al substrato tramite **integrine** (contatti focali);
3. **contrazione** del corpo cellulare da parte di **actina e miosina II** (regolata da **Rho**);
4. **distacco** della parte posteriore.
**Chemiotassi**: movimento **orientato lungo un gradiente di segnali chimici** (chemochine, peptidi batterici formilati, fattori di crescita), che polarizza la cellula. Esempi: neutrofili verso un’infezione, migrazione delle cellule della cresta neurale, spermatozoi, metastasi. (Aptotassi: gradiente di adesività del substrato.)`),
  ],
  'b4-mutazioni': [
    L('Riarrangiamenti bilanciati e sbilanciati', `• **Bilanciati** (la quantità totale di DNA non cambia): **inversioni** (un segmento ruotato di 180°: **paracentrica** se non comprende il centromero, **pericentrica** se lo comprende) e **traslocazioni reciproche** bilanciate. Il portatore è di solito sano, ma l’**ordine dei geni** cambia e alla meiosi può produrre gameti sbilanciati (aborti, figli con anomalie).
• **Sbilanciati** (DNA perso o guadagnato): **delezioni**, **duplicazioni**, inserzioni cromosomiche, traslocazioni sbilanciate.`),
  ],
  'b7-meiosi': [
    L('Co-orientamento dei cinetocori', `In **metafase I** i due **cinetocori dei cromatidi fratelli** di ciascun omologo si comportano come un’unica unità (**co-orientamento**, grazie a complessi come la monopolina) e si legano a microtubuli dello **stesso polo**; i due omologhi del bivalente si legano invece a poli opposti, tenuti insieme dai **chiasmi**. Così l’anafase I separa gli omologhi. In **meiosi II** e in **mitosi** i cinetocori fratelli si orientano verso poli **opposti** (bi-orientamento).`),
  ],
  'b7-ciclo': [
    L('Che cosa integra il checkpoint G1/S', `Il passaggio G1/S (punto di restrizione) integra:
• **segnali proliferativi** (fattori di crescita → ciclina D);
• **segnali di adesione**: le cellule normali proliferano solo se ancorate alla matrice (**dipendenza dall’ancoraggio**, tramite integrine) e si fermano al contatto con altre cellule (**inibizione da contatto**) — proprietà perse dalle cellule tumorali;
• **dimensioni** e disponibilità di nutrienti;
• **integrità del DNA** (ATM/ATR → p53 → p21).
Il controllo del DNA però non è esclusivo del G1/S: anche il checkpoint **G2/M** verifica che la replicazione sia completa e il DNA integro, e una cellula con DNA integro ma senza segnali proliferativi **non** supera il G1/S. Il checkpoint del **fuso** (metafase/anafase) controlla l’attacco dei cinetocori, non la replicazione.
Funzioni degli **oncosoppressori**: frenare la proliferazione, promuovere il differenziamento, indurre l’arresto o la morte cellulare (Rb, p53, p16, APC, PTEN).`),
  ],
}

/** Domande in stile prova ufficiale — Biologia. */
export const EXAM_BIO: Record<string, Question[]> = {
  'b1-vita': [
    q('teoria', 'domini', 'Quali affermazioni sono corrette? 1) archei e batteri sono procarioti; 2) gli archei sono più vicini agli eucarioti per alcuni aspetti della trascrizione; 3) i virus sono un dominio della vita.', ['1, 2', '1, 2, 3', '3', '1, 3', '2'], 'I virus non sono cellule e non costituiscono un dominio.'),
    b('teoria', 'teoria', 'Secondo la teoria cellulare ogni cellula deriva da un’altra ____.', ['cellula'], 'Omnis cellula e cellula.'),
  ],
  'b1-procarioti': [
    q('teoria', 'hgt', 'Nei procarioti il trasferimento genico orizzontale: 1) può avvenire per trasduzione; 2) può avvenire per trasformazione; 3) è un meccanismo di riproduzione; 4) aumenta la variabilità genetica.', ['1, 2, 4', '1, 2', '3, 4', '1, 2, 3, 4', '2, 3'], 'La riproduzione è la scissione binaria.'),
    b('teoria', 'hgt', 'Il trasferimento di DNA tra batteri mediato da un batteriofago si chiama ____.', ['trasduzione'], 'Con coniugazione e trasformazione.'),
  ],
  'b1-eucarioti': [
    q('teoria', 'endomembrane', 'Quale struttura NON fa parte del sistema delle endomembrane?', ['mitocondrio', 'reticolo endoplasmatico', 'apparato di Golgi', 'lisosoma', 'involucro nucleare'], 'I mitocondri hanno origine endosimbiotica.'),
  ],
  'b1-acidinucleici': [
    n('applicazione', 'dna', 'Un DNA a doppio filamento contiene 55 nucleotidi con timina e 75 con guanina. Il numero totale di nucleotidi è:', 260, '', 'A = T = 55, G = C = 75 → 2·55 + 2·75.', 0.001),
  ],
  'b2-cromatina': [
    q('teoria', 'nucleosoma', 'Rispetto agli istoni dell’ottamero nucleosomico, l’istone H1:', ['interagisce con il DNA linker e favorisce livelli superiori di compattamento', 'sostituisce H3 nell’eterocromatina costitutiva', 'forma un dimero con H2A al centro dell’ottamero', 'lega specificamente il DNA centromerico', 'riduce la condensazione interagendo con H4'], 'Istone linker.'),
  ],
  'b3-trascrizione-euc': [
    b('teoria', 'polimerasi', 'Negli eucarioti i tRNA sono trascritti dalla RNA polimerasi ____.', ['iii', '3'], 'Anche l’rRNA 5S.'),
  ],
  'b3-maturazione-rna': [
    q('teoria', 'splicing', 'Lo splicing alternativo ha lo scopo di produrre:', ['diversi mRNA da uno stesso pre-mRNA, che codificano isoforme proteiche differenti', 'un mRNA che produce contemporaneamente più proteine', 'rRNA e tRNA', 'mRNA traducibili nel nucleo', 'RNA non codificanti legati meglio ai ribosomi'], 'Combinazioni diverse di esoni.'),
  ],
  'b4-mutazioni': [
    q('teoria', 'livelli', 'Quale mutazione cromosomica modifica l’ordine dei geni senza alterare la quantità totale di DNA?', ['inversione', 'inserzione cromosomica', 'traslocazione sbilanciata', 'delezione', 'duplicazione'], 'Riarrangiamento bilanciato.'),
    b('teoria', 'livelli', 'La presenza di tre copie del cromosoma 21 è un esempio di ____.', ['trisomia', 'aneuploidia'], 'Sindrome di Down.'),
  ],
  'b4-mendel': [
    q('teoria', 'ab0', 'Nel sistema AB0 si osservano:', ['alleli codominanti, dominanti e recessivi', 'codominanza e dominanza incompleta', 'solo alleli codominanti', 'solo alleli recessivi', 'codominanza, dominanza completa e incompleta'], 'Iᴬ e Iᴮ codominanti, dominanti su i.'),
  ],
  'b4-ambiente': [
    q('teoria', 'poligenici', 'Un carattere quantitativo come l’altezza mostra variazione continua perché:', ['è influenzato da più geni e modulato da fattori ambientali', 'dipende da un solo gene con molti alleli recessivi', 'è determinato da geni a penetranza sempre incompleta', 'dipende solo dall’ambiente', 'è controllato da alleli necessariamente codominanti'], 'Eredità poligenica e multifattoriale.'),
  ],
  'b4-cariotipo': [
    q('teoria', 'lyon', 'Nell’eredità mitocondriale:', ['la madre può trasmettere la mutazione sia ai figli maschi sia alle femmine', 'il padre determina quali figli la erediteranno', 'servono entrambi i genitori portatori', 'la madre la trasmette solo alle figlie', 'la madre la trasmette solo ai maschi'], 'mtDNA materno.'),
  ],
  'b5-membrane': [
    b('teoria', 'asimmetria', 'I trasportatori ATP-dipendenti che portano la fosfatidilserina dal foglietto extracellulare a quello citosolico sono le ____.', ['flippasi'], 'ATPasi di tipo P4.'),
    q('teoria', 'asimmetria', 'Le scramblasi:', ['rimescolano i fosfolipidi tra i due foglietti senza consumare ATP', 'portano attivamente la fosfatidilserina all’interno', 'sono ATPasi di tipo P4', 'aggiungono zuccheri ai lipidi', 'sintetizzano colesterolo'], 'Attivate da Ca²⁺ o caspasi.'),
  ],
  'b5-vescicole-endocitosi': [
    q('teoria', 'endocitosi', 'Un esempio caratteristico di cargo trasportato per transcitosi attraverso epiteli polarizzati è:', ['IgA polimeriche', 'glucosio', 'ormone steroideo', 'EGF', 'ossido nitrico'], 'Recettore pIgR.'),
    q('teoria', 'rivestimenti', 'Quali lipidi contribuiscono all’identità di specifiche membrane nel traffico vescicolare reclutando proteine specifiche?', ['fosfoinositidi', 'trigliceridi', 'fosfatidilcolina', 'cardiolipina', 'fosfatidiletanolammina'], 'PI(3)P, PI(4)P, PI(4,5)P₂…'),
  ],
  'b5-mitocondri': [
    q('teoria', 'import-mito', 'La traslocasi OXA:', ['inserisce nella membrana mitocondriale interna proteine codificate dal mtDNA', 'trasloca le proteine attraverso la membrana esterna', 'inserisce le β-barile nella membrana esterna', 'media l’importazione nello spazio intermembrana', 'porta le proteine nella matrice dal citosol'], 'Agisce dal lato della matrice.'),
    q('teoria', 'import-mito', 'Le proteine β-barile della membrana mitocondriale esterna vengono inserite da:', ['complesso SAM', 'TIM23', 'OXA', 'TIM22', 'SRP'], 'Dopo il passaggio attraverso TOM.'),
  ],
  'b5-secretoria': [
    q('teoria', 'modifiche-re', 'Effetti principali della UPR per ripristinare l’omeostasi del RE:', ['minor sintesi proteica generale, più chaperoni, più degradazione delle proteine mal ripiegate', 'trasferimento delle proteine mal ripiegate al Golgi', 'degradazione completa del RE', 'blocco totale della sintesi proteica', 'esclusiva degradazione proteasomica'], 'PERK, IRE1, ATF6.'),
    q('teoria', 'srp', 'La topologia di una proteina transmembrana della via secretoria viene stabilita:', ['nel reticolo endoplasmatico rugoso', 'nelle vescicole di secrezione', 'nell’apparato di Golgi', 'nel RE liscio', 'nella membrana plasmatica'], 'Durante l’inserimento co-traduzionale.'),
  ],
  'b5-autofagia': [
    q('teoria', 'autofagia', 'Quale processo prevede la traslocazione selettiva di singole proteine citosoliche attraverso la membrana lisosomiale?', ['autofagia mediata da chaperoni', 'macroautofagia', 'sistema ubiquitina-proteasoma', 'microautofagia', 'fagocitosi'], 'HSP70 e LAMP-2A.'),
  ],
  'b5-citoscheletro': [
    q('teoria', 'actina', 'Durante la citodieresi animale la costrizione del cortex all’equatore è dovuta a filamenti di:', ['actina', 'tubulina', 'coesina', 'condensina', 'cheratina'], 'Con miosina II.'),
    b('teoria', 'actina', 'La migrazione orientata lungo un gradiente di segnali chimici si chiama ____.', ['chemiotassi', 'chemotassi'], 'Es. neutrofili.'),
  ],
  'b6-matrice': [
    q('teoria', 'adesive', 'Durante il normale ricambio della matrice extracellulare i suoi componenti sono degradati da:', ['metalloproteasi della matrice (MMP)', 'separasi', 'proteasi S1P e S2P', 'signal peptide peptidase', 'caspasi'], 'Es. collagenasi.'),
  ],
  'b6-segnali-recettori': [
    b('teoria', 'intracellulari', 'I glucocorticoidi agiscono prevalentemente tramite un ____ intracellulare.', ['recettore'], 'Fattore di trascrizione.'),
  ],
  'b6-rtk': [
    b('teoria', 'ras', 'I fattori che attivano le proteine G monomeriche promuovendo lo scambio GDP-GTP si indicano con la sigla ____.', ['gef'], 'Le GAP le spengono.'),
  ],
  'b7-ciclo': [
    q('teoria', 'checkpoint', 'Quale associazione tra checkpoint ed evento controllato è corretta?', ['G1/S integra segnali proliferativi, di adesione, crescita e integrità del DNA', 'con DNA integro il G1/S è superato anche senza stimoli proliferativi', 'il checkpoint del fuso controlla il DNA prima della replicazione', 'G2/M controlla la segregazione dei cromosomi', 'il controllo del DNA è esclusivo del G1/S'], 'Punto di restrizione.'),
    q('teoria', 'onco', 'Nelle cellule normali i geni oncosoppressori servono principalmente a:', ['inibire la proliferazione e/o promuovere differenziamento e morte cellulare', 'stimolare la sintesi del DNA', 'sopprimere l’adesione alla matrice', 'stimolare la sopravvivenza', 'sopprimere il differenziamento'], 'Freni della proliferazione.'),
  ],
  'b7-meiosi': [
    q('teoria', 'meiosi-fasi', 'L’appaiamento degli omologhi in profase I garantisce: 1) la ripartizione equa degli omologhi nelle cellule figlie; 2) lo scambio tra cromatidi non fratelli; 3) cellule figlie con lo stesso numero di cromosomi della madre.', ['1, 2', '2, 3', '3', '2', '1, 2, 3'], 'La meiosi I dimezza i cromosomi.'),
    b('teoria', 'meiosi-fasi', 'In meiosi I i due ____ dei cromatidi fratelli di ciascun omologo sono co-orientati verso lo stesso polo.', ['cinetocori', 'cinetocore'], 'Co-orientamento.'),
  ],
  'b7-morte': [
    q('teoria', 'confronto', 'Quale combinazione di eventi è caratteristica dell’apoptosi?', ['condensazione della cromatina, frammentazione del DNA e formazione di corpi apoptotici', 'frammentazione del DNA, lisi e infiammazione', 'rigonfiamento e lisi della cellula', 'formazione di un fuso e divisione in più parti', 'disassemblaggio della membrana nucleare e lisi'], 'Nessuna infiammazione.'),
  ],
}
