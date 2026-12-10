import { L } from './dsl'
import type { LessonSec } from './types'

const R = String.raw

/** Teoria completa — Chimica generale (unità 1–2). */
export const LESSONS_CHIM1: Record<string, LessonSec[]> = {
  'c1-atomo': [
    L('Particelle subatomiche', R`| Particella | Carica | Massa | Posizione |
|---|---|---|---|
| protone | +1 ($+1{,}6\times10^{-19}$ C) | ≈ 1 u ($1{,}67\times10^{-27}$ kg) | nucleo |
| neutrone | 0 | ≈ 1 u | nucleo |
| elettrone | −1 | ≈ 1/1836 u | attorno al nucleo |

Il nucleo contiene quasi tutta la massa in un volume minuscolo (raggio ~$10^{-15}$ m contro ~$10^{-10}$ m dell’atomo).`),
    L('Numero atomico, di massa, isotopi', R`• **Z** (numero atomico) = numero di protoni → identifica l’elemento; nell’atomo neutro = numero di elettroni.
• **A** (numero di massa) = protoni + neutroni. Neutroni = A − Z.
• **Isotopi**: stesso Z, diverso numero di neutroni (¹H, ²H deuterio, ³H trizio; ¹²C, ¹³C, ¹⁴C). Hanno le **stesse proprietà chimiche**; differiscono per massa e stabilità nucleare.
• **Ioni**: atomi che hanno perso (cationi, +) o acquistato (anioni, −) elettroni; Z non cambia. Es. Na⁺ ha 11 protoni e 10 elettroni.
La **massa atomica** riportata in tavola è la media pesata delle masse degli isotopi naturali.`),
    L('Proprietà magnetiche del nucleo (RMN)', R`I nuclei con numero dispari di protoni e/o neutroni (es. **¹H**, ¹³C, ³¹P) hanno uno **spin** nucleare e si comportano come piccoli magneti. In un campo magnetico esterno si orientano in due stati di energia diversa; una radiazione a **radiofrequenza** di frequenza giusta provoca transizioni (risonanza). È la base della **risonanza magnetica nucleare** e della **RM** medica, che sfrutta gli ¹H dell’acqua e dei grassi. ¹²C e ¹⁶O (Z e N pari) non danno segnale.`),
    L('Numeri quantici e orbitali', R`Un **orbitale** è la regione in cui è massima la probabilità di trovare l’elettrone. Quattro numeri quantici:
• **n** (principale, 1, 2, 3…): livello di energia e dimensione;
• **l** (secondario, da 0 a n − 1): forma — l = 0 **s** (sferico), 1 **p** (a manubrio), 2 **d**, 3 **f**;
• **m** (magnetico, da −l a +l): orientamento → 1 orbitale s, 3 p, 5 d, 7 f per livello;
• **s** (spin): +½ o −½.
Il livello n contiene $n^2$ orbitali e al massimo $2n^2$ elettroni.`),
    L('Pauli, Hund e Aufbau', R`• **Principio di esclusione di Pauli**: due elettroni nello stesso atomo non possono avere tutti e quattro i numeri quantici uguali → **massimo 2 elettroni per orbitale**, con spin opposto.
• **Regola di Hund**: in orbitali della stessa energia (es. i tre 2p) gli elettroni si dispongono prima **uno per orbitale con spin parallelo**, poi si appaiano → l’azoto ha 3 elettroni spaiati.
• **Aufbau**: gli orbitali si riempiono in ordine di energia crescente: 1s 2s 2p 3s 3p **4s 3d** 4p 5s 4d 5p 6s 4f 5d…`),
    L('Configurazioni degli elementi biologici', R`| Elemento | Z | Configurazione | Elettroni di valenza |
|---|---|---|---|
| H | 1 | 1s¹ | 1 |
| C | 6 | 1s² 2s² 2p² | 4 |
| N | 7 | 1s² 2s² 2p³ | 5 |
| O | 8 | 1s² 2s² 2p⁴ | 6 |
| Na | 11 | [Ne] 3s¹ | 1 |
| P | 15 | [Ne] 3s² 3p³ | 5 |
| S | 16 | [Ne] 3s² 3p⁴ | 6 |
| Cl | 17 | [Ne] 3s² 3p⁵ | 7 |
| K | 19 | [Ar] 4s¹ | 1 |
| Ca | 20 | [Ar] 4s² | 2 |
| Fe | 26 | [Ar] 4s² 3d⁶ | — |

Fe²⁺: [Ar] 3d⁶ (si perdono prima gli elettroni 4s); Fe³⁺: [Ar] 3d⁵.`),
  ],

  'c1-periodica': [
    L('La tavola periodica', R`Elementi ordinati per **Z crescente**. **Periodi** (righe, 7) = numero del livello più esterno; **gruppi** (colonne, 18) = stessa configurazione esterna → proprietà chimiche simili.
Blocchi: **s** (gruppi 1–2), **p** (13–18), **d** (metalli di transizione), **f** (lantanidi e attinidi).
Gruppi principali: 1 metalli alcalini (ns¹), 2 alcalino-terrosi (ns²), 17 alogeni (ns² np⁵), 18 gas nobili (ns² np⁶, inerti).
Metalli a sinistra (cedono elettroni), non metalli in alto a destra, semimetalli lungo la diagonale (B, Si, Ge, As…).`),
    L('Andamenti periodici', R`| Proprietà | Lungo il periodo (→) | Lungo il gruppo (↓) |
|---|---|---|
| raggio atomico | **diminuisce** | **aumenta** |
| energia di ionizzazione | aumenta | diminuisce |
| affinità elettronica | aumenta (in valore assoluto) | diminuisce |
| elettronegatività | aumenta | diminuisce |
| carattere metallico | diminuisce | aumenta |

Spiegazione: lungo il periodo aumenta la carica nucleare efficace con elettroni nello stesso livello → atomi più piccoli che trattengono più fortemente gli elettroni; scendendo nel gruppo si aggiungono livelli più esterni e schermati.
I cationi sono **più piccoli** dell’atomo neutro, gli anioni più grandi. Ioni isoelettronici: più protoni → più piccolo.`),
    L('Le grandezze', R`• **Energia di ionizzazione**: energia per strappare un elettrone a un atomo gassoso; massima per i gas nobili (He il più alto), minima per i metalli alcalini. Le successive ionizzazioni costano di più; un grande salto indica che si sta togliendo un elettrone dal livello interno.
• **Affinità elettronica**: energia liberata quando un atomo gassoso acquista un elettrone; alta per gli alogeni.
• **Elettronegatività** (Pauling): tendenza di un atomo **legato** ad attrarre gli elettroni di legame. Massima per **F (4,0)**, poi O (3,5), N e Cl (3,0), C (2,5), H (2,1); minima per Cs/Fr.`),
    L('Regola dell’ottetto', R`Gli atomi tendono a raggiungere la configurazione di un gas nobile (**8 elettroni esterni**, 2 per H e He) cedendo, acquistando o condividendo elettroni. Eccezioni: H (2), Be e B (ottetto incompleto), elementi del 3° periodo e oltre (**ottetto espanso**: P in PCl₅, S in SF₆ e nell’acido solforico), molecole con numero dispari di elettroni (NO).`),
  ],

  'c1-mole': [
    L('Molecole e ioni', R`• **Molecola**: insieme di atomi legati covalentemente (H₂O, O₂, C₆H₁₂O₆).
• **Ione**: specie carica; **poliatomico** se formato da più atomi: NH₄⁺ ammonio, OH⁻ idrossido, CO₃²⁻ carbonato, HCO₃⁻ bicarbonato (idrogenocarbonato), SO₄²⁻ solfato, NO₃⁻ nitrato, PO₄³⁻ fosfato, H₂PO₄⁻ diidrogenofosfato, HPO₄²⁻ idrogenofosfato, CH₃COO⁻ acetato.
• Composti ionici (NaCl) non formano molecole: si parla di **unità formula**.`),
    L('Massa atomica e molecolare', R`**Unità di massa atomica**: 1 u (o Da) = 1/12 della massa di un atomo di ¹²C = $1{,}66\times10^{-24}$ g.
**Massa molecolare (MM)**: somma delle masse atomiche. Esempi: H₂O = 2·1 + 16 = **18**; CO₂ = 44; NaCl = 58,5; glucosio C₆H₁₂O₆ = **180**; H₂SO₄ = 98; NaOH = 40; CH₃COOH = 60; CH₃COO⁻ = 59.`),
    L('La mole', R`La **mole** è la quantità di sostanza che contiene $N_A = 6{,}022\times10^{23}$ particelle (**numero di Avogadro**). La **massa molare** (g/mol) è numericamente uguale alla massa molecolare.
$$n = \frac{m}{M}\qquad N = n\,N_A$$
Esempi: 36 g di acqua = 2 mol = $1{,}2\times10^{24}$ molecole = $3{,}6\times10^{24}$ atomi. 1 mol di gas ideale a 0 °C e 1 atm occupa 22,4 L.
**Principio di Avogadro**: volumi uguali di gas diversi, alla stessa T e p, contengono lo stesso numero di molecole.`),
    L('Composizione percentuale e formule', R`% in massa di un elemento = (massa dell’elemento nella formula / MM) × 100. Esempio: H nell’acqua = 2/18 ≈ 11,1%.
**Formula minima** (rapporto più semplice tra gli atomi, es. CH₂O per il glucosio) vs **formula molecolare** (C₆H₁₂O₆): la molecolare è un multiplo intero della minima.`),
  ],

  'c1-legami': [
    L('Legame covalente', R`Condivisione di una **coppia di elettroni** tra due atomi (di solito non metalli).
• **Omopolare (puro)**: atomi uguali o con Δχ ≈ 0 (H₂, Cl₂, C–C).
• **Polare (eteropolare)**: Δχ tra ~0,4 e ~1,9 → gli elettroni sono spostati verso l’atomo più elettronegativo, cariche parziali δ+ e δ− (O–H, C=O, N–H).
• Singolo, **doppio** (1σ + 1π), **triplo** (1σ + 2π). Più legami → legame **più corto e più forte**: C–C 154 pm, C=C 134 pm, C≡C 120 pm.`),
    L('Legame dativo, ionico, metallico', R`• **Dativo (di coordinazione)**: entrambi gli elettroni del legame provengono dallo stesso atomo (donatore con doppietto libero) verso un accettore con orbitale vuoto: NH₃ + H⁺ → **NH₄⁺**, H₂O + H⁺ → H₃O⁺, complessi dei metalli (Fe²⁺ nell’eme, legato a N della porfirina e dell’istidina).
• **Ionico**: trasferimento di elettroni, Δχ > ~1,9 (metallo + non metallo): attrazione elettrostatica tra ioni in un reticolo cristallino (NaCl). Composti solidi, alti punti di fusione, conducono fusi o in soluzione.
• **Metallico**: cationi immersi in un “mare” di elettroni delocalizzati → conducibilità, duttilità, lucentezza.`),
    L('Ibridazione', R`Orbitali atomici di un atomo si combinano in orbitali ibridi equivalenti:
| Ibridazione | Orbitali | Geometria | Angolo | Esempi |
|---|---|---|---|---|
| **sp³** | 4 | tetraedrica | 109,5° | CH₄, C degli alcani, (N in NH₃, O in H₂O) |
| **sp²** | 3 (+1 p) | trigonale planare | 120° | C=C degli alcheni, C=O, benzene, BF₃ |
| **sp** | 2 (+2 p) | lineare | 180° | C≡C, CO₂, HCN |

Il numero di regioni elettroniche attorno all’atomo (legami + doppietti liberi; un legame multiplo conta 1) determina l’ibridazione.`),
    L('Orbitali σ e π', R`• **σ**: sovrapposizione **frontale** lungo l’asse di legame; permette la **rotazione**; presente in ogni legame.
• **π**: sovrapposizione **laterale** di orbitali p paralleli, sopra e sotto l’asse; **impedisce la rotazione** (→ isomeria cis/trans); più debole del σ e più reattivo.`),
    L('Geometria (VSEPR) e polarità', R`Le coppie elettroniche si respingono e si dispongono il più lontano possibile; i **doppietti liberi** respingono di più e chiudono gli angoli:
• CH₄ tetraedrica 109,5°; **NH₃ piramidale** ~107°; **H₂O angolata** ~104,5°.
• CO₂ lineare; BF₃ trigonale planare.

Una molecola è **polare** se ha legami polari **e** una geometria non simmetrica (i dipoli non si annullano): H₂O, NH₃, HCl sono polari; **CO₂, CH₄, CCl₄, BF₃ sono apolari** pur avendo legami polari.
**Energia di legame**: energia necessaria per rompere il legame (sempre positiva); maggiore per legami più corti e multipli.`),
  ],

  'c1-interazioni': [
    L('Legame a idrogeno', R`Interazione tra un H legato a un atomo molto elettronegativo e piccolo (**F, O, N**) e un doppietto libero di un altro atomo F, O, N. Energia ~10–40 kJ/mol (circa 1/20 di un covalente), direzionale.
Conseguenze: punto di ebollizione anomalo dell’acqua (100 °C contro −60 °C di H₂S), ghiaccio meno denso dell’acqua (reticolo aperto), alta tensione superficiale e calore specifico, **appaiamento delle basi** (A=T 2 legami H, G≡C 3), **α-eliche e foglietti β**.`),
    L('Forze di van der Waals', R`Interazioni deboli tra molecole:
• **dipolo–dipolo**: tra molecole polari (HCl);
• **dipolo–dipolo indotto**;
• **forze di London (dispersione)**: dipoli istantanei, presenti in **tutte** le molecole, uniche per quelle apolari; crescono con la **massa e la superficie** della molecola (per questo il punto di ebollizione degli alcani cresce con la catena e le catene ramificate bollono a temperatura più bassa).
Interazione **ione–dipolo**: solvatazione degli ioni in acqua.`),
    L('Effetto idrofobico', R`Le molecole apolari in acqua tendono ad **aggregarsi** non perché si attraggano fortemente, ma perché così si riduce il numero di molecole d’acqua costrette a ordinarsi attorno a loro → aumento dell’**entropia** dell’acqua. È la forza principale nel **ripiegamento delle proteine**, nella formazione di **membrane e micelle**, nel legame enzima-substrato.`),
    L('Stato solido', R`| Solido | Particelle | Legami | Proprietà | Esempi |
|---|---|---|---|---|
| **ionico** | ioni | elettrostatici | duri, fragili, alto p.f., isolanti da solidi | NaCl, CaCO₃, idrossiapatite |
| **molecolare** | molecole | van der Waals, H | teneri, basso p.f. | ghiaccio, zucchero, I₂ |
| **covalente** (reticolare) | atomi | covalenti | durissimi, p.f. altissimi | diamante, quarzo SiO₂ |
| **metallico** | cationi + elettroni | metallico | conduttori, duttili | Fe, Cu |

Solidi **cristallini** (ordine a lungo raggio, punto di fusione netto) vs **amorfi** (vetro, fondono in un intervallo).`),
  ],

  'c1-nox': [
    L('Numero di ossidazione: regole', R`È la carica che un atomo avrebbe se tutti i legami fossero ionici (elettroni attribuiti all’atomo più elettronegativo).
1. Elementi allo stato elementare: **0** (O₂, Fe, H₂).
2. Ioni monoatomici: n.o. = carica (Na⁺ +1, Cl⁻ −1).
3. **O = −2** (eccetto perossidi −1, OF₂ +2).
4. **H = +1** con i non metalli; **−1 negli idruri** metallici (NaH).
5. **F = −1** sempre; metalli alcalini +1, alcalino-terrosi +2.
6. La somma dei n.o. è 0 in una molecola neutra, uguale alla carica in uno ione.

Esempi: S in H₂SO₄ = +6; N in HNO₃ = +5, in NH₄⁺ = −3; Mn in KMnO₄ = +7; Cr in Cr₂O₇²⁻ = +6; C in CH₄ = −4, in CO₂ = +4, in CH₃OH = −2, in HCHO = 0, in HCOOH = +2.`),
    L('Ossidi, idrossidi, perossidi', R`• **Ossidi basici**: metallo + O (Na₂O, CaO, MgO); con acqua danno **idrossidi** (basi): CaO + H₂O → Ca(OH)₂.
• **Ossidi acidi (anidridi)**: non metallo + O (CO₂, SO₃, P₄O₁₀, N₂O₅); con acqua danno **ossiacidi**: CO₂ + H₂O → H₂CO₃; SO₃ + H₂O → H₂SO₄.
• **Perossidi**: legame O–O, ossigeno −1 (H₂O₂, Na₂O₂).`),
    L('Acidi', R`• **Idracidi**: H + non metallo, senza ossigeno: HCl acido cloridrico, HF, HBr, H₂S acido solfidrico, HCN.
• **Ossiacidi**: H + non metallo + O. Desinenze: **-ico** (n.o. maggiore) e **-oso** (minore); per gli alogeni anche per-…-ico e ipo-…-oso:
HClO ipocloroso (+1), HClO₂ cloroso (+3), HClO₃ clorico (+5), HClO₄ perclorico (+7); H₂SO₃ solforoso, H₂SO₄ solforico; HNO₂ nitroso, HNO₃ nitrico; H₃PO₄ fosforico; H₂CO₃ carbonico.`),
    L('Basi e sali', R`**Idrossidi**: metallo + OH⁻ (NaOH, KOH, Ca(OH)₂, Mg(OH)₂, Al(OH)₃). NH₃ è una base senza OH.
**Sali**: da acido + base (neutralizzazione) → catione del metallo + anione dell’acido. Le desinenze dell’anione: -ico → **-ato** (solfato, nitrato, carbonato, fosfato), -oso → **-ito** (solfito, nitrito), -idrico → **-uro** (cloruro, solfuro).
Sali acidi: NaHCO₃ idrogenocarbonato (bicarbonato) di sodio, NaH₂PO₄ diidrogenofosfato.`),
    L('Composti di C, O, N, S, P di interesse biologico', R`CO₂ e HCO₃⁻ (trasporto della CO₂, tampone del sangue), CO (lega l’emoglobina 200 volte più dell’O₂), NH₃/NH₄⁺ (smaltimento nell’urea), NO (messaggero vasodilatatore), NO₂⁻/NO₃⁻, H₂S, SO₄²⁻, fosfati (H₂PO₄⁻/HPO₄²⁻ tampone intracellulare, ATP, DNA, idrossiapatite Ca₁₀(PO₄)₆(OH)₂ di ossa e denti), H₂O₂ (specie reattiva dell’ossigeno), O₂⁻ (superossido).`),
  ],

  'c1-gas-liquidi': [
    L('Leggi dei gas', R`Temperatura sempre in **kelvin**.
• **Boyle** (T e n costanti): $p_1V_1 = p_2V_2$ — iperbole.
• **Charles** (p costante): $V_1/T_1 = V_2/T_2$.
• **Gay-Lussac** (V costante): $p_1/T_1 = p_2/T_2$.
• **Avogadro**: $V \propto n$.
• **Equazione generale**: $pV = nRT$; combinata $\dfrac{p_1V_1}{T_1} = \dfrac{p_2V_2}{T_2}$.
Densità di un gas: $d = \dfrac{pM}{RT}$.`),
    L('Applicazione alla respirazione', R`**Inspirazione**: il diaframma si contrae e la gabbia toracica si espande → il **volume** polmonare aumenta → la **pressione** alveolare scende sotto quella atmosferica (Boyle) → l’aria entra. **Espirazione**: il volume diminuisce, la pressione sale, l’aria esce. Lo scambio dei gas avviene per **diffusione** secondo le pressioni parziali (O₂ alveolare ≈ 100 mmHg, sangue venoso 40 mmHg).`),
    L('Teoria cinetica e Maxwell-Boltzmann', R`Un gas ideale è formato da particelle puntiformi in moto caotico, che non interagiscono se non con urti elastici. La **pressione** nasce dagli urti sulle pareti; l’**energia cinetica media** è proporzionale alla temperatura assoluta ($\tfrac32k_BT$).
La **distribuzione di Maxwell-Boltzmann** descrive le velocità delle molecole: curva asimmetrica; aumentando T si **appiattisce e si sposta** verso velocità maggiori (più molecole con energia elevata: base dell’aumento della velocità di reazione). A parità di T le molecole più leggere sono più veloci ($v \propto 1/\sqrt M$).
I gas reali si discostano dall’ideale ad alta pressione e bassa temperatura.`),
    L('Pressione di vapore ed ebollizione', R`• **Evaporazione**: avviene a ogni temperatura, solo in superficie; le molecole più energetiche sfuggono → il liquido si **raffredda**.
• **Pressione di vapore**: pressione del vapore in equilibrio con il liquido in un recipiente chiuso; **aumenta con la temperatura**, non dipende dalla quantità di liquido; è più alta per i liquidi volatili (forze intermolecolari deboli).
• **Ebollizione**: quando la pressione di vapore eguaglia la pressione esterna, in tutto il liquido. In montagna (pressione minore) l’acqua bolle a meno di 100 °C; in pentola a pressione sopra 100 °C (autoclave a 121 °C).`),
    L('Diagrammi di fase', R`Mostrano lo stato fisico in funzione di p e T. **Punto triplo**: coesistono le tre fasi; **punto critico**: oltre il quale non si distingue liquido da gas.
• **Acqua**: la curva solido-liquido ha **pendenza negativa** → aumentando la pressione il ghiaccio fonde (il ghiaccio è meno denso del liquido). Punto triplo 0,01 °C e 0,006 atm.
• **CO₂**: pendenza positiva; il punto triplo è a **5,1 atm** → a 1 atm la CO₂ solida (ghiaccio secco) **sublima** a −78 °C senza fondere.`),
    L('Sudore e termoregolazione', R`L’evaporazione del sudore sottrae al corpo il calore latente di vaporizzazione (~2400 kJ per kg a 35–37 °C): è il principale meccanismo di dispersione del calore quando la temperatura ambiente supera quella cutanea. Con aria **umida** (pressione parziale dell’acqua alta) l’evaporazione è ridotta e la termoregolazione meno efficace.`),
  ],

  'c1-termo': [
    L('Funzioni di stato e primo principio', R`Le **funzioni di stato** (U, H, S, G) dipendono solo da stato iniziale e finale. Primo principio: $\Delta U = Q - W$. Nelle reazioni a pressione costante (condizioni biologiche) conviene l’**entalpia**: $H = U + pV$, $\Delta H = Q_p$.`),
    L('Entalpia', R`• **ΔH < 0**: reazione **esotermica** (libera calore: combustioni, neutralizzazioni, formazione di legami).
• **ΔH > 0**: **endotermica** (assorbe calore: fusione, evaporazione, rottura di legami).
**Legge di Hess**: il ΔH di una reazione è la somma dei ΔH delle tappe (funzione di stato). $\Delta H° = \sum\Delta H_f°(\text{prodotti}) - \sum\Delta H_f°(\text{reagenti})$; ΔH di formazione degli elementi = 0. Invertendo una reazione il ΔH cambia segno.`),
    L('Entropia', R`Misura il **disordine** / numero di microstati. Aumenta (ΔS > 0) quando: solido → liquido → gas; aumenta il numero di moli di gas; si scioglie un solido; si mescolano sostanze; aumenta la temperatura. Secondo principio: nell’universo (sistema + ambiente) l’entropia aumenta nei processi spontanei.`),
    L('Energia libera di Gibbs', R`$$\Delta G = \Delta H - T\Delta S$$
• **ΔG < 0**: processo **spontaneo** (esoergonico);
• **ΔG > 0**: non spontaneo (endoergonico), procede solo se accoppiato a uno esoergonico (es. idrolisi dell’ATP, ΔG°′ ≈ −30,5 kJ/mol);
• **ΔG = 0**: **equilibrio**.

| ΔH | ΔS | Spontaneità |
|---|---|---|
| − | + | sempre |
| + | − | mai |
| − | − | a bassa T |
| + | + | ad alta T |

ΔG non dice nulla sulla **velocità** (cinetica): il glucosio + O₂ è spontaneo ma lentissimo senza enzimi.`),
    L('ΔG ed equilibrio nei sistemi aperti', R`$$\Delta G = \Delta G° + RT\ln Q\qquad \Delta G° = -RT\ln K$$
K > 1 ↔ ΔG° < 0. Gli esseri viventi sono **sistemi aperti** che scambiano materia ed energia: non sono all’equilibrio (ΔG = 0 significherebbe morte), ma in uno **stato stazionario** mantenuto da un flusso continuo di energia. Molte reazioni metaboliche con ΔG° > 0 procedono perché i prodotti vengono continuamente rimossi (Q ≪ K) o perché sono accoppiate.`),
  ],

  'c2-soluzioni': [
    L('Miscele', R`• **Eterogenee**: componenti distinguibili. **Sospensioni** (particelle > 1 µm, sedimentano: sangue intero), **emulsioni** (liquido in liquido: latte).
• **Colloidi**: particelle 1–1000 nm, non sedimentano, diffondono la luce (**effetto Tyndall**): proteine plasmatiche, gel, nebbia. Un **aerosol** è un colloide di liquido o solido in gas (spray farmacologici).
• **Omogenee = soluzioni**: particelle < 1 nm, una sola fase; solvente (in maggior quantità) + soluto. Possono essere gassose (aria), liquide (plasma, acqua salata), solide (leghe, amalgama dentale).`),
    L('L’acqua come solvente', R`Molecola **polare** e angolata, forma legami a idrogeno, alta costante dielettrica (~80). Scioglie bene:
• **composti ionici**: gli ioni vengono circondati da molecole d’acqua (**idratazione**, interazioni ione-dipolo; l’O verso i cationi, gli H verso gli anioni);
• **molecole polari** capaci di legami H (zuccheri, alcoli piccoli, urea).
Non scioglie le sostanze apolari (lipidi, idrocarburi): “**il simile scioglie il simile**”. Le molecole anfipatiche formano micelle.`),
    L('Elettroliti', R`Sostanze che in acqua liberano **ioni** e rendono la soluzione conduttrice:
• **forti**: completamente dissociati (NaCl, KCl, HCl, NaOH, la maggior parte dei sali);
• **deboli**: parzialmente (acido acetico, NH₃, acido carbonico);
• **non elettroliti**: glucosio, urea, etanolo.
Fluidi biologici: extracellulare ricco di **Na⁺, Cl⁻, HCO₃⁻**; intracellulare ricco di **K⁺, fosfati, proteine anioniche**, Mg²⁺.`),
    L('Solubilità', R`Massima quantità di soluto che si scioglie in una data quantità di solvente a T fissata (soluzione **satura**). Per la maggior parte dei solidi **aumenta con T**; per i **gas diminuisce** con T (i pesci soffrono nelle acque calde) e aumenta con la pressione.`),
    L('Legge di Henry', R`La concentrazione di un gas disciolto è proporzionale alla sua **pressione parziale**:
$$C = k_H\,p_{gas}$$
Applicazioni: **embolia gassosa** dei sub (in profondità molto N₂ si scioglie nel sangue; risalendo velocemente si formano bolle), bevande gassate, camera iperbarica (ossigenoterapia). La CO₂ è molto più solubile dell’O₂ nel plasma.`),
    L('Legge di Dalton', R`In una miscela di gas la pressione totale è la somma delle **pressioni parziali**, e ognuna è proporzionale alla frazione molare:
$$p_{tot} = \sum p_i,\qquad p_i = \chi_i\,p_{tot}$$
Aria secca: N₂ 78%, O₂ **21%**, Ar ~0,9%, CO₂ 0,04%. A livello del mare $p_{O_2} \approx 0{,}21 \times 760 \approx 160$ mmHg; in alta quota la percentuale resta 21% ma la pressione totale cala → meno O₂ disponibile. Negli alveoli il vapore acqueo (47 mmHg) riduce le altre pressioni parziali.`),
  ],

  'c2-concentrazioni': [
    L('Percentuali', R`• **% p/p** (massa/massa): g di soluto in 100 g di **soluzione**.
• **% p/V** (massa/volume): g di soluto in 100 mL di soluzione → la **fisiologica è 0,9% p/V** = 9 g/L di NaCl; glucosata 5% = 50 g/L.
• **% V/V**: mL di soluto in 100 mL (gradazione alcolica).
Altre: mg/dL (glicemia ~90 mg/dL), ppm.`),
    L('Molarità, molalità, frazione molare', R`• **Molarità**: $M = \dfrac{n_{soluto}}{V_{soluzione}\,(\mathrm L)}$ (mol/L). Dipende dalla temperatura (il volume cambia).
• **Molalità**: $m = \dfrac{n_{soluto}}{\mathrm{kg\ di\ solvente}}$ (mol/kg); non dipende da T; usata nelle proprietà colligative.
• **Frazione molare**: $\chi_i = n_i/n_{tot}$, adimensionale, $\sum\chi_i = 1$.
Conversione da % p/V a M: $M = \dfrac{(\%\cdot10)}{MM}$. Es. fisiologica: 9 g/L ÷ 58,5 = **0,154 M**.`),
    L('Diluizioni', R`Aggiungendo solvente le moli di soluto restano uguali:
$$M_1V_1 = M_2V_2$$
Es. per preparare 500 mL di HCl 0,1 M da HCl 1 M servono 50 mL di soluzione madre + 450 mL di acqua. Mescolando due soluzioni dello stesso soluto: $M_f = \dfrac{M_1V_1 + M_2V_2}{V_1 + V_2}$.`),
    L('Soluzioni non ideali e attività', R`Nelle soluzioni concentrate o di elettroliti le interazioni tra ioni riducono la “concentrazione efficace”: si usa l’**attività** $a = \gamma\,c$, con $\gamma \le 1$ (coefficiente di attività). Per soluzioni diluite $\gamma \approx 1$.`),
    L('Equivalenti', R`In medicina gli elettroliti si esprimono in **milliequivalenti per litro** (mEq/L): $\mathrm{Eq} = \mathrm{mol} \times |\text{carica}|$.
Es. 1 mmol di Ca²⁺ = 2 mEq; 1 mmol di Na⁺ = 1 mEq. Plasma: Na⁺ ≈ 140 mEq/L, K⁺ ≈ 4,5, Ca²⁺ ≈ 5 mEq/L (2,5 mM), Cl⁻ ≈ 103, HCO₃⁻ ≈ 24. Il totale dei cationi è uguale al totale degli anioni (elettroneutralità).
Per acidi e basi: equivalenti = moli × numero di H⁺ o OH⁻ scambiabili (1 mol di H₂SO₄ = 2 Eq); **normalità** N = Eq/L.`),
  ],

  'c2-colligative': [
    L('Definizione', R`Le **proprietà colligative** dipendono solo dal **numero di particelle** di soluto disciolte, non dalla loro natura: abbassamento della pressione di vapore, innalzamento ebullioscopico, abbassamento crioscopico, pressione osmotica. Le particelle di soluto “diluiscono” il solvente e ne riducono la tendenza a passare in fase vapore o solida.`),
    L('Legge di Raoult', R`$$p = \chi_{solvente}\,p°$$
La pressione di vapore della soluzione è minore di quella del solvente puro; l’abbassamento relativo è uguale alla frazione molare del soluto: $\Delta p/p° = \chi_{soluto}$. Le soluzioni reali deviano se le interazioni solvente-soluto sono più forti (deviazione negativa) o più deboli (positiva) di quelle solvente-solvente.`),
    L('Ebullioscopia e crioscopia', R`$$\Delta T_{eb} = K_{eb}\,m\,i\qquad \Delta T_{cr} = K_{cr}\,m\,i$$
Acqua: $K_{eb} = 0{,}52$ °C·kg/mol, $K_{cr} = 1{,}86$ °C·kg/mol. La soluzione bolle a temperatura **più alta** e congela a temperatura **più bassa** del solvente puro (sale sulle strade, antigelo). Il plasma congela a circa −0,56 °C.`),
    L('Fattore di van’t Hoff', R`$i$ = numero di particelle prodotte da ogni unità di soluto:
• non elettroliti (glucosio, urea): **i = 1**;
• NaCl: **2**; CaCl₂: **3**; Na₂SO₄: 3; AlCl₃: 4;
• elettroliti deboli: $i = 1 + \alpha(\nu - 1)$, con α grado di dissociazione.
A parità di molalità, una soluzione di CaCl₂ ha effetti colligativi tripli rispetto al glucosio.`),
  ],

  'c2-osmosi': [
    L('Diffusione e osmosi', R`**Diffusione**: movimento netto di particelle da dove sono più concentrate a dove lo sono meno (aumento di entropia), fino a distribuzione uniforme.
**Osmosi**: passaggio di **solvente** (acqua) attraverso una membrana **semipermeabile** (permeabile all’acqua, non al soluto) dalla soluzione **meno concentrata** a quella **più concentrata** in particelle.`),
    L('Pressione osmotica', R`È la pressione che bisognerebbe applicare alla soluzione più concentrata per impedire l’osmosi:
$$\pi = i\,M\,R\,T$$
(R = 0,0821 L·atm/(mol·K)). È grande: una soluzione 1 M di glucosio a 25 °C ha π ≈ 24,5 atm. La parte della pressione osmotica dovuta alle proteine plasmatiche si chiama **pressione oncotica** (~25 mmHg) e trattiene l’acqua nei capillari.`),
    L('Osmolarità e osmolalità', R`**Osmolarità** = numero di osmoli per litro di soluzione: $\mathrm{Osm} = i \times M$ (somma su tutti i soluti). **Osmolalità**: per kg di solvente.
Plasma e liquidi corporei: circa **290–300 mOsm/L**. Esempi: NaCl 0,15 M → 0,30 Osm/L; glucosio 0,3 M → 0,3 Osm/L; CaCl₂ 0,1 M → 0,3 Osm/L.
Confronto tra soluzioni: **iso-osmotiche** (stessa osmolarità), **iper-** e **ipo-osmotiche**.`),
    L('Tonicità', R`La **tonicità** descrive l’effetto della soluzione sul volume della **cellula**; dipende solo dai soluti che **non attraversano** la membrana (non penetranti). L’urea, che attraversa le membrane, è iso-osmotica a 300 mOsm ma **ipotonica** di fatto.
• **Isotonica**: nessun movimento netto di acqua (NaCl 0,9%, glucosio 5%).
• **Ipertonica**: l’acqua esce, la cellula **raggrinzisce** (crenazione dei globuli rossi; plasmolisi nei vegetali).
• **Ipotonica**: l’acqua entra, la cellula si gonfia fino a **emolisi**.`),
    L('Compartimenti e applicazioni cliniche', R`Acqua corporea ≈ 60% del peso: **2/3 intracellulare**, 1/3 extracellulare (interstiziale ~3/4 + plasma ~1/4). I due compartimenti hanno la stessa osmolarità ma composizione diversa (Na⁺ fuori, K⁺ dentro).
• **Soluzione fisiologica** (NaCl 0,9%) e **glucosata 5%** sono isotoniche (la glucosata, metabolizzato il glucosio, si comporta come acqua libera).
• **Edema**: accumulo di liquido nell’interstizio, per aumento della pressione idrostatica capillare o calo della pressione oncotica (es. **ipoalbuminemia** da malnutrizione, cirrosi, sindrome nefrosica).
• Iniettare acqua pura endovena provocherebbe emolisi.`),
  ],
}
