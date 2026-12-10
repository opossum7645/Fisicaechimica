import { T, c, f, q, n, x, fmt } from './dsl'
const R = String.raw
const Rg = 8.314

export const fis5 = [
  T('f5-gas', 'Sistemi termodinamici e gas perfetti', [
    'Sistema e ambiente', 'Variabili termodinamiche e stato', 'Funzioni di stato', 'Temperatura e scale termometriche', 'Gas perfetti ed equazione di stato',
  ], {
    prereq: ['f1-misure'],
    concepts: [
      c('sistema', 'Sistema, ambiente e stato', 'must',
        'Sistema aperto: scambia energia e materia; chiuso: solo energia; isolato: nulla. Lo stato è definito dalle variabili p, V, T (e n). Una funzione di stato dipende solo dallo stato, non dal percorso.',
        'Distinguere funzioni di stato (U, H, S, G) da calore e lavoro è un classico quesito.',
        'Calore e lavoro NON sono funzioni di stato; energia interna sì.',
        'Un organismo vivente è un sistema aperto.',
        'Dire che “un corpo contiene calore”: contiene energia interna; il calore è energia in transito.'),
      c('temp', 'Temperatura assoluta', 'must',
        R`$T(\text{K}) = t(°\text{C}) + 273{,}15$. Lo zero assoluto (0 K) è il limite inferiore. Una differenza di 1 K = 1 °C.`,
        'Nelle leggi dei gas si usa SEMPRE il kelvin.',
        'Nelle formule con T al numeratore o denominatore: kelvin. Nelle differenze ΔT: indifferente.',
        R`Fahrenheit: $t_F = \tfrac95 t_C + 32$ (cultura generale).`,
        'Raddoppiare la temperatura da 20 °C a 40 °C non raddoppia la T assoluta (293 → 313 K).'),
      c('gas', 'Gas perfetto', 'must',
        R`Equazione di stato: $pV = nRT$, $R = 8{,}314$ J/(mol·K) $= 0{,}0821$ L·atm/(mol·K). In condizioni normali (0 °C, 1 atm) una mole occupa 22,4 L.`,
        'Respirazione, bombole, provette: quasi ogni esercizio sui gas.',
        R`A n costante: $\frac{p_1V_1}{T_1} = \frac{p_2V_2}{T_2}$ (Boyle a T costante, Charles a p costante, Gay-Lussac a V costante).`,
        'Modello: molecole puntiformi senza interazioni, urti elastici. Teoria cinetica: l’energia cinetica media delle molecole è proporzionale a T ($\\tfrac32 k_BT$).',
        'Usare R = 8,314 con litri e atmosfere: va con Pa e m³.'),
    ],
    formulas: [
      f('pvnrt', 'Equazione di stato dei gas perfetti', R`pV = nRT`, R`p|pressione|Pa;V|volume|m³;n|moli|mol;R|8,314|J/(mol·K);T|temperatura assoluta|K`, 'Gas ideali, un singolo stato.', 'Tre variabili note, la quarta richiesta.', R`$n = \frac{pV}{RT}$`, R`1 mol a 273 K e 101 325 Pa → 22,4 L`, 'Unità coerenti; T in K.'),
      f('comb', 'Legge combinata dei gas', R`\frac{p_1V_1}{T_1} = \frac{p_2V_2}{T_2}`, R`1, 2|stato iniziale e finale|—`, 'Stessa quantità di gas tra due stati.', '“Il gas viene portato da… a…”.', R`$V_2 = V_1\frac{p_1T_2}{p_2T_1}$`, R`Boyle: $p_1V_1 = p_2V_2$`, 'T in kelvin; p e V in qualsiasi unità purché uguale nei due membri.'),
      f('kelvin', 'Conversione °C → K', R`T = t + 273{,}15`, R`T|temperatura assoluta|K;t|temperatura|°C`, 'Sempre nelle leggi dei gas.', 'Temperature in °C.', '—', R`37 °C = 310 K`, 'Mai usare °C in pV = nRT.'),
    ],
    questions: [
      q('teoria', 'sistema', 'Quale NON è una funzione di stato?', ['Il calore', 'L’energia interna', 'L’entropia', 'L’entalpia'], 'Q dipende dal percorso.'),
      q('teoria', 'sistema', 'Una cellula è un sistema:', ['Aperto', 'Chiuso', 'Isolato', 'Adiabatico'], 'Scambia materia ed energia.'),
      n('applicazione', 'temp', 'Converti 37 °C in kelvin.', 310.15, 'K', '37 + 273,15.', 0.005),
      q('applicazione', 'gas', 'A temperatura costante il volume di un gas si dimezza. La pressione:', ['Raddoppia', 'Si dimezza', 'Resta uguale', 'Quadruplica'], 'Boyle: pV = cost.'),
      q('formule', 'gas', R`Con $R = 8{,}314$ J/(mol·K), il volume va espresso in:`, ['m³', 'L', 'mL', 'cm³'], 'Unità SI.'),
      n('applicazione', 'gas', 'Quante moli ci sono in 44,8 L di gas in condizioni normali?', 2, 'mol', '44,8/22,4.'),
      q('applicazione', 'temp', 'Un gas a volume costante passa da 27 °C a 327 °C. La pressione:', ['Raddoppia', 'Aumenta di 12 volte', 'Resta uguale', 'Triplica'], '300 K → 600 K.'),
      q('teoria', 'gas', 'Secondo la teoria cinetica, la temperatura assoluta è proporzionale:', ['All’energia cinetica media delle molecole', 'Al volume del gas', 'Al numero di moli', 'Alla massa delle molecole'], R`$\bar{E}_k = \tfrac32 k_B T$.`),
    ],
    exercises: [
      x('base', 'Pressione di un gas', (r) => {
        const nn = r.pick([0.5, 1, 2]); const t = r.pick([0, 20, 27, 37]); const V = r.pick([5, 10, 20, 25])
        const Tk = t + 273.15; const p = nn * Rg * Tk / (V * 1e-3)
        return {
          text: `${fmt(nn)} mol di gas perfetto occupano ${V} L a ${t} °C. Calcola la pressione in Pa.`,
          ask: ['La pressione del gas', 'Il numero di moli', 'La massa del gas'],
          formula: [R`$p = nRT/V$`, R`$p = nR/(TV)$`, R`$p = VT/(nR)$`],
          ans: { kind: 'num', v: p, u: 'Pa' },
          steps: [`T = ${t} + 273,15 = ${fmt(Tk, 4)} K`, `V = ${V} L = ${fmt(V * 1e-3)} m³`, `p = ${fmt(nn)}·8,314·${fmt(Tk, 4)}/${fmt(V * 1e-3)} = ${fmt(p)} Pa`], hint: 'Kelvin e m³.',
          errs: t ? [[nn * Rg * t / (V * 1e-3), 'Hai usato i °C: serve la temperatura in kelvin.'], [nn * Rg * Tk / V, 'Non hai convertito i litri in m³.']] : [[nn * Rg * Tk / V, 'Non hai convertito i litri in m³.']],
        }
      }),
      x('intermedio', 'Legge di Boyle (respirazione)', (r) => {
        const V1 = r.pick([2, 3, 4, 5]); const p1 = 760; const dp = r.pick([-3, -5, -10])
        const V2 = V1 * p1 / (p1 + dp)
        return {
          text: `I polmoni contengono ${V1} L d’aria a ${p1} mmHg. Durante l’inspirazione la pressione alveolare scende a ${p1 + dp} mmHg a temperatura costante. Quale volume occuperebbe la stessa quantità d’aria?`,
          ask: ['Il nuovo volume', 'La nuova temperatura', 'Il numero di moli'],
          formula: [R`$p_1V_1 = p_2V_2$`, R`$V_1/p_1 = V_2/p_2$`, R`$V_1/T_1 = V_2/T_2$`],
          ans: { kind: 'num', v: V2, u: 'L', tol: 0.002 },
          steps: [`V₂ = ${V1} · ${p1}/${p1 + dp} = ${fmt(V2, 4)} L`, 'Pressione minore → volume maggiore: l’aria entra nei polmoni.'], hint: 'T costante, stessa quantità di gas.',
          errs: [[V1 * (p1 + dp) / p1, 'Hai invertito il rapporto: a pressione minore il volume è maggiore.']],
        }
      }),
      x('esame', 'Legge combinata', (r) => {
        const V1 = r.pick([1, 2, 5, 10]); const t1 = r.pick([0, 20, 27]); const t2 = r.pick([37, 77, 127]); const p1 = r.pick([1, 2]); const p2 = r.pick([1, 1.5, 3])
        const V2 = V1 * (p1 / p2) * ((t2 + 273.15) / (t1 + 273.15))
        return {
          text: `Un gas occupa ${V1} L a ${p1} atm e ${t1} °C. Quale volume occupa a ${p2} atm e ${t2} °C?`,
          ask: ['Il volume finale', 'La pressione finale', 'La temperatura finale'],
          formula: [R`$\frac{p_1V_1}{T_1} = \frac{p_2V_2}{T_2}$ con T in K`, R`$p_1V_1T_1 = p_2V_2T_2$`, R`$\frac{p_1V_1}{T_1} = \frac{p_2V_2}{T_2}$ con T in °C`],
          ans: { kind: 'num', v: V2, u: 'L' },
          steps: [`T₁ = ${fmt(t1 + 273.15, 4)} K, T₂ = ${fmt(t2 + 273.15, 4)} K`, `V₂ = ${V1}·(${p1}/${p2})·(${fmt(t2 + 273.15, 4)}/${fmt(t1 + 273.15, 4)}) = ${fmt(V2)} L`], hint: 'Converti le temperature in kelvin.',
          errs: t1 ? [[V1 * (p1 / p2) * (t2 / t1), 'Hai usato i gradi Celsius: nelle leggi dei gas servono i kelvin.']] : [],
        }
      }),
    ],
  }),

  T('f5-calore', 'Calore, calorimetria e trasmissione del calore', [
    'Calore come energia in transito', 'Capacità termica e calore specifico', 'Cambiamenti di stato e calore latente', 'Calorimetria', 'Conduzione, convezione e irraggiamento',
  ], {
    prereq: ['f5-gas'],
    concepts: [
      c('specifico', 'Calore specifico e capacità termica', 'must',
        R`$Q = m c \Delta T$; capacità termica $C = mc$ (J/K). Acqua: $c = 4186$ J/(kg·K) = 1 cal/(g·°C). 1 cal = 4,186 J; 1 kcal (Cal alimentare) = 4186 J.`,
        'L’alto calore specifico dell’acqua stabilizza la temperatura corporea.',
        'Durante un cambiamento di stato la temperatura resta costante.',
        R`Gas: $c_V$ e $c_p$ sono diversi; per un gas perfetto monoatomico $C_V = \tfrac32 R$, $C_p = \tfrac52 R$ (per mole), e $C_p - C_V = R$.`,
        'Confondere calore (energia, J) e temperatura (K).'),
      c('latente', 'Calore latente', 'must',
        R`Per cambiare stato serve $Q = m\lambda$ senza variazione di T. Fusione del ghiaccio: $3{,}34\times10^5$ J/kg; evaporazione dell’acqua: $2{,}26\times10^6$ J/kg a 100 °C (≈ $2{,}4\times10^6$ J/kg a 37 °C).`,
        'Termoregolazione: l’evaporazione del sudore sottrae molto calore.',
        'Fusione, evaporazione, sublimazione assorbono calore; i processi inversi lo cedono.',
        'Il calore di evaporazione è circa 7 volte quello di fusione.',
        R`Usare $mc\Delta T$ durante un passaggio di stato.`),
      c('calorim', 'Calorimetria', 'must',
        R`In un sistema isolato il calore ceduto dai corpi caldi è uguale a quello assorbito dai freddi: $\sum Q_i = 0$. Due corpi: $T_{eq} = \frac{m_1c_1T_1 + m_2c_2T_2}{m_1c_1 + m_2c_2}$.`,
        'Mescolanze e misure di calore specifico.',
        'La temperatura di equilibrio è sempre compresa tra le iniziali.',
        'Se c’è un cambiamento di stato, si aggiunge il termine mλ.',
        'Fare la media semplice delle temperature con masse o c diversi.'),
      c('trasm', 'Trasmissione del calore', 'useful',
        R`Conduzione: contatto, legge di Fourier $\frac{Q}{\Delta t} = kA\frac{\Delta T}{d}$. Convezione: movimento del fluido. Irraggiamento: onde EM, anche nel vuoto, $P = e\sigma A T^4$ (Stefan-Boltzmann).`,
        'Il corpo umano a riposo perde calore soprattutto per irraggiamento.',
        'Irraggiamento ∝ T⁴ (in kelvin).',
        R`$\sigma = 5{,}67\times10^{-8}$ W/(m²·K⁴); emissività $e$ tra 0 e 1. Potenza netta: $e\sigma A(T^4 - T_{amb}^4)$.`,
        'Pensare che il calore si propaghi nel vuoto per conduzione.'),
    ],
    formulas: [
      f('Q', 'Calore sensibile', R`Q = m\,c\,\Delta T`, R`Q|calore|J;m|massa|kg;c|calore specifico|J/(kg·K);\Delta T|variazione di temperatura|K o °C`, 'Riscaldamento senza cambiamenti di stato.', 'Massa e salto di temperatura.', R`$\Delta T = Q/(mc)$`, R`1 kg d’acqua da 20 a 37 °C → 71 kJ`, 'ΔT uguale in K e °C.'),
      f('lat', 'Calore latente', R`Q = m\,\lambda`, R`\lambda|calore latente|J/kg`, 'Fusione, evaporazione.', 'Ghiaccio che fonde, sudore che evapora.', R`$m = Q/\lambda$`, R`100 g di sudore → 2,4·10⁵ J`, 'T costante durante il passaggio.'),
      f('teq', 'Temperatura di equilibrio', R`T_{eq} = \frac{m_1c_1T_1 + m_2c_2T_2}{m_1c_1 + m_2c_2}`, R`T_1, T_2|temperature iniziali|°C o K`, 'Mescolanze senza passaggi di stato.', 'Due corpi a contatto in un calorimetro.', '—', R`1 kg a 80 °C + 1 kg a 20 °C (acqua) → 50 °C`, 'Sistema isolato.'),
      f('fourier', 'Conduzione (Fourier)', R`\frac{Q}{\Delta t} = k\,A\,\frac{\Delta T}{d}`, R`k|conducibilità termica|W/(m·K);d|spessore|m`, 'Flusso di calore attraverso una parete.', 'Spessore, area, conducibilità.', '—', '—', 'Proporzionale ad A e ΔT, inversamente a d.'),
      f('stefan', 'Irraggiamento (Stefan–Boltzmann)', R`P = e\,\sigma\,A\,T^4`, R`e|emissività|—;\sigma|5,67·10⁻⁸|W/(m²K⁴);T|temperatura assoluta|K`, 'Emissione termica.', 'Corpi caldi, radiazione termica.', '—', R`T raddoppia → P ×16`, 'T in kelvin.'),
    ],
    questions: [
      n('applicazione', 'specifico', 'Calore (J) per scaldare 2 kg d’acqua di 10 °C (c = 4186 J/kg·K)?', 83720, 'J', '2·4186·10.'),
      q('teoria', 'latente', 'Durante la fusione del ghiaccio a pressione costante la temperatura:', ['Resta costante', 'Aumenta', 'Diminuisce', 'Oscilla'], 'Il calore serve a rompere i legami.'),
      q('teoria', 'trasm', 'Quale meccanismo di trasmissione del calore avviene anche nel vuoto?', ['Irraggiamento', 'Conduzione', 'Convezione', 'Nessuno'], 'Onde elettromagnetiche.'),
      q('formule', 'specifico', '1 kcal equivale a circa:', ['4186 J', '4,186 J', '1000 J', '418,6 J'], '1 cal = 4,186 J.'),
      q('applicazione', 'calorim', '1 kg d’acqua a 80 °C mescolato con 1 kg d’acqua a 20 °C (isolati) raggiunge:', ['50 °C', '60 °C', '40 °C', '100 °C'], 'Masse e c uguali → media.'),
      q('teoria', 'latente', 'Perché il sudore raffredda il corpo?', ['L’evaporazione assorbe calore latente dalla pelle', 'Il sudore è più freddo del corpo', 'Aumenta la conduzione', 'Riduce l’irraggiamento'], 'Calore di evaporazione elevato.'),
      q('applicazione', 'trasm', 'Raddoppiando la temperatura assoluta di un corpo, la potenza irraggiata:', ['×16', '×2', '×4', '×8'], 'T⁴.'),
    ],
    exercises: [
      x('base', 'Riscaldare dell’acqua', (r) => {
        const m = r.pick([0.2, 0.5, 1, 2]); const t1 = r.pick([10, 15, 20]); const t2 = r.pick([37, 50, 80])
        const Q = m * 4186 * (t2 - t1)
        return {
          text: `Quanto calore serve per portare ${fmt(m)} kg d’acqua da ${t1} °C a ${t2} °C? (c = 4186 J/kg·K)`,
          ask: ['Il calore assorbito', 'La temperatura finale', 'Il calore specifico'],
          formula: [R`$Q = mc\Delta T$`, R`$Q = m\lambda$`, R`$Q = mcT$`],
          ans: { kind: 'num', v: Q, u: 'J' },
          steps: [`ΔT = ${t2 - t1} K`, `Q = ${fmt(m)}·4186·${t2 - t1} = ${fmt(Q)} J`], hint: 'Serve la variazione di temperatura.',
          errs: [[m * 4186 * t2, 'Hai usato la temperatura finale invece di ΔT.'], [m * 4186 * (t2 - t1) / 4186, 'Questo valore è in kcal: moltiplica per 4186 per avere i joule.']],
        }
      }),
      x('intermedio', 'Mescolanza', (r) => {
        const m1 = r.pick([0.2, 0.3, 0.5]); const T1 = r.pick([70, 80, 90]); const m2 = r.pick([0.1, 0.2, 0.4]); const T2 = r.pick([10, 15, 20])
        const Te = (m1 * T1 + m2 * T2) / (m1 + m2)
        return {
          text: `In un recipiente isolato si mescolano ${fmt(m1 * 1000)} g d’acqua a ${T1} °C e ${fmt(m2 * 1000)} g d’acqua a ${T2} °C. Temperatura di equilibrio?`,
          ask: ['La temperatura finale', 'Il calore scambiato', 'Il calore specifico'],
          formula: [R`$T_{eq} = \frac{m_1T_1 + m_2T_2}{m_1+m_2}$ (stesso c)`, R`$T_{eq} = \frac{T_1+T_2}{2}$`, R`$T_{eq} = T_1 - T_2$`],
          ans: { kind: 'num', v: Te, u: '°C', tol: 0.01 },
          steps: ['Calore ceduto = calore assorbito; c si semplifica', `T = (${fmt(m1)}·${T1} + ${fmt(m2)}·${T2})/(${fmt(m1 + m2)}) = ${fmt(Te)} °C`], hint: 'Media pesata sulle masse.',
          errs: m1 !== m2 ? [[(T1 + T2) / 2, 'Hai fatto la media semplice: le temperature vanno pesate con le masse.']] : [],
        }
      }),
      x('esame', 'Calore sottratto dal sudore', (r) => {
        const ml = r.pick([100, 200, 300, 500]); const L = 2.4e6
        const Q = ml / 1000 * L
        return {
          text: `Durante un allenamento evaporano ${ml} g di sudore dalla pelle. Quanto calore viene sottratto al corpo? (calore latente di evaporazione a 37 °C ≈ 2,4·10⁶ J/kg)`,
          ask: ['Il calore sottratto', 'L’abbassamento di temperatura', 'La massa di acqua'],
          formula: [R`$Q = m\lambda_{ev}$`, R`$Q = mc\Delta T$`, R`$Q = \lambda/m$`],
          ans: { kind: 'num', v: Q, u: 'J' },
          steps: [`m = ${ml} g = ${fmt(ml / 1000)} kg`, `Q = ${fmt(ml / 1000)} · 2,4·10⁶ = ${fmt(Q)} J (≈ ${fmt(Q / 4186)} kcal)`], hint: 'È un cambiamento di stato.',
          errs: [[ml * L, 'Non hai convertito i grammi in kg.']],
        }
      }),
    ],
  }),

  T('f5-primo', 'Primo principio e trasformazioni dei gas', [
    'Energia interna, calore e lavoro', 'Primo principio della termodinamica', 'Trasformazioni reversibili e irreversibili', 'Isoterma, isocora, isobara, adiabatica',
  ], {
    prereq: ['f5-gas', 'f5-calore'],
    concepts: [
      c('primo', 'Primo principio', 'must',
        R`$\Delta U = Q - L$, con $Q > 0$ se il sistema assorbe calore e $L > 0$ se il sistema compie lavoro (espansione).`,
        'È la conservazione dell’energia: ogni esercizio di termodinamica parte da qui.',
        'Espansione: L > 0. Compressione: L < 0. Calore entrante: Q > 0.',
        R`Altra convenzione (chimica): $\Delta U = Q + W$ con W lavoro fatto SUL sistema. Per un gas perfetto U dipende solo da T: $\Delta U = nC_V\Delta T$ (monoatomico $C_V = \tfrac32R$).`,
        'Sbagliare i segni di Q e L.'),
      c('trasf', 'Trasformazioni canoniche', 'must',
        R`Isocora (V cost.): $L = 0$, $\Delta U = Q$. Isobara (p cost.): $L = p\Delta V$. Isoterma (T cost.): $\Delta U = 0$, $Q = L = nRT\ln(V_f/V_i)$. Adiabatica: $Q = 0$, $\Delta U = -L$, $pV^\gamma = \text{cost}$.`,
        'Domande teoriche e calcoli sono quasi sempre su queste quattro.',
        'Nel piano p–V il lavoro è l’area sotto la curva.',
        'In un’espansione adiabatica il gas si raffredda (compie lavoro a spese di U); l’adiabatica è più ripida dell’isoterma. In un ciclo ΔU = 0 e il lavoro netto è l’area racchiusa.',
        'Dire che nell’isoterma non si scambia calore: si scambia, e Q = L.'),
      c('rev', 'Reversibili e irreversibili', 'useful',
        'Reversibile: successione di stati di equilibrio, percorribile al contrario senza lasciare tracce. Le trasformazioni reali (attriti, gradienti finiti) sono irreversibili.',
        'Serve per entropia e rendimenti.',
        'Solo le reversibili si disegnano come curve nel piano p–V.',
        'Esempi irreversibili: espansione libera nel vuoto, mescolamento, flusso di calore da caldo a freddo.',
        'Pensare che “lento” basti per la reversibilità se ci sono attriti.'),
    ],
    formulas: [
      f('dU', 'Primo principio', R`\Delta U = Q - L`, R`\Delta U|variazione di energia interna|J;Q|calore assorbito|J;L|lavoro compiuto dal sistema|J`, 'Sempre.', 'Calore e lavoro scambiati.', R`$Q = \Delta U + L$`, R`Q = 500 J, L = 200 J → ΔU = 300 J`, 'Attenzione ai segni.'),
      f('Lisob', 'Lavoro isobaro', R`L = p\,\Delta V`, R`p|pressione costante|Pa;\Delta V|variazione di volume|m³`, 'Trasformazione a pressione costante.', '“A pressione costante”.', R`$\Delta V = L/p$`, R`10⁵ Pa, +2 L → 200 J`, 'L in m³.'),
      f('Liso', 'Lavoro isotermo', R`L = nRT\ln\frac{V_f}{V_i}`, R`T|temperatura costante|K`, 'Gas perfetto a T costante.', '“A temperatura costante”.', R`$= nRT\ln(p_i/p_f)$`, R`1 mol, 300 K, V raddoppia → ≈ 1,73 kJ`, 'ΔU = 0 → Q = L.'),
      f('dUgas', 'Energia interna del gas perfetto', R`\Delta U = n\,C_V\,\Delta T`, R`C_V|calore molare a V costante (3/2 R monoatomico)|J/(mol·K)`, 'Qualsiasi trasformazione di un gas perfetto.', 'Variazione di T nota.', '—', R`1 mol monoatomico, +10 K → 125 J`, 'Vale per ogni trasformazione, non solo isocora.'),
    ],
    questions: [
      q('teoria', 'trasf', 'In una trasformazione isoterma di un gas perfetto:', ['ΔU = 0 e Q = L', 'Q = 0', 'L = 0', 'ΔU = Q'], 'U dipende solo da T.'),
      q('teoria', 'trasf', 'In un’espansione adiabatica la temperatura del gas:', ['Diminuisce', 'Aumenta', 'Resta costante', 'Dipende dalla pressione esterna'], 'Q = 0 → ΔU = −L < 0.'),
      n('applicazione', 'primo', 'Un gas assorbe 800 J e compie un lavoro di 300 J. ΔU (J)?', 500, 'J', 'ΔU = Q − L.'),
      q('formule', 'trasf', 'In una trasformazione isocora il lavoro è:', ['Nullo', 'pΔV', 'nRT ln(Vf/Vi)', 'Uguale al calore'], 'V costante.'),
      n('applicazione', 'trasf', 'Un gas si espande a p = 2·10⁵ Pa da 1 L a 4 L. Lavoro (J)?', 600, 'J', R`$2\times10^5\cdot3\times10^{-3}$.`),
      q('teoria', 'trasf', 'Nel piano p–V il lavoro di una trasformazione è:', ['L’area sotto la curva', 'La pendenza della curva', 'La lunghezza della curva', 'Il prodotto pV finale'], R`$L = \int p\,dV$.`),
      q('teoria', 'rev', 'Quale processo è irreversibile?', ['Espansione libera di un gas nel vuoto', 'Compressione isoterma quasi-statica senza attriti', 'Isocora reversibile', 'Ciclo di Carnot'], 'Nessun equilibrio intermedio.'),
      q('teoria', 'primo', 'In un ciclo termodinamico completo:', ['ΔU = 0', 'Q = 0', 'L = 0', 'ΔS dell’universo è negativa'], 'U è funzione di stato.'),
    ],
    exercises: [
      x('base', 'Primo principio', (r) => {
        const Q = r.pick([300, 500, 800, 1200]); const L = r.pick([-200, 100, 200, 400])
        return {
          text: `Un gas assorbe ${Q} J di calore e ${L >= 0 ? `compie un lavoro di ${L} J sull’ambiente` : `subisce un lavoro di ${-L} J da parte dell’ambiente`}. Quanto vale ΔU?`,
          ask: ['La variazione di energia interna', 'Il calore ceduto', 'La temperatura finale'],
          formula: [R`$\Delta U = Q - L$`, R`$\Delta U = Q + L$`, R`$\Delta U = L - Q$`],
          ans: { kind: 'num', v: Q - L, u: 'J' },
          steps: [`Q = +${Q} J (assorbito), L = ${L} J (${L >= 0 ? 'compiuto dal gas' : 'subito: negativo'})`, `ΔU = ${Q} − (${L}) = ${Q - L} J`], hint: 'Lavoro subito dal sistema → L negativo.',
          errs: [[Q + L, 'Errore di segno: il lavoro compiuto dal sistema si sottrae.']],
        }
      }),
      x('intermedio', 'Espansione isobara', (r) => {
        const p = r.pick([1, 1.5, 2, 3]) * 1e5; const V1 = r.pick([1, 2, 3]); const V2 = V1 + r.pick([1, 2, 4])
        const L = p * (V2 - V1) * 1e-3
        return {
          text: `Un gas si espande a pressione costante ${fmt(p)} Pa da ${V1} L a ${V2} L. Quanto lavoro compie?`,
          ask: ['Il lavoro compiuto dal gas', 'Il calore assorbito', 'La variazione di energia interna'],
          formula: [R`$L = p\Delta V$`, R`$L = nRT\ln(V_2/V_1)$`, R`$L = 0$`],
          ans: { kind: 'num', v: L, u: 'J' },
          steps: [`ΔV = ${V2 - V1} L = ${fmt((V2 - V1) * 1e-3)} m³`, `L = ${fmt(p)}·${fmt((V2 - V1) * 1e-3)} = ${fmt(L)} J`], hint: 'Litri → m³.',
          errs: [[p * (V2 - V1), 'Non hai convertito i litri in m³.'], [p * V2 * 1e-3, 'Serve la variazione di volume, non il volume finale.']],
        }
      }),
      x('esame', 'Espansione isoterma', (r) => {
        const nn = r.pick([0.5, 1, 2]); const t = r.pick([27, 37, 127]); const k = r.pick([2, 3, 4])
        const L = nn * Rg * (t + 273.15) * Math.log(k)
        return {
          text: `${fmt(nn)} mol di gas perfetto si espandono reversibilmente a ${t} °C costanti fino a ${k} volte il volume iniziale. Quanto calore assorbono?`,
          ask: ['Il calore assorbito (= lavoro compiuto)', 'La variazione di energia interna', 'La temperatura finale'],
          formula: [R`$Q = L = nRT\ln(V_f/V_i)$`, R`$Q = nC_V\Delta T$`, R`$Q = p\Delta V$ con p iniziale`],
          ans: { kind: 'num', v: L, u: 'J' },
          steps: ['Isoterma: ΔU = 0 → Q = L', `T = ${fmt(t + 273.15, 4)} K`, `Q = ${fmt(nn)}·8,314·${fmt(t + 273.15, 4)}·ln ${k} = ${fmt(L)} J`], hint: 'Nell’isoterma ΔU = 0.',
          errs: [[nn * Rg * t * Math.log(k), 'Hai usato i °C: servono i kelvin.'], [nn * Rg * (t + 273.15) * k, 'Serve il logaritmo naturale del rapporto dei volumi.']],
        }
      }),
    ],
  }),

  T('f5-secondo', 'Secondo principio, macchine termiche ed entropia', [
    'Enunciati del secondo principio', 'Irreversibilità', 'Cicli termodinamici e macchine termiche', 'Rendimento e ciclo di Carnot', 'Entropia come funzione di stato', 'Interpretazione statistica dell’entropia',
  ], {
    prereq: ['f5-primo'],
    concepts: [
      c('enunc', 'Enunciati del secondo principio', 'must',
        'Kelvin–Planck: impossibile una macchina ciclica che trasformi integralmente in lavoro il calore preso da una sola sorgente. Clausius: impossibile che il calore passi spontaneamente da un corpo freddo a uno caldo.',
        'Stabilisce la direzione dei processi naturali.',
        'Nessuna macchina termica ha rendimento 100%.',
        'I due enunciati sono equivalenti: violarne uno permetterebbe di violare l’altro.',
        'Pensare che il secondo principio vieti di raffreddare un corpo: il frigorifero lo fa spendendo lavoro.'),
      c('macchine', 'Macchine termiche e Carnot', 'must',
        R`Rendimento $\eta = \frac{L}{Q_{ass}} = 1 - \frac{|Q_{ced}|}{Q_{ass}}$. Il massimo teorico (Carnot, tra due sorgenti) è $\eta_C = 1 - \frac{T_f}{T_c}$ con T in kelvin.`,
        'Esercizio tipico: rendimento massimo tra due temperature.',
        'Il ciclo di Carnot (2 isoterme + 2 adiabatiche reversibili) ha il rendimento massimo possibile tra quelle due temperature.',
        'Tutte le macchine reversibili tra le stesse sorgenti hanno lo stesso rendimento; le reali, minore.',
        'Usare i gradi Celsius nella formula di Carnot.'),
      c('entropia', 'Entropia', 'must',
        R`Funzione di stato; per un processo reversibile a T costante $\Delta S = Q/T$ (J/K). In un sistema isolato $\Delta S \ge 0$ (= 0 solo se reversibile).`,
        'Indica la direzione spontanea dei processi.',
        'L’entropia dell’universo non diminuisce mai.',
        R`Interpretazione statistica (Boltzmann): $S = k_B\ln W$, con W numero di microstati: l’entropia misura il “disordine”. Un sistema non isolato (es. una cellula) può diminuire la propria entropia aumentando quella dell’ambiente.`,
        'Dire che l’entropia di un sistema non può mai diminuire (vale per sistemi isolati).'),
    ],
    formulas: [
      f('eta', 'Rendimento di una macchina termica', R`\eta = \frac{L}{Q_{ass}} = 1 - \frac{|Q_{ced}|}{Q_{ass}}`, R`\eta|rendimento|—;L|lavoro netto per ciclo|J;Q_{ass}|calore assorbito|J`, 'Qualsiasi macchina ciclica.', 'Calore assorbito, ceduto o lavoro.', R`$L = \eta\, Q_{ass}$`, R`Q_ass = 1000 J, L = 300 J → 30%`, 'η < 1 sempre.'),
      f('carnot', 'Rendimento di Carnot', R`\eta_C = 1 - \frac{T_f}{T_c}`, R`T_f|temperatura sorgente fredda|K;T_c|temperatura sorgente calda|K`, 'Rendimento massimo teorico.', 'Due temperature delle sorgenti.', R`$T_f = T_c(1-\eta)$`, R`327 °C e 27 °C → 1 − 300/600 = 50%`, 'Kelvin!'),
      f('dS', 'Variazione di entropia (T costante)', R`\Delta S = \frac{Q_{rev}}{T}`, R`\Delta S|variazione di entropia|J/K;T|temperatura assoluta|K`, 'Passaggi di stato, isoterme.', 'Calore scambiato a T costante.', '—', R`1 kg di ghiaccio fonde a 273 K: 3,34·10⁵/273 ≈ 1223 J/K`, 'Q del processo reversibile.'),
    ],
    questions: [
      q('teoria', 'entropia', 'In un sistema isolato l’entropia:', ['Non diminuisce mai', 'Diminuisce sempre', 'Resta sempre costante', 'È sempre nulla'], 'ΔS ≥ 0.'),
      n('applicazione', 'macchine', 'Rendimento di Carnot (in %) tra 600 K e 300 K?', 50, '%', '1 − 300/600.'),
      q('teoria', 'enunc', 'Il secondo principio afferma che:', ['Nessuna macchina ciclica converte integralmente calore in lavoro', 'L’energia si conserva', 'U dipende solo da T', 'Il calore è una funzione di stato'], 'Kelvin–Planck.'),
      q('formule', 'macchine', 'Nella formula di Carnot le temperature vanno espresse in:', ['Kelvin', 'Celsius', 'Fahrenheit', 'Qualsiasi scala'], 'Rapporto di temperature assolute.'),
      n('applicazione', 'macchine', 'Una macchina assorbe 2000 J per ciclo e compie 500 J di lavoro. Calore ceduto (J)?', 1500, 'J', 'Q_ced = Q_ass − L.'),
      q('teoria', 'entropia', 'Una cellula diminuisce la propria entropia costruendo macromolecole. È possibile perché:', ['È un sistema aperto e aumenta l’entropia dell’ambiente', 'Il secondo principio non vale per i viventi', 'L’entropia non è una funzione di stato', 'La cellula è isolata'], 'Conta l’entropia totale.'),
      q('teoria', 'entropia', 'Statisticamente l’entropia è legata:', ['Al numero di microstati compatibili con lo stato macroscopico', 'Alla temperatura soltanto', 'Al volume soltanto', 'All’energia cinetica di una molecola'], R`$S = k_B\ln W$.`),
    ],
    exercises: [
      x('base', 'Rendimento di Carnot', (r) => {
        const tc = r.pick([227, 327, 427, 527]); const tf = r.pick([17, 27, 37])
        const eta = (1 - (tf + 273.15) / (tc + 273.15)) * 100
        return {
          text: `Una macchina termica ideale lavora tra una sorgente a ${tc} °C e una a ${tf} °C. Qual è il rendimento massimo (in %)?`,
          ask: ['Il rendimento massimo', 'Il lavoro', 'Il calore ceduto'],
          formula: [R`$\eta = 1 - T_f/T_c$ (in K)`, R`$\eta = 1 - t_f/t_c$ (in °C)`, R`$\eta = T_f/T_c$`],
          ans: { kind: 'num', v: eta, u: '%', tol: 0.02 },
          steps: [`T_c = ${fmt(tc + 273.15, 4)} K, T_f = ${fmt(tf + 273.15, 4)} K`, `η = 1 − ${fmt(tf + 273.15, 4)}/${fmt(tc + 273.15, 4)} = ${fmt(eta)}%`], hint: 'Kelvin.',
          errs: [[(1 - tf / tc) * 100, 'Hai usato i gradi Celsius.'], [((tf + 273.15) / (tc + 273.15)) * 100, 'Hai calcolato T_f/T_c invece di 1 − T_f/T_c.']],
        }
      }),
      x('intermedio', 'Lavoro di una macchina', (r) => {
        const Q = r.pick([1000, 1500, 2000, 5000]); const e = r.pick([0.2, 0.25, 0.3, 0.4])
        return {
          text: `Una macchina termica con rendimento ${fmt(e * 100)}% assorbe ${Q} J per ciclo. Quanto calore cede alla sorgente fredda?`,
          ask: ['Il calore ceduto', 'Il lavoro', 'Il rendimento'],
          formula: [R`$Q_{ced} = Q_{ass}(1-\eta)$`, R`$Q_{ced} = \eta\,Q_{ass}$`, R`$Q_{ced} = Q_{ass}/\eta$`],
          ans: { kind: 'num', v: Q * (1 - e), u: 'J' },
          steps: [`L = η·Q = ${fmt(e * Q)} J`, `Q_ced = Q − L = ${fmt(Q * (1 - e))} J`], hint: 'Il calore ceduto è ciò che non diventa lavoro.',
          errs: [[e * Q, 'Questo è il lavoro, non il calore ceduto.']],
        }
      }),
      x('esame', 'Entropia nella fusione del ghiaccio', (r) => {
        const m = r.pick([0.1, 0.25, 0.5, 1, 2]); const Lf = 3.34e5
        const dS = m * Lf / 273.15
        return {
          text: `${fmt(m)} kg di ghiaccio fondono a 0 °C. Qual è la variazione di entropia del ghiaccio? (λ_f = 3,34·10⁵ J/kg)`,
          ask: ['La variazione di entropia', 'Il calore assorbito', 'La temperatura finale'],
          formula: [R`$\Delta S = m\lambda_f/T$`, R`$\Delta S = mc\Delta T$`, R`$\Delta S = Q\cdot T$`],
          ans: { kind: 'num', v: dS, u: 'J/K' },
          steps: [`Q = mλ = ${fmt(m * Lf)} J`, 'T = 273,15 K (costante durante la fusione)', `ΔS = ${fmt(m * Lf)}/273,15 = ${fmt(dS)} J/K (positiva: il sistema si “disordina”)`], hint: 'Temperatura in kelvin.',
          errs: [[m * Lf, 'Questo è il calore: va diviso per T.']],
        }
      }),
    ],
  }),
]
