/**
 * Color field with transparency: native color swatch + `#RRGGBBAA` text box +
 * opacity slider + "restore default" button.
 *
 * Events (not composed, they stop at this element):
 *  - `color-changed`  detail `{ value: string }`  (`#rrggbb` or `#rrggbbaa`)
 *  - `color-reset`    the user asked for the default / inherited value
 */
import { LitElement, css, html } from 'lit';

import { parseColor, toHex } from './appearance';

export class ArcoClimateColorField extends LitElement {
  static properties = {
    label: { type: String },
    /** Effective color (`#rrggbb[aa]`, or any CSS color written by hand in YAML). */
    value: { type: String },
    /** Shows the "restore" button. */
    overridden: { type: Boolean },
    resetLabel: { type: String },
    alphaLabel: { type: String },
  };

  declare label: string;
  declare value: string;
  declare overridden: boolean;
  declare resetLabel: string;
  declare alphaLabel: string;

  constructor() {
    super();
    this.label = '';
    this.value = '#000000';
    this.overridden = false;
    this.resetLabel = 'Restore default';
    this.alphaLabel = 'Opacity';
  }

  private _emit(value: string) {
    this.dispatchEvent(new CustomEvent('color-changed', { detail: { value } }));
  }

  private _rgba() {
    return parseColor(this.value) ?? { r: 0, g: 0, b: 0, a: 1 };
  }

  private _onPicker(ev: Event) {
    const rgb = parseColor((ev.target as HTMLInputElement).value);
    if (!rgb) return;
    this._emit(toHex({ ...rgb, a: this._rgba().a }));
  }

  private _onAlpha(ev: Event) {
    const a = Number((ev.target as HTMLInputElement).value) / 100;
    if (Number.isFinite(a)) this._emit(toHex({ ...this._rgba(), a }));
  }

  private _onText(ev: Event) {
    const input = ev.target as HTMLInputElement;
    let txt = input.value.trim();
    if (/^[0-9a-f]{3,8}$/i.test(txt)) txt = `#${txt}`;
    const c = parseColor(txt);
    if (!c) {
      // invalid: go back to the current value
      input.value = this._display();
      input.classList.add('bad');
      window.setTimeout(() => input.classList.remove('bad'), 600);
      return;
    }
    this._emit(toHex(c));
  }

  private _display(): string {
    const c = parseColor(this.value);
    return c ? toHex(c) : (this.value ?? '');
  }

  protected render() {
    const parsed = parseColor(this.value);
    const c = this._rgba();
    const hex6 = toHex({ ...c, a: 1 });
    const pct = Math.round(c.a * 100);
    return html`
      <div class="cf">
        <span class="lbl">${this.label}</span>
        <div class="ctl">
          <label class="sw" style="--c:${parsed ? toHex(c) : this.value}">
            <input type="color" .value=${hex6} aria-label=${this.label} @input=${this._onPicker} />
          </label>
          <input
            class="txt"
            type="text"
            spellcheck="false"
            autocomplete="off"
            maxlength="9"
            aria-label=${`${this.label} (#RRGGBBAA)`}
            .value=${this._display()}
            @change=${this._onText}
          />
          <input
            class="alpha"
            type="range"
            min="0"
            max="100"
            step="1"
            title=${this.alphaLabel}
            aria-label=${`${this.label}: ${this.alphaLabel}`}
            .value=${String(pct)}
            style="--c:${toHex({ ...c, a: 1 })}"
            @input=${this._onAlpha}
          />
          <span class="pct">${pct}%</span>
          ${this.overridden
            ? html`<button
                class="rst"
                type="button"
                title=${this.resetLabel}
                aria-label=${this.resetLabel}
                @click=${() => this.dispatchEvent(new CustomEvent('color-reset'))}
              >
                <ha-icon icon="mdi:restore"></ha-icon>
              </button>`
            : html`<span class="rst-space"></span>`}
        </div>
      </div>
    `;
  }

  static styles = css`
    :host {
      display: block;
    }
    .cf {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 4px 0;
    }
    .lbl {
      font-size: 0.9em;
      color: var(--primary-text-color);
    }
    .ctl {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .sw {
      position: relative;
      flex: none;
      width: 34px;
      height: 34px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      overflow: hidden;
      cursor: pointer;
      /* checkerboard so the transparency is visible */
      background:
        linear-gradient(var(--c), var(--c)),
        conic-gradient(#bbb 25%, #fff 0 50%, #bbb 0 75%, #fff 0) 0 0 / 10px 10px;
    }
    .sw input {
      position: absolute;
      inset: -6px;
      width: 150%;
      height: 150%;
      opacity: 0;
      cursor: pointer;
    }
    .txt {
      flex: none;
      width: 7.6em;
      box-sizing: border-box;
      padding: 7px 8px;
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      background: var(--card-background-color, transparent);
      color: var(--primary-text-color);
      font: inherit;
      font-family: var(--code-font-family, monospace);
      font-size: 0.85em;
      text-transform: lowercase;
    }
    .txt:focus {
      outline: 2px solid var(--primary-color);
      outline-offset: -1px;
    }
    .txt.bad {
      border-color: var(--error-color, #db4437);
    }
    .alpha {
      flex: 1;
      min-width: 60px;
      accent-color: var(--primary-color);
    }
    .pct {
      flex: none;
      width: 3em;
      text-align: right;
      font-size: 0.8em;
      color: var(--secondary-text-color);
    }
    .rst,
    .rst-space {
      flex: none;
      width: 32px;
      height: 32px;
    }
    .rst {
      padding: 0;
      border: 0;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: transparent;
      color: var(--primary-color);
      cursor: pointer;
    }
    .rst:hover {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
  `;
}

if (!customElements.get('arco-climate-color-field')) {
  customElements.define('arco-climate-color-field', ArcoClimateColorField);
}

declare global {
  interface HTMLElementTagNameMap {
    'arco-climate-color-field': ArcoClimateColorField;
  }
}
