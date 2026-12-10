import { L } from './dsl'
import type { LessonSec } from './types'

const R = String.raw

/** Teoria completa — reazioni, equilibri, acidi e basi, redox (unità 3–4). */
export const LESSONS_CHIM2: Record<string, LessonSec[]> = {
  'c3-reazioni': [
    L('Reazione chimica e leggi di conservazione', R`Una **reazione chimica** trasforma reagenti in prodotti rompendo e formando legami; i nuclei non cambiano. Si conservano:
• la **massa** (Lavoisier): stessi atomi a sinistra e a destra;
• la **carica** totale;
• l’**energia** (scambiata con l’ambiente come calore/lavoro).
Tipi: sintesi, decomposizione, scambio semplice e doppio, combustione, acido-base, redox, precipitazione.`),
    L('Bilanciamento', R`Si modificano solo i **coefficienti stechiometrici**, mai gli indici delle formule. Metodo: bilancia prima gli atomi che compaiono in una sola sostanza per lato, poi H e per ultimo O; controlla le cariche.
Esempi: $\mathrm{CH_4 + 2O_2 \to CO_2 + 2H_2O}$; combustione del glucosio $\mathrm{C_6H_{12}O_6 + 6O_2 \to 6CO_2 + 6H_2O}$; $\mathrm{2H_2 + O_2 \to 2H_2O}$; $\mathrm{N_2 + 3H_2 \to 2NH_3}$.
I coefficienti indicano i rapporti in **moli** (e in volumi per i gas), **non** in grammi.`),
    L('Stechiometria', R`Procedura: grammi → moli ($n = m/M$) → rapporto stechiometrico → moli del prodotto → grammi.
Esempio: quanti g di H₂O da 4 g di H₂ (con O₂ in eccesso)? 4/2 = 2 mol H₂ → 2 mol H₂O → 36 g.`),
    L('Reagente limitante', R`È il reagente che **si esaurisce per primo** e determina la quantità di prodotto; gli altri restano in **eccesso**. Si trova dividendo le moli di ciascun reagente per il proprio coefficiente: il valore più piccolo indica il limitante.
Esempio: 3 mol di H₂ e 2 mol di O₂ ($\mathrm{2H_2 + O_2}$): H₂ 3/2 = 1,5; O₂ 2/1 = 2 → limitante **H₂**; si formano 3 mol di H₂O e avanzano 0,5 mol di O₂.
**Resa percentuale** = (resa reale / resa teorica) × 100.`),
  ],

  'c3-cinetica': [
    L('Velocità di reazione', R`Variazione di concentrazione nel tempo: per $aA \to bB$, $v = -\dfrac{1}{a}\dfrac{\Delta[A]}{\Delta t} = \dfrac{1}{b}\dfrac{\Delta[B]}{\Delta t}$ (mol/(L·s)). Diminuisce man mano che i reagenti si consumano.`),
    L('Legge cinetica e ordine', R`$$v = k[A]^m[B]^n$$
• $k$ costante cinetica (dipende da T e dal catalizzatore, non dalle concentrazioni);
• gli esponenti m, n (**ordini**) si determinano **sperimentalmente**: non coincidono necessariamente con i coefficienti; l’ordine totale è m + n.
• Ordine 0: v costante; ordine 1: v ∝ [A] (decadimento radioattivo, molti farmaci: emivita costante $t_{1/2} = 0{,}693/k$); ordine 2: raddoppiando [A] la velocità quadruplica.
**Molecolarità**: numero di molecole che collidono in un **singolo stadio elementare** (uni-, bi-, raramente tri-molecolare); per gli stadi elementari ordine = molecolarità.`),
    L('Meccanismi a più stadi', R`Molte reazioni avvengono in più **stadi elementari** con **intermedi** (formati e consumati, non compaiono nell’equazione globale). Lo stadio più lento è lo **stadio determinante** la velocità: la legge cinetica globale dipende da esso.`),
    L('Teoria degli urti e stato di transizione', R`Una reazione avviene solo se le molecole si urtano con **energia ≥ energia di attivazione (Eₐ)** e con **orientamento** corretto (urti efficaci). Nel punto più alto del profilo energetico si forma lo **stato di transizione** (complesso attivato), instabile, con legami parzialmente rotti e formati. Eₐ è la barriera; **ΔH** è la differenza tra prodotti e reagenti (indipendente da Eₐ).`),
    L('Equazione di Arrhenius', R`$$k = A\,e^{-E_a/RT}$$
• A fattore di frequenza (urti e orientamento).
• **Aumentando T, k aumenta** esponenzialmente (più molecole superano Eₐ, vedi Maxwell-Boltzmann): regola pratica, +10 °C ≈ velocità ×2.
• Più Eₐ è **alta**, più k è **piccola** e più la velocità è sensibile alla temperatura.
Forma linearizzata: $\ln k = \ln A - \dfrac{E_a}{R}\cdot\dfrac1T$ (retta con pendenza $-E_a/R$).`),
    L('Fattori e catalizzatori', R`La velocità aumenta con: **concentrazione** (o pressione) dei reagenti, **temperatura**, **superficie di contatto** (solidi polverizzati), **catalizzatori**.
Un **catalizzatore**:
• **abbassa Eₐ** offrendo un percorso alternativo;
• accelera **allo stesso modo** la reazione diretta e quella inversa → **non sposta l’equilibrio** e **non cambia K, ΔH, ΔG**;
• non si consuma.
Gli **enzimi** sono catalizzatori biologici (proteine; alcuni RNA): altamente **specifici**, lavorano in condizioni blande, legano il substrato nel **sito attivo** (adattamento indotto), sono saturabili (cinetica di Michaelis-Menten: $v = V_{max}[S]/(K_M + [S])$) e regolabili (inibitori, allosteria). Hanno un **pH e una temperatura ottimali**; oltre si denaturano.`),
  ],

  'c3-equilibrio': [
    L('Reazioni reversibili ed equilibrio dinamico', R`Nelle reazioni **reversibili** i prodotti possono ritrasformarsi nei reagenti. All’**equilibrio** la velocità della reazione diretta è **uguale** a quella inversa: le concentrazioni restano costanti, ma le reazioni continuano (equilibrio **dinamico**). Si può raggiungere partendo dai reagenti o dai prodotti.
Reazioni **irreversibili**: K enorme (combustioni) o un prodotto lascia il sistema (gas, precipitato).`),
    L('Legge di azione di massa', R`Per $aA + bB \rightleftharpoons cC + dD$:
$$K_c = \frac{[C]^c[D]^d}{[A]^a[B]^b}$$
• Usa le concentrazioni **all’equilibrio**; i **solidi puri e i liquidi puri** (e l’acqua come solvente) **non compaiono**.
• K dipende **solo dalla temperatura**.
• K ≫ 1: equilibrio spostato verso i prodotti; K ≪ 1: verso i reagenti.
• Reazione inversa: K′ = 1/K; reazione moltiplicata per n: Kⁿ; reazioni sommate: K moltiplicate (**equilibri multipli**).
Per i gas: $K_p = K_c(RT)^{\Delta n}$.`),
    L('Quoziente di reazione', R`Q ha la stessa espressione di K ma con le concentrazioni **in un istante qualsiasi**:
• Q < K → la reazione procede verso i **prodotti**;
• Q > K → verso i **reagenti**;
• Q = K → equilibrio.
Collegamento termodinamico: $\Delta G = \Delta G° + RT\ln Q = RT\ln(Q/K)$; all’equilibrio ΔG = 0 e $\Delta G° = -RT\ln K$.`),
    L('Principio di Le Chatelier', R`Un sistema all’equilibrio perturbato reagisce in modo da **opporsi** alla perturbazione:
• **aggiungo un reagente** (o tolgo un prodotto) → si sposta verso i **prodotti**; K non cambia;
• **aumento la pressione** (riduco il volume) → verso il lato con **meno moli di gas**; se Δn(gas) = 0 nessun effetto;
• **temperatura**: è l’unica perturbazione che **cambia K**. Per una reazione **esotermica** un aumento di T sposta verso i reagenti (K diminuisce); per una **endotermica** verso i prodotti (K aumenta).
• **catalizzatore**: nessuno spostamento, solo equilibrio raggiunto prima.
Esempio biologico: emoglobina–O₂ (nei polmoni alta pO₂ → ossiemoglobina; nei tessuti si libera O₂); CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻.`),
    L('Equilibrio e stato stazionario', R`L’**equilibrio** è uno stato di sistema chiuso in cui ΔG = 0 e non si può ricavare lavoro. Lo **stato stazionario** è tipico dei sistemi **aperti** (cellule): le concentrazioni sono costanti perché ingresso e uscita si bilanciano, con un flusso continuo e ΔG < 0. Le vie metaboliche sono in stato stazionario lontano dall’equilibrio.`),
  ],

  'c3-kps': [
    L('Equilibrio di solubilità', R`Un sale poco solubile in contatto con la sua soluzione satura dà un equilibrio **eterogeneo**: $\mathrm{AgCl(s) \rightleftharpoons Ag^+ + Cl^-}$. Il solido non compare nella costante:
$$K_{ps} = [\mathrm{Ag^+}][\mathrm{Cl^-}]$$
Per $\mathrm{A_xB_y}$: $K_{ps} = [A]^x[B]^y$. Esempi: CaF₂ → $K_{ps} = [Ca^{2+}][F^-]^2$; Ca₃(PO₄)₂ → $[Ca^{2+}]^3[PO_4^{3-}]^2$.`),
    L('Solubilità molare', R`Se s è la solubilità (mol/L):
• sale 1:1 (AgCl, BaSO₄, CaC₂O₄): $K_{ps} = s^2$, $s = \sqrt{K_{ps}}$;
• sale 1:2 o 2:1 (CaF₂, Ag₂CrO₄): $K_{ps} = s(2s)^2 = 4s^3$;
• Ca₃(PO₄)₂: $K_{ps} = (3s)^3(2s)^2 = 108s^5$.
Si possono confrontare direttamente le Kps solo tra sali con la stessa stechiometria.`),
    L('Precipitazione', R`Si calcola il prodotto ionico **Q** con le concentrazioni effettive:
• Q < Kps: soluzione insatura, non precipita;
• Q = Kps: satura;
• Q > Kps: **precipita** finché Q = Kps.`),
    L('Ione comune e pH', R`L’aggiunta di uno ione già presente nell’equilibrio (es. NaCl a una soluzione di AgCl) **riduce la solubilità** del sale (Le Chatelier). Se l’anione è la base coniugata di un acido debole (carbonati, fosfati, ossalati, urati), la solubilità **aumenta abbassando il pH** (gli H⁺ consumano l’anione).`),
    L('Calcoli renali e urati', R`I **calcoli** si formano quando nelle urine il prodotto ionico supera Kps: ossalato di calcio (il più comune), fosfato di calcio (favorito da urine alcaline), **acido urico/urati** (favoriti da urine **acide**: l’acido urico indissociato è poco solubile). La **gotta** deriva dalla precipitazione di **urato monosodico** nelle articolazioni (iperuricemia, temperature più basse delle estremità). Prevenzione: bere molto (diluire), alcalinizzare le urine per i calcoli urici.`),
  ],

  'c4-ph': [
    L('Le tre teorie', R`• **Arrhenius**: acido = libera **H⁺** in acqua; base = libera **OH⁻**. Limitata alle soluzioni acquose e alle basi con OH.
• **Brønsted-Lowry**: acido = **donatore di protoni**; base = **accettore di protoni**. Ogni acido ha la sua **base coniugata** (differiscono per un H⁺): HCl/Cl⁻, NH₄⁺/NH₃, H₂O/OH⁻, H₃O⁺/H₂O, H₂CO₃/HCO₃⁻. Più forte l’acido, più debole la sua base coniugata. Sostanze **anfotere** (anfiprotiche): acqua, HCO₃⁻, H₂PO₄⁻, amminoacidi.
• **Lewis**: acido = **accettore di una coppia di elettroni** (BF₃, AlCl₃, H⁺, ioni metallici come Fe³⁺, Zn²⁺); base = **donatore di doppietto** (NH₃, H₂O, OH⁻). È la più generale.`),
    L('Autoprotolisi dell’acqua', R`$$\mathrm{2H_2O \rightleftharpoons H_3O^+ + OH^-}\qquad K_w = [\mathrm{H_3O^+}][\mathrm{OH^-}] = 1{,}0\times10^{-14}\ (25\,°\mathrm C)$$
In acqua pura $[\mathrm{H^+}] = [\mathrm{OH^-}] = 10^{-7}$ M. Kw **aumenta con la temperatura** (reazione endotermica): a 37 °C la neutralità è a pH ≈ 6,8.`),
    L('pH e pOH', R`$$\mathrm{pH} = -\log[\mathrm{H^+}]\qquad \mathrm{pOH} = -\log[\mathrm{OH^-}]\qquad \mathrm{pH + pOH = 14}$$
pH < 7 acido, = 7 neutro, > 7 basico (a 25 °C). Ogni unità di pH = **fattore 10** in [H⁺] (pH 3 è 100 volte più acido di pH 5).
Valori biologici: succo gastrico 1–2, urine 5–7, **sangue 7,35–7,45**, citosol ~7,2, lisosomi ~5, succo pancreatico ~8.
Calcolo rapido: $[\mathrm{H^+}] = 1\times10^{-n}$ → pH = n; $2\times10^{-3}$ → pH ≈ 2,7 (log 2 = 0,30; log 3 = 0,48; log 5 = 0,70).`),
    L('Acidi e basi forti', R`Completamente dissociati: **HCl, HBr, HI, HNO₃, H₂SO₄** (prima dissociazione), HClO₄; **NaOH, KOH**, Ca(OH)₂, Ba(OH)₂.
• acido forte $C$ M: pH = −log C (HCl 0,01 M → pH 2);
• base forte: pOH = −log C, pH = 14 − pOH (NaOH 0,001 M → pH 11);
• Ca(OH)₂ 0,005 M → [OH⁻] = 0,01 → pH 12.
Per soluzioni molto diluite (< 10⁻⁶ M) conta anche l’acqua: HCl 10⁻⁸ M ha pH ≈ 6,98, non 8!
**Neutralizzazione**: acido forte + base forte → sale + acqua, pH 7 al punto equivalente. Mescolando, si calcolano le moli in eccesso.`),
    L('Indicatori', R`Acidi deboli il cui colore cambia con la forma (HIn / In⁻); il viraggio avviene intorno a **pH = pKa dell’indicatore** (±1). Fenolftaleina: incolore → fucsia a pH 8,2–10 (titolazioni acido debole/base forte); metilarancio vira a pH 3,1–4,4; tornasole; indicatore universale.`),
  ],

  'c4-deboli': [
    L('Ka, Kb, pKa', R`Acido debole: $\mathrm{HA + H_2O \rightleftharpoons H_3O^+ + A^-}$, $K_a = \dfrac{[\mathrm{H^+}][\mathrm{A^-}]}{[\mathrm{HA}]}$; $\mathrm{p}K_a = -\log K_a$.
**Più Ka è grande (pKa piccolo), più l’acido è forte.** Esempi: acido acetico pKa 4,76; acido lattico 3,9; H₂CO₃ 6,1 (apparente); NH₄⁺ 9,25.
Per una coppia coniugata: $K_a\cdot K_b = K_w$ e $\mathrm{p}K_a + \mathrm{p}K_b = 14$.`),
    L('pH di acidi e basi deboli', R`Se la dissociazione è piccola (C/Ka > 100):
$$[\mathrm{H^+}] = \sqrt{K_a C}\qquad \mathrm{pH} = \tfrac12(\mathrm pK_a - \log C)$$
Base debole: $[\mathrm{OH^-}] = \sqrt{K_bC}$.
Esempio: acido acetico 0,1 M (Ka = 1,8×10⁻⁵): [H⁺] ≈ 1,3×10⁻³ → pH ≈ 2,9.
Grado di dissociazione: $\alpha = \sqrt{K_a/C}$, aumenta con la **diluizione** (legge di Ostwald).`),
    L('Acidi poliprotici', R`Cedono più protoni in tappe successive, con $K_{a1} > K_{a2} > K_{a3}$ (è più difficile togliere H⁺ da uno ione già negativo):
• **H₃PO₄** (3 costanti): pKa 2,1 – 7,2 – 12,4 → H₃PO₄ / H₂PO₄⁻ / HPO₄²⁻ / PO₄³⁻;
• **H₂CO₃** (2 costanti): pKa 6,4 e 10,3 (6,1 come pKa apparente CO₂/HCO₃⁻ nel plasma);
• H₂SO₄: prima dissociazione forte, seconda pKa ≈ 2.
Il pH è determinato quasi solo dalla prima dissociazione.`),
    L('Idrolisi dei sali', R`Il comportamento di un sale dipende dagli ioni:
• acido forte + base forte (NaCl, KNO₃) → **neutro**;
• acido debole + base forte (CH₃COONa, NaHCO₃, Na₂CO₃, NaF) → **basico** (l’anione è una base debole: $\mathrm{A^- + H_2O \rightleftharpoons HA + OH^-}$);
• acido forte + base debole (NH₄Cl) → **acido**;
• acido debole + base debole (CH₃COONH₄) → dipende da Ka e Kb.
Al punto equivalente di una titolazione acido debole/base forte il pH è > 7.`),
    L('Solubilità e pH nei sistemi biologici', R`Sali di acidi deboli sono **più solubili a pH acido**:
• **ossalato di calcio**: poco influenzato nell’intervallo urinario (pKa ossalico bassi);
• **fosfato di calcio**: precipita più facilmente in urine **alcaline**;
• **urato di sodio** / acido urico (pKa ≈ 5,4): a pH acido prevale l’acido urico, poco solubile → calcoli urici in urine acide; a pH 7,4 prevale l’urato.`),
  ],

  'c4-tamponi': [
    L('Che cos’è un tampone', R`Soluzione che **resiste alle variazioni di pH** per aggiunta di piccole quantità di acido o base. È formata da un **acido debole e la sua base coniugata** (o base debole + acido coniugato) in concentrazioni paragonabili: CH₃COOH/CH₃COO⁻, NH₄⁺/NH₃, H₂CO₃/HCO₃⁻, H₂PO₄⁻/HPO₄²⁻.
Aggiungendo H⁺ reagisce la base ($\mathrm{A^- + H^+ \to HA}$); aggiungendo OH⁻ reagisce l’acido ($\mathrm{HA + OH^- \to A^- + H_2O}$). Si prepara anche neutralizzando parzialmente un acido debole con una base forte.
Un acido forte con il suo sale (HCl/NaCl) **non** è un tampone.`),
    L('Henderson-Hasselbalch', R`$$\mathrm{pH} = \mathrm pK_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}$$
• se [A⁻] = [HA] → **pH = pKa**;
• rapporto 10:1 → pH = pKa + 1; 1:10 → pKa − 1.
La diluizione (entro limiti) non cambia il pH perché il rapporto resta uguale.`),
    L('Efficienza (potere tampone)', R`Un tampone è più efficace quando:
• **pH ≈ pKa** (intervallo utile pKa ± 1);
• le concentrazioni assolute dei componenti sono **elevate** (capacità tampone).
Per questo il fosfato (pKa 7,2) è ottimo a livello intracellulare, mentre il bicarbonato (pKa 6,1) funziona bene nel sangue solo perché è un **sistema aperto**.`),
    L('Tamponi del sangue', R`pH del sangue arterioso **7,35–7,45** (7,4).
• **CO₂/bicarbonato** (il principale extracellulare): $\mathrm{CO_2 + H_2O \rightleftharpoons H_2CO_3 \rightleftharpoons H^+ + HCO_3^-}$ (anidrasi carbonica).
$$\mathrm{pH} = 6{,}1 + \log\frac{[\mathrm{HCO_3^-}]}{0{,}03\cdot p_{CO_2}}$$
Normale: HCO₃⁻ 24 mM, pCO₂ 40 mmHg (0,03 × 40 = 1,2 mM) → rapporto **20:1** → pH 7,4. È efficace perché è **aperto**: i **polmoni** regolano la CO₂ (in minuti), i **reni** il bicarbonato (in ore-giorni).
• **Fosfato** H₂PO₄⁻/HPO₄²⁻ (pKa 6,8–7,2): principale nelle cellule e nelle urine.
• **Proteine**: soprattutto **emoglobina** (istidine, pKa ~6–7) e proteine plasmatiche; gruppi N- e C-terminali e catene laterali ionizzabili.`),
    L('Acidosi e alcalosi', R`| Condizione | pH | Causa primaria | Esempi | Compenso |
|---|---|---|---|---|
| **acidosi respiratoria** | < 7,35 | ↑ pCO₂ | ipoventilazione, BPCO | renale: ↑ HCO₃⁻ |
| **alcalosi respiratoria** | > 7,45 | ↓ pCO₂ | iperventilazione, ansia, alta quota | renale: ↓ HCO₃⁻ |
| **acidosi metabolica** | < 7,35 | ↓ HCO₃⁻ | chetoacidosi diabetica, acidosi lattica, diarrea, insufficienza renale | respiratorio: iperventilazione (Kussmaul) |
| **alcalosi metabolica** | > 7,45 | ↑ HCO₃⁻ | vomito ripetuto (perdita di HCl), diuretici | respiratorio: ipoventilazione |`),
  ],

  'c4-redox': [
    L('Ossidazione e riduzione', R`• **Ossidazione**: **perdita di elettroni** → il numero di ossidazione **aumenta**.
• **Riduzione**: **acquisto di elettroni** → il n.o. **diminuisce**.
Avvengono sempre insieme. L’**ossidante** si riduce (accetta elettroni); il **riducente** si ossida (cede elettroni).
In chimica organica: ossidazione = guadagno di O o perdita di H; riduzione = guadagno di H.`),
    L('Semireazioni e bilanciamento', R`1. Assegna i n.o. e individua chi si ossida e chi si riduce.
2. Scrivi le due semireazioni e bilancia gli atomi diversi da O e H.
3. Bilancia O con H₂O, H con H⁺ (in ambiente basico poi aggiungi OH⁻).
4. Bilancia le cariche con gli elettroni.
5. Moltiplica perché gli elettroni ceduti = acquistati; somma.
Esempio: $\mathrm{MnO_4^- + 8H^+ + 5e^- \to Mn^{2+} + 4H_2O}$ (Mn da +7 a +2: acquista **5 elettroni**); $\mathrm{Fe^{2+} \to Fe^{3+} + e^-}$ → globale ×5.
Una **disproporzione (dismutazione)** è una redox in cui la stessa specie si ossida e si riduce ($\mathrm{2H_2O_2 \to 2H_2O + O_2}$).`),
    L('Pila (cella galvanica)', R`Converte l’energia di una redox spontanea in energia elettrica. Esempio: pila Daniell Zn/Cu.
• **Anodo**: **ossidazione** (Zn → Zn²⁺ + 2e⁻), polo **negativo** nella pila.
• **Catodo**: **riduzione** (Cu²⁺ + 2e⁻ → Cu), polo **positivo**.
Gli elettroni fluiscono nel circuito esterno dall’anodo al catodo; il **ponte salino** chiude il circuito mantenendo l’elettroneutralità. (Nella cella **elettrolitica** si usa energia per forzare una redox non spontanea; il catodo è negativo.)`),
    L('Potenziali standard e Nernst', R`Potenziale standard di riduzione E° (V) misurato rispetto all’**elettrodo standard a idrogeno** (E° = 0). Più E° è **alto**, più la forma ossidata è un buon **ossidante** (F₂, O₂, MnO₄⁻); più è basso, più la forma ridotta è un buon **riducente** (Li, Na, Zn, NADH).
f.e.m. della pila: $\Delta E° = E°_{catodo} - E°_{anodo}$; reazione spontanea se ΔE > 0.
**Equazione di Nernst** (25 °C):
$$E = E° - \frac{0{,}059}{n}\log Q$$
In biochimica si usa E°′ (pH 7). Potenziale di membrana (Nernst per uno ione): $E = \dfrac{61\ \mathrm{mV}}{z}\log\dfrac{[\text{fuori}]}{[\text{dentro}]}$ a 37 °C.`),
    L('ΔG e potenziale', R`$$\Delta G = -nF\Delta E\qquad (F = 96\,485\ \mathrm{C/mol})$$
ΔE > 0 ↔ ΔG < 0: reazione **spontanea**. Più elettroni e più differenza di potenziale → più energia.`),
    L('Redox biologiche', R`Coenzimi trasportatori di elettroni: **NAD⁺/NADH**, NADP⁺/NADPH, **FAD/FADH₂**, ubichinone, citocromi (Fe³⁺/Fe²⁺). Nella **respirazione cellulare** il glucosio si ossida a CO₂ e l’O₂ si riduce ad H₂O; gli elettroni passano lungo la catena respiratoria da potenziali più negativi (NADH, E°′ = −0,32 V) a più positivi (O₂/H₂O, +0,82 V): ΔG usato per pompare protoni.`),
    L('Fenton e Haber-Weiss', R`Generano il **radicale idrossile** •OH, la specie reattiva dell’ossigeno più dannosa:
• **Fenton**: $\mathrm{Fe^{2+} + H_2O_2 \to Fe^{3+} + OH^- + {\bullet}OH}$;
• **Haber-Weiss** (netta, catalizzata dal ferro): $\mathrm{O_2^{\bullet-} + H_2O_2 \to O_2 + OH^- + {\bullet}OH}$; il superossido riduce Fe³⁺ a Fe²⁺ rigenerando il catalizzatore.
Per questo il ferro libero è tossico ed è sequestrato da transferrina e ferritina. Difese: superossido dismutasi, catalasi, glutatione perossidasi, antiossidanti.`),
  ],
}
