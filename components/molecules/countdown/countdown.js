import { LitElement, html } from "lit";
import "../../atoms/countdown-digit/countdown-digit.js";
import "../../atoms/divider/divider.js";

// Calculate from the absolute clock rather than decrementing a counter.
export function countdownParts(target, now = Date.now()) {
    const seconds = Math.max(0, Math.ceil((target - now) / 1000));
    return [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24,
        Math.floor(seconds / 60) % 60, seconds % 60];
}
export class PWCountdown extends LitElement {
    static properties = {
        targetDate: { type: String, attribute: "target-date" },
        theme: { type: String, reflect: true },
        _parts: { state: true },
        _invalid: { state: true }
    };
    constructor() {
        super(); this.targetDate = ""; this.theme = "light";
        this._parts = [0, 0, 0, 0]; this._invalid = false; this._timer = null;
        this._completed = false;
    }
    connectedCallback() {
        super.connectedCallback();
        if (this.hasUpdated) this._start();
    }
    disconnectedCallback() { this._stop(); super.disconnectedCallback(); }
    updated(changed) {
        if (changed.has("targetDate")) { this._completed = false; this._start(); }
    }
    _stop() { if (this._timer !== null) clearInterval(this._timer); this._timer = null; }
    _start() {
        this._stop();
        const target = Date.parse(this.targetDate);
        this._invalid = !Number.isFinite(target);
        if (this._invalid) { this._parts = [0, 0, 0, 0]; return; }
        if (!this.isConnected) return;
        const tick = () => {
            const now = Date.now();
            this._parts = countdownParts(target, now);
            if (now >= target) {
                this._stop();
                if (!this._completed) {
                    this._completed = true;
                    this.dispatchEvent(new CustomEvent("countdown-complete", {
                        bubbles: true, composed: true, detail: { targetDate: this.targetDate }
                    }));
                }
            }
        };
        this._timer = setInterval(tick, 1000); tick();
    }
    render() {
        const labels = ["Days", "Hours", "Minutes", "Seconds"];
        return html`<link rel="stylesheet" href=${new URL("./countdown.css", import.meta.url).href}>
            ${this._invalid ? html`<span class="countdown__error">Invalid or missing target date.</span>` :
                html`<div class="countdown" role="timer" aria-live="off">
                    ${this._parts.map((value, i) => html`
                        ${i ? html`<pw-divider variant="primary" size="small" orientation="vertical" class="countdown__separator" decorative></pw-divider>` : ""}
                        <pw-countdown-digit theme=${this.theme} value=${String(value).padStart(2, "0")} label=${labels[i]}></pw-countdown-digit>
                    `)}
                </div>`}`;
    }
}
customElements.define("pw-countdown", PWCountdown);
