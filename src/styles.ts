import { css } from 'lit';

/**
 * Proportions are taken from the reference photo (disc Ø788):
 *  - pills: 211×126 → 26.8cqw × 16cqw, gap 17 → 2.2cqw, bottom margin 13.5%
 *  - icon ≈6.7cqw, pill text 6.1cqw
 *  - main digits: cap-height 185 → font-size ≈ 33% of the card width
 * Everything uses container query units (cqw) so the card scales as a whole.
 *
 * Theming: override these CSS variables with themes / card-mod:
 *   --climate-arc-card-disc, -track, -pill, -text, -bg
 */
export const cardStyles = css`
  :host {
    display: block;
  }

  ha-card {
    background: var(--climate-arc-card-bg, transparent);
    box-shadow: none;
    border: none;
    overflow: visible;
    --ha-card-background: transparent;
    --ha-card-box-shadow: none;
    --ha-card-border-width: 0px;
  }

  .wrap {
    --cac-disc: var(
      --climate-arc-card-disc,
      color-mix(in srgb, var(--card-background-color, #1c1c1c), black 40%)
    );
    --cac-track: var(
      --climate-arc-card-track,
      color-mix(in srgb, var(--primary-text-color, #e1e1e1) 11%, var(--cac-disc))
    );
    --cac-pill: var(
      --climate-arc-card-pill,
      color-mix(in srgb, var(--primary-text-color, #e1e1e1) 17%, var(--cac-disc))
    );
    --cac-pill-hover: color-mix(in srgb, var(--primary-text-color, #e1e1e1) 26%, var(--cac-disc));
    --cac-text: var(--climate-arc-card-text, var(--primary-text-color, #fff));

    position: relative;
    width: 100%;
    aspect-ratio: 1 / 1;
    container-type: inline-size;
    color: var(--cac-text);
    font-family: var(--primary-font-family, Roboto, 'Helvetica Neue', Arial, sans-serif);
    -webkit-tap-highlight-color: transparent;
    user-select: none;
  }

  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .disc {
    fill: var(--cac-disc);
  }
  .track,
  .fill {
    fill: none;
    stroke-width: 6.35;
    stroke-linecap: round;
  }
  .track {
    stroke: var(--cac-track);
  }
  .dot {
    fill: #fff;
  }

  /* ---------- temperature ---------- */
  .center {
    --fs: calc(var(--cac-fs) / 300 * 100cqw);
    position: absolute;
    left: 50%;
    top: 46.3%;
    transform: translate(-50%, -50%);
    font-size: var(--fs);
    font-weight: 500;
    line-height: 1;
    white-space: nowrap;
    cursor: pointer;
    outline: none;
  }
  .int {
    position: relative;
    display: inline-block;
    letter-spacing: -0.01em;
  }
  .dec {
    position: absolute;
    left: 100%;
    margin-left: calc(var(--fs) * 0.012);
    font-size: calc(var(--fs) * 0.325);
    line-height: 1;
  }
  .dec.top {
    top: calc(var(--fs) * 0.1);
  }
  .dec.bottom {
    bottom: calc(var(--fs) * 0.107);
  }

  /* ---------- pills (Material Design 3 connected buttons) ---------- */
  .pills {
    position: absolute;
    left: 50%;
    bottom: 13.5%;
    transform: translateX(-50%);
    display: flex;
    gap: 2.2cqw;
    height: 16cqw;
  }
  .pill {
    appearance: none;
    flex: 1 1 0;
    min-width: 0;
    height: 100%;
    margin: 0;
    padding: 0 2cqw;
    border: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4cqw;
    background: var(--cac-pill);
    color: var(--cac-text);
    font: inherit;
    font-size: 6.1cqw;
    font-weight: 500;
    line-height: 1;
    cursor: pointer;
    /* inner corners: small */
    border-radius: 1.5cqw;
    transition:
      border-radius 0.22s cubic-bezier(0.2, 0, 0, 1),
      background-color 0.15s;
  }
  .pill:first-child {
    border-top-left-radius: 8cqw;
    border-bottom-left-radius: 8cqw;
  }
  .pill:last-child {
    border-top-right-radius: 8cqw;
    border-bottom-right-radius: 8cqw;
  }
  .pill:only-child {
    border-radius: 8cqw;
  }
  .pill:hover {
    background: var(--cac-pill-hover);
  }
  /* MD3: the pressed button morphs to fully round */
  .pill:active {
    border-radius: 8cqw;
  }
  .pill:focus-visible {
    outline: 2px solid var(--primary-color, #03a9f4);
    outline-offset: 2px;
  }
  .pill[disabled] {
    opacity: 0.4;
    cursor: default;
  }
  .pill ha-icon {
    --mdc-icon-size: 6.7cqw;
    display: flex;
    flex: none;
    width: 6.7cqw;
    height: 6.7cqw;
  }
  .pill .label {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .empty {
    padding: 24px 16px;
    text-align: center;
    color: var(--secondary-text-color, #9b9b9b);
    font-family: var(--primary-font-family, Roboto, sans-serif);
  }
`;
