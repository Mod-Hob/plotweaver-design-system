import { LitElement, html } from "lit";

export class PWContainer extends LitElement {
    static properties = {
        size: { type: String, reflect: true },
        variant: { type: String, reflect: true },
        elevation: { type: String, reflect: true }
    };
    constructor() { super(); this.size = "medium"; this.variant = "filled"; this.elevation = "none"; }
    render() {
        return html`<link rel="stylesheet" href=${new URL("./container.css", import.meta.url).href}>
            <div class="container" part="container"><slot></slot></div>`;
    }
}
customElements.define("pw-container", PWContainer);
