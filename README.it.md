# Arco Climate

**Un singolo** termostato per **tutti** i dispositivi climate di casa.
La card mostra una entità alla volta in base alla lista delle priorità impostata.
Tutte le opzioni sono configurabili tramite l'editor visuale, ed è possibile personalizzare ogni colore, dimensione e angolo.

Questo repository contiene **due card**: il termostato (`custom:arco-climate`) e una barra di pulsanti per le modalità da mettere sotto di esso ([`custom:arco-climate-modes`](#arco-climate-modes-la-barra-delle-modalità)).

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
- **Seconda card, [Arco Climate Modes](#arco-climate-modes-la-barra-delle-modalità)**: una barra di pulsanti a icona, uno per modalità HVAC, con un menu dei dispositivi quando più dispositivi hanno la stessa modalità.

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
- `colors`: `#RRGGBB` o `#RRGGBBAA` per i componenti (`background`, `disc`, `track`, `dot`, `target_dot`, `text`, `button`, `button_text`, `border`) e per le modalità (`heat`, `cool`, `heat_cool`, `auto`, `dry`, `fan_only`). Togli una chiave per tornare al valore predefinito.
- `entities[].scale.<modalità>.min` / `.max`: limiti dell'arco diversi per ogni modalità di ogni dispositivo, impostabili anche dall'editor (se manca un valore si usa `min` / `max` della card).
- `max_size` (px, 0 = riempi lo spazio) e `padding` (% di spazio vuoto attorno al cerchio, utile perché il glow non venga tagliato).
- `border` (`false`): disegna un bordo sottile attorno al cerchio, come quello delle card della dashboard (lo stesso della barra delle modalità); `border_width` (1 px) ne imposta lo spessore, il colore è `colors.border` (`#242529`). Il bordo è disegnato sul bordo esterno del cerchio, sopra il disco: le dimensioni del cerchio non cambiano.

## Arco Climate Modes (la barra delle modalità)

![Arco Climate Modes](https://raw.githubusercontent.com/Alessi-io/arco-climate/main/images/modes-bar.png)

Una barra arrotondata con **un pulsante a icona per ogni modalità HVAC**, sempre centrata nella card. La trovi nel selettore delle card (*Arco Climate Modes*) e si imposta tutta dall'editor visuale.

Come funziona:

- Un pulsante è **colorato solo se un dispositivo è davvero in quella modalità** (col colore della modalità). Il tocco non colora mai un pulsante: il colore segue lo stato riportato da Home Assistant.
- **Un solo dispositivo ha la modalità** → il pulsante lo controlla direttamente. **Più dispositivi ce l'hanno** (per esempio `heat`) → il tocco apre un **menu** con quei dispositivi, nello stesso ordine della lista. Ogni voce può avere la sua icona; il dispositivo che è in quella modalità è evidenziato, e se nessuno lo è, nessuno è evidenziato. Nei menu non c'è la voce "Off".
- **Un solo dispositivo alla volta può essere acceso.** Finché un dispositivo è acceso, gli altri non possono essere accesi: le loro voci nei menu e i pulsanti sono attenuati. Spegnere è sempre possibile. Un dispositivo è "acceso" quando il suo stato non è `off`, `unavailable` o `unknown`.
- Il **pulsante off non apre mai un menu**: un tocco spegne **tutti** i dispositivi accesi, con una sola chiamata di servizio. È colorato quando tutti i dispositivi disponibili sono spenti.
- Una modalità che nessun dispositivo offre ha il pulsante attenuato.
- **Tocco e tocco prolungato sono personalizzabili** per i pulsanti e per le voci dei menu. Predefiniti: tocco = imposta la modalità (o apre il menu), tocco prolungato = nessuna azione. Un'azione personalizzata funziona sempre, anche su un pulsante o una voce attenuati.
- I pulsanti contengono solo icone.
- **Dimensioni:** i valori predefiniti sono quelli del design di riferimento: pulsanti 90 × 36 px, barra alta 52 px. Con **5 pulsanti** la barra occupa tutta la larghezza della card; con **meno** i pulsanti restano uguali e la barra si accorcia; con **più** la barra resta a tutta larghezza e i pulsanti si restringono. `button_width` fissa la larghezza.

Opzioni (esempio YAML e tabella completa nel [README inglese](README.md#arco-climate-modes-the-modes-bar)):

- `entities`: dispositivi nell'ordine dei menu; ogni elemento è un id oppure `entity` con `name`, `icon`, `tap_action`, `hold_action` facoltativi (sono le azioni della **voce del menu**; tocco predefinito = imposta la modalità del pulsante che ha aperto il menu).
- `modes`: pulsanti da sinistra a destra (predefinito `off, cool, heat, dry, fan_only`; disponibili anche `heat_cool` e `auto`).
- `buttons.<modalità>`: `icon`, `tap_action`, `hold_action` del pulsante. Un `tap_action` personalizzato sostituisce "imposta la modalità / apri il menu".
- `border` (`false`): disegna un bordo sottile attorno alla barra, come quello delle card della dashboard; `border_width` (1 px) ne imposta lo spessore. Il bordo occupa spazio dentro la barra: con 5 pulsanti la barra riempie comunque la card (i pulsanti diventano un po' più stretti).
- `button_width` (vuoto = automatica), `button_height` (36), `button_gap` (8), `bar_padding` (8), `icon_size` (24), `menu_font_size` (14): tutto in px.
- `colors`: `#RRGGBB` o `#RRGGBBAA`. Barra: `background`, `bar`, `icon`, `icon_active`, `border`. Menu: `menu`, `menu_text`, `menu_icon`, `menu_selected`, `menu_selected_text`. Pulsante attivo per modalità: `off`, `cool`, `heat`, `heat_cool`, `auto`, `dry`, `fan_only`.

Il menu è disegnato sopra a tutto, quindi i contenitori della dashboard non lo tagliano; si apre sotto al suo pulsante, o sopra se non c'è spazio. Si chiude toccando fuori, con `Esc` o scorrendo.

## Licenza

MIT
