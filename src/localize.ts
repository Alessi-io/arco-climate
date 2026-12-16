/** Minimal i18n (Italian / English), picked from `hass.language`. */
import type { HomeAssistant } from './types';

type Dict = Record<string, string>;

const en: Dict = {
  'card.name': 'Climate Arc Card',
  'card.description': 'One thermostat gauge for all your climate entities, with per-mode customizable pills.',
  'card.empty': 'Add at least one climate entity in the card editor.',
  'card.no_value': '--',
  'card.more_info': 'Show details',
  'card.step_down': 'Decrease',
  'card.step_up': 'Increase',

  'editor.entities': 'Climate entities (priority order)',
  'editor.entities_help': 'When several devices are on at the same time, the first one in the list wins.',
  'editor.add_entity': 'Add a climate entity',
  'editor.priority': 'Priority',
  'editor.move_up': 'Move up',
  'editor.move_down': 'Move down',
  'editor.remove': 'Remove',
  'editor.expand': 'Expand / collapse',
  'editor.buttons_default': 'default (− / +)',
  'editor.buttons_none': 'no pills',
  'editor.buttons_count': '{n} pill(s)',
  'editor.add_button': 'Add pill',
  'editor.customize': 'Customize',
  'editor.reset_default': 'Reset to default',
  'editor.pill': 'Pill {n}',
  'editor.no_entities': 'No entities yet. Add one below.',
  'editor.modes_title': 'Pills for each mode',

  'editor.section.scale': 'Scale',
  'editor.section.number': 'Temperature text',
  'editor.section.behavior': 'Behavior',
  'editor.section.colors': 'Mode colors',

  'editor.min': 'Scale minimum (°)',
  'editor.max': 'Scale maximum (°)',
  'editor.arc_angle': 'Arc opening (° of sweep)',
  'editor.font_size': 'Font size (scales with the card)',
  'editor.decimals': 'Decimal digits',
  'editor.decimals_position': 'Decimals position',
  'editor.active_when': 'A device counts as "on" when',
  'editor.active_when.mode': 'its mode is not "off"',
  'editor.active_when.action': 'it is actually heating / cooling (hvac_action)',
  'editor.target_modes': 'Modes with a setpoint (second dot)',
  'editor.top': 'Top (superscript)',
  'editor.bottom': 'Bottom',

  'editor.type': 'Type',
  'editor.type.setpoint_down': 'Setpoint −',
  'editor.type.setpoint_up': 'Setpoint +',
  'editor.type.custom': 'Custom (icon / sensor / action)',
  'editor.icon': 'Icon',
  'editor.text': 'Text',
  'editor.entity': 'Entity',
  'editor.attribute': 'Attribute (empty = state)',
  'editor.unit': 'Unit',
  'editor.show_state': 'Show the value',
  'editor.tap_action': 'Tap action',
  'editor.hold_action': 'Hold action',
  'editor.step': 'Step (°)',
  'editor.target': 'Setpoint to change',
  'editor.target.both': 'Both (default)',
  'editor.target.low': 'Low',
  'editor.target.high': 'High',

  'mode.off': 'Off',
  'mode.heat': 'Heat',
  'mode.cool': 'Cool',
  'mode.heat_cool': 'Heat / Cool',
  'mode.auto': 'Auto',
  'mode.dry': 'Dry',
  'mode.fan_only': 'Fan only',
};

const it: Dict = {
  'card.name': 'Climate Arc Card',
  'card.description': 'Un unico termostato ad arco per tutti i tuoi dispositivi climate, con pillole personalizzabili per ogni modalità.',
  'card.empty': "Aggiungi almeno un'entità climate dall'editor della card.",
  'card.no_value': '--',
  'card.more_info': 'Mostra dettagli',
  'card.step_down': 'Diminuisci',
  'card.step_up': 'Aumenta',

  'editor.entities': 'Dispositivi climate (in ordine di priorità)',
  'editor.entities_help': 'Se più dispositivi sono accesi insieme, vince il primo della lista.',
  'editor.add_entity': 'Aggiungi un dispositivo climate',
  'editor.priority': 'Priorità',
  'editor.move_up': 'Sposta su',
  'editor.move_down': 'Sposta giù',
  'editor.remove': 'Rimuovi',
  'editor.expand': 'Espandi / comprimi',
  'editor.buttons_default': 'predefiniti (− / +)',
  'editor.buttons_none': 'nessuna pillola',
  'editor.buttons_count': '{n} pillola/e',
  'editor.add_button': 'Aggiungi pillola',
  'editor.customize': 'Personalizza',
  'editor.reset_default': 'Ripristina predefiniti',
  'editor.pill': 'Pillola {n}',
  'editor.no_entities': 'Nessun dispositivo. Aggiungine uno qui sotto.',
  'editor.modes_title': 'Pillole per ogni modalità',

  'editor.section.scale': 'Scala',
  'editor.section.number': 'Testo della temperatura',
  'editor.section.behavior': 'Comportamento',
  'editor.section.colors': 'Colori delle modalità',

  'editor.min': 'Minimo della scala (°)',
  'editor.max': 'Massimo della scala (°)',
  'editor.arc_angle': 'Ampiezza dell’arco (gradi)',
  'editor.font_size': 'Dimensione font (scala con la card)',
  'editor.decimals': 'Cifre decimali',
  'editor.decimals_position': 'Posizione dei decimali',
  'editor.active_when': 'Un dispositivo conta come "acceso" quando',
  'editor.active_when.mode': 'la sua modalità non è "off"',
  'editor.active_when.action': 'sta davvero scaldando / raffreddando (hvac_action)',
  'editor.target_modes': 'Modalità con temperatura impostabile (secondo pallino)',
  'editor.top': 'In alto (apice)',
  'editor.bottom': 'In basso',

  'editor.type': 'Tipo',
  'editor.type.setpoint_down': 'Temperatura impostata −',
  'editor.type.setpoint_up': 'Temperatura impostata +',
  'editor.type.custom': 'Personalizzata (icona / sensore / azione)',
  'editor.icon': 'Icona',
  'editor.text': 'Testo',
  'editor.entity': 'Entità',
  'editor.attribute': 'Attributo (vuoto = stato)',
  'editor.unit': 'Unità',
  'editor.show_state': 'Mostra il valore',
  'editor.tap_action': 'Azione al tocco',
  'editor.hold_action': 'Azione tocco prolungato',
  'editor.step': 'Passo (°)',
  'editor.target': 'Temperatura da modificare',
  'editor.target.both': 'Entrambe (predefinito)',
  'editor.target.low': 'Minima',
  'editor.target.high': 'Massima',

  'mode.off': 'Spento',
  'mode.heat': 'Caldo',
  'mode.cool': 'Freddo',
  'mode.heat_cool': 'Caldo / Freddo',
  'mode.auto': 'Auto',
  'mode.dry': 'Deumidifica',
  'mode.fan_only': 'Ventilazione',
};

export function lang(hass?: HomeAssistant): 'it' | 'en' {
  const l = hass?.locale?.language ?? hass?.language ?? 'en';
  return l.toLowerCase().startsWith('it') ? 'it' : 'en';
}

export function t(hass: HomeAssistant | undefined, key: string, vars?: Record<string, string | number>): string {
  const dict = lang(hass) === 'it' ? it : en;
  let s = dict[key] ?? en[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
  return s;
}

/** Localized name of an hvac mode: HA's own translation first, ours as fallback. */
export function modeLabel(hass: HomeAssistant | undefined, mode: string): string {
  const fromHa = hass?.localize?.(`component.climate.entity_component._.state.${mode}`);
  if (fromHa) return fromHa;
  const own = `mode.${mode}`;
  const dict = lang(hass) === 'it' ? it : en;
  return dict[own] ?? en[own] ?? mode;
}
