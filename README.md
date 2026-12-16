# Climate Arc Card

One round thermostat for **all** the climate devices in your home. The card shows the current temperature of whichever device is on (by the priority you choose), an arc gauge with the setpoint, and Material-Design-3 pill buttons that you can customize **per device and per HVAC mode**.

🇮🇹 [Leggi in italiano](README.it.md)

![Climate Arc Card](https://raw.githubusercontent.com/Alessi-io/climate-arc-card/main/images/preview.png)

![Dry mode with two sensor pills](https://raw.githubusercontent.com/Alessi-io/climate-arc-card/main/images/dry-mode.png)

## Features

- **Several climate entities, one card.** Pick them in the visual editor and order them: when more than one is on, the first in the list drives the card.
- **Arc gauge** with configurable min / max and opening angle.
  - A white dot always marks the **current** temperature.
  - A second dot appears when the active mode has a **setpoint**; the arc between the two dots is filled with the **color of the mode** (all colors are configurable). Dual-setpoint modes (`heat_cool`) show both setpoints.
- **Big temperature** in the middle: font size and number of decimals (0–2) are configurable; decimals are small and can sit on **top** (superscript) or **bottom**.
- **Pills at the bottom, different for every mode of every device:**
  - `setpoint −` / `setpoint +` (debounced, optimistic, respects the entity's step / min / max),
  - or fully custom pills: any icon, optional entity state / attribute (+ unit, + text), with **tap** and **hold** actions (more-info, toggle, navigate, URL, perform-action…).
  - MD3 shape: fully rounded outer corners, less rounded where pills touch; they morph to fully round while pressed.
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
min: 14                      # scale minimum (°)
max: 30                      # scale maximum (°)
arc_angle: 240               # sweep of the arc in degrees (180–320)
font_size: 100               # big number; scales together with the card
decimals: 1                  # 0, 1 or 2
decimals_position: top       # top | bottom
active_when: mode            # mode: "on" = mode is not off · action: "on" = hvac_action is heating/cooling/…
target_modes: [heat, cool, auto, heat_cool]   # modes that show the setpoint dot
colors:                      # all optional; "#rrggbb", any CSS color or [r, g, b]
  heat: "#ff8a3d"
  cool: "#3da5ff"
  heat_cool: [156, 123, 255]
entities:                    # order = entities priority
  - entity: climate.living_room
    modes:
      cool:
        - type: setpoint_down
        - type: setpoint_up
      dry:
        - type: custom
          icon: mdi:water-percent
          entity: sensor.living_room_humidity
          unit: "%"
        - type: custom
          icon: mdi:fan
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
        - type: custom
          icon: mdi:thermometer
          entity: sensor.outdoor_temperature
          unit: "°"
          tap_action: { action: navigate, navigation_path: /lovelace/weather }
```

### Options

| Option | Default | Description |
| --- | --- | --- |
| `entities` | – | List of climate entities, **in priority order**. Each item: `entity` and optional `modes`. |
| `min`, `max` | `10`, `35` | Ends of the temperature scale. |
| `arc_angle` | `240` | Opening of the gauge in degrees (the photo-style gauge is ≈240). |
| `font_size` | `100` | Size of the main number (relative to a 300 px wide card; the whole card scales). |
| `decimals` | `1` | Decimal digits shown (0–2). |
| `decimals_position` | `top` | `top` or `bottom`. |
| `active_when` | `mode` | How a device counts as "on" (see above). |
| `target_modes` | `heat, cool, auto, heat_cool` | Modes that display the setpoint dot and the band. Add `dry` / `fan_only` if your device uses a setpoint there. |
| `colors` | built-in | Color per mode: `heat`, `cool`, `heat_cool`, `auto`, `dry`, `fan_only`. |

`modes.<hvac_mode>` is a list of pills. A mode that is **not listed** gets the default (`−` / `+` for modes in `target_modes`, nothing otherwise). An **empty list** `[]` means "no pills".

Pill types:

| `type` | Options |
| --- | --- |
| `setpoint_down` / `setpoint_up` | `step` (default: entity `target_temp_step`, else 0.5 / 1 °F), `icon`, `target` (`both` \| `low` \| `high`, for dual-setpoint modes) |
| `custom` | `icon`, `text`, `entity`, `attribute`, `unit`, `show_state` (default: `true` when `entity` is set), `tap_action`, `hold_action` |

### Theming

Override these CSS variables in your theme (or with card-mod):

`--climate-arc-card-disc`, `--climate-arc-card-track`, `--climate-arc-card-pill`, `--climate-arc-card-text`, `--climate-arc-card-bg`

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
