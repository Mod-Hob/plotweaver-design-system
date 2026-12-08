import { LitElement, html, nothing } from "lit";

// Light DOM is intentional: native radio groups must share a tree and form owner.
// The native input handles form submission, reset, validation and keyboard interaction.
export class PWChoice extends LitElement {
    static properties = {
        name: { type: String }, value: { type: String }, label: { type: String },
        theme: { type: String, reflect: true }, disabled: { type: Boolean, reflect: true },
        required: { type: Boolean }, defaultChecked: { type: Boolean, attribute: "checked", reflect: true },
        formId: { type: String, attribute: "form" },
        accessibleName: { type: String, attribute: "aria-label" }
    };
    constructor() {
        super();
        this.name = ""; this.value = "on"; this.label = ""; this.theme = "light";
        this.disabled = false; this.required = false; this.defaultChecked = false;
        this.formId = ""; this.accessibleName = "";
    }
    createRenderRoot() { return this; }
    connectedCallback() {
        super.connectedCallback();
        const doc = this.ownerDocument;
        const href = new URL("./choice.css", import.meta.url).href;
        if (!Array.from(doc.querySelectorAll('link[rel="stylesheet"]')).some(link => link.href === href)) {
            const link = doc.createElement("link");
            link.rel = "stylesheet"; link.href = href; doc.head.append(link);
        }
    }
    get input() { return this.querySelector("input.pw-choice__input"); }
    get checked() { return this.input?.checked ?? this._pendingChecked ?? this.defaultChecked; }
    set checked(value) {
        if (this.input) this.input.checked = Boolean(value);
        else this._pendingChecked = Boolean(value);
    }
    get form() { return this.input?.form ?? null; }
    get validity() { return this.input?.validity; }
    get validationMessage() { return this.input?.validationMessage ?? ""; }
    get willValidate() { return this.input?.willValidate ?? false; }
    checkValidity() { return this.input?.checkValidity() ?? true; }
    reportValidity() { return this.input?.reportValidity() ?? true; }
    setCustomValidity(message) { this.input?.setCustomValidity(message); }
    focus(options) { this.input?.focus(options); }
    click() { this.input?.click(); }
    updated(changed) {
        if (this._pendingChecked !== undefined && this.input) {
            this.input.checked = this._pendingChecked; delete this._pendingChecked;
        } else if (changed.has("defaultChecked") && this.input) {
            this.input.checked = this.defaultChecked;
        }
    }
    render() {
        return html`<label class="pw-choice">
            <input class="pw-choice__input" type=${this.constructor.inputType}
                name=${this.name || nothing} value=${this.value}
                form=${this.formId || nothing} ?checked=${this.defaultChecked}
                ?disabled=${this.disabled} ?required=${this.required}
                aria-label=${this.accessibleName || nothing}>
            ${this.label ? html`<span class="pw-choice__label">${this.label}</span>` : nothing}
        </label>`;
    }
}
