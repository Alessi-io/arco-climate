# Climate Arc Card

Un unico termostato circolare per **tutti** i dispositivi climate di casa. La card mostra la temperatura di un **sensore che scegli tu**, un arco con la temperatura impostata del dispositivo acceso (secondo la priorità che scegli), un morbido **glow** del colore della modalità attuale e pulsanti a pillola **personalizzabili per ogni dispositivo e per ogni modalità**. Colori, dimensioni e angoli sono tutti configurabili.

🇬🇧 [English version](README.md)

![Climate Arc Card](https://raw.githubusercontent.com/Alessi-io/climate-arc-card/main/images/preview.png)

## Funzioni

- **Più dispositivi climate, una sola card.** Li scegli nell'editor visuale e li ordini: se più dispositivi sono accesi insieme, comanda il primo della lista (fascia dell'arco, temperatura impostata, pillole, colore del glow).
- **Sensore di temperatura fisso.** Il numero grande e il pallino bianco mostrano sempre il sensore (o l'attributo di un'entità) che scegli: non cambiano quando si attiva un altro dispositivo. Senza sensore si usa la `current_temperature` del dispositivo attivo.
- **Arco** con minimo, massimo e ampiezza configurabili.
  - Un pallino bianco indica la temperatura **attuale**.
  - Un secondo pallino compare quando la modalità attiva ha una **temperatura impostabile**; lo spazio tra i due pallini è colorato col **colore della modalità**. Per le modalità con doppio setpoint (`heat_cool`) compaiono entrambi i pallini.
- **Glow statico** dietro al cerchio, del colore della modalità attuale. Si spegne quando nessun dispositivo è acceso; puoi disattivarlo e scegliere dimensione e trasparenza.
- **Temperatura grande** al centro: dimensione del font e cifre decimali (0–2); i decimali sono piccoli e puoi metterli **in alto** (apice) o **in basso**.
- **Tutto personalizzabile in colore *e* trasparenza** (`#RRGGBB` / `#RRGGBBAA`): sfondo della card, cerchio, arco, i due pallini, testo della temperatura, pulsanti, testo e icone dei pulsanti, più il colore di ogni modalità. I valori predefiniti sono quelli del design di riferimento e un pulsante li ripristina (singolarmente o tutti insieme).
- **Ridimensionabile.** La card riempie lo spazio che la dashboard le assegna (masonry, vista a sezioni con righe personalizzate, pannello…): il cerchio è sempre il più grande possibile e centrato. Opzioni facoltative `max_size` e `padding`.
- **Pillole in basso, diverse per ogni modalità di ogni dispositivo:**
  - `+` / `−` per la temperatura impostata (con debounce, rispettano passo / min / max dell'entità),
  - oppure pillole libere: icona a scelta, stato di un'entità o attributo (+ unità, + testo), con azione al **tocco** e al **tocco prolungato**.
  - **Stile:** di default i quattro angoli sono completamente tondi (100 %), ognuno personalizzabile. Larghezza, altezza, font, icone e spazio tra le pillole sono configurabili per tutte, e ogni pillola può avere i suoi valori e i suoi colori.
- Toccando la temperatura si apre la finestra *more-info* del dispositivo attivo.

## Installazione

### HACS

1. HACS → ⋮ → **Repository personalizzati** → aggiungi `https://github.com/Alessi-io/climate-arc-card`, categoria **Dashboard** (Lovelace).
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
- `temperature_entity` (+ `temperature_attribute`): sensore fisso per numero grande e pallino bianco.
- `glow`, `glow_size`, `glow_opacity`: alone colorato dietro al cerchio (acceso/spento, sfocatura in px, opacità 0–100).
- `button_width`, `button_height`, `button_font_size`, `button_icon_size`, `button_gap`, `button_radius` (in %, 100 = tondo; un numero per tutti gli angoli oppure `top_left`, `top_right`, `bottom_right`, `bottom_left`): stile di tutte le pillole. La larghezza è un **minimo**: le pillole con icona e valore si allargano se serve. Ogni pillola accetta anche `width`, `height`, `font_size`, `icon_size`, `radius`, `background`, `color`.
- `colors`: `#RRGGBB` o `#RRGGBBAA` per i componenti (`background`, `disc`, `track`, `dot`, `target_dot`, `text`, `button`, `button_text`) e per le modalità (`heat`, `cool`, `heat_cool`, `auto`, `dry`, `fan_only`). Togli una chiave per tornare al valore predefinito.
- `max_size` (px, 0 = riempi lo spazio) e `padding` (% di spazio vuoto attorno al cerchio, utile perché il glow non venga tagliato).

## Licenza

MIT
