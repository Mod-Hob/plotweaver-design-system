import { LitElement, html } from "lit";

export class PWCountdownDigit extends LitElement {
    static properties = {
        value: { type: String },
        label: { type: String },
        theme: { type: String, reflect: true }
    };
    constructor() { super(); this.value = "00"; this.label = ""; this.theme = "light"; }
    render() {
        return html`<link rel="stylesheet" href=${new URL("./countdown-digit.css", import.meta.url).href}>
            <span class="digit"><span class="digit__value">${this.value}</span>
            <span class="digit__label">${this.label}</span></span>`;
    }
}
customElements.define("pw-countdown-digit", PWCountdownDigit);
