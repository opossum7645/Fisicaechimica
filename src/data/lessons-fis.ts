import { L } from './dsl'
import type { LessonSec } from './types'

const R = String.raw

/** Teoria completa per gli argomenti di Fisica. */
export const LESSONS_FIS: Record<string, LessonSec[]> = {
  'f1-misure': [
    L('Grandezze e unità SI', R`Una **grandezza fisica** è una proprietà misurabile: si esprime con un **numero** e un’**unità di misura**. Il Sistema Internazionale ha **7 grandezze fondamentali**:

| Grandezza | Unità | Simbolo |
|---|---|---|
| lunghezza | metro | m |
| massa | chilogrammo | kg |
| tempo | secondo | s |
| corrente elettrica | ampere | A |
| temperatura | kelvin | K |
| quantità di sostanza | mole | mol |
| intensità luminosa | candela | cd |

Tutte le altre sono **derivate**: newton $\mathrm{N = kg\,m/s^2}$, joule $\mathrm{J = N\,m = kg\,m^2/s^2}$, watt $\mathrm{W = J/s}$, pascal $\mathrm{Pa = N/m^2}$, coulomb $\mathrm{C = A\,s}$, volt $\mathrm{V = J/C}$, ohm $\Omega = \mathrm{V/A}$.`),
    L('Analisi dimensionale', R`Le **dimensioni** si indicano con [L], [M], [T], [I], [Θ]. Esempi: velocità $[LT^{-1}]$, accelerazione $[LT^{-2}]$, forza $[MLT^{-2}]$, energia $[ML^2T^{-2}]$, potenza $[ML^2T^{-3}]$, pressione $[ML^{-1}T^{-2}]$, densità $[ML^{-3}]$.

Regole:
• si possono **sommare o uguagliare** solo grandezze con le **stesse dimensioni**;
• gli argomenti di funzioni come $\sin$, $\log$, $e^x$ devono essere **adimensionali**;
• un’equazione dimensionalmente sbagliata è sicuramente falsa (ma una corretta può comunque essere sbagliata per un fattore numerico).

Trucco d’esame: per capire quale relazione è **falsa**, controlla le dimensioni dei due membri. Per trovare l’unità di una costante, isolala nella formula (es. $k$ in $F = kx$ → N/m).`),
    L('Notazione scientifica e prefissi', R`Un numero si scrive come $a \times 10^n$ con $1 \le a < 10$. Prefissi:

| Prefisso | Simbolo | Fattore |
|---|---|---|
| giga | G | $10^9$ |
| mega | M | $10^6$ |
| kilo | k | $10^3$ |
| centi | c | $10^{-2}$ |
| milli | m | $10^{-3}$ |
| micro | µ | $10^{-6}$ |
| nano | n | $10^{-9}$ |
| pico | p | $10^{-12}$ |

Operazioni: $10^a \cdot 10^b = 10^{a+b}$; $10^a/10^b = 10^{a-b}$; $(10^a)^b = 10^{ab}$.

**Ordine di grandezza**: la potenza di 10 più vicina al valore (es. $3{,}7\times10^4 \approx 10^4$; se $a \ge \sqrt{10} \approx 3{,}16$ si arrotonda alla potenza successiva).`),
    L('Conversioni (dove si sbaglia)', R`Per le unità **elevate a potenza** il fattore va elevato alla stessa potenza:
• $1\ \mathrm{cm^2} = (10^{-2}\ \mathrm{m})^2 = 10^{-4}\ \mathrm{m^2}$;
• $1\ \mathrm{cm^3} = 10^{-6}\ \mathrm{m^3} = 1\ \mathrm{mL}$; $1\ \mathrm{L} = 1\ \mathrm{dm^3} = 10^{-3}\ \mathrm{m^3}$;
• $1\ \mathrm{g/cm^3} = 1000\ \mathrm{kg/m^3}$;
• $1\ \mathrm{km/h} = \frac{1}{3{,}6}\ \mathrm{m/s}$ (quindi 72 km/h = 20 m/s).

Altre equivalenze utili: 1 atm = 101 325 Pa ≈ 760 mmHg; 1 cal = 4,186 J; 1 eV = $1{,}6\times10^{-19}$ J; $T(\mathrm K) = t(°\mathrm C) + 273{,}15$.`),
    L('Grandezze estensive e intensive', R`• **Estensive**: dipendono dalla quantità di materia, si sommano unendo i sistemi (massa, volume, energia, carica, quantità di moto).
• **Intensive**: non dipendono dalla quantità (temperatura, pressione, densità, concentrazione, calore specifico).
Il **rapporto** tra due estensive è intensivo (densità = massa/volume).`),
  ],

  'f1-vettori': [
    L('Scalari e vettori', R`Uno **scalare** è definito da un numero con unità (massa, tempo, energia, temperatura, lavoro). Un **vettore** ha **modulo, direzione e verso** (spostamento, velocità, accelerazione, forza, quantità di moto, campo elettrico).`),
    L('Trigonometria essenziale', R`In un triangolo rettangolo con ipotenusa $c$ e angolo $\alpha$:
$$\sin\alpha = \frac{\text{cateto opposto}}{c},\quad \cos\alpha = \frac{\text{cateto adiacente}}{c},\quad \tan\alpha = \frac{\sin\alpha}{\cos\alpha}$$

| α | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | $\sqrt2/2$ | $\sqrt3/2$ | 1 |
| cos | 1 | $\sqrt3/2$ | $\sqrt2/2$ | 1/2 | 0 |

Identità fondamentale: $\sin^2\alpha + \cos^2\alpha = 1$. Radianti: $180° = \pi$ rad.`),
    L('Componenti, somma e differenza', R`Un vettore di modulo $v$ che forma l’angolo $\theta$ con l’asse x ha componenti $v_x = v\cos\theta$, $v_y = v\sin\theta$; viceversa $v = \sqrt{v_x^2 + v_y^2}$, $\tan\theta = v_y/v_x$.

**Somma**: regola del parallelogramma o punta-coda; per componenti si sommano le x e le y. **Differenza**: $\vec a - \vec b = \vec a + (-\vec b)$.

Il modulo della somma è compreso tra $|a - b|$ (vettori opposti) e $a + b$ (paralleli concordi); per vettori perpendicolari vale $\sqrt{a^2 + b^2}$.`),
    L('Prodotto scalare e vettoriale', R`**Prodotto scalare**: $\vec a \cdot \vec b = ab\cos\theta = a_xb_x + a_yb_y + a_zb_z$ → è uno **scalare**; nullo se i vettori sono **perpendicolari**; massimo se paralleli. Esempio: lavoro $W = \vec F \cdot \vec s$.

**Prodotto vettoriale**: $\vec a \times \vec b$ è un **vettore** di modulo $ab\sin\theta$, **perpendicolare** al piano dei due vettori, verso con la **regola della mano destra**; nullo se paralleli; **anticommutativo** ($\vec a\times\vec b = -\vec b\times\vec a$). Esempi: momento torcente $\vec\tau = \vec r\times\vec F$, forza di Lorentz $\vec F = q\vec v\times\vec B$.`),
  ],

  'f2-cinematica': [
    L('Grandezze del moto', R`• **Posizione** $x(t)$: la **legge oraria** dice dove si trova il corpo a ogni istante.
• **Spostamento** $\Delta x = x_f - x_i$ (vettore) ≠ **distanza percorsa** (lunghezza della traiettoria, scalare).
• **Velocità media** $v_m = \Delta x/\Delta t$; **istantanea** = limite per $\Delta t \to 0$ = **pendenza** del grafico $x(t)$.
• **Accelerazione media** $a_m = \Delta v/\Delta t$; istantanea = pendenza del grafico $v(t)$.
• L’**area** sotto il grafico $v(t)$ è lo spostamento; l’area sotto $a(t)$ è la variazione di velocità.`),
    L('Moto rettilineo uniforme', R`Velocità costante, accelerazione nulla:
$$x(t) = x_0 + vt$$
Grafico $x(t)$: retta; grafico $v(t)$: orizzontale.`),
    L('Moto uniformemente accelerato', R`Accelerazione costante:
$$v(t) = v_0 + at \qquad x(t) = x_0 + v_0t + \tfrac12at^2 \qquad v^2 = v_0^2 + 2a\Delta x$$
L’ultima (senza il tempo) è utilissima: spazio di frenata $\Delta x = v_0^2/(2a)$ → **raddoppiando la velocità lo spazio quadruplica**.

Velocità media in un moto uniformemente accelerato: $v_m = (v_0 + v)/2$. Partendo da fermo, gli spazi percorsi in intervalli uguali successivi stanno come 1 : 3 : 5 : 7…`),
    L('Caduta libera', R`Nel vuoto tutti i corpi cadono con la stessa accelerazione $g \approx 9{,}8\ \mathrm{m/s^2}$, **indipendentemente dalla massa**.

• Caduta da altezza $h$ da fermo: $t = \sqrt{2h/g}$, $v = \sqrt{2gh}$.
• Lancio verso l’alto con $v_0$: altezza massima $h = v_0^2/(2g)$, tempo di salita $t = v_0/g$; nel punto più alto $v = 0$ ma **$a = g$** (non zero!). Il corpo ripassa dal punto di lancio con la stessa velocità in modulo.`),
  ],

  'f2-parabolico': [
    L('Moto parabolico', R`Un proiettile (senza attrito) si scompone in due moti **indipendenti**:
• orizzontale: **uniforme**, $x = v_0\cos\theta\, t$;
• verticale: **uniformemente accelerato** con $-g$, $y = v_0\sin\theta\, t - \tfrac12gt^2$.

Risultati (lancio e arrivo alla stessa quota):
• tempo di volo $t = 2v_0\sin\theta/g$;
• altezza massima $h = (v_0\sin\theta)^2/(2g)$;
• **gittata** $R = v_0^2\sin(2\theta)/g$, **massima a 45°**; angoli complementari (30° e 60°) danno la stessa gittata.

Lancio orizzontale da altezza $h$: tempo di caduta $\sqrt{2h/g}$, uguale a quello di un corpo lasciato cadere da fermo.`),
    L('Moto circolare uniforme', R`Velocità di modulo costante su una circonferenza di raggio $r$:
• **periodo** $T$ (tempo per un giro) e **frequenza** $f = 1/T$ (Hz);
• **velocità angolare** $\omega = 2\pi/T = 2\pi f$ (rad/s);
• velocità tangenziale $v = \omega r = 2\pi r/T$.

La velocità cambia **direzione**, quindi c’è un’**accelerazione centripeta** diretta verso il centro:
$$a_c = \frac{v^2}{r} = \omega^2 r$$
Serve una forza centripeta $F = ma_c = mv^2/r$ (tensione, gravità, attrito, forza magnetica…). Raddoppiando $v$ a raggio fisso, $a_c$ quadruplica.`),
  ],

  'f2-dinamica': [
    L('I tre principi', R`1. **Inerzia**: se la risultante delle forze è nulla, un corpo resta fermo o in moto rettilineo uniforme (nei sistemi inerziali). **Equilibrio** ⇔ $\sum\vec F = 0$.
2. **Secondo principio**: $\vec F_{ris} = m\vec a$. L’accelerazione ha la direzione della forza risultante. 1 N = 1 kg·m/s².
3. **Azione e reazione**: se A esercita una forza su B, B esercita su A una forza **uguale e opposta**; le due forze agiscono su **corpi diversi**, quindi non si annullano.`),
    L('Le forze principali', R`• **Peso**: $P = mg$, verso il centro della Terra. La massa non cambia, il peso sì (sulla Luna $g \approx 1{,}6\ \mathrm{m/s^2}$).
• **Gravitazione universale**: $F = G\frac{m_1m_2}{r^2}$, $G = 6{,}67\times10^{-11}\ \mathrm{N\,m^2/kg^2}$; raddoppiando la distanza la forza diventa 1/4. $g = GM_T/R_T^2$.
• **Reazione vincolare (normale)** $N$: perpendicolare alla superficie; su un piano orizzontale $N = mg$; su un piano inclinato $N = mg\cos\alpha$, componente parallela $mg\sin\alpha$.
• **Tensione** di una fune ideale: uguale in tutti i punti.
• **Forza elastica** (Hooke): $F = -kx$, $k$ costante elastica (N/m). Molle in serie: $1/k = 1/k_1 + 1/k_2$; in parallelo $k = k_1 + k_2$.`),
    L('Attrito', R`• **Statico**: impedisce il moto fino a un valore massimo $F_s \le \mu_s N$.
• **Dinamico**: durante lo scorrimento, $F_d = \mu_d N$, opposto alla velocità; di solito $\mu_d < \mu_s$.
L’attrito non dipende (in prima approssimazione) dall’area di contatto. Su un piano inclinato un corpo resta fermo se $\tan\alpha \le \mu_s$.`),
    L('Come si risolve un problema', R`1. Disegna il diagramma delle forze per **ciascun** corpo.
2. Scegli gli assi (uno lungo l’accelerazione).
3. Scrivi $\sum F = ma$ per ogni asse.
Esempio: ascensore che accelera verso l’alto con $a$ → la bilancia segna $N = m(g + a)$; verso il basso $N = m(g - a)$; in caduta libera $N = 0$ (assenza apparente di peso).`),
  ],

  'f2-energia': [
    L('Lavoro e potenza', R`**Lavoro** di una forza costante: $W = \vec F\cdot\vec s = Fs\cos\theta$ (joule).
• $\theta < 90°$ → lavoro **positivo** (motore); $\theta > 90°$ → **negativo** (resistente, es. attrito); $\theta = 90°$ → **nullo** (forza centripeta, normale, peso in uno spostamento orizzontale).
• Area sotto il grafico $F(x)$ = lavoro. Lavoro della forza elastica: $\tfrac12kx^2$.

**Potenza**: $P = W/\Delta t = Fv$ (watt). 1 kWh = $3{,}6\times10^6$ J (è un’energia!).`),
    L('Energia cinetica e teorema dell’energia cinetica', R`$$K = \tfrac12mv^2 \qquad W_{tot} = \Delta K$$
Il lavoro di **tutte** le forze è uguale alla variazione di energia cinetica. Raddoppiando la velocità, $K$ quadruplica. In funzione della quantità di moto: $K = p^2/(2m)$.`),
    L('Forze conservative ed energia potenziale', R`Una forza è **conservativa** se il lavoro non dipende dal percorso (nullo su un percorso chiuso): peso, forza elastica, forza elettrica. Non conservative: attrito, resistenza dell’aria.

Per le conservative si definisce un’**energia potenziale** con $W = -\Delta U$:
• gravitazionale vicino alla Terra: $U = mgh$;
• elastica: $U = \tfrac12kx^2$.`),
    L('Conservazione dell’energia', R`Se agiscono solo forze conservative, l’**energia meccanica** si conserva:
$$E = K + U = \text{costante} \Rightarrow \tfrac12mv_1^2 + mgh_1 = \tfrac12mv_2^2 + mgh_2$$
Esempio: cadendo da $h$, $v = \sqrt{2gh}$, **indipendente dalla massa e dal percorso** (anche lungo uno scivolo senza attrito).

Con attriti: $W_{nc} = \Delta E$ (l’energia meccanica diminuisce, trasformata in calore). In generale l’energia totale si conserva sempre.`),
  ],

  'f2-impulso': [
    L('Quantità di moto e impulso', R`**Quantità di moto**: $\vec p = m\vec v$ (kg·m/s), vettore.
**Impulso** di una forza: $\vec I = \vec F\Delta t$ (N·s) = area sotto $F(t)$.
**Teorema dell’impulso**: $\vec I = \Delta\vec p$. Allungare il tempo di arresto riduce la forza media (airbag, ginocchia piegate nell’atterraggio).
Il secondo principio nella forma generale: $\vec F = \Delta\vec p/\Delta t$.`),
    L('Conservazione', R`In un **sistema isolato** (risultante delle forze esterne nulla) la quantità di moto totale si conserva: $\sum \vec p_i = $ costante. Vale in **tutti** gli urti e nelle esplosioni/rinculi (sistema inizialmente fermo: $m_1v_1 = -m_2v_2$).`),
    L('Urti', R`• **Elastici**: si conservano **quantità di moto ed energia cinetica**. Due masse uguali in urto frontale elastico, una ferma: **si scambiano le velocità**.
• **Anelastici**: si conserva solo $\vec p$; parte di $K$ diventa calore/deformazione.
• **Completamente anelastici**: i corpi restano uniti: $v_f = \dfrac{m_1v_1 + m_2v_2}{m_1 + m_2}$; perdita di energia cinetica massima.`),
  ],

  'f2-rigido': [
    L('Centro di massa', R`$$x_{CM} = \frac{\sum m_ix_i}{\sum m_i}$$
Il centro di massa si muove come un punto con tutta la massa del sistema soggetto alla risultante delle forze **esterne**; in un sistema isolato si muove di moto rettilineo uniforme (o resta fermo). Per un corpo omogeneo e simmetrico coincide con il centro geometrico; può trovarsi anche fuori dal corpo (anello). Un corpo appoggiato è stabile se la verticale del baricentro cade nella base d’appoggio.`),
    L('Momento torcente', R`Un **corpo rigido** non si deforma. La capacità di una forza di farlo ruotare è il **momento**:
$$\tau = rF\sin\theta = F\cdot b$$
$b$ = **braccio** (distanza tra asse e retta d’azione della forza). Unità N·m (non joule!). È massimo con forza perpendicolare al raggio, nullo se la forza passa per l’asse. Convenzione: antiorario positivo.`),
    L('Equilibrio del corpo rigido', R`Due condizioni:
1. $\sum\vec F = 0$ (equilibrio traslazionale);
2. $\sum\tau = 0$ rispetto a **qualsiasi** punto (equilibrio rotazionale).
Trucco: scegli come polo il punto dove agisce la forza incognita, così il suo momento si annulla.`),
    L('Leve', R`Equilibrio: $F_m b_m = F_r b_r$ (forza motrice × braccio = resistenza × braccio). Vantaggio meccanico $= b_m/b_r$.
• **1° genere** (fulcro tra forza e resistenza): può essere vantaggiosa o no — capo sull’atlante (articolazione atlanto-occipitale).
• **2° genere** (resistenza tra fulcro e forza): **sempre vantaggiosa** — sollevarsi sulle punte dei piedi.
• **3° genere** (forza tra fulcro e resistenza): **sempre svantaggiosa** ma favorisce velocità e ampiezza — **avambraccio** flesso dal bicipite (il muscolo sviluppa forze molto maggiori del peso sostenuto).`),
  ],

  'f3-statica': [
    L('Solidi e fluidi', R`I **solidi** hanno forma e volume propri; i **liquidi** volume proprio ma forma del recipiente (praticamente **incomprimibili**); i **gas** né forma né volume propri (comprimibili). Liquidi e gas sono **fluidi**: non sostengono sforzi di taglio a riposo, per cui in un fluido in quiete le forze sono perpendicolari alle superfici.`),
    L('Densità e pressione', R`**Densità**: $\rho = m/V$ (kg/m³). Acqua: 1000 kg/m³ = 1 g/cm³ = 1 kg/L. Sangue ≈ 1060 kg/m³; mercurio 13 600 kg/m³; aria ≈ 1,2 kg/m³.

**Pressione**: $p = F_\perp/A$ (Pa = N/m²), grandezza **scalare**. A parità di forza, superficie piccola → pressione grande (aghi, coltelli).`),
    L('Legge di Stevino', R`In un liquido in quiete la pressione cresce con la profondità:
$$p = p_0 + \rho g h$$
• Punti alla **stessa profondità** nello stesso liquido hanno la stessa pressione (vasi comunicanti: stesso livello; con liquidi diversi $\rho_1h_1 = \rho_2h_2$).
• Nell’acqua la pressione aumenta di circa **1 atm ogni 10 m**.
• Non dipende dalla forma del recipiente (paradosso idrostatico).
• Nel corpo umano: in piedi la pressione arteriosa ai piedi è maggiore che al cuore (+ $\rho g h$), alla testa minore.`),
    L('Principio di Pascal', R`Una variazione di pressione applicata a un fluido chiuso si **trasmette inalterata** in ogni punto. **Torchio idraulico**: $F_1/A_1 = F_2/A_2$ → una piccola forza su un pistone piccolo produce una grande forza su quello grande (ma lo spostamento è inversamente proporzionale: il lavoro si conserva).`),
    L('Misura della pressione', R`• **Torricelli**: una colonna di mercurio in un tubo capovolto si ferma a **760 mm** → $p_{atm} = \rho_{Hg}gh \approx 1{,}013\times10^5$ Pa = 1 atm = 760 mmHg = 760 torr. Con l’acqua servirebbero ~10,3 m.
• **Manometro**: misura la pressione **relativa** (differenza rispetto a quella atmosferica): $p_{ass} = p_{atm} + p_{rel}$. La pressione arteriosa (120/80 mmHg) è una pressione relativa, misurata con lo sfigmomanometro.`),
  ],

  'f3-archimede': [
    L('Spinta di Archimede', R`Un corpo immerso (totalmente o in parte) in un fluido riceve una **spinta verso l’alto** pari al **peso del fluido spostato**:
$$S = \rho_{fluido}\, g\, V_{immerso}$$
Origine: la pressione sulla faccia inferiore è maggiore che su quella superiore (Stevino). La spinta dipende dal volume immerso e dalla densità del **fluido**, non dalla densità o dalla massa del corpo.`),
    L('Galleggiamento', R`Confronta la densità del corpo con quella del fluido:
• $\rho_c > \rho_f$: **affonda**;
• $\rho_c = \rho_f$: equilibrio a qualsiasi profondità;
• $\rho_c < \rho_f$: **galleggia** con una frazione immersa
$$\frac{V_{imm}}{V} = \frac{\rho_c}{\rho_f}$$
(ghiaccio in acqua: 917/1000 ≈ 92% sommerso). All’equilibrio di galleggiamento la spinta è uguale al peso del corpo.`),
    L('Peso apparente', R`Un corpo completamente immerso “pesa” meno:
$$P_{app} = P - S = (\rho_c - \rho_f)Vg$$
Dal rapporto $P/(P - P_{app})$ si ricava la densità relativa del corpo (metodo usato per misurare la densità e la composizione corporea).`),
  ],

  'f3-bernoulli': [
    L('Portata e regimi di moto', R`**Portata** (volumetrica): $Q = \Delta V/\Delta t = A\,v$ (m³/s; spesso L/min). Gittata cardiaca ≈ 5 L/min.
• **Stazionario**: in ogni punto la velocità non cambia nel tempo.
• **Laminare**: strati che scorrono senza mescolarsi.
• **Turbolento**: vortici, rumoroso; si verifica ad alte velocità (numero di Reynolds elevato, $Re = \rho v d/\eta$ oltre ~2000).`),
    L('Equazione di continuità', R`Per un fluido incomprimibile in un condotto senza perdite la portata è la stessa in ogni sezione:
$$A_1v_1 = A_2v_2$$
Dove il tubo si **restringe**, la velocità **aumenta**. Con sezioni circolari: $v \propto 1/r^2$ (dimezzando il raggio la velocità quadruplica).

Nei vasi in **parallelo** conta la sezione **totale**: i capillari, molto numerosi, hanno sezione totale enorme → velocità del sangue minima (≈ 0,5 mm/s), utile agli scambi.`),
    L('Teorema di Bernoulli', R`Per un fluido ideale (incomprimibile, non viscoso) in moto stazionario, lungo una linea di flusso:
$$p + \tfrac12\rho v^2 + \rho g h = \text{costante}$$
È la conservazione dell’energia per unità di volume. A quota costante: **dove la velocità aumenta, la pressione diminuisce** (effetto Venturi, portanza delle ali). Con $v = 0$ si ritrova Stevino. Teorema di Torricelli: un fluido esce da un foro a profondità $h$ con $v = \sqrt{2gh}$.`),
    L('Stenosi e aneurisma', R`• **Stenosi** (restringimento): area minore → **velocità maggiore** → **pressione minore** nel punto stretto → la parete tende a collassare, il flusso può diventare turbolento (soffio).
• **Aneurisma** (dilatazione): area maggiore → velocità minore → **pressione maggiore** → la parete si dilata ulteriormente (circolo vizioso, rischio di rottura). In più, per Laplace, un raggio maggiore aumenta la tensione della parete.`),
  ],

  'f3-viscosita': [
    L('Viscosità', R`Nei fluidi **reali** gli strati adiacenti esercitano un attrito interno. La forza tra strati di area $A$ è
$$F = \eta A\frac{\Delta v}{\Delta y}$$
dove $\Delta v/\Delta y$ è il **gradiente di velocità** e $\eta$ la **viscosità** (Pa·s; acqua ≈ $10^{-3}$, sangue ≈ $3$–$4\times10^{-3}$). La viscosità dei liquidi **diminuisce** con la temperatura; quella del sangue aumenta con l’ematocrito.`),
    L('Profilo parabolico', R`In un tubo cilindrico, in regime laminare, la velocità è **nulla sulle pareti** e **massima al centro**, con profilo **parabolico**: $v_{max} = 2v_{media}$. Per mantenere il flusso serve una **differenza di pressione** tra gli estremi (il fluido perde pressione lungo il tubo).`),
    L('Legge di Poiseuille', R`$$Q = \frac{\pi r^4\,\Delta p}{8\eta L}$$
La portata dipende dalla **quarta potenza del raggio**: dimezzando il raggio, a parità di $\Delta p$, la portata diventa **1/16**. Ecco perché la vasocostrizione regola così efficacemente il flusso.

**Resistenza idraulica**: $\Delta p = Q\,R$, con $R = \dfrac{8\eta L}{\pi r^4}$ (analoga alla legge di Ohm: Δp ↔ ΔV, Q ↔ I).`),
    L('Resistenze in serie e in parallelo', R`• **Serie** (stessa portata): $R_{tot} = R_1 + R_2 + \dots$
• **Parallelo** (stessa Δp): $1/R_{tot} = 1/R_1 + 1/R_2 + \dots$ → la resistenza totale è **minore** della più piccola.
Il sistema circolatorio ha i distretti degli organi in parallelo; le arteriole sono la sede principale della resistenza periferica.`),
  ],

  'f3-superficie': [
    L('Tensione superficiale', R`Le molecole sulla superficie di un liquido hanno meno vicini e quindi energia maggiore: la superficie si comporta come una **membrana tesa**. La **tensione superficiale** è
$$\tau = \frac{F}{L} = \frac{\Delta E}{\Delta A}$$
(N/m = J/m²). Acqua ≈ 0,073 N/m. Diminuisce con la temperatura e con i **tensioattivi** (saponi, **surfattante** polmonare).`),
    L('Capillarità', R`In un tubo sottile il liquido sale (o scende) a causa del bilancio tra **forze di coesione** (liquido-liquido) e **adesione** (liquido-parete):
• adesione > coesione (acqua-vetro): menisco **concavo**, **risalita**;
• coesione > adesione (mercurio-vetro): menisco **convesso**, **depressione**.
**Legge di Jurin**: $h = \dfrac{2\tau\cos\theta}{\rho g r}$ → l’altezza è **inversamente proporzionale al raggio**.`),
    L('Interfacce curve: legge di Laplace', R`Attraverso una superficie curva c’è una differenza di pressione (la parte concava è a pressione maggiore):
• goccia o bolla in un liquido (una superficie): $\Delta p = \dfrac{2\tau}{r}$;
• bolla di sapone (due superfici): $\Delta p = \dfrac{4\tau}{r}$;
• vaso cilindrico: $\Delta p = \dfrac{T}{r}$ (T tensione della parete per unità di lunghezza).
Conseguenze: le bolle **piccole** hanno pressione interna **maggiore**; negli **alveoli** il surfattante riduce τ e impedisce il collasso degli alveoli piccoli; negli **aneurismi** un raggio maggiore richiede una tensione di parete maggiore ($T = \Delta p\, r$).`),
  ],

  'f4-onde': [
    L('Oscillatore armonico', R`Un sistema con forza di richiamo proporzionale allo spostamento ($F = -kx$) oscilla con moto **armonico**:
$$x(t) = A\cos(\omega t + \varphi)$$
• $A$ ampiezza, $\omega = 2\pi f = 2\pi/T$ pulsazione.
• Massa-molla: $\omega = \sqrt{k/m}$, $T = 2\pi\sqrt{m/k}$ (non dipende dall’ampiezza).
• Pendolo semplice (piccole oscillazioni): $T = 2\pi\sqrt{L/g}$, indipendente dalla massa.
• Velocità massima al centro ($v_{max} = A\omega$), accelerazione massima agli estremi ($a_{max} = A\omega^2$). Energia totale $E = \tfrac12kA^2$, proporzionale al **quadrato dell’ampiezza**.`),
    L('Onde', R`Un’**onda** trasporta **energia** (non materia) attraverso un mezzo (onde meccaniche) o anche nel vuoto (elettromagnetiche).
• **Trasversali**: oscillazione perpendicolare alla propagazione (corda, onde EM).
• **Longitudinali**: oscillazione parallela (**suono**, compressioni e rarefazioni).

Grandezze: lunghezza d’onda $\lambda$ (m), periodo $T$, frequenza $f$ (Hz), velocità
$$v = \lambda f = \frac{\lambda}{T}$$
La **frequenza** è fissata dalla sorgente e **non cambia** passando da un mezzo all’altro; cambiano velocità e lunghezza d’onda.`),
    L('Equazione dell’onda armonica', R`$$y(x,t) = A\sin(kx - \omega t)$$
con **numero d’onda** $k = 2\pi/\lambda$ e $\omega = 2\pi f$; velocità $v = \omega/k$. Il segno meno indica propagazione verso x positive. Velocità in una corda tesa: $v = \sqrt{T/\mu}$ (tensione / densità lineare).`),
  ],

  'f4-suono': [
    L('Sovrapposizione e interferenza', R`Quando due onde si incontrano gli spostamenti si **sommano** (principio di sovrapposizione).
• **Costruttiva**: onde in fase (differenza di cammino $= n\lambda$) → ampiezza somma.
• **Distruttiva**: in opposizione di fase (differenza $= (n + \tfrac12)\lambda$) → ampiezza differenza (nulla se uguali).
**Battimenti**: due frequenze vicine → intensità che pulsa con frequenza $|f_1 - f_2|$. **Onde stazionarie** in corde e canne: nodi e ventri, $\lambda = 2L/n$ per corda fissa ai due estremi.`),
    L('Energia e intensità', R`L’energia trasportata è proporzionale al **quadrato dell’ampiezza** (e al quadrato della frequenza). **Intensità**: potenza per unità di superficie, $I = P/A$ (W/m²).

Sorgente puntiforme che emette in tutte le direzioni:
$$I = \frac{P}{4\pi r^2}$$
**Legge dell’inverso del quadrato**: raddoppiando la distanza l’intensità diventa **1/4** (e l’ampiezza 1/2).`),
    L('Il suono', R`Onda meccanica **longitudinale** (di pressione). Non si propaga nel vuoto. Velocità: aria ≈ **340 m/s** (aumenta con T), acqua ≈ 1500 m/s, tessuti molli ≈ 1540 m/s, solidi fino a 5000 m/s e oltre (più il mezzo è rigido, più è veloce).
Udibile: **20 Hz – 20 kHz**; sotto infrasuoni, sopra **ultrasuoni** (ecografia: 2–15 MHz, piccole λ → buona risoluzione).
Altezza ↔ frequenza; intensità/volume ↔ ampiezza; timbro ↔ forma d’onda (armoniche).`),
    L('Decibel', R`L’orecchio percepisce su scala logaritmica:
$$\beta = 10\log_{10}\frac{I}{I_0}\ \text{dB},\qquad I_0 = 10^{-12}\ \mathrm{W/m^2}$$
• soglia di udibilità 0 dB; conversazione ≈ 60 dB; soglia del dolore ≈ 120 dB.
• **+10 dB = intensità ×10**; +20 dB = ×100; **+3 dB ≈ ×2**.
• Due sorgenti uguali: +3 dB (non il doppio dei dB!). Raddoppiare la distanza: −6 dB.`),
    L('Effetto Doppler', R`Se sorgente e osservatore si **avvicinano**, la frequenza percepita **aumenta** (suono più acuto); se si **allontanano**, diminuisce. La frequenza emessa dalla sorgente non cambia. Applicazione: **ecodoppler** per misurare velocità e verso del flusso sanguigno. (Formula: $f' = f\dfrac{v \pm v_o}{v \mp v_s}$.)`),
  ],

  'f5-gas': [
    L('Sistemi e stati', R`• **Sistema**: la porzione di universo studiata; **ambiente**: il resto.
• **Aperto** (scambia materia ed energia), **chiuso** (solo energia), **isolato** (niente).
• **Variabili di stato**: p, V, T, n. Lo stato di equilibrio è definito da poche variabili.
• **Funzioni di stato**: dipendono solo dallo stato, non dal percorso (energia interna U, entalpia H, entropia S, G). **Calore e lavoro non lo sono**.`),
    L('Temperatura', R`Misura dell’energia cinetica media delle molecole. **Principio zero**: due corpi in equilibrio termico con un terzo sono in equilibrio tra loro.
Scale: $T(\mathrm K) = t(°\mathrm C) + 273{,}15$; $t(°\mathrm F) = 1{,}8\,t(°\mathrm C) + 32$. Una **variazione** di 1 °C = 1 K. Zero assoluto: 0 K = −273,15 °C. Nelle formule dei gas si usa **sempre il kelvin**.`),
    L('Gas perfetti', R`Equazione di stato:
$$pV = nRT,\qquad R = 8{,}314\ \mathrm{J/(mol\,K)} = 0{,}0821\ \mathrm{L\,atm/(mol\,K)}$$
Casi particolari: **Boyle** ($T$ cost.) $pV$ = cost; **Charles/Gay-Lussac** ($p$ cost.) $V/T$ = cost; ($V$ cost.) $p/T$ = cost.
In condizioni normali (0 °C, 1 atm) una mole occupa **22,4 L**.
Teoria cinetica: $\bar K = \tfrac32 k_BT$ per molecola (dipende solo da T); energia interna di un gas monoatomico $U = \tfrac32 nRT$.`),
  ],

  'f5-calore': [
    L('Calore', R`Il **calore** è energia trasferita a causa di una **differenza di temperatura**, sempre dal corpo più caldo a quello più freddo. Non è contenuto nei corpi (non è funzione di stato). Unità: joule; 1 cal = 4,186 J (riscalda 1 g d’acqua di 1 °C); 1 kcal = 1 Cal alimentare.`),
    L('Calore specifico e capacità termica', R`$$Q = mc\Delta T = C\Delta T$$
$c$ calore specifico (J/(kg·K)), $C = mc$ capacità termica. Acqua: $c = 4186$ J/(kg·K), molto alto → l’acqua stabilizza la temperatura (corpo, clima). Metalli: valori bassi.`),
    L('Cambiamenti di stato', R`Durante fusione, ebollizione ecc. la temperatura **resta costante**: il calore serve a rompere i legami.
$$Q = m\,\lambda$$
Calore latente di fusione del ghiaccio ≈ 334 kJ/kg; di vaporizzazione dell’acqua ≈ 2260 kJ/kg (a 100 °C; ≈ 2400 kJ/kg a 37 °C: la **sudorazione** raffredda molto). La variazione di entropia in un passaggio di stato è $\Delta S = m\lambda/T$.`),
    L('Calorimetria', R`In un sistema isolato il calore ceduto è uguale al calore assorbito: $\sum Q = 0$. Temperatura di equilibrio di due masse d’acqua: $T_e = \dfrac{m_1T_1 + m_2T_2}{m_1 + m_2}$ (media pesata).`),
    L('Trasmissione del calore', R`• **Conduzione**: nei solidi, senza trasporto di materia. Legge di Fourier: $\dfrac{Q}{\Delta t} = kA\dfrac{\Delta T}{d}$.
• **Convezione**: nei fluidi, con moto di materia (correnti calde che salgono; circolazione del sangue).
• **Irraggiamento**: onde elettromagnetiche, anche nel **vuoto**. Stefan-Boltzmann: $P = e\sigma AT^4$ (raddoppiando T assoluta la potenza ×16). Il corpo umano irraggia nell’infrarosso.`),
  ],

  'f5-primo': [
    L('Energia interna e primo principio', R`L’**energia interna** U è la somma delle energie delle molecole; per un gas perfetto dipende **solo da T**.
$$\Delta U = Q - W$$
(convenzione: Q > 0 assorbito dal sistema, W > 0 **compiuto dal** sistema). È la conservazione dell’energia.
Lavoro di un gas: $W = p\Delta V$ a pressione costante; in generale area sotto la curva nel piano p-V. Espansione → W > 0; compressione → W < 0.`),
    L('Le quattro trasformazioni', R`| Trasformazione | Costante | Lavoro | ΔU | Calore |
|---|---|---|---|---|
| **Isocora** | V | 0 | $nc_V\Delta T$ | $Q = \Delta U$ |
| **Isobara** | p | $p\Delta V$ | $nc_V\Delta T$ | $Q = nc_p\Delta T$ |
| **Isoterma** | T | $nRT\ln(V_f/V_i)$ | 0 | $Q = W$ |
| **Adiabatica** | — (Q = 0) | $-\Delta U$ | $-W$ | 0 |

Gas monoatomico: $c_V = \tfrac32R$, $c_p = \tfrac52R$; in generale $c_p - c_V = R$. Adiabatica: $pV^\gamma$ = cost, $\gamma = c_p/c_V$; un’espansione adiabatica **raffredda** il gas. In un **ciclo** $\Delta U = 0$ → $Q = W$.`),
    L('Reversibile e irreversibile', R`**Reversibile**: trasformazione ideale, lentissima (quasi-statica), senza attriti, che può essere invertita riportando sistema e ambiente allo stato iniziale. Tutte le trasformazioni reali sono **irreversibili** (attrito, scambi di calore con ΔT finita, espansione libera, mescolamento).`),
  ],

  'f5-secondo': [
    L('Enunciati', R`• **Kelvin-Planck**: è impossibile una macchina ciclica che trasformi **integralmente** in lavoro il calore preso da un’unica sorgente.
• **Clausius**: è impossibile che il calore passi **spontaneamente** da un corpo freddo a uno caldo (serve lavoro: frigorifero).
I due enunciati sono equivalenti.`),
    L('Macchine termiche e Carnot', R`Una macchina termica assorbe $Q_c$ dalla sorgente calda, compie lavoro $W$ e cede $Q_f$ alla fredda: $W = Q_c - Q_f$.
$$\eta = \frac{W}{Q_c} = 1 - \frac{Q_f}{Q_c} < 1$$
Il **ciclo di Carnot** (due isoterme e due adiabatiche reversibili) ha il rendimento massimo possibile tra due temperature:
$$\eta_C = 1 - \frac{T_f}{T_c}\quad(\text{in kelvin})$$
Nessuna macchina reale lo supera. Frigorifero: coefficiente di prestazione $Q_f/W$.`),
    L('Entropia', R`$$\Delta S = \frac{Q_{rev}}{T}$$
(J/K). È una **funzione di stato**. In un sistema **isolato** $\Delta S \ge 0$: aumenta nei processi irreversibili, resta costante in quelli reversibili. Esempi: fusione $\Delta S = m\lambda_f/T$ (>0); espansione isoterma $\Delta S = nR\ln(V_f/V_i)$.
**Interpretazione statistica** (Boltzmann): $S = k_B\ln W$, con W numero di microstati: l’entropia misura il **disordine** / numero di configurazioni compatibili. I processi spontanei vanno verso stati più probabili. I viventi mantengono un ordine interno aumentando l’entropia dell’ambiente.`),
  ],

  'f6-coulomb': [
    L('La carica elettrica', R`• Due tipi: positiva e negativa; cariche dello stesso segno si **respingono**, di segno opposto si **attraggono**.
• Unità: **coulomb** (C). È **quantizzata**: multipla della carica elementare $e = 1{,}6\times10^{-19}$ C (protone +e, elettrone −e). 1 C ≈ $6{,}25\times10^{18}$ elettroni.
• Si **conserva** in un sistema isolato.
• Elettrizzazione per **strofinio**, **contatto**, **induzione**. Conduttori (cariche libere) vs isolanti.`),
    L('Legge di Coulomb', R`$$F = k\frac{|q_1q_2|}{r^2},\qquad k = \frac{1}{4\pi\varepsilon_0} \approx 9\times10^9\ \mathrm{N\,m^2/C^2}$$
Raddoppiando la distanza la forza diventa 1/4; raddoppiando una carica raddoppia. In un mezzo con costante dielettrica relativa $\varepsilon_r$ la forza si riduce di $\varepsilon_r$ volte (acqua ≈ 80: per questo scioglie i sali).`),
    L('Campo elettrico', R`$$\vec E = \frac{\vec F}{q}\quad(\mathrm{N/C = V/m})$$
Campo di una carica puntiforme: $E = kQ/r^2$, radiale (uscente se Q > 0, entrante se Q < 0). **Sovrapposizione**: il campo totale è la somma vettoriale dei campi delle singole cariche (al centro tra due cariche uguali il campo è nullo).
**Linee di forza**: escono dalle cariche positive ed entrano nelle negative; tangenti al campo, più fitte dove è intenso; non si incrociano. Tra due lamine piane cariche il campo è **uniforme**.`),
    L('Carica in campo uniforme', R`Su una carica agisce $F = qE$ → accelerazione costante $a = qE/m$: moto uniformemente accelerato (parabolico se entra perpendicolarmente al campo, come un proiettile). Un elettrone accelera nel verso **opposto** al campo. Esempio: tubi a raggi catodici, elettroforesi (con attrito: velocità costante).`),
  ],

  'f6-potenziale': [
    L('Energia potenziale e potenziale', R`La forza elettrica è conservativa. Energia potenziale di due cariche: $U = k\dfrac{q_1q_2}{r}$.
**Potenziale**: energia per unità di carica, $V = U/q$ (volt = J/C); per una carica puntiforme $V = kQ/r$ (scalare, si somma algebricamente).
**Differenza di potenziale** e lavoro: $W_{A\to B} = q(V_A - V_B)$; $\Delta U = q\Delta V$.
In un campo uniforme: $\Delta V = E\,d$ (quindi E in V/m). Le cariche positive si muovono spontaneamente verso potenziali minori, gli elettroni verso potenziali maggiori. **Superfici equipotenziali**: perpendicolari alle linee di campo; muoversi su di esse non richiede lavoro.`),
    L('Conservazione dell’energia', R`Per una carica che si muove solo sotto la forza elettrica: $\tfrac12mv^2 + qV = $ costante. Una carica accelerata da ferma attraverso una d.d.p. ΔV acquista $K = q\Delta V$.
**Elettronvolt**: energia acquistata da un elettrone accelerato da 1 V: 1 eV = $1{,}6\times10^{-19}$ J.`),
    L('Conduttori e induzione', R`In un conduttore in equilibrio elettrostatico:
• il campo **all’interno è nullo**;
• le cariche in eccesso si dispongono sulla **superficie esterna** (più dense sulle punte: potere delle punte);
• tutto il conduttore è **equipotenziale**; il campo in superficie è perpendicolare.
**Gabbia di Faraday**: l’interno di un conduttore cavo è schermato. **Induzione elettrostatica**: avvicinando una carica, le cariche del conduttore si separano (anche messa a terra → elettrizzazione per induzione).`),
    L('Dielettrici', R`Negli isolanti le cariche non si muovono liberamente ma le molecole si **polarizzano** (orientamento dei dipoli o deformazione) creando un campo opposto: il campo nel dielettrico si riduce di $\varepsilon_r$ volte. La membrana cellulare è un ottimo dielettrico sottile.`),
  ],

  'f6-corrente': [
    L('Corrente elettrica', R`$$i = \frac{\Delta q}{\Delta t}\quad(\mathrm{A = C/s})$$
Verso convenzionale: quello in cui si muoverebbero le cariche **positive** (opposto al moto degli elettroni nei metalli). Nelle soluzioni la corrente è portata da **ioni**. Corrente continua: intensità e verso costanti. Il **generatore** mantiene una d.d.p. (forza elettromotrice) tra i suoi poli spendendo energia.`),
    L('Leggi di Ohm', R`**Prima legge**: $V = R\,i$ (resistenza R in ohm).
**Seconda legge**: $R = \rho\dfrac{L}{A}$ — la resistenza cresce con la lunghezza, diminuisce con la sezione; $\rho$ resistività (Ω·m), dipende dal materiale e dalla temperatura (nei metalli aumenta con T). Raddoppiando il diametro di un filo la resistenza diventa 1/4.`),
    L('Potenza ed effetto Joule', R`$$P = Vi = Ri^2 = \frac{V^2}{R}$$
La corrente in un resistore dissipa energia in **calore** (effetto Joule): $E = Pt$. Elettrobisturi, stufe, lampadine a incandescenza. kWh = unità di energia.`),
    L('Circuiti', R`• **Serie**: stessa corrente; $R_{eq} = R_1 + R_2 + \dots$; le tensioni si sommano e si ripartiscono in proporzione a R.
• **Parallelo**: stessa tensione; $\dfrac{1}{R_{eq}} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dots$; le correnti si ripartiscono in proporzione inversa a R. Due resistenze uguali in parallelo: $R/2$.
**Leggi di Kirchhoff**: la somma delle correnti in un nodo è zero (conservazione della carica); la somma delle d.d.p. in una maglia è zero (conservazione dell’energia).
Amperometro in serie (resistenza quasi nulla), voltmetro in parallelo (resistenza altissima).`),
  ],

  'f6-condensatori': [
    L('Capacità', R`Un condensatore è formato da due conduttori (armature) con cariche $+Q$ e $-Q$.
$$C = \frac{Q}{V}\quad(\text{farad, F} = \mathrm{C/V})$$
La capacità dipende solo dalla geometria e dal dielettrico, non da Q o V.`),
    L('Condensatore piano e dielettrico', R`$$C = \varepsilon_0\varepsilon_r\frac{A}{d},\qquad \varepsilon_0 = 8{,}85\times10^{-12}\ \mathrm{F/m}$$
Aumenta con l’area, diminuisce con la distanza. Inserendo un **dielettrico** la capacità aumenta di $\varepsilon_r$ volte. Campo tra le armature: $E = V/d$ uniforme. La **membrana cellulare** si comporta come un condensatore (circa 1 µF/cm²).`),
    L('Energia', R`$$U = \tfrac12QV = \tfrac12CV^2 = \frac{Q^2}{2C}$$
Il **defibrillatore** accumula energia in un condensatore e la scarica in pochi millisecondi.`),
    L('Collegamenti', R`• **Parallelo** (stessa V): $C_{eq} = C_1 + C_2 + \dots$ (si somma come le resistenze in serie).
• **Serie** (stessa Q): $\dfrac{1}{C_{eq}} = \dfrac{1}{C_1} + \dfrac{1}{C_2} + \dots$ (minore della più piccola).
Attenzione: è il **contrario** delle resistenze.`),
  ],

  'f6-magnetismo': [
    L('Il campo magnetico', R`Le calamite hanno poli **nord e sud** inseparabili (non esistono monopoli); poli uguali si respingono. Il campo magnetico $\vec B$ si misura in **tesla** (T). Linee di campo chiuse, uscenti dal nord.
**Oersted**: una **corrente** genera un campo magnetico. Filo rettilineo: linee circolari concentriche (regola della mano destra), $B = \dfrac{\mu_0 i}{2\pi r}$, $\mu_0 = 4\pi\times10^{-7}$ T·m/A. Solenoide: campo uniforme interno $B = \mu_0 n i$. Le cariche **in moto** sono la sorgente del magnetismo.`),
    L('Forza di Lorentz', R`$$\vec F = q\vec v\times\vec B,\qquad F = qvB\sin\theta$$
• nulla se la carica è ferma o si muove parallela a B;
• **perpendicolare alla velocità** → **non compie lavoro**, non cambia il modulo della velocità;
• Su un **filo** percorso da corrente: $F = iLB\sin\theta$. Due fili paralleli con correnti concordi si **attraggono**, discordi si respingono.`),
    L('Moto circolare', R`Una carica che entra perpendicolarmente in un campo uniforme descrive una **circonferenza**:
$$qvB = \frac{mv^2}{r}\Rightarrow r = \frac{mv}{qB},\qquad T = \frac{2\pi m}{qB}$$
Il periodo non dipende dalla velocità. Applicazioni: **spettrometro di massa** (separa ioni per m/q), ciclotrone.`),
    L('Induzione elettromagnetica', R`**Flusso magnetico**: $\Phi = BA\cos\theta$ (weber, Wb = T·m²).
**Legge di Faraday-Neumann-Lenz**:
$$\varepsilon = -\frac{\Delta\Phi}{\Delta t}$$
Una f.e.m. (e quindi una corrente indotta) nasce **solo se il flusso varia** (varia B, l’area o l’orientamento). **Lenz**: la corrente indotta ha verso tale da **opporsi alla variazione** di flusso che l’ha generata (conservazione dell’energia). Applicazioni: generatori, trasformatori, **risonanza magnetica**, stimolazione magnetica transcranica.`),
  ],

  'f7-em': [
    L('Onde elettromagnetiche', R`Campi elettrico e magnetico **oscillanti**, perpendicolari tra loro e alla direzione di propagazione (onde **trasversali**); si propagano anche **nel vuoto** con velocità
$$c = \lambda f = 3\times10^8\ \mathrm{m/s}$$
Nei mezzi materiali la velocità è minore ($v = c/n$). Sono prodotte da cariche accelerate.`),
    L('Spettro', R`In ordine di **frequenza crescente** (λ decrescente, energia crescente):
**onde radio → microonde → infrarosso → visibile (rosso ~700 nm … violetto ~400 nm) → ultravioletto → raggi X → raggi γ**.
Usi medici: radio (RM), microonde (diatermia), IR (termografia), visibile, UV (sterilizzazione), X (radiografia, TC), γ (medicina nucleare, radioterapia).`),
    L('Fotoni', R`La radiazione EM è **quantizzata** in fotoni, ciascuno con energia
$$E = hf = \frac{hc}{\lambda},\qquad h = 6{,}63\times10^{-34}\ \mathrm{J\,s}$$
Più alta la frequenza, più energetico il fotone; l’**intensità** dipende invece dal **numero** di fotoni. Effetto fotoelettrico: l’emissione di elettroni dipende dalla frequenza, non dall’intensità.`),
    L('Radiazioni ionizzanti e non', R`Sono **ionizzanti** le radiazioni con energia sufficiente a strappare elettroni (sopra ~10 eV): **UV lontano, raggi X, raggi γ** e radiazioni corpuscolari (α, β, neutroni). Possono danneggiare il DNA. **Non ionizzanti**: radio, microonde, IR, visibile (effetti principalmente termici).
Dosimetria: dose assorbita in **gray** (Gy = J/kg); dose equivalente in **sievert** (Sv), che tiene conto del tipo di radiazione.`),
    L('Legge di Lambert-Beer', R`Attraversando un mezzo assorbente l’intensità diminuisce **esponenzialmente**:
$$I = I_0e^{-\mu x}$$
In soluzione (spettrofotometria): **assorbanza** $A = \log_{10}(I_0/I) = \varepsilon\,c\,l$ — proporzionale alla **concentrazione** e al cammino ottico. **Spessore emivalente**: $x_{1/2} = \ln2/\mu$ (dimezza l’intensità). Trasmittanza $T = I/I_0$; A = 1 ↔ T = 10%, A = 2 ↔ T = 1%.`),
  ],

  'f7-radio': [
    L('Nuclei e isotopi', R`Il nucleo contiene **Z protoni** (numero atomico) e **N neutroni**; **A = Z + N** (numero di massa). **Isotopi**: stesso Z, diverso N (es. ¹²C, ¹⁴C). Notazione $^{A}_{Z}\mathrm X$. I nuclei con rapporto N/Z sbilanciato sono **instabili** e decadono emettendo radiazione.`),
    L('Decadimenti', R`| Decadimento | Particella | Variazione | Penetrazione |
|---|---|---|---|
| **α** | nucleo di elio $^4_2\mathrm{He}$ | A − 4, Z − 2 | bassissima (foglio di carta), molto ionizzante |
| **β⁻** | elettrone (+ antineutrino); n → p | A uguale, **Z + 1** | media (pochi mm di alluminio) |
| **β⁺** | positrone (+ neutrino); p → n | A uguale, **Z − 1** | media; annichila → 2 γ da 511 keV (PET) |
| **γ** | fotone ad alta energia | nessuna (diseccitazione) | alta (piombo, cemento) |

Nelle equazioni nucleari si conservano **A** e **Z** (somme).`),
    L('Legge del decadimento', R`Il decadimento è un processo **casuale**; il numero di nuclei diminuisce esponenzialmente:
$$N(t) = N_0e^{-\lambda t} = N_0\left(\tfrac12\right)^{t/T_{1/2}}$$
**Attività**: $A = \lambda N$ (decadimenti al secondo, **becquerel** Bq; 1 Ci = $3{,}7\times10^{10}$ Bq).
**Emivita** (tempo di dimezzamento): $T_{1/2} = \dfrac{\ln2}{\lambda} \approx \dfrac{0{,}693}{\lambda}$. Dopo n emivite resta $1/2^n$ (dopo 3 → 12,5%; dopo 10 → circa 1/1000).
Vita media $\tau = 1/\lambda$. Esempi: ¹⁴C 5730 anni (datazione), ⁹⁹ᵐTc 6 h (diagnostica), ¹³¹I 8 giorni (tiroide), ¹⁸F 110 min (PET).`),
  ],

  'f7-ottica': [
    L('Riflessione', R`Il raggio incidente, il riflesso e la normale stanno nello stesso piano e l’**angolo di riflessione è uguale all’angolo di incidenza** (misurati dalla normale). Specchio piano: immagine virtuale, dritta, uguale, simmetrica.`),
    L('Rifrazione', R`**Indice di rifrazione**: $n = c/v \ge 1$ (aria ≈ 1, acqua 1,33, vetro ≈ 1,5). Passando da un mezzo all’altro la **frequenza non cambia**, cambiano velocità e lunghezza d’onda ($\lambda = \lambda_0/n$).
**Legge di Snell**: $n_1\sin\theta_1 = n_2\sin\theta_2$. Entrando in un mezzo più rifrangente il raggio si **avvicina** alla normale. **Dispersione**: n dipende da λ (prisma, arcobaleno).`),
    L('Riflessione totale', R`Passando da un mezzo più rifrangente a uno meno rifrangente ($n_1 > n_2$), oltre l’**angolo limite**
$$\sin\theta_L = \frac{n_2}{n_1}$$
la luce viene tutta riflessa. Applicazioni: **fibre ottiche** ed **endoscopi**, prismi. (Vetro-aria: θ_L ≈ 42°.)`),
    L('Lenti sottili', R`Lente **convergente** (più spessa al centro): raggi paralleli all’asse convergono nel **fuoco** a distanza f.
**Potere diottrico**: $P = 1/f$ (**diottrie**, D = m⁻¹); lenti a contatto sommano i poteri.
**Equazione dei punti coniugati**:
$$\frac1p + \frac1q = \frac1f,\qquad G = \frac{q}{p}$$
• $p > 2f$: immagine reale, capovolta, rimpicciolita (occhio, macchina fotografica);
• $p = 2f$: reale, capovolta, uguale;
• $f < p < 2f$: reale, capovolta, ingrandita (proiettore);
• $p < f$: **virtuale**, dritta, ingrandita (lente d’ingrandimento).
Occhio: cristallino convergente; **miopia** corretta con lenti divergenti (P < 0), **ipermetropia** e presbiopia con lenti convergenti.`),
  ],
}
