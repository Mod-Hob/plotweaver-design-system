import { LitElement, html } from "lit";

export class PWDivider extends LitElement {
    static properties = {
        variant: { type: String, reflect: true },
        size: { type: String, reflect: true },
        orientation: { type: String, reflect: true },
        length: { type: String },
        decorative: { type: Boolean, reflect: true }
    };
    constructor() {
        super();
        this.variant = "secondary"; this.size = "small";
        this.orientation = "horizontal"; this.length = ""; this.decorative = false;
    }
    updated() {
        const length = this.length?.trim();
        if (length && CSS.supports("width", length)) this.style.setProperty("--divider-length", length);
        else this.style.removeProperty("--divider-length");
        if (this.decorative) {
            this.removeAttribute("role"); this.removeAttribute("aria-orientation");
            this.setAttribute("aria-hidden", "true");
        } else {
            this.setAttribute("role", "separator"); this.removeAttribute("aria-hidden");
            this.setAttribute("aria-orientation", this.orientation === "vertical" ? "vertical" : "horizontal");
        }
    }
    render() {
        return html`<link rel="stylesheet" href=${new URL("./divider.css", import.meta.url).href}>
            <span class="divider" aria-hidden="true"></span>`;
    }
}
customElements.define("pw-divider", PWDivider);
