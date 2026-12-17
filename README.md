# Climate Arc Card

One round thermostat for **all** the climate devices in your home. The card shows the temperature of a **sensor you choose**, an arc gauge with the setpoint of whichever device is on (by the priority you choose), a soft **glow** in the color of the current mode, and pill buttons you can customize **per device and per HVAC mode**. Every color, size and corner is configurable.

🇮🇹 [Leggi in italiano](README.it.md)

![Climate Arc Card](https://raw.githubusercontent.com/Alessi-io/climate-arc-card/main/images/preview.png)

![Dry mode with two sensor pills](https://raw.githubusercontent.com/Alessi-io/climate-arc-card/main/images/dry-mode.png)

## Features

- **Several climate entities, one card.** Pick them in the visual editor and order them: when more than one is on, the first in the list drives the card (arc band, setpoint, pills, glow color).
- **Fixed temperature sensor.** The big number and the white dot always show the sensor (or entity attribute) you choose – they do not jump when another device becomes active. Without a sensor the active climate entity's own `current_temperature` is used.
- **Arc gauge** with configurable min / max and opening angle.
  - A white dot marks the **current** temperature.
  - A second dot appears when the active mode has a **setpoint**; the arc between the two dots is filled with the **color of the mode**. Dual-setpoint modes (`heat_cool`) show both setpoints.
- **Static glow** behind the circle in the color of the current mode. It is off when no device is on. You can switch it off and set its size and transparency.
- **Big temperature** in the middle: font size and number of decimals (0–2); decimals are small and can sit on **top** (superscript) or **bottom**.
- **Everything is customizable in color *and* transparency** (`#RRGGBB` / `#RRGGBBAA`): card background, circle, arc, both dots, temperature text, buttons, button text and icons, plus the color of every mode. The defaults match the reference design, and a button restores them (per color or all at once).
- **Resizable.** The card fills whatever space the dashboard gives it (masonry, sections view with custom rows, panel…): the circle is always as large as fits and centered. Optional `max_size` and `padding`.
- **Pills at the bottom, different for every mode of every device:**
  - `setpoint −` / `setpoint +` (debounced, optimistic, respects the entity's step / min / max),
  - or fully custom pills: any icon, optional entity state / attribute (+ unit, + text), with **tap** and **hold** actions (more-info, toggle, navigate, URL, perform-action…).
  - **Style:** by default all four corners are fully round (100 %); each corner is independent. Width, height, font size, icon size and gap are configurable for all pills, and any pill can override them (and its colors).
- Tap the temperature to open the *more-info* dialog of the active device.
- English and Italian editor.

## Installation

### HACS (recommended)

1. HACS → ⋮ → **Custom repositories** → add `https://github.com/Alessi-io/climate-arc-card`, category **Dashboard** (Lovelace).
2. Install **Climate Arc Card**, then reload the browser.

Once the card is in the HACS default list you can skip step 1 and simply search for it.

### Manual

1. Download `climate-arc-card.js` from the latest release into `/config/www/`.
2. Settings → Dashboards → ⋮ → **Resources** → add `/local/climate-arc-card.js` as a **JavaScript module**.

## Configuration

Everything can be set in the visual editor. YAML example:

```yaml
type: custom:climate-arc-card
temperature_entity: sensor.living_room_temperature   # big number + white dot
# temperature_attribute: current_temperature         # optional, default: the state
min: 14                      # scale minimum (°)
max: 30                      # scale maximum (°)
arc_angle: 240               # sweep of the arc in degrees (180–320)
font_size: 87                # big number; scales together with the card
decimals: 1                  # 0, 1 or 2
decimals_position: top       # top | bottom
active_when: mode            # mode: "on" = mode is not off · action: "on" = hvac_action is heating/cooling/…
target_modes: [heat, cool, auto, heat_cool]   # modes that show the setpoint dot
glow: true                   # colored glow behind the circle
glow_size: 56                # blur, px for a 300 px wide card
glow_opacity: 72             # 0–100
max_size: 0                  # px, 0 = fill the available space
padding: 0                   # % of the card kept empty around the circle (room for the glow)
button_width: 64             # px for a 300 px wide card (minimum width)
button_height: 48
button_font_size: 18
button_icon_size: 29
button_gap: 6
button_radius:               # % — 100 = fully round, 0 = square
  top_left: 100
  top_right: 100
  bottom_right: 100
  bottom_left: 100
colors:                      # all optional, "#RRGGBB" or "#RRGGBBAA"
  heat: "#e86243"            # mode colors: arc band + glow
  cool: "#3da5ff"
  heat_cool: "#9c7bff"
  disc: "#0a0a0d"            # component colors
  track: "#252529"
  button: "#34343a"
entities:                    # order = priority
  - entity: climate.living_room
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
| `min`, `max` | `10`, `35` | Ends of the temperature scale. |
| `arc_angle` | `240` | Opening of the gauge in degrees. |
| `font_size` | `87` | Size of the main number (px for a 300 px wide card; the whole card scales). |
| `decimals` | `1` | Decimal digits shown (0–2). |
| `decimals_position` | `top` | `top` or `bottom`. |
| `active_when` | `mode` | How a device counts as "on" (see above). Also decides when the glow is shown. |
| `target_modes` | `heat, cool, auto, heat_cool` | Modes that display the setpoint dot and the band. Add `dry` / `fan_only` if your device uses a setpoint there. |
| `glow` | `true` | Show the colored glow behind the circle. |
| `glow_size` | `56` | Blur radius of the glow (px for a 300 px wide card). |
| `glow_opacity` | `72` | Glow opacity, 0–100. |
| `max_size` | `0` | Maximum diameter in px (`0` = as large as the space allows). |
| `padding` | `0` | Empty space around the circle, % of the card (0–40). Useful so the glow is not cut by the dashboard. |
| `button_width`, `button_height` | `64`, `48` | Pill size (px for a 300 px wide card). The width is a **minimum**: pills with an icon and a value grow when they need more room. |
| `button_font_size`, `button_icon_size` | `18`, `29` | Text and icon size inside the pills. |
| `button_gap` | `6` | Space between pills. |
| `button_radius` | `100` | Corner radius in % (100 = fully round = half of the shorter side). A number applies to all corners, or give `top_left`, `top_right`, `bottom_right`, `bottom_left` separately. |
| `colors` | built-in | Colors as `#RRGGBB` or `#RRGGBBAA` (the last two digits are the opacity). **Components:** `background` (card, default transparent), `disc`, `track`, `dot`, `target_dot`, `text`, `button`, `button_text`. **Modes** (arc band + glow): `heat`, `cool`, `heat_cool`, `auto`, `dry`, `fan_only`. Remove a key to get its default back (the editor has restore buttons). |

`modes.<hvac_mode>` is a list of pills. A mode that is **not listed** gets the default (`−` / `+` for modes in `target_modes`, nothing otherwise). An **empty list** `[]` means "no pills".

Pill types:

| `type` | Options |
| --- | --- |
| `setpoint_down` / `setpoint_up` | `step` (default: entity `target_temp_step`, else 0.5 / 1 °F), `icon`, `target` (`both` \| `low` \| `high`, for dual-setpoint modes) |
| `custom` | `icon`, `text`, `entity`, `attribute`, `unit`, `show_state` (default: `true` when `entity` is set), `tap_action`, `hold_action` |

Both types also accept the style overrides `width`, `height`, `font_size`, `icon_size`, `radius` (number or per corner), `background` and `color` (`#RRGGBBAA`); whatever is missing is inherited from the `button_*` options and `colors.button*`.

### Theming

Colors are resolved in this order: the card configuration → these CSS variables (theme or card-mod) → the built-in defaults.

`--climate-arc-card-bg`, `-disc`, `-track`, `-dot`, `-target-dot`, `-text`, `-pill`, `-pill-text`

### Layout tips

- In a **sections** view the card is square by default (6 columns, automatic height). Set the rows in the *Layout* tab of the card to make it fit a different cell: the circle stays as large as fits and centered.
- The glow is drawn outside the circle, so it can be cut by containers that clip their content (for example a panel view). Increase `padding` to leave room for it.

## Development

```bash
npm ci
npm test            # unit tests (logic + geometry)
npm run typecheck
npm run build       # → dist/climate-arc-card.js
npm run preview     # card + editor outside Home Assistant → http://localhost:8080/dev/index.html
```

`npm run preview` uses small stand-ins for `ha-card`, `ha-icon` and `ha-form`; always confirm editor changes inside a real Home Assistant too.

Releasing: bump `version` in `package.json`, `npm run build`, commit (including `dist/`), tag and publish a GitHub Release. The *Release* workflow attaches the built file.

## License

MIT
