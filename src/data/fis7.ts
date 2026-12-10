import { T, c, f, q, n, x, fmt } from './dsl'
const R = String.raw
const h = 6.63e-34, cc = 3e8, eV = 1.6e-19

export const fis7 = [
  T('f7-em', 'Onde elettromagnetiche, fotoni e assorbimento', [
    'Natura delle onde elettromagnetiche', 'Spettro elettromagnetico', 'Fotone ed energia quantizzata', 'Radiazioni ionizzanti e non ionizzanti', 'Assorbimento: legge di Lambert-Beer',
  ], {
    prereq: ['f4-onde'],
    concepts: [
      c('onde', 'Onde elettromagnetiche', 'must',
        R`Campi elettrico e magnetico oscillanti, perpendicolari tra loro e alla direzione di propagazione (onde trasversali). Si propagano anche nel vuoto a $c = 3\times10^8$ m/s: $c = \lambda f$.`,
        'Base di diagnostica per immagini, ottica, radioterapia.',
        R`In un mezzo la velocità è $v = c/n$; la frequenza non cambia.`,
        'L’intensità di un’onda EM è proporzionale al quadrato dell’ampiezza del campo.',
        'Pensare che le onde EM richiedano un mezzo.'),
      c('spettro', 'Spettro e fotoni', 'must',
        R`Ordine per frequenza crescente (λ decrescente): radio, microonde, infrarosso, visibile (≈ 400–700 nm), ultravioletto, raggi X, raggi γ. Energia del fotone: $E = hf = \frac{hc}{\lambda}$, $h = 6{,}63\times10^{-34}$ J·s.`,
        'Domanda ricorrente: ordinare le radiazioni o confrontare energie.',
        'Frequenza maggiore → energia per fotone maggiore → lunghezza d’onda minore.',
        R`Comodo: $E(\text{eV}) \approx \frac{1240}{\lambda(\text{nm})}$. Visibile: rosso ≈ 1,8 eV, violetto ≈ 3,1 eV.`,
        'Pensare che una radiazione più intensa abbia fotoni più energetici: l’intensità dipende dal numero di fotoni.'),
      c('ioniz', 'Ionizzanti e non ionizzanti', 'must',
        'Una radiazione è ionizzante se i suoi fotoni hanno energia sufficiente a strappare elettroni agli atomi (≈ oltre 10 eV): UV di alta energia, raggi X e γ. Non ionizzanti: radio, microonde, IR, visibile.',
        'Rischi biologici e radioprotezione.',
        'Conta l’energia del singolo fotone, non l’intensità del fascio.',
        'Le non ionizzanti possono comunque causare danni termici (microonde, IR).',
        'Classificare le microonde come ionizzanti perché “riscaldano”.'),
      c('lb', 'Legge di Lambert–Beer', 'must',
        R`Attraversando un mezzo l’intensità decresce esponenzialmente: $I = I_0 e^{-\mu x}$. In spettrofotometria: assorbanza $A = \log_{10}\frac{I_0}{I} = \varepsilon\,c\,l$; trasmittanza $T = I/I_0$.`,
        'Misura di concentrazioni (emoglobina, saturimetro) e attenuazione dei raggi X.',
        'L’assorbanza è proporzionale alla concentrazione e al cammino ottico.',
        R`Spessore emivalente: $x_{1/2} = \ln2/\mu$. A = 1 → passa il 10%; A = 2 → passa l’1%.`,
        'Pensare che l’intensità diminuisca linearmente con lo spessore.'),
    ],
    formulas: [
      f('c', 'Relazione per le onde EM', R`c = \lambda f`, R`c|3·10⁸ (nel vuoto)|m/s;\lambda|lunghezza d’onda|m;f|frequenza|Hz`, 'Qualsiasi onda EM nel vuoto.', 'λ o f di una radiazione.', R`$f = c/\lambda$`, R`λ = 500 nm → f = 6·10¹⁴ Hz`, 'nm = 10⁻⁹ m.'),
      f('E', 'Energia del fotone', R`E = h f = \frac{h c}{\lambda}`, R`E|energia|J;h|6,63·10⁻³⁴|J·s`, 'Energia di un singolo fotone.', 'Fotoni, eV, ionizzazione.', R`$E(\text{eV}) \approx 1240/\lambda(\text{nm})$`, R`λ = 620 nm → ≈ 2 eV`, '1 eV = 1,6·10⁻¹⁹ J.'),
      f('lb', 'Lambert–Beer (attenuazione)', R`I = I_0\,e^{-\mu x}`, R`I_0|intensità incidente|W/m²;\mu|coefficiente di attenuazione|m⁻¹;x|spessore|m`, 'Attenuazione esponenziale.', 'Fasci che attraversano tessuti o schermi.', R`$x = \frac{1}{\mu}\ln\frac{I_0}{I}$`, R`μx = ln2 → I = I₀/2`, 'Esponenziale, non lineare.'),
      f('abs', 'Assorbanza', R`A = \log_{10}\frac{I_0}{I} = \varepsilon\,c\,l`, R`A|assorbanza|—;\varepsilon|coefficiente di estinzione molare|L/(mol·cm);c|concentrazione|mol/L;l|cammino ottico|cm`, 'Spettrofotometria.', 'Assorbanza, trasmittanza, concentrazione.', R`$c = A/(\varepsilon l)$`, R`T = 10% → A = 1`, 'Unità coerenti per ε, c, l.'),
    ],
    questions: [
      q('teoria', 'spettro', 'Quale radiazione ha la frequenza più alta?', ['Raggi γ', 'Raggi X', 'Ultravioletto', 'Microonde'], 'Ordine dello spettro.'),
      q('teoria', 'ioniz', 'Quale radiazione è ionizzante?', ['Raggi X', 'Microonde', 'Infrarosso', 'Onde radio'], 'Fotoni di alta energia.'),
      q('formule', 'spettro', R`L’energia di un fotone è $E = $`, [R`$hc/\lambda$`, R`$h\lambda/c$`, R`$hf^2$`, R`$c/(h\lambda)$`], R`$E = hf$, $f = c/\lambda$.`),
      n('applicazione', 'onde', 'Frequenza (Hz) di una radiazione con λ = 600 nm?', 5e14, 'Hz', R`$3\times10^8/6\times10^{-7}$.`),
      q('applicazione', 'lb', 'Una soluzione ha assorbanza 2. Quale frazione della luce viene trasmessa?', ['1%', '10%', '20%', '50%'], R`$T = 10^{-A}$.`),
      q('teoria', 'lb', 'Secondo Lambert–Beer l’assorbanza è proporzionale:', ['Alla concentrazione', 'Al quadrato della concentrazione', 'All’intensità incidente', 'Alla temperatura'], 'A = εcl.'),
      q('teoria', 'onde', 'Nelle onde elettromagnetiche i campi E e B sono:', ['Perpendicolari tra loro e alla propagazione', 'Paralleli tra loro', 'Paralleli alla propagazione', 'Sempre in opposizione di fase e paralleli'], 'Onde trasversali.'),
      q('teoria', 'spettro', 'Un fascio di luce rossa molto intenso rispetto a un debole fascio UV ha fotoni:', ['Meno energetici', 'Più energetici', 'Ugualmente energetici', 'Di energia nulla'], 'Energia per fotone = hf.'),
    ],
    exercises: [
      x('base', 'Frequenza di una radiazione', (r) => {
        const lam = r.pick([400, 450, 500, 550, 600, 650, 700])
        return {
          text: `Una luce ha lunghezza d’onda ${lam} nm nel vuoto. Calcola la frequenza.`,
          ask: ['La frequenza', 'L’energia del fotone', 'La velocità'],
          formula: [R`$f = c/\lambda$`, R`$f = c\lambda$`, R`$f = \lambda/c$`],
          ans: { kind: 'num', v: cc / (lam * 1e-9), u: 'Hz' }, steps: [`λ = ${lam}·10⁻⁹ m`, `f = 3·10⁸/${lam}·10⁻⁹ = ${fmt(cc / (lam * 1e-9))} Hz`], hint: 'nm → m.',
          errs: [[cc / lam, 'Non hai convertito i nm in m.']],
        }
      }),
      x('intermedio', 'Energia di un fotone in eV', (r) => {
        const lam = r.pick([100, 200, 300, 400, 620])
        const Ej = h * cc / (lam * 1e-9); const Ev = Ej / eV
        return {
          text: `Calcola l’energia, in eV, di un fotone di lunghezza d’onda ${lam} nm. (h = 6,63·10⁻³⁴ J·s, 1 eV = 1,6·10⁻¹⁹ J)`,
          ask: ['L’energia del fotone in eV', 'La frequenza', 'L’intensità del fascio'],
          formula: [R`$E = hc/\lambda$, poi J → eV`, R`$E = h\lambda/c$`, R`$E = hc\lambda$`],
          ans: { kind: 'num', v: Ev, u: 'eV' }, steps: [`E = 6,63·10⁻³⁴·3·10⁸/${lam}·10⁻⁹ = ${fmt(Ej)} J`, `E = ${fmt(Ej)}/1,6·10⁻¹⁹ = ${fmt(Ev)} eV`, Ev > 10 ? 'Oltre ~10 eV: radiazione ionizzante.' : 'Sotto ~10 eV: non ionizzante.'], hint: 'Scorciatoia: E(eV) ≈ 1240/λ(nm).',
          errs: [[Ej, 'Il risultato è in joule: dividi per 1,6·10⁻¹⁹.']],
        }
      }),
      x('esame', 'Concentrazione con Lambert–Beer', (r) => {
        const eps = r.pick([5000, 10000, 15000]); const A = r.pick([0.3, 0.45, 0.6, 0.9]); const l = 1
        const cM = A / (eps * l)
        return {
          text: `Una soluzione in cuvetta da ${l} cm ha assorbanza ${fmt(A)}. Il coefficiente di estinzione molare è ${eps} L/(mol·cm). Concentrazione in mol/L?`,
          ask: ['La concentrazione molare', 'La trasmittanza', 'Il cammino ottico'],
          formula: [R`$c = A/(\varepsilon l)$`, R`$c = \varepsilon l/A$`, R`$c = A\varepsilon l$`],
          ans: { kind: 'num', v: cM, u: 'mol/L' }, steps: [`c = ${fmt(A)}/(${eps}·${l}) = ${fmt(cM)} mol/L`], hint: 'A = εcl.',
          errs: [[A * eps * l, 'Hai moltiplicato invece di dividere.']],
        }
      }),
    ],
  }),

  T('f7-radio', 'Radioattività, decadimento ed emivita', [
    'Nuclei instabili e isotopi radioattivi', 'Decadimenti α, β e γ', 'Attività e legge del decadimento', 'Emivita',
  ], {
    concepts: [
      c('decad', 'Tipi di decadimento', 'must',
        R`α: emissione di un nucleo di elio ($Z-2$, $A-4$). β⁻: un neutrone diventa protone + elettrone + antineutrino ($Z+1$, A invariato). β⁺: protone → neutrone + positrone + neutrino ($Z-1$). γ: fotone ad alta energia, Z e A invariati.`,
        'Medicina nucleare (PET usa β⁺), radioprotezione.',
        'Nelle reazioni nucleari si conservano numero di massa A e carica Z.',
        'Penetrazione: α fermate da un foglio di carta (molto ionizzanti se ingerite), β da pochi mm di alluminio/plastica, γ richiedono piombo o cemento.',
        'Confondere β⁻ (Z aumenta) con β⁺ (Z diminuisce).'),
      c('legge', 'Legge del decadimento ed emivita', 'must',
        R`$N(t) = N_0 e^{-\lambda t} = N_0\left(\tfrac12\right)^{t/T_{1/2}}$, con $T_{1/2} = \frac{\ln 2}{\lambda}$. Attività $A = \lambda N$ (Bq = decadimenti/s), decade con la stessa legge.`,
        'Dosaggio di radiofarmaci, datazioni.',
        'Dopo n emivite resta $1/2^n$: 1 → ½, 2 → ¼, 3 → ⅛, 10 → ≈ 1/1000.',
        R`Vita media $\tau = 1/\lambda = T_{1/2}/\ln2 \approx 1{,}44\,T_{1/2}$. 1 Ci = 3,7·10¹⁰ Bq. Nei pazienti conta anche l’emivita biologica.`,
        'Pensare che dopo 2 emivite il campione sia completamente decaduto.'),
    ],
    formulas: [
      f('N', 'Legge del decadimento', R`N(t) = N_0\left(\tfrac12\right)^{t/T_{1/2}} = N_0\,e^{-\lambda t}`, R`N_0|nuclei iniziali|—;T_{1/2}|emivita|s;\lambda|costante di decadimento|s⁻¹`, 'Nuclei o attività residui.', 'Emivita e tempo trascorso.', R`$t = T_{1/2}\log_2(N_0/N)$`, R`3 emivite → 12,5%`, 'Stesse unità per t e T½.'),
      f('T12', 'Emivita e costante di decadimento', R`T_{1/2} = \frac{\ln 2}{\lambda} \approx \frac{0{,}693}{\lambda}`, R`\lambda|costante di decadimento|s⁻¹`, 'Conversione tra λ e T½.', 'Dato λ, chiede T½ o viceversa.', R`$\lambda = \ln2/T_{1/2}$`, R`T½ = 6 h → λ ≈ 3,2·10⁻⁵ s⁻¹`, 'ln, non log₁₀.'),
      f('A', 'Attività', R`A = \lambda\,N`, R`A|attività|Bq`, 'Numero di decadimenti per secondo.', 'Bq, Ci.', R`$A(t) = A_0 (1/2)^{t/T_{1/2}}$`, '—', 'λ in s⁻¹ per avere Bq.'),
    ],
    questions: [
      q('teoria', 'decad', 'Nel decadimento β⁻ il numero atomico:', ['Aumenta di 1', 'Diminuisce di 1', 'Diminuisce di 2', 'Non cambia'], 'n → p + e⁻ + antineutrino.'),
      q('teoria', 'decad', 'Il decadimento α riduce il numero di massa di:', ['4', '2', '1', '0'], 'Emette un nucleo di He-4.'),
      q('applicazione', 'legge', 'Dopo 3 emivite la frazione di nuclei rimasti è:', ['1/8', '1/3', '1/6', '1/9'], R`$(1/2)^3$.`),
      n('applicazione', 'legge', 'Il tecnezio-99m ha T½ = 6 h. Partendo da 800 MBq, attività (MBq) dopo 24 h?', 50, 'MBq', '4 emivite: 800/16.'),
      q('teoria', 'decad', 'Quale radiazione è più penetrante?', ['γ', 'α', 'β', 'Hanno la stessa penetrazione'], 'Fotoni senza carica.'),
      q('formule', 'legge', 'La relazione tra emivita e costante di decadimento è:', [R`$T_{1/2} = \ln2/\lambda$`, R`$T_{1/2} = \lambda\ln2$`, R`$T_{1/2} = 1/\lambda$`, R`$T_{1/2} = \lambda/2$`], 'Da e^{-λT} = ½.'),
      q('teoria', 'decad', 'Nel decadimento γ:', ['Z e A non cambiano', 'Z aumenta di 1', 'A diminuisce di 4', 'Viene emesso un elettrone'], 'Diseccitazione del nucleo.'),
    ],
    exercises: [
      x('base', 'Frazione residua', (r) => {
        const T12 = r.pick([2, 6, 8, 12]); const k = r.pick([1, 2, 3, 4, 5]); const N0 = r.pick([1000, 1600, 3200, 6400])
        return {
          text: `Un campione contiene ${N0} MBq di un radionuclide con emivita ${T12} h. Quale attività resta dopo ${T12 * k} h?`,
          ask: ['L’attività residua', 'L’emivita', 'La costante di decadimento'],
          formula: [R`$A = A_0 (1/2)^{t/T_{1/2}}$`, R`$A = A_0 - t/T_{1/2}$`, R`$A = A_0/(t/T_{1/2})$`],
          ans: { kind: 'num', v: N0 / 2 ** k, u: 'MBq' }, steps: [`t/T½ = ${k} emivite`, `A = ${N0}/2^${k} = ${fmt(N0 / 2 ** k)} MBq`], hint: 'Conta quante emivite sono passate.',
          errs: k > 1 ? [[N0 / (2 * k), 'Hai diviso per 2n invece che per 2ⁿ.']] : [],
        }
      }),
      x('intermedio', 'Costante di decadimento', (r) => {
        const T12 = r.pick([6, 8, 13, 24]); const lam = Math.log(2) / (T12 * 3600)
        return {
          text: `Un isotopo ha emivita ${T12} h. Calcola la costante di decadimento in s⁻¹.`,
          ask: ['La costante di decadimento λ', 'La vita media', 'L’attività'],
          formula: [R`$\lambda = \ln2/T_{1/2}$`, R`$\lambda = T_{1/2}/\ln2$`, R`$\lambda = 1/(2T_{1/2})$`],
          ans: { kind: 'num', v: lam, u: 's⁻¹' }, steps: [`T½ = ${T12}·3600 = ${T12 * 3600} s`, `λ = 0,693/${T12 * 3600} = ${fmt(lam)} s⁻¹`], hint: 'Converti le ore in secondi.',
          errs: [[Math.log(2) / T12, 'Il risultato è in h⁻¹: converti T½ in secondi.']],
        }
      }),
      x('esame', 'Tempo per ridurre l’attività', (r) => {
        const T12 = r.pick([6, 8, 30]); const k = r.pick([3, 4, 5, 6])
        return {
          text: `L’attività di un radiofarmaco (T½ = ${T12} h) deve scendere a 1/${2 ** k} del valore iniziale. Dopo quante ore?`,
          ask: ['Il tempo necessario', 'L’attività finale', 'L’emivita'],
          formula: [R`$(1/2)^{n} = 1/${2 ** k}$ → $t = n\,T_{1/2}$`, R`$t = T_{1/2}\cdot ${2 ** k}$`, R`$t = T_{1/2}/${2 ** k}$`],
          ans: { kind: 'num', v: k * T12, u: 'h' }, steps: [`1/${2 ** k} = (1/2)^${k} → servono ${k} emivite`, `t = ${k}·${T12} = ${k * T12} h`], hint: 'Scrivi la frazione come potenza di ½.',
          errs: [[2 ** k * T12, 'Hai moltiplicato per il fattore di riduzione invece che per il numero di emivite.']],
        }
      }),
    ],
  }),

  T('f7-ottica', 'Ottica geometrica: riflessione, rifrazione e lenti', [
    'Leggi della riflessione', 'Leggi della rifrazione e indice di rifrazione', 'Riflessione totale', 'Lenti convergenti sottili', 'Legge dei punti coniugati e formazione delle immagini',
  ], {
    prereq: ['f7-em', 'f1-vettori'],
    concepts: [
      c('rifr', 'Riflessione e rifrazione', 'must',
        R`Riflessione: angolo di incidenza = angolo di riflessione. Rifrazione (Snell): $n_1\sin\theta_1 = n_2\sin\theta_2$, con $n = c/v \ge 1$ (aria ≈ 1, acqua 1,33, vetro ≈ 1,5).`,
        'Lenti, occhio, fibre ottiche negli endoscopi.',
        'Passando a un mezzo più rifrangente il raggio si avvicina alla normale.',
        R`Riflessione totale: dal mezzo più rifrangente al meno rifrangente oltre l’angolo limite $\sin\theta_L = n_2/n_1$. Usata nelle fibre ottiche (endoscopia).`,
        'Misurare gli angoli rispetto alla superficie invece che rispetto alla normale.'),
      c('lenti', 'Lenti convergenti', 'must',
        R`Legge dei punti coniugati: $\frac{1}{p} + \frac{1}{q} = \frac{1}{f}$ (p distanza oggetto, q immagine, f focale). Ingrandimento $G = -q/p$. Potere diottrico $D = 1/f$ (diottrie, f in m).`,
        'Correzione della vista (ipermetropia: lenti convergenti) e microscopia.',
        'Oggetto oltre il fuoco → immagine reale e capovolta; dentro il fuoco → immagine virtuale, diritta e ingrandita (lente d’ingrandimento).',
        'Oggetto a 2f → immagine a 2f, stessa grandezza. q negativo = immagine virtuale. Lenti divergenti (f < 0) correggono la miopia.',
        'Dimenticare di convertire la focale in metri per le diottrie.'),
    ],
    formulas: [
      f('snell', 'Legge di Snell', R`n_1\sin\theta_1 = n_2\sin\theta_2`, R`n|indice di rifrazione|—;\theta|angolo dalla normale|°`, 'Passaggio tra due mezzi.', 'Angoli e indici di rifrazione.', R`$\sin\theta_2 = \frac{n_1}{n_2}\sin\theta_1$`, R`Aria→acqua, 45° → ≈ 32°`, 'Angoli dalla normale.'),
      f('n', 'Indice di rifrazione', R`n = \frac{c}{v}`, R`v|velocità della luce nel mezzo|m/s`, 'Velocità della luce in un mezzo.', 'Indice dato, velocità richiesta.', R`$v = c/n$`, R`Acqua: v ≈ 2,26·10⁸ m/s`, 'n ≥ 1.'),
      f('coniug', 'Legge dei punti coniugati', R`\frac{1}{p} + \frac{1}{q} = \frac{1}{f}`, R`p|distanza oggetto–lente|m;q|distanza immagine–lente|m;f|distanza focale|m`, 'Lenti sottili.', 'Posizione dell’immagine.', R`$q = \frac{pf}{p - f}$`, R`f = 10 cm, p = 30 cm → q = 15 cm`, 'q < 0: immagine virtuale.'),
      f('D', 'Potere diottrico e ingrandimento', R`D = \frac{1}{f} \qquad G = -\frac{q}{p}`, R`D|potere diottrico|diottrie (m⁻¹);G|ingrandimento|—`, 'Occhiali, lenti.', 'Diottrie, ingrandimento.', R`$f = 1/D$`, R`f = 25 cm → 4 D`, 'f in metri.'),
    ],
    questions: [
      q('teoria', 'rifr', 'Passando dall’aria all’acqua, un raggio di luce obliquo:', ['Si avvicina alla normale', 'Si allontana dalla normale', 'Non devia', 'Viene totalmente riflesso'], 'n aumenta.'),
      q('teoria', 'rifr', 'La riflessione totale è possibile quando la luce passa:', ['Da un mezzo più rifrangente a uno meno rifrangente', 'Dall’aria al vetro', 'Tra mezzi con lo stesso n', 'Sempre, a qualunque angolo'], 'Serve n₁ > n₂.'),
      n('applicazione', 'lenti', 'Una lente ha focale 50 cm. Potere diottrico (D)?', 2, 'D', '1/0,5 m.'),
      q('applicazione', 'lenti', 'Un oggetto è posto a 2f da una lente convergente. L’immagine è:', ['Reale, capovolta, della stessa grandezza', 'Virtuale e ingrandita', 'Reale e rimpicciolita, diritta', 'All’infinito'], 'q = 2f, G = −1.'),
      q('formule', 'rifr', 'L’indice di rifrazione è definito come:', [R`$c/v$`, R`$v/c$`, R`$\sin\theta$`, R`$c\cdot v$`], 'Rapporto tra velocità nel vuoto e nel mezzo.'),
      q('applicazione', 'lenti', 'Un oggetto tra il fuoco e una lente convergente dà un’immagine:', ['Virtuale, diritta e ingrandita', 'Reale e capovolta', 'Reale e rimpicciolita', 'Non si forma immagine'], 'Lente d’ingrandimento.'),
      n('applicazione', 'rifr', 'Velocità della luce (m/s) in un vetro con n = 1,5?', 2e8, 'm/s', '3·10⁸/1,5.'),
    ],
    exercises: [
      x('base', 'Velocità della luce in un mezzo', (r) => {
        const nn = r.pick([1.33, 1.4, 1.5, 1.6, 2.42]); const nm = { 1.33: 'acqua', 1.4: 'cornea', 1.5: 'vetro', 1.6: 'vetro flint', 2.42: 'diamante' } as Record<number, string>
        return {
          text: `Il/la ${nm[nn]} ha indice di rifrazione ${fmt(nn)}. Con che velocità vi si propaga la luce?`,
          ask: ['La velocità della luce nel mezzo', 'L’angolo di rifrazione', 'La frequenza'],
          formula: [R`$v = c/n$`, R`$v = cn$`, R`$v = n/c$`],
          ans: { kind: 'num', v: cc / nn, u: 'm/s' }, steps: [`v = 3·10⁸/${fmt(nn)} = ${fmt(cc / nn)} m/s`], hint: 'Nel mezzo la luce è più lenta.',
          errs: [[cc * nn, 'Hai moltiplicato: nel mezzo la luce rallenta.']],
        }
      }),
      x('intermedio', 'Posizione dell’immagine', (r) => {
        const fcm = r.pick([5, 10, 15, 20]); const p = fcm * r.pick([1.5, 2, 3, 4])
        const qq = p * fcm / (p - fcm)
        return {
          text: `Un oggetto è a ${fmt(p)} cm da una lente convergente di focale ${fcm} cm. A che distanza dalla lente si forma l’immagine (cm)?`,
          ask: ['La distanza dell’immagine', 'L’ingrandimento', 'Il potere diottrico'],
          formula: [R`$\frac1p + \frac1q = \frac1f$`, R`$q = p + f$`, R`$q = pf$`],
          ans: { kind: 'num', v: qq, u: 'cm' }, steps: [`1/q = 1/${fcm} − 1/${fmt(p)}`, `q = ${fmt(p)}·${fcm}/(${fmt(p)} − ${fcm}) = ${fmt(qq)} cm (reale, capovolta)`], hint: 'Isola 1/q.',
          errs: [[1 / fcm - 1 / p, 'Hai calcolato 1/q: ricordati di invertire.']],
        }
      }),
      x('esame', 'Angolo di rifrazione', (r) => {
        const th = r.pick([30, 40, 45, 60]); const n2 = r.pick([1.33, 1.5])
        const t2 = Math.asin(Math.sin(th * Math.PI / 180) / n2) * 180 / Math.PI
        return {
          text: `Un raggio di luce passa dall’aria (n = 1) a un mezzo con n = ${fmt(n2)}, incidendo a ${th}° dalla normale. Qual è l’angolo di rifrazione (in gradi)?`,
          ask: ['L’angolo di rifrazione', 'L’angolo limite', 'La velocità nel mezzo'],
          formula: [R`$\sin\theta_2 = \frac{n_1}{n_2}\sin\theta_1$`, R`$\theta_2 = \theta_1 n_2/n_1$`, R`$\sin\theta_2 = \frac{n_2}{n_1}\sin\theta_1$`],
          ans: { kind: 'num', v: t2, u: '°', tol: 0.02 }, steps: [`sin θ₂ = sin ${th}°/${fmt(n2)} = ${fmt(Math.sin(th * Math.PI / 180) / n2)}`, `θ₂ = arcsin(…) = ${fmt(t2)}° (si avvicina alla normale)`], hint: 'Snell, poi arcoseno.',
          errs: [[th / n2, 'Hai diviso gli angoli: la legge di Snell lega i seni.']],
        }
      }),
    ],
  }),
]
