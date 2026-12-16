/**
 * Tap / hold actions for custom pills. Implemented here (instead of relying on
 * HA internals) using only stable, documented frontend events.
 */
import type { ActionConfig, HomeAssistant } from './types';

export function fireEvent<T>(node: EventTarget, type: string, detail?: T, options?: { bubbles?: boolean; composed?: boolean }) {
  const ev = new CustomEvent(type, {
    detail,
    bubbles: options?.bubbles ?? true,
    composed: options?.composed ?? true,
  });
  node.dispatchEvent(ev);
  return ev;
}

export function handleAction(
  node: HTMLElement,
  hass: HomeAssistant,
  action: ActionConfig | undefined,
  entityId?: string,
): void {
  if (!action || action.action === 'none') return;
  const entity = action.entity ?? entityId;

  switch (action.action) {
    case 'more-info':
      if (entity) fireEvent(node, 'hass-more-info', { entityId: entity });
      break;
    case 'toggle':
      if (entity) hass.callService('homeassistant', 'toggle', { entity_id: entity });
      break;
    case 'navigate':
      if (action.navigation_path) {
        history.pushState(null, '', action.navigation_path);
        fireEvent(window, 'location-changed', { replace: false });
      }
      break;
    case 'url':
      if (action.url_path) window.open(action.url_path, '_blank', 'noopener');
      break;
    case 'perform-action':
    case 'call-service': {
      const name = action.perform_action ?? action.service;
      if (!name || !name.includes('.')) break;
      const [domain, service] = name.split('.', 2);
      hass.callService(domain, service, action.data ?? action.service_data ?? {}, action.target);
      break;
    }
  }
}

/* ---------- long press (hold) ---------- */

const HOLD_MS = 500;
const holdState = new WeakMap<HTMLElement, { timer?: number; held: boolean }>();

export function pressStart(el: HTMLElement, onHold: (() => void) | undefined) {
  const st = { held: false, timer: undefined as number | undefined };
  holdState.set(el, st);
  if (!onHold) return;
  st.timer = window.setTimeout(() => {
    st.held = true;
    onHold();
  }, HOLD_MS);
}

export function pressEnd(el: HTMLElement) {
  const st = holdState.get(el);
  if (st?.timer) window.clearTimeout(st.timer);
}

/** True (once) if the press that just ended was a hold, so the click must be ignored. */
export function consumeHeld(el: HTMLElement): boolean {
  const st = holdState.get(el);
  if (st?.held) {
    st.held = false;
    return true;
  }
  return false;
}
