# Climate Arc Card

Un unico termostato circolare per **tutti** i dispositivi climate di casa. La card mostra la temperatura attuale del dispositivo acceso (secondo la priorità che scegli), un arco con la temperatura impostata e pulsanti a pillola in stile Material Design 3, **personalizzabili per ogni dispositivo e per ogni modalità**.

🇬🇧 [English version](README.md)

![Climate Arc Card](https://raw.githubusercontent.com/Alessi-io/climate-arc-card/main/images/preview.png)

## Funzioni

- **Più dispositivi climate, una sola card.** Li scegli nell'editor visuale e li ordini: se più dispositivi sono accesi insieme, comanda il primo della lista.
- **Arco** con minimo, massimo e ampiezza configurabili.
  - Un pallino bianco indica sempre la temperatura **attuale**.
  - Un secondo pallino compare quando la modalità attiva ha una **temperatura impostabile**; lo spazio tra i due pallini è colorato col **colore della modalità** (colori configurabili). Per le modalità con doppio setpoint (`heat_cool`) compaiono entrambi i pallini.
- **Temperatura grande** al centro: dimensione del font e cifre decimali (0–2) configurabili; i decimali sono piccoli e puoi metterli **in alto** (apice) o **in basso**.
- **Pillole in basso, diverse per ogni modalità di ogni dispositivo:**
  - `+` / `−` per la temperatura impostata (con debounce, rispettano passo / min / max dell'entità),
  - oppure pillole libere: icona a scelta, stato di un'entità o attributo (+ unità, + testo), con azione al **tocco** e al **tocco prolungato**.
  - Forma MD3: angoli esterni tondi, angoli meno tondi dove le pillole si toccano; diventano completamente tonde mentre le premi.
- Toccando la temperatura si apre la finestra *more-info* del dispositivo attivo.

## Installazione

### HACS

1. HACS → ⋮ → **Repository personalizzati** → aggiungi `https://github.com/YOUR_GITHUB_USER/climate-arc-card`, categoria **Dashboard** (Lovelace).
2. Installa **Climate Arc Card** e ricarica il browser.

### Manuale

1. Scarica `climate-arc-card.js` dall'ultima release in `/config/www/`.
2. Impostazioni → Dashboard → ⋮ → **Risorse** → aggiungi `/local/climate-arc-card.js` come **modulo JavaScript**.

## Configurazione

Tutto si imposta dall'editor visuale (aggiungi la card → *Climate Arc Card*). Esempio YAML, opzioni e variabili di tema sono nel [README inglese](README.md#configuration).

Punti chiave:

- `entities`: elenco in **ordine di priorità**; ogni elemento ha `entity` e, opzionalmente, `modes`.
- `modes.<modalità>`: elenco di pillole. Una modalità **non elencata** usa i predefiniti (`−` / `+` per le modalità in `target_modes`, niente altrimenti); una lista **vuota** `[]` significa "nessuna pillola".
- `active_when: mode` considera "acceso" un dispositivo la cui modalità non è `off`; `active_when: action` solo se sta davvero scaldando/raffreddando (`hvac_action`).
- `target_modes`: modalità in cui compaiono secondo pallino e fascia colorata (predefinito: `heat`, `cool`, `auto`, `heat_cool`).

## Licenza

MIT
