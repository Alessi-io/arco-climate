/**
 * Shared base of the visual editors: collapsible sections (the same `ha-expansion-panel`
 * ha-form uses for its own "expandable" sections), icon buttons and the common styles.
 */
import { LitElement, css, html, nothing, type TemplateResult } from 'lit';

import { t } from './localize';
import type { HomeAssistant } from './types';

export const editorStyles = css`
    :host {
      display: block;
    }
    .editor {
      display: flex;
      flex-direction: column;
      gap: 24px; /* same spacing as between ha-form's own expandable sections */
    }
    .title {
      font-size: 1.05em;
      font-weight: 500;
      margin-top: 4px;
    }
    .help {
      color: var(--secondary-text-color);
      font-size: 0.875em;
    }
    .help.empty {
      padding: 8px 0;
    }
    .grow {
      flex: 1;
      min-width: 0;
    }
    .general {
      margin-top: 8px;
    }
    .title.sep {
      margin-top: 12px;
    }
    .subtitle {
      margin-top: 8px;
      font-size: 0.9em;
      font-weight: 500;
      color: var(--secondary-text-color);
    }

    .inactive {
      opacity: 0.45;
      pointer-events: none;
    }

    .shead {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .sbody {
      padding: 4px 12px 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .badge {
      flex: none;
      padding: 2px 8px;
      border-radius: 10px;
      font-size: 0.75em;
      font-weight: 500;
      background: color-mix(in srgb, var(--primary-color) 18%, transparent);
      color: var(--primary-color);
    }

    .ecard {
      border: 1px solid var(--divider-color);
      border-radius: 12px;
      padding: 4px 8px 8px;
      background: var(--card-background-color);
    }
    .ehead {
      display: flex;
      align-items: center;
      gap: 2px;
    }
    .prio {
      flex: none;
      width: 24px;
      height: 24px;
      margin-right: 4px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      font-size: 0.8em;
      font-weight: 600;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }

    .ib {
      flex: none;
      width: 36px;
      height: 36px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: transparent;
      color: var(--secondary-text-color);
      cursor: pointer;
    }
    .ib:hover:not([disabled]) {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
    .ib[disabled] {
      opacity: 0.3;
      cursor: default;
    }

    .modes {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-top: 4px;
      padding-left: 8px;
    }
    .mode {
      border: 1px solid var(--divider-color);
      border-radius: 10px;
      overflow: hidden;
    }
    .mhead {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      border: 0;
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    .cdot {
      flex: none;
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }
    .mname {
      font-weight: 500;
    }
    .msum {
      flex: 1;
      color: var(--secondary-text-color);
      font-size: 0.85em;
    }
    .mbody {
      padding: 4px 12px 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .brow {
      border-top: 1px solid var(--divider-color);
      padding-top: 4px;
    }
    .brow:first-child {
      border-top: 0;
    }
    .bhead {
      display: flex;
      align-items: center;
      font-weight: 500;
      font-size: 0.9em;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border: 0;
      border-radius: 18px;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font: inherit;
      font-size: 0.9em;
      font-weight: 500;
      cursor: pointer;
    }
    .btn.ghost {
      background: transparent;
      color: var(--primary-color);
    }
    .btn ha-icon {
      --mdc-icon-size: 18px;
    }
  `;

export class EditorBase extends LitElement {
  static properties = {
    hass: { attribute: false },
    _open: { state: true },
  };

  declare hass?: HomeAssistant;
  declare _open: Set<string>;

  constructor() {
    super();
    this._open = new Set();
  }

  _toggle(key: string) {
    const next = new Set(this._open);
    if (!next.delete(key)) next.add(key);
    this._open = next;
  }

  _icon(icon: string, labelKey: string, onClick: () => void, disabled = false): TemplateResult {
    return html`<button
      class="ib"
      type="button"
      title=${t(this.hass, labelKey)}
      aria-label=${t(this.hass, labelKey)}
      ?disabled=${disabled}
      @click=${onClick}
    >
      <ha-icon .icon=${icon}></ha-icon>
    </button>`;
  }

  /**
   * Collapsible block for the sections that ha-form cannot express. It uses the same
   * `ha-expansion-panel` as ha-form's own "expandable" sections, so all of them look alike.
   * The body is always rendered: the panel measures its content when it opens, so content that
   * only appears after the click would be measured as 0 px high and spill over the next section.
   */
  _section(key: string, title: string, body: () => TemplateResult, badge?: string, icon?: string): TemplateResult {
    const open = this._open.has(key);
    return html`
      <ha-expansion-panel
        outlined
        .expanded=${open}
        @expanded-changed=${(ev: CustomEvent<{ expanded: boolean }>) => {
          ev.stopPropagation();
          if (ev.detail.expanded !== this._open.has(key)) this._toggle(key);
        }}
      >
        ${icon ? html`<ha-icon slot="leading-icon" .icon=${icon}></ha-icon>` : nothing}
        <div slot="header" class="shead" role="heading" aria-level="3">
          <span class="grow">${title}</span>
          ${badge ? html`<span class="badge">${badge}</span>` : nothing}
        </div>
        <div class="sbody">${body()}</div>
      </ha-expansion-panel>
    `;
  }

  static styles = editorStyles;
}
