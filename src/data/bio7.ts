import { T, c, q, b, x, L } from './dsl'

const uniq = (a: string[]) => Array.from(new Set(a)).slice(0, 5)

export const bio7 = [
  T('b7-ciclo', 'Il ciclo cellulare e il suo controllo', [
    'Fasi del ciclo cellulare', 'Cicline e chinasi ciclina-dipendenti (CDK)', 'Punti di controllo (checkpoint)', 'Il ruolo di Rb e p53', 'Proto-oncogeni e geni oncosoppressori', 'Cellule staminali e differenziamento',
  ], {
    lesson: [
      L('Fasi', `• **Interfase**:
  – **G1**: crescita, sintesi di proteine e organelli; decisione se dividersi. Le cellule possono uscire in **G0** (quiescenza: neuroni, muscolo cardiaco in modo permanente; epatociti e linfociti reversibilmente).
  – **S**: **replicazione del DNA** e duplicazione del centrosoma; ogni cromosoma diventa formato da due cromatidi (DNA da 2C a 4C, numero di cromosomi invariato 2n).
  – **G2**: crescita, controllo della replicazione, preparazione alla mitosi.
• **Fase M**: **mitosi** (divisione del nucleo) + **citodieresi** (divisione del citoplasma).

In una cellula umana in coltura il ciclo dura ~24 h, la fase M circa 1 h.`),
      L('Cicline e CDK', `Il motore del ciclo sono le **chinasi ciclina-dipendenti** (CDK), presenti a livelli costanti ma **attive solo legate a una ciclina**, la cui concentrazione **oscilla** (sintesi e degradazione ubiquitina-dipendente).

• **Ciclina D–CDK4/6**: G1, risposta ai fattori di crescita (mitogeni).
• **Ciclina E–CDK2**: transizione G1/S.
• **Ciclina A–CDK2**: fase S.
• **Ciclina B–CDK1** (**MPF**, fattore promuovente la mitosi): ingresso in mitosi — fosforila lamine (disassemblaggio dell’involucro), condensine, proteine dei microtubuli.

Regolazione delle CDK: legame della ciclina, **fosforilazioni attivanti** (CAK) e **inibitorie** (Wee1; rimosse dalla fosfatasi **Cdc25**), **inibitori CKI** (**p21**, p27, p16).

Degradazione: il complesso **APC/C** (ciclosoma, ubiquitina ligasi) con Cdc20 marca la **securina** e la **ciclina B** in metafase → anafase e uscita dalla mitosi. SCF degrada proteine di G1/S.`),
      L('Checkpoint', `1. **G1/S** (punto di **restrizione**): dimensioni, nutrienti, fattori di crescita, **DNA integro**. Superato questo punto la cellula si impegna a dividersi.
2. **G2/M**: replicazione **completa** e DNA non danneggiato.
3. **Metafase/anafase** (checkpoint del **fuso**, SAC): tutti i **cinetocori** devono essere attaccati ai microtubuli in modo bipolare; finché non lo sono, Mad2 inibisce APC/C-Cdc20.

Danni al DNA → chinasi **ATM/ATR** → Chk1/Chk2 → arresto del ciclo e riparazione.`),
      L('Rb e p53', `**Rb** (proteina del retinoblastoma): in G1, ipofosforilata, lega e **inibisce i fattori E2F**, necessari per i geni della fase S. Mitogeni → ciclina D–CDK4/6 (poi E–CDK2) **fosforilano Rb** → E2F libero → trascrizione di ciclina E, DNA polimerasi ecc. → ingresso in S.

**p53** (“guardiano del genoma”): normalmente degradata rapidamente (ubiquitina ligasi **MDM2**). Con **danno al DNA** viene fosforilata e stabilizzata → fattore di trascrizione che induce:
• **p21** (inibitore delle CDK) → **arresto in G1** per riparare;
• geni della **riparazione**;
• se il danno è irreparabile, geni **pro-apoptotici** (Bax, PUMA, NOXA) → **apoptosi**.
TP53 è il gene più frequentemente mutato nei tumori umani (sindrome di Li-Fraumeni nella forma ereditaria).`),
      L('Oncogeni e oncosoppressori', `Il cancro deriva dall’accumulo di mutazioni (somatiche, a volte ereditate) in due classi di geni:

• **Proto-oncogeni** → **oncogeni** per mutazioni di **guadagno di funzione**, **dominanti** (basta un allele): acceleratore bloccato. Meccanismi: mutazione puntiforme (RAS), **amplificazione** (MYC, HER2), **traslocazione** (BCR-ABL, MYC nel linfoma di Burkitt). Esempi: RAS, MYC, ERBB2, ciclina D.
• **Geni oncosoppressori** → **perdita di funzione**, **recessivi a livello cellulare**: devono essere inattivati **entrambi gli alleli** (freno rotto). Esempi: **RB1**, **TP53**, APC, BRCA1/2, PTEN, p16.

**Ipotesi dei due colpi di Knudson** (retinoblastoma): nella forma **ereditaria** il bambino eredita un allele mutato in tutte le cellule e basta un secondo evento somatico (perdita di eterozigosi) → tumori precoci e bilaterali; nella forma sporadica servono due mutazioni somatiche nella stessa cellula.`),
      L('Cellule staminali e differenziamento', `Le **cellule staminali** hanno due proprietà: **autorinnovamento** (si dividono producendo altre staminali) e **potenza** (capacità di dare origine a tipi cellulari differenziati). Spesso con **divisione asimmetrica**: una figlia resta staminale, l’altra diventa **progenitore** che prolifera e si differenzia.

Potenza: **totipotenti** (zigote e primi blastomeri: anche annessi embrionali), **pluripotenti** (massa cellulare interna della blastocisti, cellule ES: tutti i tessuti dell’embrione), **multipotenti** (adulte: **ematopoietiche** del midollo, mesenchimali, staminali dell’intestino nelle cripte), **unipotenti**.

**iPS** (Yamanaka): cellule somatiche **riprogrammate** a pluripotenti con 4 fattori di trascrizione (Oct4, Sox2, Klf4, c-Myc).

Il **differenziamento** è dovuto a **espressione genica differenziale** (fattori di trascrizione e marchi epigenetici), non alla perdita di geni (lo dimostra la clonazione per trasferimento nucleare). Le cellule terminalmente differenziate escono spesso dal ciclo (G0). La nicchia (microambiente) controlla le staminali con segnali come Wnt e Notch.`),
    ],
    concepts: [
      c('fasi', 'Fasi del ciclo', 'must', 'G1, S (replicazione), G2, M; G0 quiescenza.', 'Domande su quantità di DNA.', 'In S il DNA va da 2C a 4C ma i cromosomi restano 2n.', 'Neuroni in G0 permanente.', 'Raddoppiare il numero di cromosomi in fase S.'),
      c('cdk', 'Cicline e CDK', 'must', 'CDK attive solo con ciclina; cicline oscillano; MPF = ciclina B–CDK1.', 'Motore del ciclo.', 'APC/C degrada securina e ciclina B.', 'Cdc25 attiva, Wee1 inibisce, p21 inibisce.', 'Dire che le CDK oscillano.'),
      c('checkpoint', 'Checkpoint, Rb e p53', 'must', 'G1/S (Rb–E2F), G2/M, fuso (cinetocori); p53 → p21 o apoptosi.', 'Collegamento con tumori.', 'Rb fosforilato libera E2F.', 'MDM2 degrada p53.', 'Dire che p53 promuove la proliferazione.'),
      c('onco', 'Oncogeni e oncosoppressori', 'must', 'Oncogeni dominanti (guadagno), oncosoppressori recessivi (perdita, due colpi).', 'Domanda frequente.', 'Knudson: retinoblastoma ereditario = un colpo ereditato.', 'Amplificazione, traslocazione, mutazione puntiforme.', 'Invertire dominanza e recessività.'),
      c('staminali', 'Staminali e differenziamento', 'must', 'Autorinnovamento + potenza; toti-, pluri-, multi-, unipotenti; iPS.', 'Definizioni richieste.', 'Differenziamento = espressione genica differenziale.', 'Divisione asimmetrica; nicchia.', 'Pensare che le cellule differenziate perdano geni.'),
    ],
    questions: [
      q('teoria', 'fasi', 'La replicazione del DNA avviene nella fase:', ['S', 'G1', 'G2', 'M', 'G0'], 'Sintesi.'),
      q('teoria', 'cdk', 'Le chinasi ciclina-dipendenti (CDK):', ['sono attive solo quando legano la ciclina specifica', 'hanno concentrazione che oscilla durante il ciclo', 'sono fattori di trascrizione', 'degradano le cicline', 'sono attive solo in G0'], 'Le cicline oscillano.'),
      q('teoria', 'cdk', 'Il fattore promuovente la mitosi (MPF) è costituito da:', ['ciclina B e CDK1', 'ciclina D e CDK4', 'ciclina E e CDK2', 'p53 e p21', 'Rb ed E2F'], 'Ingresso in M.'),
      q('teoria', 'checkpoint', 'La forma ipofosforilata di Rb:', ['lega e inibisce E2F bloccando l’ingresso in fase S', 'attiva E2F', 'degrada la ciclina B', 'induce l’apoptosi', 'promuove la replicazione'], 'Fosforilazione da CDK4/6 la inattiva.'),
      q('teoria', 'checkpoint', 'In risposta a un danno al DNA, p53 induce l’arresto in G1 tramite l’espressione di:', ['p21, inibitore delle CDK', 'ciclina D', 'MDM2 soltanto', 'Ras', 'telomerasi'], 'Tempo per riparare.'),
      q('teoria', 'onco', 'I geni oncosoppressori:', ['contribuiscono al cancro quando entrambi gli alleli sono inattivati', 'sono attivati da mutazioni dominanti', 'codificano tutti fattori di crescita', 'non sono mai ereditati', 'stimolano la proliferazione'], 'Recessivi a livello cellulare.'),
      q('teoria', 'onco', 'Quale gene è un proto-oncogene?', ['RAS', 'TP53', 'RB1', 'APC', 'BRCA1'], 'Gli altri sono oncosoppressori.'),
      q('teoria', 'checkpoint', 'Il checkpoint del fuso impedisce l’anafase finché:', ['tutti i cinetocori non sono correttamente attaccati ai microtubuli', 'il DNA non è stato replicato', 'la cellula non ha raggiunto le dimensioni giuste', 'la ciclina D non è degradata', 'l’involucro nucleare non si è riformato'], 'Mad2 inibisce APC/C.'),
      q('teoria', 'staminali', 'Le cellule della massa cellulare interna della blastocisti sono:', ['pluripotenti', 'totipotenti', 'unipotenti', 'terminalmente differenziate', 'multipotenti limitate al sangue'], 'Cellule ES.'),
      q('teoria', 'staminali', 'Le cellule iPS si ottengono:', ['riprogrammando cellule somatiche con fattori di trascrizione', 'dalla massa cellulare interna', 'per fusione di gameti', 'dal midollo osseo senza modifiche', 'da cellule tumorali'], 'Oct4, Sox2, Klf4, c-Myc.'),
      q('teoria', 'fasi', 'Una cellula umana in G2 contiene:', ['46 cromosomi, ciascuno con due cromatidi', '92 cromosomi', '23 cromosomi duplicati', '46 cromosomi a un cromatide', '23 cromosomi a un cromatide'], 'Quantità di DNA 4C.'),
      b('teoria', 'checkpoint', 'La proteina p53 è soprannominata “guardiano del ____”.', ['genoma'], 'Arresta il ciclo o induce apoptosi.'),
      b('teoria', 'fasi', 'Lo stato di quiescenza in cui le cellule escono dal ciclo si chiama fase ____.', ['g0', 'g zero'], 'Es. neuroni.'),
      b('teoria', 'onco', 'L’ipotesi dei “due colpi” per i geni oncosoppressori è stata proposta da ____.', ['knudson'], 'Retinoblastoma.'),
      b('teoria', 'staminali', 'La capacità di una staminale di generare altre staminali si chiama ____.', ['autorinnovamento', 'auto-rinnovamento', 'self-renewal'], 'Con la potenza.'),
    ],
  }),

  T('b7-mitosi', 'Mitosi e citodieresi', [
    'Fasi della mitosi', 'Il fuso mitotico e il cinetocore', 'Coesine, separasi e anafase', 'La citodieresi',
  ], {
    prereq: ['b7-ciclo', 'b5-citoscheletro'],
    lesson: [
      L('Fasi', `La **mitosi** produce **due cellule figlie geneticamente identiche** alla madre (2n → 2n).

1. **Profase**: la cromatina si condensa in cromosomi visibili (due cromatidi fratelli uniti al centromero); i **centrosomi** si separano e inizia il **fuso**; il nucleolo scompare.
2. **Prometafase**: **frammentazione dell’involucro nucleare** (fosforilazione delle lamine da CDK1); i microtubuli catturano i cromosomi tramite i **cinetocori**.
3. **Metafase**: cromosomi allineati sulla **piastra metafasica** (equatoriale), ciascun cromatide fratello attaccato a un polo opposto (**biorientamento**). Massima condensazione → momento del **cariotipo**.
4. **Anafase**: APC/C degrada la **securina** → la **separasi** taglia la **coesina** → i cromatidi fratelli si separano e diventano cromosomi indipendenti, trascinati ai **poli opposti** (anafase A: accorciamento dei microtubuli del cinetocore; anafase B: allontanamento dei poli).
5. **Telofase**: i cromosomi si decondensano, si riforma l’involucro nucleare (defosforilazione delle lamine), ricompare il nucleolo.

**Citodieresi**: un **anello contrattile** di **actina e miosina II** sotto la membrana, a livello del piano equatoriale, forma il **solco di divisione** e strozza la cellula. Nelle piante si forma invece una **piastra cellulare** da vescicole del Golgi.`),
      L('Il fuso', `Formato da microtubuli nucleati dai due centrosomi:
• **del cinetocore**: legano i cromosomi;
• **polari (interpolari)**: si sovrappongono all’equatore e spingono i poli (chinesine);
• **astrali**: verso la corteccia, posizionano il fuso (dineine).
I cromosomi si muovono grazie alla **depolimerizzazione** dei microtubuli e alle proteine motrici. La **colchicina** blocca le cellule in metafase.`),
      L('Conteggi utili (cellula umana)', `• G1: 46 cromosomi, 46 cromatidi (1 per cromosoma), DNA 2C.
• G2, profase, metafase: 46 cromosomi, **92 cromatidi**, DNA 4C.
• Anafase: **92 cromosomi** (i cromatidi separati si contano come cromosomi) nella cellula, 46 per polo.
• Ogni cellula figlia: 46 cromosomi, DNA 2C.`),
    ],
    concepts: [
      c('fasi-mitosi', 'Fasi della mitosi', 'must', 'Profase, prometafase, metafase, anafase, telofase + citodieresi.', 'Ordine e eventi tipici d’esame.', 'Anafase: separasi taglia la coesina.', 'Metafase per il cariotipo.', 'Separare gli omologhi in mitosi.'),
      c('fuso', 'Fuso mitotico e citodieresi', 'must', 'Microtubuli del cinetocore, polari, astrali; anello contrattile di actina-miosina.', 'Ruolo del citoscheletro.', 'Citodieresi animale con solco; vegetale con piastra.', 'Colchicina blocca in metafase.', 'Dire che la citodieresi è fatta dai microtubuli negli animali.'),
      c('conteggi', 'Cromosomi e cromatidi nelle fasi', 'must', 'Metafase 46 cromosomi/92 cromatidi; anafase 92 cromosomi.', 'Calcoli d’esame frequenti.', 'Cromatidi separati = cromosomi.', 'DNA 4C da S a anafase.', 'Contare 92 cromosomi in metafase.'),
    ],
    questions: [
      q('teoria', 'fasi-mitosi', 'Durante quale fase i cromatidi fratelli si separano?', ['anafase', 'metafase', 'profase', 'telofase', 'prometafase'], 'Taglio della coesina.'),
      q('teoria', 'fasi-mitosi', 'La separazione dei cromatidi fratelli richiede:', ['la degradazione della securina e il taglio della coesina da parte della separasi', 'la sintesi di ciclina B', 'la fosforilazione delle lamine', 'la replicazione del DNA', 'la condensina'], 'APC/C attivato.'),
      q('teoria', 'fuso', 'Nelle cellule animali la citodieresi avviene grazie a:', ['un anello contrattile di actina e miosina II', 'una piastra cellulare di vescicole', 'i microtubuli del cinetocore', 'la lamina nucleare', 'i filamenti intermedi'], 'Solco di divisione.'),
      q('teoria', 'fasi-mitosi', 'La disgregazione dell’involucro nucleare all’inizio della mitosi è dovuta a:', ['fosforilazione delle lamine da parte di CDK1', 'degradazione della securina', 'attività della separasi', 'idrolisi dei fosfolipidi', 'azione della telomerasi'], 'Prometafase.'),
      q('applicazione', 'conteggi', 'Una cellula umana in metafase mitotica contiene:', ['46 cromosomi e 92 cromatidi', '92 cromosomi e 92 cromatidi', '23 cromosomi e 46 cromatidi', '46 cromosomi e 46 cromatidi', '92 cromosomi e 184 cromatidi'], 'DNA replicato.'),
      q('teoria', 'fuso', 'La struttura proteica sul centromero a cui si legano i microtubuli è:', ['il cinetocore', 'il centriolo', 'il centrosoma', 'il corpo basale', 'il telomero'], 'Assemblato su CENP-A.'),
      q('teoria', 'fasi-mitosi', 'Quali eventi avvengono in telofase? 1) riformazione dell’involucro nucleare; 2) decondensazione dei cromosomi; 3) ricomparsa del nucleolo; 4) replicazione del DNA.', ['1, 2, 3', '1, 2, 3, 4', '1, 4', '2, 4', '4'], 'La replicazione avviene in S.'),
      b('teoria', 'fasi-mitosi', 'Il complesso proteico che tiene uniti i cromatidi fratelli si chiama ____.', ['coesina'], 'Tagliato dalla separasi.'),
      b('applicazione', 'conteggi', 'In anafase una cellula umana contiene in totale ____ cromosomi.', ['92'], '46 per polo.'),
      b('teoria', 'fasi-mitosi', 'La fase in cui i cromosomi si allineano sul piano equatoriale si chiama ____.', ['metafase'], 'Piastra metafasica.'),
    ],
    exercises: [
      x('base', 'Cromosomi, cromatidi, DNA', (r) => {
        const n2 = r.pick([46, 8, 14, 20, 24, 78])
        const k = r.pick([
          ['in G1', 'cromatidi', n2], ['in metafase mitotica', 'cromatidi', 2 * n2], ['in anafase mitotica', 'cromosomi', 2 * n2], ['in G2', 'cromosomi', n2], ['in metafase mitotica', 'cromosomi', n2], ['in ciascuna cellula figlia dopo la mitosi', 'cromosomi', n2],
        ] as const)
        return {
          text: `Una specie ha corredo diploide 2n = ${n2}. Quanti ${k[1]} ci sono in una cellula somatica ${k[0]}? (In anafase si contano come cromosomi i cromatidi separati.)`,
          ask: [`Numero di ${k[1]}`, 'Numero di coppie di omologhi', 'Numero di centrioli'],
          formula: ['Dopo la fase S ogni cromosoma ha 2 cromatidi; in anafase i cromatidi diventano cromosomi', 'I cromosomi raddoppiano in fase S', 'La mitosi dimezza i cromosomi'],
          ans: { kind: 'num', v: k[2], u: '', tol: 0.001 },
          steps: [`2n = ${n2}`, `${k[0]}: ${k[2]} ${k[1]}`], hint: 'Distingui cromosomi e cromatidi.',
          errs: ([[2 * n2, 'Hai contato i cromatidi invece dei cromosomi (o viceversa).'], [n2 / 2, 'La mitosi non dimezza il corredo.']] as [number, string][]).filter(([v]) => v !== k[2]),
        }
      }),
    ],
  }),

  T('b7-meiosi', 'Meiosi, variabilità genetica e gametogenesi', [
    'La meiosi: meiosi I e meiosi II', 'Crossing-over e ricombinazione', 'Assortimento indipendente dei cromosomi', 'Confronto mitosi–meiosi', 'Non disgiunzione', 'Spermatogenesi e oogenesi',
  ], {
    prereq: ['b7-mitosi'],
    lesson: [
      L('Perché la meiosi', `La **meiosi** produce, da una cellula **diploide** (2n), **quattro cellule aploidi** (n) geneticamente diverse: i **gameti**. Una sola replicazione del DNA seguita da **due divisioni**. La fecondazione ripristina la diploidia.`),
      L('Meiosi I (riduzionale)', `**Profase I** (lunga e complessa):
• **leptotene**: condensazione;
• **zigotene**: gli **omologhi si appaiano** (sinapsi) tramite il **complesso sinaptonemale**;
• **pachitene**: **bivalenti/tetradi** (2 cromosomi, 4 cromatidi); avviene il **crossing-over** (scambio di segmenti tra **cromatidi non fratelli** di omologhi; inizia con rotture a doppio filamento da Spo11);
• **diplotene**: gli omologhi si allontanano restando uniti nei **chiasmi** (gli ovociti umani si arrestano qui fino alla pubertà);
• **diacinesi**: massima condensazione, scompare l’involucro.

**Metafase I**: i **bivalenti** si allineano sulla piastra; i cinetocori fratelli sono orientati verso lo **stesso polo**. L’orientamento di ogni coppia è **casuale** → **assortimento indipendente**.
**Anafase I**: si separano gli **omologhi** (la coesina dei bracci viene tagliata, quella **centromerica è protetta** dalla shugoshina); i cromatidi fratelli restano uniti.
**Telofase I** e citodieresi: **2 cellule aploidi (n)** con cromosomi ancora a due cromatidi.`),
      L('Meiosi II (equazionale)', `Simile a una mitosi, **senza replicazione** precedente: in metafase II i cromosomi si allineano, in **anafase II si separano i cromatidi fratelli** (taglio della coesina centromerica). Risultato: **4 cellule aploidi**, ciascun cromosoma con un solo cromatide.`),
      L('Variabilità genetica', `1. **Assortimento indipendente** dei cromosomi omologhi in metafase I: **2ⁿ combinazioni** (uomo: 2²³ ≈ 8,4 milioni di gameti diversi, senza contare il crossing-over).
2. **Crossing-over**: nuove combinazioni di alleli sullo stesso cromosoma (**ricombinazione**).
3. **Fecondazione casuale**: 2²³ × 2²³ ≈ 70 000 miliardi di zigoti possibili.

Le mutazioni sono la fonte ultima di nuovi alleli.`),
      L('Mitosi vs meiosi', `| | Mitosi | Meiosi |
|---|---|---|
| Divisioni | 1 | 2 |
| Cellule prodotte | 2 diploidi identiche | 4 aploidi diverse |
| Appaiamento omologhi | no | sì (profase I) |
| Crossing-over | no (raro) | sì |
| Anafase separa | cromatidi fratelli | I: omologhi; II: cromatidi |
| Funzione | crescita, riparazione, riproduzione asessuata | gameti, variabilità |`),
      L('Non disgiunzione', `Mancata separazione degli **omologhi in meiosi I** o dei **cromatidi in meiosi II** → gameti n+1 e n−1 → zigoti **trisomici** o **monosomici**. Più frequente nella meiosi femminile e con l’**età materna** (gli ovociti restano in diplotene per decenni e la coesione si indebolisce). Non disgiunzione in meiosi I: tutti e 4 i gameti anomali (2 n+1, 2 n−1); in meiosi II: 2 normali, 1 n+1, 1 n−1.`),
      L('Gametogenesi', `**Spermatogenesi** (testicolo, tubuli seminiferi, dalla pubertà, continua): spermatogonio (2n, si divide per mitosi) → **spermatocita primario** (2n) → meiosi I → 2 **spermatociti secondari** (n) → meiosi II → **4 spermatidi** (n) → **spermiogenesi** (acrosoma dal Golgi, flagello, perdita di citoplasma, protamine) → **4 spermatozoi**. Durata ~64–74 giorni. Sostegno delle cellule del **Sertoli**.

**Oogenesi** (ovaio): le oogoni si moltiplicano solo nella **vita fetale** → **ovociti primari** arrestati in **profase I (diplotene)** fino alla pubertà. A ogni ciclo un ovocita completa la meiosi I poco prima dell’ovulazione → **ovocita secondario** + **primo globulo polare** (divisione ineguale del citoplasma). L’ovocita secondario si arresta in **metafase II** e completa la meiosi II **solo se fecondato** → ovulo + **secondo globulo polare**. Risultato: **un solo gamete funzionale** ricco di citoplasma (e 2–3 globuli polari).`),
    ],
    concepts: [
      c('meiosi-fasi', 'Meiosi I e II', 'must', 'Meiosi I separa gli omologhi (riduzionale); meiosi II i cromatidi.', 'Domanda d’esame tipica.', 'Una replicazione, due divisioni, 4 cellule n.', 'Shugoshina protegge la coesina centromerica.', 'Separare i cromatidi in anafase I.'),
      c('variabilita', 'Fonti di variabilità', 'must', 'Crossing-over (profase I), assortimento indipendente (metafase I), fecondazione casuale.', 'Domande frequenti.', '2ⁿ combinazioni di cromosomi.', 'Chiasmi visibili in diplotene.', 'Mettere il crossing-over tra cromatidi fratelli.'),
      c('nondisg', 'Non disgiunzione', 'must', 'Errori di separazione → gameti n+1/n−1 → aneuploidie.', 'Collegamento con Down, Turner, Klinefelter.', 'Meiosi I: 4 gameti anomali; meiosi II: 2 anomali.', 'Aumenta con l’età materna.', 'Confondere aneuploidia e poliploidia.'),
      c('gametogenesi', 'Spermatogenesi e oogenesi', 'must', '4 spermatozoi per spermatocita; 1 ovulo + globuli polari.', 'Confronto classico.', 'Ovocita I arrestato in profase I; ovocita II in metafase II fino alla fecondazione.', 'Sertoli e spermiogenesi.', 'Dire che l’ovulo completa la meiosi prima dell’ovulazione.'),
    ],
    questions: [
      q('teoria', 'meiosi-fasi', 'In anafase I della meiosi si separano:', ['i cromosomi omologhi', 'i cromatidi fratelli', 'i centrioli soltanto', 'le tetradi in quattro cromatidi', 'i nucleoli'], 'Divisione riduzionale.'),
      q('teoria', 'variabilita', 'Il crossing-over avviene:', ['in profase I, tra cromatidi non fratelli di cromosomi omologhi', 'in anafase II tra cromatidi fratelli', 'in metafase mitotica', 'durante la fase S', 'in telofase I'], 'Pachitene, chiasmi.'),
      q('applicazione', 'variabilita', 'Per il solo assortimento indipendente, quante combinazioni cromosomiche diverse può produrre nei gameti un organismo con 2n = 8?', ['16', '8', '4', '64', '256'], '2⁴.'),
      q('teoria', 'gametogenesi', 'Da uno spermatocita primario si ottengono:', ['4 spermatozoi', '1 spermatozoo e 3 globuli polari', '2 spermatozoi', '8 spermatidi', '1 spermatozoo'], 'Divisioni simmetriche.'),
      q('teoria', 'gametogenesi', 'L’ovocita secondario umano completa la meiosi II:', ['solo dopo la fecondazione', 'prima della nascita', 'alla pubertà', 'subito prima dell’ovulazione', 'mai'], 'Arresto in metafase II.'),
      q('teoria', 'gametogenesi', 'Gli ovociti primari nella donna restano bloccati fino alla pubertà in:', ['profase I (diplotene)', 'metafase II', 'anafase I', 'telofase II', 'interfase G1'], 'Per anni o decenni.'),
      q('teoria', 'nondisg', 'Una non disgiunzione in meiosi I produce:', ['4 gameti tutti anomali (2 con n+1 e 2 con n−1)', '2 gameti normali e 2 anomali', '4 gameti normali', 'gameti triploidi', 'un solo gamete anomalo'], 'Gli omologhi vanno insieme.'),
      q('teoria', 'meiosi-fasi', 'Quali eventi sono esclusivi della meiosi? 1) sinapsi degli omologhi; 2) separazione dei cromatidi fratelli; 3) formazione di chiasmi; 4) riduzione del numero di cromosomi.', ['1, 3, 4', '1, 2, 3, 4', '2, 4', '1, 2', '2, 3'], 'I cromatidi si separano anche in mitosi.'),
      q('applicazione', 'meiosi-fasi', 'Una cellula umana al termine della meiosi I contiene:', ['23 cromosomi ciascuno con due cromatidi', '46 cromosomi con un cromatide', '23 cromosomi con un cromatide', '46 cromosomi con due cromatidi', '92 cromatidi'], 'Aploide ma replicata.'),
      b('teoria', 'variabilita', 'I punti in cui i cromatidi di omologhi restano uniti dopo il crossing-over si chiamano ____.', ['chiasmi', 'chiasma'], 'Visibili in diplotene.'),
      b('teoria', 'meiosi-fasi', 'La struttura proteica che tiene appaiati gli omologhi nella profase I è il complesso ____.', ['sinaptonemale'], 'Zigotene–pachitene.'),
      b('teoria', 'gametogenesi', 'Le piccole cellule prodotte dalle divisioni ineguali dell’oogenesi si chiamano globuli ____.', ['polari', 'polare'], 'Degenerano.'),
      b('applicazione', 'variabilita', 'Il numero di combinazioni di cromosomi nei gameti umani dovute all’assortimento indipendente è 2 elevato alla ____.', ['23', 'ventitré', 'ventitre'], '≈ 8,4 milioni.'),
    ],
    exercises: [
      x('intermedio', 'Combinazioni nei gameti', (r) => {
        const n = r.int(2, 8)
        return {
          text: `Un organismo ha 2n = ${2 * n}. Considerando solo l’assortimento indipendente (senza crossing-over), quante combinazioni cromosomiche diverse possono avere i suoi gameti?`,
          ask: ['Numero di combinazioni nei gameti', 'Numero di cromosomi nei gameti', 'Numero di bivalenti'],
          formula: ['2ⁿ con n = numero di coppie di omologhi', '2 × 2n', 'n²'],
          ans: { kind: 'num', v: 2 ** n, u: '', tol: 0.001 },
          steps: [`Coppie di omologhi: n = ${n}`, `2^${n} = ${2 ** n}`], hint: 'Ogni coppia si orienta in 2 modi.',
          errs: ([[2 ** (2 * n), 'Hai usato 2n invece di n coppie.'], [2 * n, 'Non è un prodotto lineare.']] as [number, string][]).filter(([v]) => v !== 2 ** n),
        }
      }),
      x('base', 'Cromosomi nelle fasi meiotiche', (r) => {
        const n2 = r.pick([46, 8, 12, 20])
        const k = r.pick([
          ['nella profase I', 'bivalenti', n2 / 2], ['in uno spermatocita secondario', 'cromosomi', n2 / 2], ['in uno spermatocita secondario', 'cromatidi', n2], ['in uno spermatozoo', 'cromosomi', n2 / 2], ['in uno spermatocita primario in metafase I', 'cromatidi', 2 * n2],
        ] as const)
        return {
          text: `Specie con 2n = ${n2}. Quanti ${k[1]} si trovano ${k[0]}?`,
          ask: [`Numero di ${k[1]}`, 'Numero di cellule prodotte', 'Numero di chiasmi'],
          formula: ['Meiosi I dimezza i cromosomi; i cromatidi si separano in meiosi II', 'Ogni divisione dimezza i cromatidi e i cromosomi', 'La meiosi non cambia il numero di cromosomi'],
          ans: { kind: 'num', v: k[2], u: '', tol: 0.001 },
          steps: [`2n = ${n2}, n = ${n2 / 2}`, `${k[0]}: ${k[2]} ${k[1]}`], hint: 'Bivalente = coppia di omologhi appaiati.',
          errs: ([[n2, 'Ricorda in quale divisione si dimezza il numero.'], [n2 / 4, 'La meiosi II non dimezza i cromosomi.']] as [number, string][]).filter(([v]) => v !== k[2]),
        }
      }),
      x('esame', 'Non disgiunzione', (r) => {
        const fase = r.pick(['I', 'II'] as const)
        const right = fase === 'I' ? '2 gameti n+1 e 2 gameti n−1' : '2 gameti normali, 1 n+1 e 1 n−1'
        return {
          text: `In una spermatogenesi avviene una non disgiunzione di un solo cromosoma in meiosi ${fase} (in una sola delle due cellule, se in meiosi II). Che gameti si ottengono?`,
          ask: ['Composizione dei 4 gameti', 'Sesso del nascituro', 'Numero di spermatogoni'],
          formula: [fase === 'I' ? 'In meiosi I gli omologhi migrano insieme: entrambe le cellule figlie sono anomale' : 'In meiosi II solo la cellula con l’errore produce gameti anomali', 'Una non disgiunzione produce sempre gameti triploidi', 'Non cambia nulla'],
          ans: { kind: 'mcq', opts: uniq([right, fase === 'I' ? '2 gameti normali, 1 n+1 e 1 n−1' : '2 gameti n+1 e 2 gameti n−1', '4 gameti normali', '4 gameti n+1', '1 gamete normale e 3 n−1']) },
          steps: [fase === 'I' ? 'Una cellula riceve entrambi gli omologhi, l’altra nessuno' : 'La prima divisione è normale; in una delle due cellule i cromatidi non si separano', right], hint: 'Segui le due divisioni separatamente.',
          errs: [],
        }
      }),
    ],
  }),

  T('b7-morte', 'Morte cellulare: apoptosi e necrosi', [
    'Necrosi e apoptosi a confronto', 'Le caspasi', 'Via intrinseca (mitocondriale) e famiglia Bcl-2', 'Via estrinseca: recettori di morte', 'Ruolo fisiologico e patologico dell’apoptosi',
  ], {
    prereq: ['b5-mitocondri'],
    lesson: [
      L('Necrosi vs apoptosi', `| | **Necrosi** | **Apoptosi** |
|---|---|---|
| Causa | danno acuto (ischemia, tossine, traumi) | programma attivo, fisiologico o da danno |
| Energia | passiva | **richiede ATP** |
| Cellula | **rigonfiamento**, rottura della membrana | **raggrinzimento**, membrana integra con **bolle** (blebbing) |
| Nucleo | dissoluzione | **condensazione** della cromatina (picnosi), **frammentazione** del DNA in multipli di ~180 bp (“scala”) |
| Esito | rilascio del contenuto → **infiammazione** | **corpi apoptotici** fagocitati → **nessuna infiammazione** |
| Cellule coinvolte | gruppi | singole |

La fagocitosi è segnalata dall’esposizione di **fosfatidilserina** sul foglietto esterno.`),
      L('Caspasi', `Proteasi a **cisteina** che tagliano dopo un **aspartato**. Sintetizzate come **procaspasi** inattive.
• **Iniziatrici** (**caspasi 8** nella via estrinseca, **caspasi 9** nella via intrinseca): attivate per avvicinamento in complessi.
• **Esecutrici** (**caspasi 3**, 6, 7): tagliano centinaia di bersagli — **lamine** (frammentazione del nucleo), proteine del citoscheletro, l’inibitore della **DNasi** (CAD) che frammenta il DNA.
La cascata è **amplificante** e irreversibile.`),
      L('Via intrinseca (mitocondriale)', `Attivata da **danno al DNA** (via **p53**), stress, carenza di fattori di crescita.

La **famiglia Bcl-2** controlla la **permeabilità della membrana mitocondriale esterna**:
• **anti-apoptotici**: **Bcl-2**, Bcl-xL;
• **pro-apoptotici effettori**: **Bax** e **Bak**, che oligomerizzano formando pori;
• **BH3-only** (sensori): **Bad**, Bid, PUMA, NOXA, che inibiscono Bcl-2 o attivano Bax/Bak.

Bax/Bak permeabilizzano la membrana esterna → rilascio del **citocromo c** nel citosol → si lega ad **Apaf-1** → forma l’**apoptosoma** (con dATP) → attiva la **caspasi 9** → caspasi 3. Viene rilasciato anche Smac/DIABLO che neutralizza gli inibitori **IAP**.

Bcl-2 iperespresso (traslocazione t(14;18) nel **linfoma follicolare**) impedisce l’apoptosi → tumore.`),
      L('Via estrinseca', `Ligandi di morte (**FasL**, **TNF**, TRAIL) prodotti ad esempio dai **linfociti T citotossici** e dalle cellule NK si legano ai **recettori di morte** (Fas/CD95, recettori del TNF) sulla cellula bersaglio → trimerizzazione → reclutamento dell’adattatore **FADD** tramite domini di morte → complesso **DISC** → attivazione della **procaspasi 8** → caspasi 3. La caspasi 8 può tagliare **Bid** in tBid, collegando la via estrinseca a quella mitocondriale (amplificazione).

I linfociti T citotossici usano anche **perforina** e **granzimi** (il granzima B attiva direttamente le caspasi).`),
      L('Ruolo dell’apoptosi', `**Fisiologico**: sviluppo embrionale (separazione delle dita, eliminazione di neuroni in eccesso), omeostasi dei tessuti (bilancio con la proliferazione), eliminazione dei **linfociti autoreattivi** (tolleranza) e delle cellule infettate o danneggiate, involuzione dell’endometrio e della mammella.

**Patologico**: **troppo poca** → **cancro** (mutazioni di p53, iperespressione di Bcl-2), autoimmunità; **troppa** → malattie **neurodegenerative** (Alzheimer, Parkinson), danno da **ischemia** (infarto, ictus), perdita di linfociti CD4 nell’AIDS.

Altre forme di morte regolata: **necroptosi** (RIPK1/RIPK3/MLKL), **piroptosi** (caspasi 1, infiammatoria), **ferroptosi** (perossidazione lipidica ferro-dipendente).`),
    ],
    concepts: [
      c('confronto', 'Apoptosi vs necrosi', 'must', 'Apoptosi: attiva, raggrinzimento, corpi apoptotici, nessuna infiammazione; necrosi: rigonfiamento, lisi, infiammazione.', 'Domanda frequente.', 'DNA a scala nell’apoptosi.', 'Fosfatidilserina esposta.', 'Dire che l’apoptosi causa infiammazione.'),
      c('intrinseca', 'Via intrinseca e Bcl-2', 'must', 'Bax/Bak → citocromo c → Apaf-1 → apoptosoma → caspasi 9 → caspasi 3.', 'Meccanismo centrale.', 'Bcl-2 anti-apoptotico; BH3-only sensori.', 'p53 induce PUMA, NOXA, Bax.', 'Dire che il citocromo c viene rilasciato nel nucleo o che Bcl-2 è pro-apoptotico.'),
      c('estrinseca', 'Via estrinseca', 'must', 'FasL/TNF → recettori di morte → FADD → caspasi 8.', 'Immunità citotossica.', 'Bid collega le due vie.', 'Perforina e granzimi.', 'Confondere caspasi 8 e 9.'),
      c('ruolo', 'Ruolo dell’apoptosi', 'useful', 'Sviluppo, omeostasi, tolleranza; difetti → cancro o degenerazione.', 'Collegamenti clinici.', 'Poca apoptosi → tumori; troppa → neurodegenerazione.', 'Necroptosi, piroptosi, ferroptosi.', 'Pensare che l’apoptosi sia sempre patologica.'),
    ],
    questions: [
      q('teoria', 'confronto', 'Quale caratteristica è tipica dell’apoptosi e non della necrosi?', ['formazione di corpi apoptotici fagocitati senza infiammazione', 'rigonfiamento cellulare e lisi', 'rilascio del contenuto cellulare', 'reazione infiammatoria intensa', 'assenza di consumo energetico'], 'Morte “pulita”.'),
      q('teoria', 'intrinseca', 'Nella via intrinseca, il citocromo c rilasciato dai mitocondri:', ['si lega ad Apaf-1 formando l’apoptosoma che attiva la caspasi 9', 'attiva direttamente la caspasi 8', 'entra nel nucleo e degrada il DNA', 'inibisce Bax', 'lega Fas'], 'Con dATP.'),
      q('teoria', 'intrinseca', 'Bcl-2 è una proteina:', ['anti-apoptotica che impedisce la permeabilizzazione mitocondriale', 'pro-apoptotica che forma pori', 'caspasi esecutrice', 'recettore di morte', 'fattore di trascrizione di p53'], 'Iperespressa nel linfoma follicolare.'),
      q('teoria', 'estrinseca', 'Il legame di FasL al recettore Fas attiva per prima:', ['la caspasi 8 tramite FADD', 'la caspasi 9 tramite Apaf-1', 'Bcl-2', 'il citocromo c', 'la PKA'], 'Via estrinseca.'),
      q('teoria', 'intrinseca', 'Le caspasi sono:', ['proteasi a cisteina che tagliano dopo residui di aspartato', 'chinasi', 'nucleasi lisosomiali', 'fosfatasi', 'proteine dei pori mitocondriali'], 'Procaspasi inattive.'),
      q('teoria', 'confronto', 'Un segnale “mangiami” sulle cellule apoptotiche è:', ['l’esposizione di fosfatidilserina sul foglietto esterno', 'la perdita di colesterolo', 'l’espressione di MHC I', 'l’aumento del glicocalice', 'la chiusura delle gap junctions'], 'Riconosciuto dai macrofagi.'),
      q('teoria', 'ruolo', 'Una ridotta apoptosi può favorire:', ['lo sviluppo di tumori', 'malattie neurodegenerative', 'necrosi ischemica', 'perdita delle dita durante lo sviluppo', 'atrofia muscolare'], 'Le cellule danneggiate sopravvivono.'),
      q('teoria', 'intrinseca', 'Quali proteine sono pro-apoptotiche? 1) Bax; 2) Bak; 3) Bcl-2; 4) PUMA.', ['1, 2, 4', '1, 2, 3, 4', '3', '1, 3', '3, 4'], 'Bcl-2 è anti-apoptotica.'),
      b('teoria', 'intrinseca', 'Il complesso formato da citocromo c e Apaf-1 si chiama ____.', ['apoptosoma'], 'Attiva la caspasi 9.'),
      b('teoria', 'intrinseca', 'La principale caspasi esecutrice è la caspasi ____.', ['3', 'tre'], 'Con 6 e 7.'),
      b('teoria', 'confronto', 'La morte cellulare accidentale con rigonfiamento, lisi e infiammazione si chiama ____.', ['necrosi'], 'Opposta all’apoptosi.'),
    ],
  }),
]
