import { LitElement, html, nothing } from "lit";

export class PWButton extends LitElement {
    static properties = {
        type: { type: String }, href: { type: String },
        variant: { type: String }, size: { type: String },
        disabled: { type: Boolean, reflect: true },
        icon: { type: String }, trailingIcon: { type: String, attribute: "trailing-icon" },
        iconOnly: { type: Boolean, attribute: "icon-only" },
        dropdown: { type: Boolean }, expanded: { type: Boolean },
        accessibleName: { type: String, attribute: "aria-label" }
    };
    constructor() {
        super();
        this.type = "button"; this.href = null; this.variant = "primary";
        this.size = "large"; this.disabled = false; this.icon = "";
        this.trailingIcon = ""; this.iconOnly = false; this.dropdown = false;
        this.expanded = false; this.accessibleName = "";
    }
    handleClick(event) {
        if (this.disabled) { event.preventDefault(); event.stopImmediatePropagation(); return; }
        if (this.href === null && !event.defaultPrevented) {
            const form = this.closest("form") || (this.getAttribute("form") && this.ownerDocument.getElementById(this.getAttribute("form")));
            if (this.type === "submit") form?.requestSubmit();
            if (this.type === "reset") form?.reset();
        }
    }
    focus(options) { this.renderRoot.querySelector(".button")?.focus(options); }
    iconMask(url) {
        return 'url("' + url.replace(/["\\\n\r]/g, char => encodeURIComponent(char)) + '")';
    }
    renderIcon(path) {
        if (!path) return nothing;
        const url = new URL("../../../images/icons/" + path.replace(/^\/+/, ""), import.meta.url).href;
        return html`<span class="button__icon" style=${"--button-icon-image: " + this.iconMask(url)} aria-hidden="true"></span>`;
    }
    handleIconSlot(event) {
        const slot = event.currentTarget;
        const elements = slot.assignedElements();
        const image = elements.length === 1 && elements[0] instanceof HTMLImageElement ? elements[0] : null;
        if (image && image.src) {
            slot.style.setProperty("--button-icon-image", this.iconMask(image.currentSrc || image.src));
            slot.setAttribute("data-masked", "");
        } else {
            slot.style.removeProperty("--button-icon-image");
            slot.removeAttribute("data-masked");
        }
    }
    render() {
        const variant = ["primary","secondary","text"].includes(this.variant) ? this.variant : "primary";
        const size = this.size === "small" ? "small" : "large";
        const classes = ["button", variant, size, this.disabled ? "disabled" : "", this.iconOnly ? "icon-only" : ""].join(" ");
        const content = html`
            <slot name="leading" @slotchange=${this.handleIconSlot}>${this.renderIcon(this.icon)}</slot>
            ${this.iconOnly ? nothing : html`<slot></slot>`}
            <slot name="trailing" @slotchange=${this.handleIconSlot}>${this.renderIcon(this.trailingIcon || (this.dropdown ? "navigation/ArrowDropDown.svg" : ""))}</slot>`;
        return html`<link rel="stylesheet" href=${new URL("./button.css", import.meta.url).href}>
            ${this.href !== null ? html`<a class=${classes} href=${this.disabled ? nothing : this.href} role=${this.disabled ? "link" : nothing}
                aria-disabled=${String(this.disabled)} tabindex=${this.disabled ? -1 : 0} aria-label=${this.accessibleName || nothing}
                aria-expanded=${this.dropdown ? String(this.expanded) : nothing} @click=${this.handleClick}>${content}</a>`
            : html`<button class=${classes} type="button" ?disabled=${this.disabled} aria-label=${this.accessibleName || nothing}
                aria-expanded=${this.dropdown ? String(this.expanded) : nothing} @click=${this.handleClick}>${content}</button>`}`;
    }
}
customElements.define("pw-button", PWButton);
