import { LitElement, html, nothing } from "lit";
import { live } from "lit/directives/live.js";
import "../label/label.js";

export class PWTextField extends LitElement {
    static formAssociated = true;
    static properties = {
        type: { type: String }, name: { type: String, reflect: true },
        value: { type: String }, label: { type: String }, placeholder: { type: String },
        theme: { type: String, reflect: true }, required: { type: Boolean, reflect: true },
        disabled: { type: Boolean, reflect: true }, readonly: { type: Boolean, reflect: true },
        invalid: { type: Boolean, reflect: true }, error: { type: String },
        helper: { type: String }, info: { type: String }, autocomplete: { type: String },
        minlength: { type: Number }, maxlength: { type: Number }, pattern: { type: String },
        min: { type: String }, max: { type: String }, step: { type: String },
        options: { type: Array }, prefixIcon: { type: String, attribute: "prefix-icon" },
        suffixIcon: { type: String, attribute: "suffix-icon" }, currency: { type: String },
        _revealed: { state: true }, _formDisabled: { state: true }, _showError: { state: true }
    };
    constructor() {
        super();
        this._internals = this.attachInternals();
        this.type = "text"; this.name = ""; this.value = ""; this.label = "";
        this.placeholder = ""; this.theme = "light"; this.required = false;
        this.disabled = false; this.readonly = false; this.invalid = false;
        this.error = ""; this.helper = ""; this.info = ""; this.autocomplete = "";
        this.minlength = null; this.maxlength = null; this.pattern = "";
        this.min = ""; this.max = ""; this.step = ""; this.options = [];
        this.prefixIcon = ""; this.suffixIcon = ""; this.currency = "$";
        this._revealed = false; this._formDisabled = false; this._showError = false;
        this._customError = "";
        this.addEventListener("invalid", () => { this._showError = true; });
    }
    get control() { return this.renderRoot?.querySelector("#field"); }
    get form() { return this._internals.form; }
    get validity() { return this._internals.validity; }
    get validationMessage() { return this._internals.validationMessage; }
    get willValidate() { return this._internals.willValidate; }
    get labels() { return this._internals.labels; }
    get isDisabled() { return this.disabled || this._formDisabled; }
    checkValidity() { this.sync(); return this._internals.checkValidity(); }
    reportValidity() { this.sync(); return this._internals.reportValidity(); }
    setCustomValidity(message) { this._customError = String(message); this.sync(); this.requestUpdate(); }
    focus(options) { this.control?.focus(options); }
    firstUpdated() { this._defaultValue = this.getAttribute("value") ?? this.value; this.sync(); }
    updated(changed) { if (changed.has("type") && this.type !== "password") this._revealed = false; this.sync(); }
    formDisabledCallback(disabled) { this._formDisabled = disabled; this.sync(); }
    formResetCallback() { this.value = this._defaultValue ?? ""; this._revealed = false; this._showError = false; this._customError = ""; }
    formStateRestoreCallback(state) { if (typeof state === "string") this.value = state; }
    sync() {
        const input = this.control;
        if (!input) return;
        this._internals.setFormValue(this.isDisabled ? null : this.value);
        if (this.isDisabled || this.readonly) { this._internals.setValidity({}); return; }
        if (this._customError || this.invalid) {
            this._internals.setValidity({customError: true}, this._customError || this.error || "Please check this field.", input);
            return;
        }
        const flags = {};
        for (const key of ["badInput","patternMismatch","rangeOverflow","rangeUnderflow","stepMismatch","tooLong","tooShort","typeMismatch","valueMissing"]) {
            if (input.validity[key]) flags[key] = true;
        }
        if (this.value && this.minlength != null && this.value.length < this.minlength && ["text","password","email","url","search","tel","textarea"].includes(this.type)) flags.tooShort = true;
        if (this.maxlength != null && this.value.length > this.maxlength && ["text","password","email","url","search","tel","textarea"].includes(this.type)) flags.tooLong = true;
        const previous = this._internals.validationMessage;
        this._internals.setValidity(flags, Object.keys(flags).length ? input.validationMessage || "Please enter a valid value." : "", input);
        if (previous !== this._internals.validationMessage) this.requestUpdate();
    }
    onInput(event) {
        this.value = event.target.value; this.sync(); this.requestUpdate();
        if (!event.composed) { this.dispatchEvent(new Event(event.type, {bubbles:true, composed:true})); }
    }
    onChange(event) {
        this.value = event.target.value; this._showError = true; this.sync(); this.requestUpdate();
        if (!event.composed) this.dispatchEvent(new Event("change", {bubbles:true, composed:true}));
    }
    icon(path) { return path ? html`<img class="control__image" src=${new URL("../../../images/icons/" + path.replace(/^\/+/, ""), import.meta.url).href} alt="" aria-hidden="true">` : nothing; }
    renderControl() {
        const invalid = this.invalid || (this._showError && !this.validity.valid);
        const describedBy = [this.helper ? "helper" : "", invalid ? "error" : ""].filter(Boolean).join(" ");
        const type = this.type === "currency" ? "number" : this.type === "password" && this._revealed ? "text" : this.type;
        if (this.type === "select") return html`<select id="field" aria-label=${this.label || this.getAttribute("aria-label") || this.name || "Select"} aria-describedby=${describedBy || nothing} aria-invalid=${String(invalid)} ?required=${this.required} ?disabled=${this.isDisabled || this.readonly} @input=${this.onInput} @change=${this.onChange}>
            ${this.placeholder ? html`<option value="" .selected=${this.value === ""}>${this.placeholder}</option>` : nothing}
            ${this.options.map(option => { const o = typeof option === "string" ? {value:option,label:option} : option; return html`<option value=${o.value} .selected=${String(o.value) === this.value} ?disabled=${!!o.disabled}>${o.label}</option>`; })}
        </select>`;
        if (this.type === "textarea") return html`<textarea id="field" .value=${live(this.value)} placeholder=${this.placeholder} aria-label=${this.label || this.getAttribute("aria-label") || this.name || "Text"} aria-describedby=${describedBy || nothing} aria-invalid=${String(invalid)} ?required=${this.required} ?disabled=${this.isDisabled} ?readonly=${this.readonly} minlength=${this.minlength ?? nothing} maxlength=${this.maxlength ?? nothing} @input=${this.onInput} @change=${this.onChange}></textarea>`;
        return html`<input id="field" type=${type} .value=${live(this.value)} placeholder=${this.placeholder} aria-label=${this.label || this.getAttribute("aria-label") || this.name || "Text"} aria-describedby=${describedBy || nothing} aria-invalid=${String(invalid)}
          ?required=${this.required} ?disabled=${this.isDisabled} ?readonly=${this.readonly} autocomplete=${this.autocomplete || nothing}
          minlength=${this.minlength ?? nothing} maxlength=${this.maxlength ?? nothing} pattern=${this.pattern || nothing}
          min=${this.min || nothing} max=${this.max || nothing} step=${this.step || (this.type === "currency" ? "0.01" : nothing)}
          @input=${this.onInput} @change=${this.onChange} @keydown=${e => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); this.form?.requestSubmit(); } }}>`;
    }
    render() {
        const invalid = this.invalid || (this._showError && !this.validity.valid);
        return html`<link rel="stylesheet" href=${new URL("./text-field.css", import.meta.url).href}>
          ${this.label ? html`<pw-label theme=${this.theme} text=${this.label} for="field" ?required=${this.required} ?disabled=${this.isDisabled} info=${this.info}></pw-label>` : nothing}
          <div class="control ${invalid ? "control--invalid" : ""} ${this.isDisabled ? "control--disabled" : ""}">
            <slot name="prefix">${this.type === "currency" ? html`<span class="control__currency">${this.currency}</span>` : this.icon(this.prefixIcon)}</slot>
            ${this.renderControl()}
            <slot name="suffix">${this.icon(this.suffixIcon)}</slot>
            ${this.type === "password" ? html`<button type="button" class="control__toggle" ?disabled=${this.isDisabled} aria-label=${this._revealed ? "Hide password" : "Show password"} aria-pressed=${String(this._revealed)} @click=${() => this._revealed = !this._revealed}>${this.icon(this._revealed ? "status/VisibilityOff.svg" : "status/Visibility.svg")}</button>` : nothing}
          </div>
          ${this.helper ? html`<div id="helper" class="control__helper">${this.helper}</div>` : nothing}
          ${invalid ? html`<div id="error" class="control__error" aria-live="polite">${this.error || this.validationMessage || "Please check this field."}</div>` : nothing}`;
    }
}
customElements.define("pw-text-field", PWTextField);
