import { T, c, f, q, n, x, fmt, g } from './dsl'
const R = String.raw
const rad = (d: number) => (d * Math.PI) / 180

export const fis2 = [
  T('f2-cinematica', 'Cinematica rettilinea e caduta libera', [
    'Posizione, spostamento, traiettoria e legge oraria', 'Velocità media e istantanea', 'Accelerazione media e istantanea', 'Moto rettilineo uniforme', 'Moto uniformemente accelerato', 'Caduta libera',
  ], {
    prereq: ['f1-misure'],
    concepts: [
      c('vel', 'Velocità e accelerazione', 'must',
        R`Velocità media $v = \Delta x/\Delta t$; accelerazione media $a = \Delta v/\Delta t$. Le istantanee sono i limiti per $\Delta t \to 0$.`,
        'Ogni problema di moto parte da queste definizioni.',
        'Nel grafico x–t la pendenza è la velocità; nel grafico v–t la pendenza è l’accelerazione e l’area sotto la curva è lo spostamento.',
        'La legge oraria x(t) descrive la posizione nel tempo; la traiettoria è la linea percorsa nello spazio: non sono la stessa cosa.',
        'Pensare che accelerazione negativa significhi sempre “rallentare”: rallenti solo se a e v hanno verso opposto.'),
      c('mru', 'Moto rettilineo uniforme', 'must',
        R`Velocità costante, accelerazione nulla: $x = x_0 + vt$.`,
        'È il caso più semplice e la componente orizzontale del moto parabolico.',
        R`Distanza = velocità × tempo (con unità coerenti).`,
        'Il grafico x–t è una retta, quello v–t è orizzontale.',
        'Usare km/h con i secondi.'),
      c('mrua', 'Moto uniformemente accelerato', 'must',
        R`Con $a$ costante: $v = v_0 + at$, $x = x_0 + v_0t + \tfrac12at^2$, $v^2 = v_0^2 + 2a\Delta x$.`,
        'Frenate, partenze, cadute: sono gli esercizi più frequenti di cinematica.',
        R`Se il tempo non è dato né richiesto usa $v^2 = v_0^2 + 2a\Delta x$.`,
        R`Lo spazio di frenata è $d = v_0^2/(2a)$: raddoppiando la velocità quadruplica.`,
        R`Dimenticare il fattore ½ in $\tfrac12 at^2$.`),
      c('caduta', 'Caduta libera', 'must',
        R`Trascurando l’aria, ogni corpo cade con $g \approx 9{,}8\ \text{m/s}^2$ indipendentemente dalla massa.`,
        'È un MRUA con a = g: stesse formule.',
        R`Da ferma, da altezza $h$: $t = \sqrt{2h/g}$, $v = \sqrt{2gh}$.`,
        'Un corpo lanciato verso l’alto nel punto più alto ha v = 0 ma accelerazione ancora g verso il basso.',
        'Credere che un corpo più pesante cada più velocemente (nel vuoto).'),
    ],
    formulas: [
      f('mru', 'Legge oraria del MRU', R`x = x_0 + v\,t`, R`x|posizione|m;x_0|posizione iniziale|m;v|velocità|m/s;t|tempo|s`,
        'Velocità costante.', '“Velocità costante”, “moto uniforme”.', R`$t = (x - x_0)/v$`, R`$v = 15$ m/s per 4 s → 60 m`, 'Unità coerenti.'),
      f('mrua-v', 'Velocità nel MRUA', R`v = v_0 + a\,t`, R`v|velocità finale|m/s;v_0|velocità iniziale|m/s;a|accelerazione|m/s²;t|tempo|s`,
        'Accelerazione costante, tempo noto.', 'Parte da fermo, frena in t secondi.', R`$a = (v - v_0)/t$`, R`Da 0 a 20 m/s in 5 s → $a = 4$ m/s²`, 'In frenata a è opposta a v.'),
      f('mrua-x', 'Legge oraria del MRUA', R`x = x_0 + v_0 t + \tfrac12 a t^2`, R`x|posizione|m;v_0|velocità iniziale|m/s;a|accelerazione|m/s²;t|tempo|s`,
        'Posizione nel tempo con a costante.', 'Chiede lo spazio percorso dato il tempo.', R`Da fermo: $t = \sqrt{2\Delta x / a}$`, R`$a = 2$ m/s², 3 s da fermo → 9 m`, 'Il ½ si dimentica facilmente.'),
      f('mrua-v2', 'Equazione senza tempo', R`v^2 = v_0^2 + 2a\,\Delta x`, R`\Delta x|spostamento|m`,
        'Tempo né dato né richiesto.', 'Spazio di frenata, velocità dopo un tratto.', R`$\Delta x = \frac{v^2 - v_0^2}{2a}$`, R`Frenata da 20 m/s con 5 m/s²: $d = 400/10 = 40$ m`, 'In frenata a è negativa.'),
      f('caduta', 'Caduta libera da fermo', R`h = \tfrac12 g t^2 \qquad v = \sqrt{2gh}`, R`h|altezza di caduta|m;g|accelerazione di gravità (9,8)|m/s²`,
        'Oggetto lasciato cadere.', '“Lasciato cadere”, “da fermo”.', R`$t = \sqrt{2h/g}$`, R`$h = 20$ m → $v \approx 19{,}8$ m/s`, 'Massa irrilevante (senza attrito dell’aria).'),
    ],
    questions: [
      q('teoria', 'vel', 'In un grafico velocità–tempo, l’area sotto la curva rappresenta:', ['Lo spostamento', 'L’accelerazione', 'La velocità media', 'La forza'], 'Area = v·t = spostamento.'),
      q('teoria', 'caduta', 'Nel vuoto una piuma e un martello lasciati cadere insieme:', ['Arrivano a terra insieme', 'Arriva prima il martello', 'Arriva prima la piuma', 'Dipende dalla forma'], 'Accelerazione g uguale per tutti.'),
      q('formule', 'mrua', 'Quale equazione usi se non conosci il tempo?', [R`$v^2 = v_0^2 + 2a\Delta x$`, R`$v = v_0 + at$`, R`$x = x_0 + vt$`, R`$x = \tfrac12 at^2$`], 'È l’unica senza t.'),
      n('applicazione', 'mrua', 'Un’auto parte da ferma con a = 3 m/s². Velocità dopo 4 s (m/s)?', 12, 'm/s', 'v = at = 12 m/s.'),
      n('applicazione', 'caduta', 'Un oggetto cade da fermo da 5 m (g = 9,8 m/s²). Velocità all’impatto (m/s)?', 9.9, 'm/s', R`$v = \sqrt{2\cdot9{,}8\cdot5} = \sqrt{98} \approx 9{,}9$ m/s.`),
      q('teoria', 'caduta', 'Nel punto più alto di un lancio verticale:', ['v = 0 e a = g verso il basso', 'v = 0 e a = 0', 'v massima', 'a cambia verso'], 'L’accelerazione resta g.'),
      q('applicazione', 'mrua', 'Se raddoppia la velocità iniziale, lo spazio di frenata (stessa decelerazione):', ['Quadruplica', 'Raddoppia', 'Resta uguale', 'Si dimezza'], R`$d = v_0^2/2a$.`),
      n('applicazione', 'mru', 'Il sangue scorre a 0,3 m/s in un’arteria. Quanto tempo impiega a percorrere 0,6 m (s)?', 2, 's', 't = d/v = 2 s.'),
    ],
    exercises: [
      x('base', 'Partenza da fermo', (r) => {
        const a = r.pick([1.5, 2, 2.5, 3, 4]); const t = r.int(3, 10)
        return {
          text: `Un’ambulanza parte da ferma con accelerazione costante ${fmt(a)} m/s². Che velocità raggiunge dopo ${t} s?`,
          ask: ['La velocità finale', 'Lo spazio percorso', 'L’accelerazione'],
          formula: [R`$v = v_0 + at$`, R`$x = \tfrac12at^2$`, R`$v = x/t$`],
          ans: { kind: 'num', v: a * t, u: 'm/s' },
          steps: ['Da ferma: v₀ = 0.', `v = ${fmt(a)} · ${t} = ${fmt(a * t)} m/s`],
          hint: '“Da ferma” ti dà un dato: v₀ = 0.',
          errs: [[0.5 * a * t * t, 'Hai calcolato lo spazio, non la velocità.']],
        }
      }),
      x('intermedio', 'Spazio di frenata', (r) => {
        const vk = r.pick([36, 54, 72, 90]); const a = r.pick([4, 5, 6, 8]); const v = vk / 3.6
        const d = v * v / (2 * a)
        return {
          text: `Un’auto a ${vk} km/h frena con decelerazione costante di ${a} m/s². Quanti metri percorre prima di fermarsi?`,
          ask: ['Lo spazio di frenata', 'Il tempo di frenata', 'La velocità media'],
          formula: [R`$v^2 = v_0^2 + 2a\Delta x$ con $v = 0$`, R`$v = v_0 + at$`, R`$x = v_0 t$`],
          ans: { kind: 'num', v: d, u: 'm' },
          steps: [`Converti: ${vk} km/h = ${fmt(v)} m/s.`, R`$0 = v_0^2 - 2ad$ → $d = v_0^2/(2a)$`, `d = ${fmt(v)}² / (2·${a}) = ${fmt(d)} m`],
          hint: 'Il tempo non c’è: quale equazione del MRUA non lo contiene? E la velocità è in km/h…',
          errs: [[vk * vk / (2 * a), 'Non hai convertito km/h in m/s (dividi per 3,6).'], [v * v / a, 'Hai dimenticato il fattore 2 al denominatore.']],
        }
      }),
      x('esame', 'Caduta libera', (r) => {
        const h = r.pick([1.2, 2, 3.2, 5, 10, 20])
        const v = Math.sqrt(2 * g * h)
        return {
          text: `Un flacone cade da fermo da un’altezza di ${fmt(h)} m. Con che velocità tocca il suolo? (g = 9,8 m/s², trascura l’aria)`,
          ask: ['La velocità all’impatto', 'Il tempo di caduta', 'L’energia dissipata'],
          formula: [R`$v = \sqrt{2gh}$`, R`$v = gh$`, R`$v = 2gh$`],
          ans: { kind: 'num', v, u: 'm/s' },
          steps: [R`MRUA con $v_0 = 0$ e $a = g$: $v^2 = 2gh$`, `v = √(2·9,8·${fmt(h)}) = √${fmt(2 * g * h)} = ${fmt(v)} m/s`],
          hint: 'Il tempo non è dato: usa la relazione senza tempo.',
          errs: [[2 * g * h, 'Hai dimenticato la radice quadrata.'], [g * h, 'Hai usato v = gh, dimensionalmente sbagliata.'], [Math.sqrt(g * h), 'Manca il fattore 2 sotto radice.']],
        }
      }),
    ],
  }),

  T('f2-parabolico', 'Moto parabolico e moto circolare uniforme', [
    'Moto parabolico', 'Moto circolare uniforme', 'Periodo, frequenza e velocità angolare', 'Accelerazione centripeta',
  ], {
    prereq: ['f2-cinematica', 'f1-vettori'],
    concepts: [
      c('parab', 'Moto parabolico', 'must',
        R`È la composizione di un MRU orizzontale ($v_x = v_0\cos\theta$ costante) e di un MRUA verticale ($a_y = -g$). I due moti sono indipendenti.`,
        'Serve per lanci, getti e traiettorie balistiche.',
        R`Il tempo è lo stesso per i due moti: trovalo dal moto verticale e usalo in quello orizzontale.`,
        R`Gittata (stessa quota): $R = \frac{v_0^2\sin2\theta}{g}$, massima a 45°. Lancio orizzontale da quota h: $t = \sqrt{2h/g}$, $x = v_0 t$.`,
        'Pensare che nel punto più alto la velocità sia zero: è nulla solo la componente verticale.'),
      c('circ', 'Moto circolare uniforme', 'must',
        R`Modulo della velocità costante su una circonferenza. $T$ = tempo per un giro, $f = 1/T$, $\omega = 2\pi/T = 2\pi f$, $v = \omega r$.`,
        'Centrifughe, rotazioni, cariche in campo magnetico.',
        R`$a_c = \frac{v^2}{r} = \omega^2 r$, diretta verso il centro.`,
        'Anche se il modulo è costante la velocità cambia direzione: c’è accelerazione e quindi serve una forza centripeta $F = ma_c$.',
        'Dire che nel moto circolare uniforme l’accelerazione è nulla.'),
    ],
    formulas: [
      f('gittata', 'Gittata', R`R = \frac{v_0^2 \sin 2\theta}{g}`, R`R|gittata|m;v_0|velocità di lancio|m/s;\theta|angolo di lancio|°`,
        'Lancio e atterraggio alla stessa quota.', '“A che distanza ricade”.', R`$v_0 = \sqrt{Rg/\sin2\theta}$`, R`$v_0 = 10$ m/s, 45° → $R \approx 10{,}2$ m`, 'Non vale se le quote sono diverse.'),
      f('lancio-or', 'Lancio orizzontale', R`t = \sqrt{\frac{2h}{g}} \qquad x = v_0\,t`, R`h|quota di partenza|m;v_0|velocità orizzontale|m/s`,
        'Oggetto lanciato in orizzontale da un’altezza.', '“Lanciato orizzontalmente”, “rotola giù dal tavolo”.', '—', R`$h = 1{,}25$ m, $v_0 = 2$ m/s → $t \approx 0{,}5$ s, $x \approx 1$ m`, 'La velocità orizzontale non influenza il tempo di caduta.'),
      f('omega', 'Velocità angolare', R`\omega = \frac{2\pi}{T} = 2\pi f \qquad v = \omega r`, R`\omega|velocità angolare|rad/s;T|periodo|s;f|frequenza|Hz;r|raggio|m`,
        'Rotazioni, giri al minuto.', 'Giri/min (rpm), giri/s.', R`$f = \text{rpm}/60$`, R`3000 rpm → $f = 50$ Hz → $\omega \approx 314$ rad/s`, 'Convertire rpm in giri/s.'),
      f('centripeta', 'Accelerazione centripeta', R`a_c = \frac{v^2}{r} = \omega^2 r`, R`a_c|accelerazione centripeta|m/s²;r|raggio|m`,
        'Qualsiasi moto circolare.', 'Centrifuga, curva, orbita.', R`$v = \sqrt{a_c r}$`, R`$v = 10$ m/s, $r = 50$ m → 2 m/s²`, 'Raggio in metri, non in cm.'),
    ],
    questions: [
      q('teoria', 'parab', 'Nel moto parabolico (senza attrito) la componente orizzontale della velocità:', ['Resta costante', 'Aumenta', 'Diminuisce', 'Si annulla nel punto più alto'], 'Orizzontalmente non agiscono forze.'),
      q('teoria', 'parab', 'La gittata massima (stessa quota) si ottiene con un angolo di:', ['45°', '30°', '60°', '90°'], R`$\sin2\theta$ è massimo per θ = 45°.`),
      q('teoria', 'circ', 'Nel moto circolare uniforme l’accelerazione:', ['È diretta verso il centro', 'È nulla', 'È tangente alla traiettoria', 'È diretta verso l’esterno'], 'È centripeta.'),
      q('formule', 'circ', 'L’accelerazione centripeta vale:', [R`$v^2/r$`, R`$v/r$`, R`$vr$`, R`$v^2 r$`], R`$a_c = v^2/r = \omega^2 r$.`),
      n('applicazione', 'circ', 'Una centrifuga compie 10 giri al secondo. Periodo (s)?', 0.1, 's', 'T = 1/f = 0,1 s.'),
      q('applicazione', 'parab', 'Due palline partono dalla stessa altezza: una lasciata cadere, l’altra lanciata orizzontalmente. Toccano terra:', ['Insieme', 'Prima quella lanciata', 'Prima quella lasciata cadere', 'Dipende dalla massa'], 'Il moto verticale è identico.'),
      n('applicazione', 'circ', 'Un corpo ruota su r = 2 m con v = 4 m/s. Accelerazione centripeta (m/s²)?', 8, 'm/s²', '16/2 = 8 m/s².'),
    ],
    exercises: [
      x('base', 'Accelerazione centripeta', (r) => {
        const v = r.int(2, 12); const rr = r.pick([0.5, 1, 2, 4, 5])
        return {
          text: `Un corpo percorre una circonferenza di raggio ${fmt(rr)} m a velocità costante ${v} m/s. Calcola l’accelerazione centripeta.`,
          ask: ['L’accelerazione centripeta', 'Il periodo', 'La velocità angolare'],
          formula: [R`$a_c = v^2/r$`, R`$a_c = v/r$`, R`$a_c = vr$`],
          ans: { kind: 'num', v: v * v / rr, u: 'm/s²' },
          steps: [`a = v²/r = ${v}² / ${fmt(rr)} = ${fmt(v * v / rr)} m/s²`],
          hint: 'La velocità compare al quadrato.',
          errs: [[v / rr, 'Hai dimenticato il quadrato della velocità.']],
        }
      }),
      x('intermedio', 'Centrifuga da laboratorio', (r) => {
        const rpm = r.pick([1200, 3000, 6000]); const rc = r.pick([8, 10, 12, 15])
        const w = 2 * Math.PI * rpm / 60; const a = w * w * rc / 100
        return {
          text: `Una centrifuga ruota a ${rpm} giri/min; la provetta è a ${rc} cm dall’asse. Calcola l’accelerazione centripeta.`,
          ask: ['L’accelerazione centripeta in m/s²', 'Il numero di giri', 'La forza sul campione'],
          formula: [R`$a_c = \omega^2 r$ con $\omega = 2\pi f$`, R`$a_c = \omega r$`, R`$a_c = f^2 r$`],
          ans: { kind: 'num', v: a, u: 'm/s²' },
          steps: [`f = ${rpm}/60 = ${fmt(rpm / 60)} Hz`, `ω = 2πf = ${fmt(w)} rad/s`, `r = ${rc} cm = ${fmt(rc / 100)} m`, `a = ω²r = ${fmt(a)} m/s² (≈ ${fmt(a / g)} g)`],
          hint: 'Converti giri/min → Hz → rad/s, e il raggio in metri.',
          errs: [[w * w * rc, 'Hai lasciato il raggio in cm.'], [Math.pow(rpm / 60, 2) * rc / 100, 'Hai usato f al posto di ω = 2πf.']],
        }
      }),
      x('esame', 'Lancio orizzontale', (r) => {
        const h = r.pick([0.8, 1.25, 1.8, 2.45]); const v0 = r.int(2, 6)
        const t = Math.sqrt(2 * h / g); const d = v0 * t
        return {
          text: `Una pallina rotola giù da un tavolo alto ${fmt(h)} m con velocità orizzontale ${v0} m/s. A che distanza orizzontale dal bordo tocca terra?`,
          ask: ['La distanza orizzontale', 'La velocità finale', 'L’altezza massima'],
          formula: [R`$t = \sqrt{2h/g}$, poi $x = v_0 t$`, R`$x = v_0^2/g$`, R`$x = \sqrt{2gh}$`],
          ans: { kind: 'num', v: d, u: 'm' },
          steps: [`Moto verticale: t = √(2·${fmt(h)}/9,8) = ${fmt(t)} s`, `Moto orizzontale (MRU): x = ${v0} · ${fmt(t)} = ${fmt(d)} m`],
          hint: 'Il tempo di volo dipende solo dal moto verticale.',
          errs: [[v0 * v0 / g, 'Hai usato la formula della gittata, valida solo per lanci alla stessa quota.']],
        }
      }),
    ],
  }),

  T('f2-dinamica', 'Leggi della dinamica e forze', [
    'Primo principio (inerzia) ed equilibrio', 'Secondo principio', 'Terzo principio', 'Forza peso e forza gravitazionale', 'Attrito statico e dinamico', 'Tensione', 'Forza elastica e legge di Hooke',
  ], {
    prereq: ['f1-vettori', 'f2-cinematica'],
    concepts: [
      c('newton', 'I tre principi', 'must',
        R`1° Se la risultante è nulla un corpo resta fermo o in MRU. 2° $\vec{F}_{ris} = m\vec{a}$. 3° Se A agisce su B, B agisce su A con forza uguale e opposta.`,
        'Ogni problema di dinamica si risolve con il secondo principio applicato alla risultante.',
        'Disegna tutte le forze sul corpo (diagramma di corpo libero), poi somma lungo gli assi.',
        'Le forze del terzo principio agiscono su corpi diversi: per questo non si annullano tra loro.',
        'Usare in F = ma una sola forza invece della risultante.'),
      c('peso', 'Peso e gravitazione', 'must',
        R`Il peso è la forza gravitazionale $P = mg$ (N); la massa (kg) è una proprietà del corpo. In generale $F = G\frac{m_1m_2}{r^2}$, $G = 6{,}67\times10^{-11}$ N·m²/kg².`,
        'Peso e massa vengono confusi spesso nelle domande teoriche.',
        R`Su un piano orizzontale senza altre forze verticali la normale vale $N = mg$; sul piano inclinato $N = mg\cos\theta$, componente parallela $mg\sin\theta$.`,
        'La forza gravitazionale scala con 1/r²: raddoppiando la distanza diventa un quarto.',
        'Esprimere il peso in kg.'),
      c('attrito', 'Attrito', 'must',
        R`Statico: $f_s \le \mu_s N$ (impedisce l’inizio del moto). Dinamico: $f_d = \mu_d N$, opposto al moto. In genere $\mu_s > \mu_d$.`,
        'Compare in quasi tutti gli esercizi con blocchi e piani.',
        'L’attrito dipende dalla forza normale, non dall’area di contatto.',
        'Un blocco su piano inclinato resta fermo se tan θ ≤ μs.',
        R`Usare sempre $\mu_s N$ come valore dell’attrito statico: è il valore massimo, non quello effettivo.`),
      c('hooke', 'Tensione e forza elastica', 'useful',
        R`Fune ideale: trasmette la stessa tensione $T$ in tutti i punti. Molla ideale (Hooke): $F = -k\,\Delta x$, con $k$ costante elastica (N/m).`,
        'Corpi appesi, pesi su molle, tendini.',
        R`Massa appesa in equilibrio: $k\Delta x = mg$.`,
        'Molle in serie sono più cedevoli, in parallelo più rigide.',
        'Dimenticare il segno meno: la forza elastica è di richiamo.'),
    ],
    formulas: [
      f('newton2', 'Secondo principio della dinamica', R`\vec{F}_{ris} = m\,\vec{a}`, R`F_{ris}|forza risultante|N;m|massa|kg;a|accelerazione|m/s²`,
        'Collegare forze e accelerazione.', 'Data una forza e una massa, trova a (o viceversa).', R`$a = F/m$, $m = F/a$`, R`$F = 20$ N, $m = 5$ kg → $a = 4$ m/s²`, 'La forza è la risultante di tutte le forze.'),
      f('peso', 'Forza peso', R`P = m\,g`, R`P|peso|N;m|massa|kg;g|9,8|m/s²`, 'Sempre, vicino alla superficie terrestre.', 'Massa data, serve una forza.', R`$m = P/g$`, R`70 kg → 686 N`, 'Il peso si misura in N.'),
      f('grav', 'Gravitazione universale', R`F = G\frac{m_1 m_2}{r^2}`, R`G|6,67·10⁻¹¹|N·m²/kg²;r|distanza tra i centri|m`, 'Attrazione tra masse.', 'Pianeti, satelliti, variazioni con la distanza.', R`$r = \sqrt{Gm_1m_2/F}$`, 'Distanza doppia → forza ¼', 'r si misura dai centri.'),
      f('attrito', 'Attrito dinamico', R`f_d = \mu_d\,N`, R`\mu_d|coefficiente di attrito dinamico|—;N|forza normale|N`, 'Corpo che striscia.', '“Scivola”, “coefficiente di attrito”.', R`$\mu_d = f_d/N$`, R`$m = 10$ kg, $\mu = 0{,}3$ su piano → 29,4 N`, 'Sul piano inclinato N = mg cos θ.'),
      f('hooke', 'Legge di Hooke', R`F = -k\,\Delta x`, R`k|costante elastica|N/m;\Delta x|allungamento|m`, 'Molle e materiali elastici.', 'Allungamento, costante elastica.', R`$\Delta x = mg/k$ per massa appesa`, R`$k = 200$ N/m, $\Delta x = 0{,}05$ m → 10 N`, 'Allungamento in metri.'),
      f('incl', 'Piano inclinato', R`F_{\parallel} = mg\sin\theta \qquad N = mg\cos\theta`, R`\theta|inclinazione|°`, 'Corpi su rampe.', 'Angolo del piano dato.', R`Senza attrito: $a = g\sin\theta$`, R`30°: $a = 4{,}9$ m/s²`, 'Non scambiare seno e coseno.'),
    ],
    questions: [
      q('teoria', 'newton', 'Un corpo si muove di moto rettilineo uniforme. La forza risultante è:', ['Nulla', 'Costante e non nulla', 'Proporzionale alla velocità', 'Diretta come la velocità'], 'Primo principio.'),
      q('teoria', 'newton', 'Le forze di azione e reazione:', ['Agiscono su corpi diversi', 'Si annullano sempre', 'Agiscono sullo stesso corpo', 'Hanno lo stesso verso'], 'Per questo non si sommano tra loro.'),
      q('teoria', 'peso', 'Un astronauta sulla Luna rispetto alla Terra ha:', ['Stessa massa, peso minore', 'Massa e peso minori', 'Stesso peso, massa minore', 'Massa e peso invariati'], 'La massa non cambia, g lunare ≈ g/6.'),
      n('applicazione', 'newton', 'Su una massa di 4 kg agisce una risultante di 10 N. Accelerazione (m/s²)?', 2.5, 'm/s²', 'a = F/m.'),
      q('formule', 'attrito', 'La forza di attrito dinamico dipende da:', ['Coefficiente di attrito e forza normale', 'Area di contatto', 'Velocità del corpo', 'Solo dalla massa'], R`$f_d = \mu_d N$.`),
      q('applicazione', 'peso', 'Se la distanza tra due masse triplica, la forza gravitazionale:', ['Diventa 1/9', 'Diventa 1/3', 'Triplica', 'Non cambia'], '1/r².'),
      n('applicazione', 'hooke', 'Una molla con k = 500 N/m viene allungata di 4 cm. Forza elastica (N)?', 20, 'N', '500 · 0,04 = 20 N.'),
      q('formule', 'peso', 'Su un piano inclinato di θ, la forza normale vale:', [R`$mg\cos\theta$`, R`$mg\sin\theta$`, R`$mg$`, R`$mg\tan\theta$`], 'Componente perpendicolare del peso.'),
    ],
    exercises: [
      x('base', 'Secondo principio', (r) => {
        const m = r.int(2, 20); const F = r.int(10, 100)
        return {
          text: `Una forza risultante di ${F} N agisce su un carrello di ${m} kg. Quanto vale l’accelerazione?`,
          ask: ['L’accelerazione', 'La velocità', 'Il peso del carrello'],
          formula: [R`$a = F/m$`, R`$a = F\cdot m$`, R`$a = m/F$`],
          ans: { kind: 'num', v: F / m, u: 'm/s²' }, steps: [`a = ${F} / ${m} = ${fmt(F / m)} m/s²`], hint: 'Isola a da F = ma.',
          errs: [[F * m, 'Hai moltiplicato: a = F/m.'], [m / F, 'Hai invertito il rapporto.']],
        }
      }),
      x('intermedio', 'Trascinamento con attrito', (r) => {
        const m = r.int(5, 25); const mu = r.pick([0.1, 0.2, 0.25, 0.3]); const F = Math.round(m * g * mu + r.int(10, 40))
        const a = (F - mu * m * g) / m
        return {
          text: `Si spinge orizzontalmente una cassa di ${m} kg con una forza di ${F} N. Il coefficiente di attrito dinamico è ${fmt(mu)}. Calcola l’accelerazione.`,
          ask: ['L’accelerazione della cassa', 'La forza di attrito', 'La forza normale'],
          formula: [R`$F - \mu_d mg = ma$`, R`$F = ma$`, R`$F + \mu_d mg = ma$`],
          ans: { kind: 'num', v: a, u: 'm/s²' },
          steps: [`N = mg = ${fmt(m * g)} N`, `Attrito: f = μN = ${fmt(mu * m * g)} N (opposto al moto)`, `Risultante: ${F} − ${fmt(mu * m * g)} = ${fmt(F - mu * m * g)} N`, `a = ${fmt(F - mu * m * g)} / ${m} = ${fmt(a)} m/s²`],
          hint: 'Nel secondo principio va la risultante: forza applicata meno attrito.',
          errs: [[F / m, 'Hai ignorato l’attrito: in F = ma va la risultante.'], [(F + mu * m * g) / m, 'L’attrito si oppone al moto: va sottratto.']],
        }
      }),
      x('esame', 'Piano inclinato con attrito', (r) => {
        const th = r.pick([30, 37, 45]); const mu = r.pick([0.1, 0.15, 0.2, 0.25])
        const a = g * (Math.sin(rad(th)) - mu * Math.cos(rad(th)))
        return {
          text: `Un blocco scivola lungo un piano inclinato di ${th}° con coefficiente di attrito dinamico ${fmt(mu)}. Quanto vale la sua accelerazione? (g = 9,8 m/s²)`,
          ask: ['L’accelerazione lungo il piano', 'La forza normale', 'La velocità finale'],
          formula: [R`$a = g(\sin\theta - \mu_d\cos\theta)$`, R`$a = g\sin\theta$`, R`$a = g(\cos\theta - \mu_d\sin\theta)$`],
          ans: { kind: 'num', v: a, u: 'm/s²' },
          steps: ['Lungo il piano: mg sin θ − μ mg cos θ = ma', 'La massa si semplifica.', `a = 9,8·(sin ${th}° − ${fmt(mu)}·cos ${th}°) = ${fmt(a)} m/s²`],
          hint: 'Scomponi il peso: componente parallela (motrice) e normale (determina l’attrito).',
          errs: [[g * Math.sin(rad(th)), 'Hai ignorato l’attrito.'], [g * (Math.cos(rad(th)) - mu * Math.sin(rad(th))), 'Hai scambiato seno e coseno nella scomposizione del peso.']],
        }
      }),
    ],
  }),

  T('f2-energia', 'Lavoro, potenza ed energia', [
    'Lavoro di una forza', 'Potenza', 'Energia cinetica e teorema dell’energia cinetica', 'Forze conservative e non conservative', 'Energia potenziale gravitazionale ed elastica', 'Conservazione dell’energia meccanica',
  ], {
    prereq: ['f2-dinamica'],
    concepts: [
      c('lavoro', 'Lavoro e potenza', 'must',
        R`$L = F\,s\cos\theta$ (J): solo la componente della forza parallela allo spostamento compie lavoro. Potenza $P = L/\Delta t = F v$ (W).`,
        'Il lavoro collega forze ed energia: è il ponte per risolvere molti problemi senza conoscere i tempi.',
        'Forza perpendicolare allo spostamento → lavoro nullo; forza opposta → lavoro negativo.',
        'Il lavoro della forza peso dipende solo dal dislivello: L = mgh (forza conservativa).',
        'Dire che tenere fermo un peso “compie lavoro”: lo spostamento è nullo, L = 0.'),
      c('ek', 'Energia cinetica', 'must',
        R`$E_k = \tfrac12 m v^2$. Teorema dell’energia cinetica: $L_{tot} = \Delta E_k$.`,
        'Permette di trovare velocità dopo un lavoro noto.',
        'Raddoppiando la velocità l’energia cinetica quadruplica.',
        'Il teorema vale con il lavoro di tutte le forze (anche attrito).',
        'Dimenticare il ½ o il quadrato.'),
      c('pot', 'Energia potenziale e conservazione', 'must',
        R`Gravitazionale $U = mgh$; elastica $U = \tfrac12 k x^2$. Con sole forze conservative $E_m = E_k + U$ è costante.`,
        'La conservazione dell’energia risolve in una riga problemi di cadute, scivoli, molle.',
        R`$\tfrac12 m v_A^2 + mgh_A = \tfrac12 m v_B^2 + mgh_B$. Con forze non conservative: $L_{nc} = \Delta E_m$.`,
        'Forze conservative: il lavoro non dipende dal percorso (peso, elastica, elettrica). L’attrito è non conservativo e dissipa energia in calore.',
        'Usare la conservazione dell’energia meccanica in presenza di attrito.'),
    ],
    formulas: [
      f('lavoro', 'Lavoro', R`L = F\,s\cos\theta`, R`L|lavoro|J;F|forza|N;s|spostamento|m;\theta|angolo forza-spostamento|°`, 'Forza costante lungo uno spostamento.', 'Spingere, tirare, sollevare.', R`$F = L/(s\cos\theta)$`, R`50 N a 60° per 10 m → 250 J`, 'θ è l’angolo tra forza e spostamento.'),
      f('potenza', 'Potenza', R`P = \frac{L}{\Delta t} = F\,v`, R`P|potenza|W;\Delta t|tempo|s;v|velocità|m/s`, 'Rapidità con cui si compie lavoro.', '“In quanto tempo”, watt.', R`$\Delta t = L/P$`, R`Sollevare 60 kg di 3 m in 2 s → ≈ 882 W`, '1 kW·h = 3,6·10⁶ J.'),
      f('ek', 'Energia cinetica', R`E_k = \tfrac12 m v^2`, R`m|massa|kg;v|velocità|m/s`, 'Corpi in moto.', 'Velocità data o richiesta.', R`$v = \sqrt{2E_k/m}$`, R`2 kg a 3 m/s → 9 J`, 'Il ½.'),
      f('ug', 'Energia potenziale gravitazionale', R`U = m g h`, R`h|altezza rispetto al riferimento|m`, 'Variazioni di quota.', 'Altezze, dislivelli.', R`$h = U/(mg)$`, R`1 kg a 10 m → 98 J`, 'Conta solo il dislivello.'),
      f('ue', 'Energia potenziale elastica', R`U = \tfrac12 k x^2`, R`k|costante elastica|N/m;x|deformazione|m`, 'Molle compresse o allungate.', 'Molla che lancia un oggetto.', R`$x = \sqrt{2U/k}$`, R`k = 400 N/m, x = 0,1 m → 2 J`, 'x in metri.'),
      f('cons', 'Conservazione dell’energia meccanica', R`E_k + U = \text{costante}`, R`E_k|energia cinetica|J;U|energia potenziale|J`, 'Solo forze conservative.', 'Senza attrito, scivoli, pendoli, cadute.', R`Da quota h, da fermo: $v = \sqrt{2gh}$`, R`h = 5 m → v ≈ 9,9 m/s`, 'Non vale con attrito.'),
    ],
    questions: [
      q('teoria', 'lavoro', 'Una persona porta una valigia camminando in orizzontale a velocità costante. Il lavoro della forza che sostiene la valigia è:', ['Nullo', 'Positivo', 'Negativo', 'Uguale a mgh'], 'Forza verticale ⟂ spostamento orizzontale.'),
      q('formule', 'ek', 'Se la velocità di un corpo triplica, l’energia cinetica:', ['Diventa 9 volte', 'Triplica', 'Diventa 6 volte', 'Non cambia'], R`$E_k \propto v^2$.`),
      q('teoria', 'pot', 'Quale forza NON è conservativa?', ['Attrito', 'Peso', 'Forza elastica', 'Forza elettrostatica'], 'L’attrito dissipa energia.'),
      n('applicazione', 'pot', 'Un corpo scivola senza attrito da un’altezza di 3,2 m partendo da fermo. Velocità finale (m/s)?', 7.92, 'm/s', R`$\sqrt{2\cdot9{,}8\cdot3{,}2} \approx 7{,}9$ m/s.`),
      n('applicazione', 'lavoro', 'Un motore compie 1200 J in 4 s. Potenza (W)?', 300, 'W', 'P = L/t.'),
      q('formule', 'lavoro', 'Il kilowattora (kWh) è un’unità di:', ['Energia', 'Potenza', 'Forza', 'Intensità di corrente'], R`$1\ \text{kWh} = 3{,}6\times10^6$ J.`),
      q('teoria', 'ek', 'Il teorema dell’energia cinetica afferma che:', ['Il lavoro totale è uguale alla variazione di energia cinetica', 'L’energia cinetica è sempre conservata', 'Il lavoro del peso è sempre nullo', 'La potenza è costante'], R`$L_{tot} = \Delta E_k$.`),
      n('applicazione', 'ek', 'Energia cinetica di una massa di 2 kg a 5 m/s (J)?', 25, 'J', '½·2·25 = 25 J.'),
    ],
    exercises: [
      x('base', 'Lavoro di una forza obliqua', (r) => {
        const F = r.pick([20, 40, 50, 80, 100]); const s = r.int(2, 15); const th = r.pick([0, 30, 60])
        const L = F * s * Math.cos(rad(th))
        return {
          text: `Si trascina una barella con una forza di ${F} N inclinata di ${th}° rispetto al pavimento, per ${s} m. Quanto lavoro compie la forza?`,
          ask: ['Il lavoro della forza', 'La potenza', 'L’energia cinetica finale'],
          formula: [R`$L = Fs\cos\theta$`, R`$L = Fs\sin\theta$`, R`$L = F/s$`],
          ans: { kind: 'num', v: L, u: 'J' }, steps: [`L = ${F}·${s}·cos ${th}° = ${fmt(L)} J`], hint: 'Conta solo la componente della forza lungo lo spostamento.',
          errs: th ? [[F * s * Math.sin(rad(th)), 'Hai usato il seno: la componente parallela allo spostamento è F cos θ.'], [F * s, 'Hai ignorato l’angolo.']] : [],
        }
      }),
      x('intermedio', 'Velocità alla fine di uno scivolo', (r) => {
        const h = r.pick([1.8, 2.5, 3.2, 4.5, 5]); const m = r.int(20, 60)
        const v = Math.sqrt(2 * g * h)
        return {
          text: `Un bambino di ${m} kg parte da fermo dalla cima di uno scivolo alto ${fmt(h)} m. Trascurando l’attrito, con che velocità arriva in fondo?`,
          ask: ['La velocità finale', 'L’energia potenziale iniziale', 'La massa'],
          formula: [R`$mgh = \tfrac12 mv^2$`, R`$mgh = mv^2$`, R`$v = gh$`],
          ans: { kind: 'num', v, u: 'm/s' }, steps: ['Conservazione dell’energia: mgh = ½mv² (la massa si semplifica)', `v = √(2gh) = √(2·9,8·${fmt(h)}) = ${fmt(v)} m/s`],
          hint: 'La massa è un dato “trappola”.',
          errs: [[Math.sqrt(g * h), 'Hai dimenticato il fattore 2 (dal ½ dell’energia cinetica).'], [2 * g * h, 'Hai dimenticato la radice quadrata.']],
        }
      }),
      x('esame', 'Potenza per sollevare un paziente', (r) => {
        const m = r.int(55, 95); const h = r.pick([0.5, 0.8, 1, 1.2]); const t = r.pick([2, 3, 4, 5])
        const P = m * g * h / t
        return {
          text: `Un sollevatore porta un paziente di ${m} kg a velocità costante su di ${fmt(h)} m in ${t} s. Quale potenza media sviluppa?`,
          ask: ['La potenza', 'Il lavoro', 'La forza'],
          formula: [R`$P = mgh/\Delta t$`, R`$P = mgh\cdot\Delta t$`, R`$P = \tfrac12 mv^2$`],
          ans: { kind: 'num', v: P, u: 'W' }, steps: [`L = mgh = ${m}·9,8·${fmt(h)} = ${fmt(m * g * h)} J`, `P = L/t = ${fmt(P)} W`],
          hint: 'Prima il lavoro contro il peso, poi dividi per il tempo.',
          errs: [[m * h / t, 'Hai usato la massa invece del peso (manca g).'], [m * g * h * t, 'La potenza è lavoro diviso tempo.']],
        }
      }),
    ],
  }),

  T('f2-impulso', 'Quantità di moto, impulso e urti', [
    'Quantità di moto', 'Impulso', 'Conservazione della quantità di moto nei sistemi isolati', 'Urti elastici e anelastici',
  ], {
    prereq: ['f2-dinamica'],
    concepts: [
      c('p', 'Quantità di moto e impulso', 'must',
        R`$\vec{p} = m\vec{v}$ (kg·m/s), vettore. Impulso $\vec{I} = \vec{F}\Delta t = \Delta\vec{p}$.`,
        'Spiega perché airbag e ginocchia flesse riducono la forza d’urto.',
        R`A parità di $\Delta p$, allungare il tempo d’urto riduce la forza: $F = \Delta p/\Delta t$.`,
        R`Il secondo principio nella forma generale è $\vec{F} = \Delta\vec{p}/\Delta t$.`,
        R`Ignorare il verso: se una palla rimbalza con la stessa velocità $\Delta p = 2mv$, non zero.`),
      c('cons', 'Conservazione e urti', 'must',
        'In un sistema isolato (risultante delle forze esterne nulla) la quantità di moto totale si conserva.',
        'Risolve urti, esplosioni, rinculi.',
        'In ogni urto p si conserva; l’energia cinetica si conserva solo negli urti elastici.',
        R`Urto completamente anelastico (i corpi restano uniti): $v_f = \frac{m_1v_1 + m_2v_2}{m_1+m_2}$, con perdita di energia cinetica.`,
        'Applicare la conservazione dell’energia cinetica a un urto anelastico.'),
    ],
    formulas: [
      f('p', 'Quantità di moto', R`\vec{p} = m\,\vec{v}`, R`p|quantità di moto|kg·m/s`, 'Urti, rinculi.', 'Massa e velocità di corpi che interagiscono.', R`$v = p/m$`, R`0,15 kg a 20 m/s → 3 kg·m/s`, 'È un vettore: attenzione ai segni.'),
      f('impulso', 'Teorema dell’impulso', R`F\,\Delta t = \Delta p = m(v_f - v_i)`, R`F|forza media|N;\Delta t|durata|s`, 'Forza media durante un urto.', '“Si ferma in … s”, “rimbalza”.', R`$F = m\Delta v/\Delta t$`, R`70 kg da 10 m/s a 0 in 0,1 s → 7000 N`, 'Con il rimbalzo Δv = 2v.'),
      f('anel', 'Urto completamente anelastico', R`v_f = \frac{m_1v_1 + m_2v_2}{m_1+m_2}`, R`v_f|velocità comune finale|m/s`, 'Corpi che restano attaccati.', '“Restano uniti”, “si agganciano”.', '—', R`2 kg a 3 m/s su 1 kg fermo → 2 m/s`, 'Velocità con segno.'),
    ],
    questions: [
      q('teoria', 'cons', 'In un urto anelastico tra due corpi isolati si conserva:', ['Solo la quantità di moto', 'Solo l’energia cinetica', 'Entrambe', 'Nessuna delle due'], 'L’energia cinetica in parte si trasforma.'),
      q('teoria', 'p', 'Perché gli airbag riducono i danni?', ['Aumentano il tempo d’urto riducendo la forza', 'Riducono la variazione di quantità di moto', 'Aumentano la massa', 'Annullano l’impulso'], R`$F = \Delta p/\Delta t$.`),
      q('formule', 'p', 'Le unità dell’impulso sono:', ['N·s', 'N/s', 'J', 'kg/s'], 'N·s = kg·m/s.'),
      n('applicazione', 'p', 'Una palla di 0,5 kg passa da 0 a 8 m/s. Impulso ricevuto (N·s)?', 4, 'N·s', 'Δp = 0,5·8.'),
      n('applicazione', 'cons', 'Un carrello di 2 kg a 3 m/s urta e si aggancia a uno fermo di 1 kg. Velocità finale (m/s)?', 2, 'm/s', '6/3 = 2 m/s.'),
      q('applicazione', 'p', 'Una palla di massa m colpisce un muro a velocità v e rimbalza con la stessa velocità. |Δp| vale:', ['2mv', 'mv', '0', 'mv/2'], 'Da +v a −v.'),
      q('teoria', 'cons', 'Un fucile spara un proiettile. Il rinculo si spiega con:', ['La conservazione della quantità di moto', 'La conservazione dell’energia cinetica', 'Il primo principio', 'L’attrito'], 'p totale iniziale = 0.'),
    ],
    exercises: [
      x('base', 'Forza media in una frenata', (r) => {
        const m = r.int(50, 90); const v = r.pick([5, 8, 10, 15]); const t = r.pick([0.05, 0.1, 0.2, 0.5])
        return {
          text: `Una persona di ${m} kg a ${v} m/s viene fermata da una cintura in ${fmt(t)} s. Forza media esercitata?`,
          ask: ['La forza media', 'L’energia dissipata', 'La decelerazione in g'],
          formula: [R`$F = m\Delta v/\Delta t$`, R`$F = mv\Delta t$`, R`$F = \tfrac12 mv^2/\Delta t$`],
          ans: { kind: 'num', v: m * v / t, u: 'N' }, steps: [`Δp = ${m}·${v} = ${m * v} kg·m/s`, `F = Δp/Δt = ${fmt(m * v / t)} N`], hint: 'Teorema dell’impulso.',
          errs: [[m * v * t, 'Hai moltiplicato per il tempo invece di dividere.']],
        }
      }),
      x('intermedio', 'Urto con aggancio', (r) => {
        const m1 = r.int(2, 8); const m2 = r.int(1, 8); const v1 = r.int(2, 9)
        const vf = m1 * v1 / (m1 + m2)
        return {
          text: `Un carrello di ${m1} kg a ${v1} m/s urta un carrello fermo di ${m2} kg e i due restano agganciati. Velocità dopo l’urto?`,
          ask: ['La velocità comune finale', 'L’energia cinetica conservata', 'L’impulso'],
          formula: [R`$m_1v_1 = (m_1+m_2)v_f$`, R`$\tfrac12 m_1v_1^2 = \tfrac12(m_1+m_2)v_f^2$`, R`$v_f = v_1$`],
          ans: { kind: 'num', v: vf, u: 'm/s' }, steps: ['Si conserva p (non l’energia cinetica: urto anelastico).', `v = ${m1}·${v1}/(${m1}+${m2}) = ${fmt(vf)} m/s`], hint: 'Urto anelastico: cosa si conserva?',
          errs: [[v1 * Math.sqrt(m1 / (m1 + m2)), 'Hai conservato l’energia cinetica: in un urto anelastico non si conserva.']],
        }
      }),
      x('esame', 'Rimbalzo contro una parete', (r) => {
        const m = r.pick([0.06, 0.15, 0.4, 0.45]); const v = r.int(5, 25); const t = r.pick([0.005, 0.01, 0.02])
        const F = 2 * m * v / t
        return {
          text: `Una palla di ${fmt(m * 1000)} g colpisce perpendicolarmente un muro a ${v} m/s e rimbalza con la stessa velocità. Il contatto dura ${fmt(t)} s. Forza media sul muro?`,
          ask: ['La forza media', 'La quantità di moto iniziale', 'L’energia cinetica'],
          formula: [R`$F = \frac{2mv}{\Delta t}$`, R`$F = \frac{mv}{\Delta t}$`, R`$F = 0$`],
          ans: { kind: 'num', v: F, u: 'N' }, steps: ['La velocità passa da +v a −v: Δp = 2mv', `m = ${fmt(m)} kg → Δp = ${fmt(2 * m * v)} kg·m/s`, `F = ${fmt(F)} N`], hint: 'Rimbalzo: la velocità cambia verso.',
          errs: [[m * v / t, 'Hai considerato solo l’arresto: col rimbalzo Δp = 2mv.'], [2 * m * 1000 * v / t, 'Hai lasciato la massa in grammi.']],
        }
      }),
    ],
  }),

  T('f2-rigido', 'Centro di massa, momento torcente e leve', [
    'Centro di massa e suo moto', 'Corpo rigido', 'Momento torcente', 'Equilibrio rotazionale', 'Leve nel corpo umano',
  ], {
    prereq: ['f2-dinamica', 'f1-vettori'],
    concepts: [
      c('cm', 'Centro di massa', 'must',
        R`Punto che si muove come se tutta la massa fosse concentrata lì e su di esso agissero le forze esterne. In 1D: $x_{cm} = \frac{\sum m_i x_i}{\sum m_i}$.`,
        'Equilibrio, postura, stabilità.',
        'È più vicino alla massa maggiore.',
        'Un corpo appoggiato è in equilibrio stabile se la verticale del centro di massa cade dentro la base d’appoggio.',
        'Calcolare la media semplice delle posizioni senza pesarle per le masse.'),
      c('mom', 'Momento torcente', 'must',
        R`$\tau = r F\sin\theta = F\cdot b$, dove $b$ è il braccio (distanza perpendicolare tra asse e retta d’azione). Unità N·m.`,
        'Le rotazioni sono causate dai momenti, non dalle forze.',
        R`Equilibrio del corpo rigido: $\sum \vec{F} = 0$ e $\sum \vec{\tau} = 0$.`,
        'Il momento è un prodotto vettoriale; convenzionalmente antiorario positivo.',
        'Usare la distanza dal punto di applicazione invece del braccio perpendicolare.'),
      c('leve', 'Leve nel corpo umano', 'must',
        R`Equilibrio: $F_p\,b_p = F_r\,b_r$. 1° genere: fulcro in mezzo (capo sull’atlante). 2° genere: resistenza in mezzo, sempre vantaggiosa (sollevarsi sulle punte). 3° genere: potenza in mezzo, svantaggiosa (bicipite-avambraccio).`,
        'Classico quesito d’esame sulla forza muscolare.',
        'Vantaggio meccanico = bp/br: > 1 vantaggiosa, < 1 svantaggiosa.',
        'Le leve di 3° genere richiedono forze grandi ma amplificano spostamenti e velocità dell’estremità.',
        'Classificare la leva in base alla forma e non alla posizione relativa di fulcro, potenza e resistenza.'),
    ],
    formulas: [
      f('cm', 'Centro di massa (1D)', R`x_{cm} = \frac{m_1x_1 + m_2x_2}{m_1+m_2}`, R`x_i|posizioni|m;m_i|masse|kg`, 'Sistemi di più masse.', '“Dove si trova il baricentro”.', '—', R`2 kg in 0, 1 kg in 3 m → 1 m`, 'Media pesata.'),
      f('tau', 'Momento torcente', R`\tau = r\,F\sin\theta = F\,b`, R`\tau|momento|N·m;r|distanza dall’asse|m;b|braccio|m`, 'Rotazioni, chiavi, porte, articolazioni.', 'Forza a distanza da un fulcro.', R`$F = \tau/b$`, R`20 N a 0,5 m perpendicolare → 10 N·m`, 'Braccio perpendicolare.'),
      f('leva', 'Equilibrio di una leva', R`F_p\,b_p = F_r\,b_r`, R`F_p|forza motrice (potenza)|N;F_r|resistenza|N;b|bracci|m`, 'Leve ed equilibrio rotazionale.', 'Muscoli, articolazioni, carichi.', R`$F_p = F_r b_r / b_p$`, R`Peso 50 N a 30 cm, muscolo a 3 cm → 500 N`, 'Bracci nella stessa unità.'),
    ],
    questions: [
      q('teoria', 'leve', 'Il sistema bicipite–avambraccio è una leva di:', ['Terzo genere', 'Primo genere', 'Secondo genere', 'Nessun genere'], 'Potenza (bicipite) tra fulcro (gomito) e resistenza (mano).'),
      q('teoria', 'leve', 'Una leva di secondo genere è:', ['Sempre vantaggiosa', 'Sempre svantaggiosa', 'Indifferente', 'Vantaggiosa solo se il fulcro è al centro'], 'Il braccio della potenza è sempre maggiore.'),
      q('formule', 'mom', 'Il momento di una forza dipende da:', ['Forza e braccio perpendicolare', 'Solo dalla forza', 'Massa e velocità', 'Solo dalla distanza'], 'τ = F·b.'),
      n('applicazione', 'mom', 'Una forza di 40 N è applicata perpendicolarmente a 0,25 m dall’asse. Momento (N·m)?', 10, 'N·m', '40·0,25.'),
      n('applicazione', 'cm', 'Masse di 3 kg in x = 0 e 1 kg in x = 4 m. Posizione del centro di massa (m)?', 1, 'm', '(0 + 4)/4 = 1 m.'),
      q('teoria', 'mom', 'Le condizioni di equilibrio di un corpo rigido sono:', ['Risultante delle forze e dei momenti nulle', 'Solo risultante delle forze nulla', 'Solo momento nullo', 'Velocità nulla'], 'Traslazione e rotazione.'),
      q('teoria', 'cm', 'Un corpo appoggiato è stabile se:', ['La verticale del centro di massa cade nella base d’appoggio', 'Il centro di massa è più in alto possibile', 'La base è piccola', 'La massa è grande'], 'Altrimenti il peso genera un momento ribaltante.'),
    ],
    exercises: [
      x('base', 'Momento di una forza', (r) => {
        const F = r.int(10, 80); const d = r.pick([0.2, 0.3, 0.4, 0.5]); const th = r.pick([90, 30, 60])
        const t = F * d * Math.sin(rad(th))
        return {
          text: `Una forza di ${F} N è applicata a ${fmt(d)} m dall’asse di rotazione, formando un angolo di ${th}° con la congiungente. Calcola il momento.`,
          ask: ['Il momento torcente', 'La forza tangenziale', 'Il lavoro'],
          formula: [R`$\tau = rF\sin\theta$`, R`$\tau = rF\cos\theta$`, R`$\tau = F/r$`],
          ans: { kind: 'num', v: t, u: 'N·m' }, steps: [`τ = ${fmt(d)}·${F}·sin ${th}° = ${fmt(t)} N·m`], hint: 'Conta la componente perpendicolare della forza.',
          errs: th !== 90 ? [[F * d * Math.cos(rad(th)), 'Hai usato il coseno: serve la componente perpendicolare, quindi il seno.']] : [],
        }
      }),
      x('intermedio', 'Centro di massa di due masse', (r) => {
        const m1 = r.int(1, 10); const m2 = r.int(1, 10); const L = r.int(1, 6)
        const xc = m2 * L / (m1 + m2)
        return {
          text: `Una massa di ${m1} kg è nell’origine e una di ${m2} kg a ${L} m lungo x. Dove si trova il centro di massa?`,
          ask: ['La coordinata del centro di massa', 'La massa totale', 'Il momento totale'],
          formula: [R`$x_{cm} = \frac{m_1x_1+m_2x_2}{m_1+m_2}$`, R`$x_{cm} = \frac{x_1+x_2}{2}$`, R`$x_{cm} = \frac{m_1 + m_2}{x_2}$`],
          ans: { kind: 'num', v: xc, u: 'm' }, steps: [`x = (${m1}·0 + ${m2}·${L})/(${m1 + m2}) = ${fmt(xc)} m`], hint: 'È una media pesata.',
          errs: m1 !== m2 ? [[L / 2, 'Hai fatto la media semplice: le posizioni vanno pesate con le masse.']] : [],
        }
      }),
      x('esame', 'Forza del bicipite', (r) => {
        const m = r.pick([2, 3, 4, 5, 8, 10]); const br = r.pick([30, 32, 35]); const bp = r.pick([3, 4, 5])
        const F = m * g * br / bp
        return {
          text: `Si tiene in mano un peso di ${m} kg con l’avambraccio orizzontale. Il peso è a ${br} cm dal gomito, il bicipite si inserisce a ${bp} cm. Trascurando il peso dell’avambraccio, quale forza esercita il bicipite?`,
          ask: ['La forza del bicipite', 'Il momento del peso', 'La reazione al gomito'],
          formula: [R`$F_p\,b_p = F_r\,b_r$`, R`$F_p = F_r$`, R`$F_p\,b_r = F_r\,b_p$`],
          ans: { kind: 'num', v: F, u: 'N' }, steps: [`Resistenza: P = ${m}·9,8 = ${fmt(m * g)} N`, `F = P·b_r/b_p = ${fmt(m * g)}·${br}/${bp} = ${fmt(F)} N`, 'Leva di 3° genere: svantaggiosa, il muscolo deve esercitare una forza molto maggiore del carico.'],
          hint: 'Equilibrio dei momenti rispetto al gomito.',
          errs: [[m * g * bp / br, 'Hai invertito i bracci.'], [m * br / bp, 'Hai usato la massa invece del peso (manca g).']],
        }
      }),
    ],
  }),
]
