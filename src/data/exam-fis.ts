import { q, n, b } from './dsl'
import type { Question } from './types'

/** Domande in stile prova ufficiale (5 opzioni, rapporti, completamenti numerici) — Fisica. */
export const EXAM_FIS: Record<string, Question[]> = {
  'f1-misure': [
    q('formule', 'si', 'Le dimensioni della potenza sono:', ['$[ML^2T^{-3}]$', '$[ML^2T^{-2}]$', '$[MLT^{-2}]$', '$[ML^{-1}T^{-2}]$', '$[ML^2T^{-1}]$'], 'P = E/t: energia $[ML^2T^{-2}]$ divisa per un tempo.'),
    q('formule', 'si', 'Quale delle seguenti relazioni è dimensionalmente FALSA (v velocità, a accelerazione, t tempo, s spazio, m massa, F forza)?', ['$v = a\\cdot s$', '$s = \\tfrac12 a t^2$', '$v^2 = 2as$', '$F\\,t = m\\,v$', '$F\\,s = \\tfrac12 m v^2$'], 'a·s ha dimensioni $L^2T^{-2}$, cioè di una velocità al quadrato.'),
    q('formule', 'si', 'L’unità di misura della pressione nel SI equivale a:', ['$\\mathrm{kg\\,m^{-1}\\,s^{-2}}$', '$\\mathrm{kg\\,m\\,s^{-2}}$', '$\\mathrm{kg\\,m^2\\,s^{-2}}$', '$\\mathrm{N\\,m}$', '$\\mathrm{J\\,s}$'], 'Pa = N/m² = (kg m s⁻²)/m².'),
    q('applicazione', 'conv', 'Una densità di 1,2 g/cm³ corrisponde a:', ['1200 kg/m³', '12 kg/m³', '0,0012 kg/m³', '120 kg/m³', '1,2 kg/m³'], '1 g/cm³ = 1000 kg/m³.'),
    q('teoria', 'estint', 'Quale grandezza è intensiva?', ['la temperatura', 'la massa', 'il volume', 'l’energia interna', 'la quantità di moto'], 'Non dipende dalla quantità di materia.'),
    b('applicazione', 'conv', 'Una superficie di 25 cm² espressa in m² vale 25 × 10 elevato a ____.', ['-4', '−4'], '1 cm² = 10⁻⁴ m².'),
    n('applicazione', 'conv', 'Una velocità di 108 km/h espressa in m/s vale:', 30, 'm/s', '108/3,6 = 30.', 0.001),
  ],
  'f1-vettori': [
    q('teoria', 'prod', 'Il prodotto scalare di due vettori perpendicolari è:', ['zero', 'massimo', 'uguale al prodotto dei moduli', 'un vettore perpendicolare a entrambi', 'negativo'], 'cos 90° = 0.'),
    q('teoria', 'prod', 'Il prodotto vettoriale di due vettori:', ['è perpendicolare al piano dei due vettori', 'è uno scalare', 'è massimo quando i vettori sono paralleli', 'è commutativo', 'giace nel piano dei due vettori'], 'Modulo ab sin θ, regola della mano destra.'),
    n('applicazione', 'somma', 'Due spostamenti perpendicolari di 6 m e 8 m hanno risultante di modulo:', 10, 'm', '√(36 + 64) = 10.', 0.001),
    q('applicazione', 'comp', 'Una forza di 10 N forma un angolo di 60° con l’asse x. La sua componente x vale:', ['5 N', '8,7 N', '10 N', '0 N', '6 N'], '10 · cos 60° = 5 N.'),
  ],
  'f2-cinematica': [
    q('applicazione', 'mrua', 'Un’auto frena con decelerazione costante. Se la velocità iniziale raddoppia, lo spazio di frenata:', ['quadruplica', 'raddoppia', 'resta uguale', 'si dimezza', 'aumenta di √2 volte'], 'Δx = v²/(2a).'),
    q('teoria', 'caduta', 'Nel punto più alto della traiettoria di un sasso lanciato verticalmente verso l’alto:', ['la velocità è nulla e l’accelerazione vale g', 'velocità e accelerazione sono nulle', 'l’accelerazione è nulla', 'la velocità è massima', 'l’accelerazione cambia verso'], 'g agisce sempre.'),
    n('applicazione', 'mru', 'Un corpo si muove secondo la legge oraria x(t) = 3 + 4t (SI). La sua velocità in m/s è:', 4, 'm/s', 'Coefficiente di t.', 0.001),
    n('applicazione', 'caduta', 'Un oggetto cade da fermo per 2 s (g = 10 m/s²). La distanza percorsa è:', 20, 'm', '½ g t² = 5 · 4.', 0.001),
    b('teoria', 'vel', 'La pendenza del grafico posizione-tempo rappresenta la ____.', ['velocità', 'velocita'], 'Istantanea se tangente.'),
  ],
  'f2-parabolico': [
    q('teoria', 'parab', 'In assenza di attrito, la gittata di un proiettile è massima per un angolo di lancio di:', ['45°', '30°', '60°', '90°', '0°'], 'sin 2θ = 1.'),
    q('applicazione', 'circ', 'In un moto circolare uniforme, raddoppiando la velocità a raggio costante l’accelerazione centripeta:', ['quadruplica', 'raddoppia', 'si dimezza', 'resta uguale', 'diventa nulla'], 'a = v²/r.'),
    n('applicazione', 'circ', 'Una ruota compie 5 giri al secondo. Il suo periodo, in secondi, è:', 0.2, 's', 'T = 1/f.', 0.001),
  ],
  'f2-dinamica': [
    q('applicazione', 'newton', 'Una persona di 70 kg è in un ascensore che accelera verso l’alto con a = 2 m/s² (g = 10). La bilancia segna una forza di:', ['840 N', '700 N', '560 N', '140 N', '980 N'], 'N = m(g + a).'),
    q('teoria', 'newton', 'Le forze di azione e reazione:', ['agiscono su corpi diversi e non si annullano', 'agiscono sullo stesso corpo e si annullano', 'esistono solo nei corpi in quiete', 'hanno moduli diversi', 'hanno lo stesso verso'], 'Terzo principio.'),
    q('applicazione', 'peso', 'Se la distanza tra due masse triplica, la forza gravitazionale diventa:', ['1/9', '1/3', '3 volte', '9 volte', 'invariata'], '1/r².'),
    n('applicazione', 'hooke', 'Una molla con k = 200 N/m è allungata di 5 cm. La forza elastica vale (in N):', 10, 'N', '200 · 0,05.', 0.001),
  ],
  'f2-energia': [
    q('teoria', 'lavoro', 'Il lavoro della forza centripeta in un moto circolare uniforme è:', ['nullo', 'positivo', 'negativo', 'uguale a mv²', 'massimo'], 'Forza perpendicolare allo spostamento.'),
    q('applicazione', 'pot', 'Un corpo cade da un’altezza h senza attrito. Se h quadruplica, la velocità all’arrivo:', ['raddoppia', 'quadruplica', 'resta uguale', 'diventa 16 volte', 'si dimezza'], 'v = √(2gh).'),
    n('applicazione', 'lavoro', 'Un motore compie 6000 J di lavoro in 2 minuti. La potenza media è (in W):', 50, 'W', '6000/120.', 0.001),
    b('teoria', 'ek', 'Il lavoro totale compiuto su un corpo è uguale alla variazione della sua energia ____.', ['cinetica'], 'Teorema dell’energia cinetica.'),
  ],
  'f2-impulso': [
    q('teoria', 'cons', 'In un urto completamente anelastico in un sistema isolato si conserva:', ['solo la quantità di moto', 'solo l’energia cinetica', 'sia quantità di moto sia energia cinetica', 'nessuna delle due', 'solo la velocità'], 'Parte di K si dissipa.'),
    n('applicazione', 'p', 'Una forza costante di 20 N agisce per 0,5 s su un corpo. L’impulso (in N·s) vale:', 10, 'N·s', 'I = FΔt.', 0.001),
    n('applicazione', 'cons', 'Un carrello di 2 kg a 3 m/s urta e si aggancia a uno fermo di 1 kg. La velocità finale (m/s) è:', 2, 'm/s', '6/3.', 0.001),
  ],
  'f2-rigido': [
    q('teoria', 'leve', 'L’avambraccio flesso dal bicipite che regge un peso nella mano è una leva di:', ['terzo genere, svantaggiosa', 'primo genere, vantaggiosa', 'secondo genere, vantaggiosa', 'secondo genere, svantaggiosa', 'terzo genere, vantaggiosa'], 'Forza tra fulcro e resistenza.'),
    q('formule', 'mom', 'L’unità di misura del momento torcente nel SI è:', ['N·m', 'J/s', 'N/m', 'kg·m/s', 'W'], 'Pur coincidendo dimensionalmente con il joule, si esprime in N·m.'),
    n('applicazione', 'mom', 'Una forza di 40 N è applicata perpendicolarmente a 0,25 m dall’asse. Il momento vale (N·m):', 10, 'N·m', '40 · 0,25.', 0.001),
  ],
  'f3-statica': [
    q('applicazione', 'stevino', 'A quale profondità in acqua (ρ = 1000 kg/m³, g = 10) la pressione idrostatica vale circa 1 atm (10⁵ Pa)?', ['10 m', '1 m', '100 m', '76 cm', '0,76 m'], 'h = p/(ρg).'),
    q('teoria', 'stevino', 'La pressione sul fondo di recipienti diversi riempiti con lo stesso liquido alla stessa altezza:', ['è uguale indipendentemente dalla forma', 'è maggiore nel recipiente più largo', 'dipende dal volume di liquido', 'è maggiore nel recipiente più stretto', 'dipende dal peso totale del liquido'], 'Paradosso idrostatico.'),
    n('applicazione', 'pascal', 'In un torchio idraulico i pistoni hanno aree 10 cm² e 200 cm². Con 50 N sul piccolo, la forza sul grande (N) è:', 1000, 'N', '50 · 20.', 0.001),
    b('teoria', 'misura', 'La pressione atmosferica standard sostiene una colonna di mercurio alta ____ mm.', ['760'], 'Esperimento di Torricelli.'),
  ],
  'f3-archimede': [
    q('applicazione', 'gall', 'Un corpo di densità 800 kg/m³ galleggia in acqua. La frazione del suo volume immersa è:', ['80%', '20%', '100%', '8%', '50%'], 'ρc/ρf.'),
    q('teoria', 'spinta', 'La spinta di Archimede su un corpo completamente immerso dipende:', ['dal volume del corpo e dalla densità del fluido', 'dalla massa del corpo', 'dalla profondità di immersione', 'dalla densità del corpo', 'dalla forma del corpo'], 'S = ρf g V.'),
    n('applicazione', 'spinta', 'Un oggetto di 2 L completamente immerso in acqua (g = 10 m/s²) riceve una spinta di (in N):', 20, 'N', '1000 · 10 · 0,002.', 0.001),
  ],
  'f3-bernoulli': [
    q('applicazione', 'portata', 'In un condotto il diametro si dimezza. La velocità del fluido:', ['quadruplica', 'raddoppia', 'si dimezza', 'resta uguale', 'diventa 8 volte'], 'v ∝ 1/r².'),
    q('teoria', 'stenosi', 'In corrispondenza di una stenosi arteriosa:', ['la velocità aumenta e la pressione diminuisce', 'velocità e pressione aumentano', 'la velocità diminuisce e la pressione aumenta', 'la portata aumenta', 'la portata diminuisce'], 'Continuità + Bernoulli.'),
    n('applicazione', 'portata', 'Una portata di 6 L/min scorre in un tubo di sezione 2 cm². La velocità vale (in cm/s):', 50, 'cm/s', '6000 cm³/60 s = 100 cm³/s; 100/2 = 50.', 0.001),
    b('teoria', 'portata', 'Il prodotto tra sezione e velocità di un fluido si chiama ____.', ['portata'], 'Q = A v.'),
  ],
  'f3-viscosita': [
    q('applicazione', 'pois', 'Se il raggio di un vaso si dimezza (a parità di Δp, η e L), la portata secondo Poiseuille diventa:', ['1/16', '1/2', '1/4', '1/8', '16 volte'], 'Q ∝ r⁴.'),
    q('applicazione', 'rserie', 'Due resistenze idrauliche uguali R poste in parallelo equivalgono a:', ['R/2', '2R', 'R', 'R²', '4R'], '1/R + 1/R.'),
    q('teoria', 'visc', 'Nel moto laminare in un tubo, la velocità del fluido è:', ['massima al centro e nulla alle pareti', 'uniforme in tutta la sezione', 'massima alle pareti', 'nulla al centro', 'indipendente dalla viscosità'], 'Profilo parabolico.'),
  ],
  'f3-superficie': [
    q('teoria', 'laplace', 'Per la legge di Laplace, a parità di tensione superficiale, una bolla più piccola ha pressione interna:', ['maggiore', 'minore', 'uguale', 'nulla', 'negativa'], 'Δp = 2τ/r.'),
    q('formule', 'tens', 'L’unità di misura della tensione superficiale è:', ['N/m', 'N/m²', 'N·m', 'Pa·s', 'J'], 'Forza per unità di lunghezza (= J/m²).'),
    q('teoria', 'capill', 'In un capillare l’altezza di risalita dell’acqua è:', ['inversamente proporzionale al raggio del tubo', 'proporzionale al raggio', 'indipendente dal raggio', 'proporzionale alla densità', 'proporzionale a g'], 'Jurin.'),
  ],
  'f4-onde': [
    q('applicazione', 'grand', 'Un’onda ha frequenza 500 Hz e velocità 340 m/s. La lunghezza d’onda è:', ['0,68 m', '1,47 m', '170 m', '0,34 m', '6,8 m'], 'λ = v/f.'),
    q('teoria', 'grand', 'Quando un’onda passa da un mezzo a un altro resta invariata:', ['la frequenza', 'la velocità', 'la lunghezza d’onda', 'l’ampiezza', 'l’intensità'], 'La fissa la sorgente.'),
    q('applicazione', 'arm', 'Se la massa appesa a una molla quadruplica, il periodo di oscillazione:', ['raddoppia', 'quadruplica', 'si dimezza', 'resta invariato', 'diventa 1/4'], 'T ∝ √m.'),
    b('teoria', 'tipi', 'Le onde sonore nell’aria sono onde ____.', ['longitudinali', 'longitudinale'], 'Compressioni e rarefazioni.'),
  ],
  'f4-suono': [
    q('teoria', 'intens', 'L’energia trasportata da un’onda è proporzionale:', ['al quadrato dell’ampiezza', 'all’ampiezza', 'alla radice dell’ampiezza', 'all’inverso dell’ampiezza', 'al cubo dell’ampiezza'], 'Raddoppiando A, l’intensità quadruplica.'),
    q('applicazione', 'intens', 'Allontanandosi da una sorgente puntiforme da 2 m a 6 m, l’intensità diventa:', ['1/9 di quella iniziale', '1/3', '1/6', '1/36', '3 volte'], 'I ∝ 1/r².'),
    q('applicazione', 'db', 'Un aumento di 20 dB del livello sonoro corrisponde a un’intensità:', ['100 volte maggiore', '20 volte maggiore', '2 volte maggiore', '10 volte maggiore', '200 volte maggiore'], '10 dB = ×10.'),
    n('applicazione', 'db', 'Un suono ha intensità 10⁻⁶ W/m² (I₀ = 10⁻¹² W/m²). Il livello in dB è:', 60, 'dB', '10 log 10⁶.', 0.001),
    b('teoria', 'doppler', 'Se una sorgente sonora si avvicina all’osservatore, la frequenza percepita ____.', ['aumenta', 'cresce'], 'Effetto Doppler.'),
  ],
  'f5-gas': [
    q('applicazione', 'gas', 'Un gas perfetto a volume costante passa da 300 K a 600 K. La pressione:', ['raddoppia', 'si dimezza', 'resta uguale', 'quadruplica', 'aumenta di 300 Pa'], 'p/T costante.'),
    q('teoria', 'sistema', 'Quale delle seguenti NON è una funzione di stato?', ['il calore', 'l’energia interna', 'l’entalpia', 'l’entropia', 'l’energia libera'], 'Dipende dal percorso.'),
    n('applicazione', 'temp', 'Una temperatura di 37 °C corrisponde a (in K, arrotondando 273):', 310, 'K', '37 + 273.', 0.001),
  ],
  'f5-calore': [
    q('applicazione', 'specifico', 'Per scaldare 2 kg d’acqua (c ≈ 4200 J/(kg·K)) da 20 °C a 70 °C servono:', ['420 kJ', '42 kJ', '210 kJ', '840 kJ', '4,2 kJ'], '2 · 4200 · 50.'),
    q('teoria', 'trasm', 'L’unico meccanismo di trasmissione del calore possibile nel vuoto è:', ['l’irraggiamento', 'la conduzione', 'la convezione', 'l’evaporazione', 'la diffusione'], 'Onde elettromagnetiche.'),
    q('teoria', 'latente', 'Durante la fusione del ghiaccio a pressione costante, la temperatura:', ['resta costante', 'aumenta', 'diminuisce', 'oscilla', 'aumenta proporzionalmente al calore'], 'Il calore rompe i legami.'),
    b('teoria', 'latente', 'Il calore necessario per fondere un chilogrammo di sostanza si chiama calore ____ di fusione.', ['latente'], 'Q = mλ.'),
  ],
  'f5-primo': [
    q('teoria', 'trasf', 'In una trasformazione isocora di un gas perfetto:', ['il lavoro è nullo e il calore scambiato è uguale a ΔU', 'ΔU = 0', 'Q = 0', 'la pressione resta costante', 'Q = W'], 'V costante.'),
    q('teoria', 'trasf', 'In una trasformazione isoterma di un gas perfetto:', ['ΔU = 0 e Q = W', 'W = 0', 'Q = 0', 'ΔU = Q', 'la pressione è costante'], 'U dipende solo da T.'),
    n('applicazione', 'primo', 'Un gas assorbe 500 J di calore e compie 200 J di lavoro. La variazione di energia interna (J) è:', 300, 'J', 'ΔU = Q − W.', 0.001),
    n('applicazione', 'trasf', 'Un gas si espande a pressione costante di 10⁵ Pa da 2 L a 5 L. Il lavoro compiuto (J) è:', 300, 'J', '10⁵ · 3·10⁻³.', 0.001),
  ],
  'f5-secondo': [
    q('applicazione', 'macchine', 'Il rendimento massimo di una macchina che lavora tra 600 K e 300 K è:', ['50%', '100%', '33%', '25%', '67%'], '1 − 300/600.'),
    q('teoria', 'entropia', 'In un sistema isolato, durante una trasformazione irreversibile l’entropia:', ['aumenta', 'diminuisce', 'resta costante', 'si annulla', 'può aumentare o diminuire'], 'Secondo principio.'),
    q('applicazione', 'entropia', 'La variazione di entropia nella fusione di una massa m di ghiaccio a 0 °C vale:', ['$m\\lambda_f / T$ con T = 273 K', '$m\\lambda_f \\cdot T$', 'zero', '$mc\\Delta T$', '$m\\lambda_f/T$ con T = 0 °C'], 'ΔS = Q/T, T in kelvin.'),
  ],
  'f6-coulomb': [
    q('applicazione', 'coulomb', 'Se entrambe le cariche raddoppiano e la distanza raddoppia, la forza di Coulomb:', ['resta uguale', 'raddoppia', 'quadruplica', 'si dimezza', 'diventa 1/4'], '4/4 = 1.'),
    q('teoria', 'carica', 'La carica elettrica:', ['è quantizzata e si conserva', 'può essere creata per strofinio', 'è continua', 'si misura in volt', 'ha sempre segno positivo'], 'Multipli di e.'),
    q('formule', 'campo', 'L’unità di misura del campo elettrico può essere espressa come:', ['V/m', 'V·m', 'C/N', 'J/C', 'A/m'], 'N/C = V/m.'),
  ],
  'f6-potenziale': [
    n('applicazione', 'pot', 'Il lavoro per spostare una carica di 2 μC attraverso una d.d.p. di 100 V vale (in μJ):', 200, 'μJ', 'W = qΔV.', 0.001),
    q('teoria', 'cond', 'All’interno di un conduttore in equilibrio elettrostatico il campo elettrico è:', ['nullo', 'massimo', 'uguale a quello esterno', 'radiale', 'uniforme e diverso da zero'], 'Le cariche si dispongono in superficie.'),
    q('applicazione', 'pot', 'In un campo uniforme di 500 V/m, tra due punti distanti 2 cm lungo le linee di campo la d.d.p. vale:', ['10 V', '250 V', '1000 V', '25 V', '0,01 V'], 'ΔV = E d.'),
  ],
  'f6-corrente': [
    q('applicazione', 'ohm', 'Raddoppiando il diametro di un filo (stessa lunghezza e materiale) la resistenza:', ['diventa 1/4', 'si dimezza', 'raddoppia', 'quadruplica', 'resta uguale'], 'R ∝ 1/A ∝ 1/d².'),
    q('applicazione', 'reti', 'Tre resistenze da 6 Ω in parallelo equivalgono a:', ['2 Ω', '18 Ω', '6 Ω', '3 Ω', '1/2 Ω'], '6/3.'),
    n('applicazione', 'joule', 'Una resistenza di 10 Ω è percorsa da 2 A. La potenza dissipata (W) è:', 40, 'W', 'P = R i².', 0.001),
    n('applicazione', 'ohm', 'Una d.d.p. di 12 V applicata a 4 Ω produce una corrente di (A):', 3, 'A', 'i = V/R.', 0.001),
  ],
  'f6-condensatori': [
    n('applicazione', 'cap', 'Un condensatore da 5 μF è sottoposto a 20 V. La carica accumulata (μC) è:', 100, 'μC', 'Q = CV.', 0.001),
    q('applicazione', 'cap', 'Se si dimezza la distanza tra le armature di un condensatore piano, la capacità:', ['raddoppia', 'si dimezza', 'quadruplica', 'resta uguale', 'diventa 1/4'], 'C ∝ 1/d.'),
    q('applicazione', 'colleg', 'Due condensatori da 4 μF in serie equivalgono a:', ['2 μF', '8 μF', '4 μF', '16 μF', '1 μF'], 'Serie: si sommano gli inversi.'),
  ],
  'f6-magnetismo': [
    q('teoria', 'lorentz', 'La forza di Lorentz su una carica in moto in un campo magnetico:', ['è perpendicolare alla velocità e non compie lavoro', 'è parallela alla velocità', 'aumenta l’energia cinetica', 'agisce anche su cariche ferme', 'è sempre nulla'], 'F = qv×B.'),
    q('teoria', 'induzione', 'Una corrente indotta in una spira nasce quando:', ['varia il flusso magnetico concatenato', 'il campo magnetico è intenso e costante', 'la spira è ferma in un campo uniforme', 'la spira è di materiale isolante', 'il campo è parallelo al piano della spira e costante'], 'Faraday-Neumann.'),
    b('teoria', 'induzione', 'Il verso della corrente indotta si oppone alla variazione di flusso che la genera: è la legge di ____.', ['lenz'], 'Conservazione dell’energia.'),
  ],
  'f7-em': [
    q('teoria', 'spettro', 'Quale radiazione ha la frequenza più alta?', ['raggi γ', 'ultravioletto', 'raggi X', 'visibile', 'microonde'], 'Ordine: radio < micro < IR < vis < UV < X < γ.'),
    q('applicazione', 'onde', 'Se la lunghezza d’onda di un fotone si dimezza, la sua energia:', ['raddoppia', 'si dimezza', 'quadruplica', 'resta uguale', 'diventa 1/4'], 'E = hc/λ.'),
    q('applicazione', 'lb', 'Una soluzione ha assorbanza 1. La frazione di luce trasmessa è:', ['10%', '1%', '90%', '50%', '37%'], 'A = log(I₀/I).'),
  ],
  'f7-radio': [
    q('applicazione', 'legge', 'Dopo 3 tempi di dimezzamento, la frazione di nuclei radioattivi rimasti è:', ['1/8', '1/3', '1/6', '1/9', '1/16'], '(1/2)³.'),
    q('teoria', 'decad', 'Nel decadimento β⁻:', ['Z aumenta di 1 e A resta invariato', 'A diminuisce di 4', 'Z diminuisce di 1', 'non cambia nulla', 'si emette un nucleo di elio'], 'n → p + e⁻ + ν̄.'),
    n('applicazione', 'legge', 'Un isotopo ha emivita 6 h. Dopo 24 h rimane una frazione pari a 1 su:', 16, '', '24/6 = 4 emivite → 1/16.', 0.001),
    b('teoria', 'decad', 'La radiazione meno penetrante, fermata da un foglio di carta, è la radiazione ____.', ['alfa', 'α'], 'Nuclei di elio.'),
  ],
  'f7-ottica': [
    q('teoria', 'rifr', 'Passando dall’aria all’acqua, la luce:', ['diminuisce la velocità e si avvicina alla normale', 'aumenta la velocità', 'cambia frequenza', 'si allontana dalla normale', 'non devia mai'], 'n maggiore.'),
    q('applicazione', 'lenti', 'Una lente convergente ha distanza focale 25 cm. Il suo potere diottrico è:', ['+4 D', '+0,25 D', '+25 D', '−4 D', '+2,5 D'], 'P = 1/f in metri.'),
    q('teoria', 'rifr', 'La riflessione totale può avvenire quando la luce passa:', ['da un mezzo più rifrangente a uno meno rifrangente, oltre l’angolo limite', 'da un mezzo meno rifrangente a uno più rifrangente', 'solo nel vuoto', 'per qualsiasi angolo', 'solo con incidenza normale'], 'Fibre ottiche.'),
    n('applicazione', 'lenti', 'Un oggetto è a 30 cm da una lente convergente con f = 10 cm. L’immagine si forma a (cm):', 15, 'cm', '1/q = 1/10 − 1/30 = 2/30.', 0.001),
  ],
}
