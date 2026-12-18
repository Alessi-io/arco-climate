# Arco Climate

**Un singolo** termostato per **tutti** i dispositivi climate di casa.
La card mostra una entità alla volta in base alla lista delle priorità impostata.
Tutte le opzioni sono configurabili tramite l'editor visuale, ed è possibile personalizzare ogni colore, dimensione e angolo.

🇬🇧 [English version](README.md)

![Arco Climate](https://raw.githubusercontent.com/Alessi-io/arco-climate/main/images/preview.png)

## Funzioni

- **Più dispositivi climate, una sola card**: Li scegli nell'editor visuale e li ordini. Se più dispositivi sono accesi contemporaneamente, comanda il primo della lista.
- **Sensore di temperatura**: Il numero centrale e il pallino bianco mostrano un sensore fisso a tua scelta, e lasciando il sensore vuoto verrà utilizzata la `current_temperature` del dispositivo attivo.
- **Arco**:
  - Minimo, massimo e ampiezza configurabili.
  - Un pallino indica la temperatura **attuale**.
  - Un secondo pallino compare quando la modalità attiva ha una **temperatura impostabile**; lo spazio tra i due pallini è colorato col **colore della modalità**. Per le modalità con doppio setpoint (`heat_cool`) compaiono entrambi i pallini.
- **Temperatura centrale**: Personalizza dimensione del font e cifre decimali (i decimali sono piccoli e puoi metterli **in alto** o **in basso**).
- **Bottoni in basso**: Personalizzabili per ogni entità e modalità HVAC.
  - di default `+` / `−` per la temperatura impostata (rispettano passo / min / max dell'entità),
  - oppure bottoni completamente personalizzati: scegli liberamente icona, stato di un'entità o attributo (+ unità, + testo), con azione al **tocco** e al **tocco prolungato**.
  - **Stile**: Cambia il raggio di ogni angolo individualmente. Larghezza, altezza, font, icone e spazio tra i bottoni sono configurabili.
- **Glow**: Un glow porsonalizzabile dietro al termostato, del colore della modalità attuale. Si spegne quando nessun dispositivo è acceso. Puoi disattivarlo e scegliere dimensione e trasparenza.
- **Tutto personalizzabile in colore *e* trasparenza**: Cambia liberamente i colori delle modalità, lo sfondo della card, arco, i due pallini, testo della temperatura, pulsanti, testo e icone dei pulsanti.
- **Ridimensionabile.** La card riempie lo spazio che la dashboard le assegna (masonry, vista a sezioni con righe personalizzate, pannello…): il termostato è sempre il più grande possibile e centrato. Opzioni facoltative `max_size` e `padding`.
- Toccando la temperatura si apre la finestra *more-info* del dispositivo attivo.
- **Lingua**: L'editor visuale è disponibile in Italiano e Inglese.

## Installazione

### Marketplace (consigliato)

1. Marketplace → ⋮ → **Repository personalizzati** → aggiungi `https://github.com/Alessi-io/arco-climate`, categoria **Dashboard**.
2. Installa **Arco Climate**, e ricarica il browser.

### Manuale

1. Scarica `arco-climate.js` dall'ultima release, e mettilo nel tuo `/config/www/`.
2. Impostazioni → Plance → ⋮ → **Risorse** → aggiungi `/local/arco-climate.js` come **modulo JavaScript**.

## Configurazione

Tutto è impostabile tramite l'editor visuale.
Esempio YAML, opzioni e variabili sono nel [README inglese](README.md#configuration).

Punti chiave:

- `entities`: elenco in **ordine di priorità**; ogni elemento ha `entity` e, opzionalmente, `modes`.
- `modes.<modalità>`: elenco di pillole. Una modalità **non elencata** usa i predefiniti (`−` / `+` per le modalità in `target_modes`, niente altrimenti); una lista **vuota** `[]` significa "nessuna pillola".
- Un dispositivo è considerato "acceso" se la sua modalità non è `off` e, quando espone `hvac_action`, sta davvero scaldando/raffreddando (non `idle`). Vale per la scelta dell'entità mostrata (la prima acceso nell'elenco; se nessuno lo è, la prima con modalità diversa da `off`) e per il glow.
- `target_modes`: modalità in cui compaiono secondo pallino e fascia colorata (predefinito: `heat`, `cool`, `auto`, `heat_cool`). Nelle altre modalità senza setpoint, escluso `off`, l'intero arco è colorato con il colore della modalità; in `off` resta la sola traccia.
- `temperature_entity` (+ `temperature_attribute`): sensore fisso per numero grande e pallino bianco.
- `glow`, `glow_size`, `glow_opacity`: alone colorato dietro al cerchio (acceso/spento, sfocatura in px, opacità 0–100).
- `button_width`, `button_height`, `button_font_size`, `button_icon_size`, `button_gap`, `button_radius` (in %, 100 = tondo; un numero per tutti gli angoli oppure `top_left`, `top_right`, `bottom_right`, `bottom_left`): stile di tutte le pillole. Default: angoli esterni 100 %, angoli a contatto tra due pillole 35 %, testo 17, icona 24 (29 per − / +). La larghezza è un **minimo**: le pillole con icona e valore si allargano se serve. Ogni pillola accetta anche `width`, `height`, `font_size`, `icon_size`, `radius`, `background`, `color`.
- `colors`: `#RRGGBB` o `#RRGGBBAA` per i componenti (`background`, `disc`, `track`, `dot`, `target_dot`, `text`, `button`, `button_text`) e per le modalità (`heat`, `cool`, `heat_cool`, `auto`, `dry`, `fan_only`). Togli una chiave per tornare al valore predefinito.
- `scale_mode`: `global` (predefinito) usa un solo `min` / `max` per tutta la card; `per_mode` permette limiti diversi per ogni modalità di ogni dispositivo, in `entities[].scale.<modalità>.min` / `.max` (se manca un valore si usa quello della card), impostabili anche dall'editor.
- `max_size` (px, 0 = riempi lo spazio) e `padding` (% di spazio vuoto attorno al cerchio, utile perché il glow non venga tagliato).

## Licenza

MIT
