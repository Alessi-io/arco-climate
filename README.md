# Arco Climate

**One** single thermostat card for **all** your climate devices in your home.
The card display your entities one at the time based on a priority order set by you.
All settings are configurable inside the visual editor, and you can change every colors, sizes and corners.

This repository contains **two cards**: the thermostat (`custom:arco-climate`) and a bar of mode buttons that goes well under it ([`custom:arco-climate-modes`](#arco-climate-modes-the-modes-bar)).

🇮🇹 [Leggi in italiano](README.it.md)

![Heat mode](https://raw.githubusercontent.com/Alessi-io/arco-climate/main/images/heat-mode.png)
### Customize modes and buttons
![Arco Climate](https://raw.githubusercontent.com/Alessi-io/arco-climate/main/images/preview.png)

## Features

- **Multiple climate entities, one card**: Pick them in the visual editor and order them. When more than one is on, the order of the list set wich one is displayed.
- **Ambient termperature sensor**: The big number and the white dot show a fixed sensor of your choice. Without a sensor the active climate entity's own `current_temperature` is used.
- **Arc gauge**:
  - Configurable min / max and opening angle.
  - A dot marks the **current** temperature.
  - A second dot appears when the active mode has a **setpoint**; the arc between the two dots is filled with the **color of the mode**. Dual-setpoint modes (`heat_cool`) show both setpoints.
- **Temperature text**: Big number in the middle. You can change the font size and number of decimals (decimals are small and can sit on **top** or **bottom**).
- **Custom buttons** (pills): You can set different buttons *per device* and *per HVAC mode*.
  - dafault `setpoint −` / `setpoint +` that respects the entity's step / min / max),
  - or fully custom buttons: choose any icon, optional entity state / attribute (+ unit, + text), with **tap** and **hold** actions.
  - **Style**: Change each corner radius individually. Width, height, font size, icon size and gap are configurable.
- **Glow**: A customizable glow behind the card, that shine in the color of the current mode. It is off when no device is on. Can be turned off.
- **Everything is customizable in color *and* transparency**: Freely change the colors of entities modes, card background, arc, temperature dots, temperature text, buttons, button text and icons.
- **Resizable**: The card fills whatever space the dashboard gives it (masonry, sections view with custom rows, panel…): the circle is always as large as fits and centered. Optional `max_size` and `padding`.
- Tap the temperature to open the *more-info* dialog of the active device.
- **Languages**: The visual editor is available in English and Italian.
- **Second card, [Arco Climate Modes](#arco-climate-modes-the-modes-bar)**: a bar of icon buttons, one per HVAC mode, with a device menu when several devices share a mode.

## Installation

### Marketplace (recommended)

1. Marketplace → ⋮ → **Custom repositories** → add `https://github.com/Alessi-io/arco-climate`, category **Dashboard**.
2. Search and install **Arco Climate**, then reload the browser.

Once the card is in the Marketplace default list you can skip step 1 and simply search for it.

### Manual

1. Download `arco-climate.js` from the latest release, and put it into your `/config/www/`.
2. Settings → Dashboards → ⋮ → **Resources** → add `/local/arco-climate.js` as a **JavaScript module**.

## Configuration

Everything can be set in the visual editor.
YAML example:

```yaml
type: custom:arco-climate
temperature_entity: sensor.living_room_temperature   # big number + white dot
# temperature_attribute: current_temperature         # optional, default: the state
min: 15                      # scale minimum (°)
max: 24                      # scale maximum (°)
arc_angle: 235               # sweep of the arc in degrees (180–320)
font_size: 87                # big number; scales together with the card
decimals: 1                  # 0, 1 or 2
decimals_position: top       # top | bottom
target_modes: [heat, cool, auto, heat_cool]   # modes that show the setpoint dot
glow: true                   # colored glow behind the circle
glow_size: 56                # blur, px for a 300 px wide card
glow_opacity: 80             # 0–100
max_size: 0                  # px, 0 = fill the available space
padding: 0                   # % of the card kept empty around the circle (room for the glow)
border: false                # thin border around the circle
border_width: 1              # px
button_width: 64             # px for a 300 px wide card (minimum width)
button_height: 48
button_font_size: 17
button_icon_size: 24         # the − / + pills keep 29 unless you set this
button_gap: 6
# button_radius:             # % — 100 = fully round, 0 = square. Not set = round outer corners,
#   top_left: 100            # 35 % where two pills touch. Setting a corner here overrides that.
#   top_right: 100
#   bottom_right: 100
#   bottom_left: 100
colors:                      # all optional, "#RRGGBB" or "#RRGGBBAA"
  heat: "#e86243"            # mode colors: arc band + glow
  cool: "#3da5ff"
  heat_cool: "#9c7bff"
  disc: "#0a0a0d"            # component colors
  track: "#252529"
  button: "#34343a"
entities:                    # order = priority
  - entity: climate.living_room
    scale:                   # optional arc limits per mode (missing = min / max of the card)
      cool: { min: 18, max: 30 }
      heat: { min: 10, max: 26 }
    modes:
      cool:
        - type: setpoint_down
        - type: setpoint_up
          background: "#3da5ff66"   # per-pill style (optional)
          radius: { top_left: 0 }
      dry:
        - type: custom
          icon: mdi:water-percent
          entity: sensor.living_room_humidity
          unit: "%"
        - type: custom
          icon: mdi:fan
          width: 80
          tap_action:
            action: perform-action
            perform_action: climate.set_fan_mode
            target: { entity_id: climate.living_room }
            data: { fan_mode: high }
  - entity: climate.bedroom
    modes:
      heat:
        - type: custom
          icon: mdi:fire
          entity: sensor.bedroom_boiler_temp
          tap_action: { action: more-info }
```

### Options

| Option | Default | Description |
| --- | --- | --- |
| `entities` | – | List of climate entities, **in priority order**. Each item: `entity` and optional `modes`. |
| `temperature_entity` | – | Entity whose temperature is shown by the big number and the white dot (`sensor`, `climate`, `weather`, `input_number`…). Empty = the active climate entity's `current_temperature`. |
| `temperature_attribute` | – | Attribute to read instead of the state (`current_temperature` for climate, `temperature` for weather). |
| `min`, `max` | `16`, `28` | Ends of the temperature scale (the default for modes without their own limits, see `entities[].scale`). |
| `arc_angle` | `235` | Opening of the gauge in degrees. |
| `font_size` | `87` | Size of the main number (px for a 300 px wide card; the whole card scales). |
| `decimals` | `1` | Decimal digits shown (0–2). |
| `decimals_position` | `top` | `top` or `bottom`. |
| `target_modes` | `heat, cool, auto, heat_cool` | Modes that display the setpoint dot and the band. In every other mode except `off` (no setpoint) the whole arc is drawn in the mode color; `off` shows the plain track. Add `dry` / `fan_only` if your device uses a setpoint there. |
| `glow` | `true` | Show the colored glow behind the circle. |
| `glow_size` | `56` | Blur radius of the glow (px for a 300 px wide card). |
| `glow_opacity` | `80` | Glow opacity, 0–100. |
| `max_size` | `0` | Maximum diameter in px (`0` = as large as the space allows). |
| `padding` | `0` | Empty space around the circle, % of the card (0–40). Useful so the glow is not cut by the dashboard. |
| `border` | `false` | Draws a thin border around the circle, like the one of the dashboard cards (same as the modes bar). It is drawn on the outer edge of the circle, over the disc, so the size of the circle does not change. |
| `border_width` | `1` | Border thickness in px (used when `border` is on). |
| `button_width`, `button_height` | `64`, `48` | Pill size (px for a 300 px wide card). The width is a **minimum**: pills with an icon and a value grow when they need more room. |
| `button_font_size`, `button_icon_size` | `17`, `24` | Text and icon size inside the pills. The − / + pills use a `29` icon unless `button_icon_size` is set. |
| `button_gap` | `6` | Space between pills. |
| `button_radius` | `100` / `35` | Corner radius in % (100 = fully round = half of the shorter side). By default the outer corners are `100` and the corners where two neighbouring pills touch are `35`; a lone pill is fully round. A number applies to all corners, or give `top_left`, `top_right`, `bottom_right`, `bottom_left` separately; whatever you set wins over the default. |
| `colors` | built-in | Colors as `#RRGGBB` or `#RRGGBBAA` (the last two digits are the opacity). **Components:** `background` (card, default transparent), `disc`, `track`, `dot`, `target_dot`, `text`, `button`, `button_text`, `border` (`#242529`, used when `border` is on). **Modes** (arc band + glow): `heat`, `cool`, `heat_cool`, `auto`, `dry`, `fan_only`. Remove a key to get its default back (the editor has restore buttons). |

A device counts as "on" when its mode is not `off` and, if it reports `hvac_action`, it is really working (not `idle`). The card shows the first "on" entity of the list (if none is, the first one whose mode is not `off`), and the glow is shown only while that entity is "on".

`modes.<hvac_mode>` is a list of pills. A mode that is **not listed** gets the default (`−` / `+` for modes in `target_modes`, nothing otherwise). An **empty list** `[]` means "no pills".

Pill types:

| `type` | Options |
| --- | --- |
| `setpoint_down` / `setpoint_up` | `step` (default: entity `target_temp_step`, else 0.5 / 1 °F), `icon`, `target` (`both` \| `low` \| `high`, for dual-setpoint modes) |
| `custom` | `icon`, `text`, `entity`, `attribute`, `unit`, `show_state` (default: `true` when `entity` is set), `tap_action`, `hold_action` |

Both types also accept the style overrides `width`, `height`, `font_size`, `icon_size`, `radius` (number or per corner), `background` and `color` (`#RRGGBBAA`); whatever is missing is inherited from the `button_*` options and `colors.button*`.

### Theming

Colors are resolved in this order: the card configuration → these CSS variables (theme or card-mod) → the built-in defaults.

`--arco-climate-bg`, `-disc`, `-track`, `-dot`, `-target-dot`, `-text`, `-pill`, `-pill-text`, `-border`

### Layout tips

- In a **sections** view the card is square by default (6 columns, automatic height). Set the rows in the *Layout* tab of the card to make it fit a different cell: the circle stays as large as fits and centered.
- The glow is drawn outside the circle, so it can be cut by containers that clip their content (for example a panel view). Increase `padding` to leave room for it.

## Arco Climate Modes (the modes bar)

![Arco Climate Modes](https://raw.githubusercontent.com/Alessi-io/arco-climate/main/images/modes-bar.png)

A rounded bar with **one icon button per HVAC mode**, always centered in the card. Add it from the card picker (*Arco Climate Modes*) and set everything in the visual editor.

How it behaves:

- A button is **colored only when a device is really in that mode** (with the mode's color). Tapping never colors a button: the color follows the state Home Assistant reports.
- **One device offers the mode** → the button controls it directly. **Several devices offer it** (for example `heat`) → tapping opens a **menu** with those devices, in the order of your list. Each item can have its own icon; the device that is in that mode is highlighted, and if none is, none is highlighted. There is no "Off" entry in the menus.
- **Only one device can be on at a time.** While a device is on, the others cannot be switched on: their menu items and buttons are dimmed. Turning a device off is always possible. A device is "on" when its state is not `off`, `unavailable` or `unknown`.
- The **off button never opens a menu**: one tap switches **all** the devices that are on off, with a single service call. It is colored when every available device is off.
- A mode that no device offers gets a dimmed button.
- **Tap and hold are customizable** for the buttons and for the menu items. Defaults: tap = set the mode (or open the menu), hold = nothing. A custom action always works, even on a dimmed button or item.
- Buttons contain only icons.
- **Size:** the defaults are those of the reference design: buttons 90 × 36 px, bar 52 px high. With **5 buttons** the bar spans the whole width of the card; with **fewer** the buttons keep their size and the bar gets shorter; with **more** the bar stays at full width and the buttons get narrower. `button_width` fixes the width.

```yaml
type: custom:arco-climate-modes
entities:                       # menus list the devices in this order
  - entity: climate.radiators
    name: Radiators             # optional, default: friendly name
    icon: mdi:radiator          # optional, shown before the name
  - entity: climate.air_conditioner
    icon: mdi:air-conditioner
    hold_action: { action: more-info }
  - climate.stove               # a plain entity id works too
modes: [off, cool, heat, dry, fan_only]     # buttons, left to right
buttons:
  heat:
    icon: mdi:fire
    hold_action: { action: navigate, navigation_path: /lovelace/heating }
colors:
  bar: "#24252E"
  heat: "#E86243"
```

| Option | Default | Description |
| --- | --- | --- |
| `entities` | – | Climate devices, in the order of the menus. Each item is an entity id or `entity` + optional `name`, `icon`, `tap_action`, `hold_action` (these actions are those of the **menu item**; default tap = set the mode of the button that opened the menu). |
| `modes` | `off, cool, heat, dry, fan_only` | Buttons, left to right. Any of `off`, `cool`, `heat`, `heat_cool`, `auto`, `dry`, `fan_only`. |
| `buttons.<mode>` | – | `icon` (default: `mdi:power`, `snowflake`, `heat-wave`, `sun-snowflake-variant`, `thermostat-auto`, `water-percent`, `fan`), `tap_action`, `hold_action` of that button. A custom `tap_action` replaces "set the mode / open the menu". |
| `button_width` | automatic | Button width in px. Empty = automatic as described above. |
| `button_height` | `36` | px. |
| `button_gap` | `8` | Space between buttons, px. |
| `bar_padding` | `8` | Space between the bar edge and the buttons, px. The bar adapts to the buttons. |
| `border` | `false` | Draws a thin border around the bar, like the one of the dashboard cards. It takes room inside the bar: with 5 buttons the bar still spans the whole card (the buttons get a little narrower). |
| `border_width` | `1` | Border thickness in px (used when `border` is on). |
| `icon_size` | `24` | px. |
| `menu_font_size` | `14` | px. |
| `colors` | built-in | `#RRGGBB` or `#RRGGBBAA`. **Bar:** `background` (card, default transparent), `bar` (`#24252E`), `icon`, `icon_active` (`#E5E4F0`). **Border:** `border` (`#242529`). **Menu:** `menu` (`#121318`), `menu_text`, `menu_icon` (`#E5E4F0`), `menu_selected` (`#EDCFFF`), `menu_selected_text` (`#5A446B`). **Active button, per mode:** `off` (`#121318`), `cool`, `heat`, `heat_cool`, `auto`, `dry`, `fan_only` (same colors as the thermostat card). |

The menu is drawn above everything else, so dashboard containers never clip it; it opens under its button, or above it when there is no room. Tap outside, press `Esc` or scroll to close it.

## Development

```bash
npm ci
npm test            # unit tests (logic + geometry)
npm run typecheck
npm run build       # → dist/arco-climate.js
npm run preview     # card + editor outside Home Assistant → http://localhost:8080/dev/index.html
```

`npm run preview` uses small stand-ins for `ha-card`, `ha-icon` and `ha-form`; always confirm editor changes inside a real Home Assistant too.

Releasing: bump `version` in `package.json`, `npm run build`, commit (including `dist/`), tag and publish a GitHub Release. The *Release* workflow attaches the built file.

## License

MIT
