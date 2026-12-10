# CRAM — Biologia, Chimica e Fisica per il semestre filtro

Web app per trovare e colmare velocemente le lacune di **Biologia**, **Chimica e Propedeutica Biochimica** e **Fisica** del semestre filtro di Medicina, Odontoiatria e Veterinaria (programma ufficiale, 7 + 7 + 7 unità didattiche, 98 argomenti).

Ogni argomento ha la **teoria completa** (sezioni apribili con tabelle e formule), schede con l’errore tipico, domande a **5 opzioni** e **completamenti** nello stile della prova del 10 dicembre 2026, esercizi guidati e la **prova d’esame** simulata (21 + 10 domande, 50 minuti, +1 / −0,1 / 0).

**▶ Apri l’app:** https://opossum7645.github.io/Fisicaechimica/

## Installala come app

- **iPhone / iPad (Safari):** apri il link → Condividi → *Aggiungi alla schermata Home*.
- **Android (Chrome):** menu ⋮ → *Installa app*.
- **Computer (Chrome / Edge):** icona di installazione nella barra degli indirizzi.

Dopo la prima apertura funziona anche **offline**.
In alternativa puoi scaricare il file unico [`cram-offline.html`](https://opossum7645.github.io/Fisicaechimica/cram-offline.html) (su desktop: tasto destro → *Salva link con nome*) e aprirlo con qualsiasi browser, senza connessione.

## Cosa contiene

- 61 argomenti, 710 domande (multiple, calcolo a 5 opzioni, completamento con una parola), 140 formule spiegate, 174 esercizi generativi.
- **Colma una lacuna**: diagnosi → micro-lezioni → formulario → esercizi guidati → verifica (15/30/60 min).
- **Scanner lacune**, **Segna a mano**, **Lampo** (ripasso flash con ripetizione degli errori), **Ripeti errori**.
- **Prova d’esame** nel formato 2026/27: 31 domande (21 multiple + 10 completamento), 50 minuti, +1 / −0,1 / 0.
- Progressi, lacune prioritarie, formulario generale, segnalibri, tema scuro, layout per iPhone, iPad e desktop.

I progressi sono salvati nel browser del dispositivo; da *Impostazioni* puoi esportarli e importarli.

## Sviluppo

```bash
npm install
npm run dev      # sviluppo
npm run check    # valida contenuti, formule (KaTeX) ed esercizi generati
npm run deploy   # build in un unico file HTML e copia in docs/
```

Il sito è servito da GitHub Pages dal ramo `gh-pages` (copia di `docs/`): dopo `npm run deploy` aggiorna quel ramo con il contenuto di `docs/`.


Stack: React, TypeScript, Vite, Tailwind CSS, KaTeX, Lucide. I contenuti didattici sono in `src/data/`.

> Strumento di studio: confronta sempre i contenuti con le dispense del tuo corso.
