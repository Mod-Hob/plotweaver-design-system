import { LitElement, html, nothing } from "lit";

export class PWLabel extends LitElement {
    static properties = {
        theme: { type: String, reflect: true },
        text: { type: String }, required: { type: Boolean },
        info: { type: String }, hint: { type: String },
        disabled: { type: Boolean }, htmlFor: { type: String, attribute: "for" },
        _open: { state: true }
    };
    constructor() {
        super(); this.theme = "light"; this.text = ""; this.required = false; this.info = "";
        this.hint = ""; this.disabled = false; this.htmlFor = ""; this._open = false;
    }
    activate() {
        if (!this.disabled && this.htmlFor) this.getRootNode().getElementById(this.htmlFor)?.focus();
    }
    render() {
        return html`<link rel="stylesheet" href=${new URL("./label.css", import.meta.url).href}>
          <span class="label ${this.disabled ? "label--disabled" : ""}">
            <span class="label__row">
              <span @click=${this.activate}><slot>${this.text}</slot></span>
              ${this.required ? html`<span class="label__required" aria-hidden="true">*</span>` : nothing}
              ${this.info ? html`<button type="button" class="label__info" aria-label="More information" aria-expanded=${String(this._open)}
                aria-controls="label-info" ?disabled=${this.disabled}
                @click=${() => this._open = !this._open} @keydown=${e => { if (e.key === "Escape") this._open = false; }}>
                <img src=${new URL("../../../images/icons/status/Info.svg", import.meta.url).href} alt=""></button>` : nothing}
            </span>
            ${this.info ? html`<span id="label-info" class="label__hint" ?hidden=${!this._open}>${this.info}</span>` : nothing}
            ${this.hint ? html`<span class="label__hint">${this.hint}</span>` : nothing}
          </span>`;
    }
}
customElements.define("pw-label", PWLabel);
