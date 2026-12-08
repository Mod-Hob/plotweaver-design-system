import { LitElement, html } from "lit";

// Dimensions are the intrinsic dimensions of the original SVG brand assets.
const assets = {
    "bug": {
        "small": {
            "light": [
                48,
                48
            ],
            "dark": [
                48,
                48
            ]
        },
        "large": {
            "light": [
                96,
                96
            ],
            "dark": [
                96,
                96
            ]
        }
    },
    "stacked": {
        "small": {
            "light": [
                277,
                123
            ],
            "dark": [
                278,
                126
            ]
        }
    },
    "wordmark": {
        "small": {
            "light": [
                250,
                43
            ],
            "dark": [
                250,
                43
            ]
        },
        "large": {
            "light": [
                555,
                94
            ],
            "dark": [
                555,
                94
            ]
        }
    }
};

export class PWLogo extends LitElement {
    static properties = {
        variant: { type: String, reflect: true },
        size: { type: String, reflect: true },
        theme: { type: String, reflect: true },
        href: { type: String },
        alt: { type: String },
        width: { type: String }
    };
    constructor() {
        super();
        this.variant = "wordmark";
        this.size = "small";
        this.theme = "light";
        this.href = "";
        this.alt = "PlotWeaver";
        this.width = "";
    }
    get asset() {
        const variant = Object.hasOwn(assets, this.variant) ? this.variant : "wordmark";
        const requestedSize = this.size === "large" ? "large" : "small";
        const theme = this.theme === "dark" ? "dark" : "light";
        // Stacked has only small source artwork. Never request a nonexistent SVG.
        const size = Object.hasOwn(assets[variant], requestedSize) ? requestedSize : "small";
        const [width, height] = assets[variant][size][theme];
        return { variant, size, theme, width, height,
            src: new URL(`../../../images/logos/logo-${variant}-${theme}-${size}.svg`, import.meta.url).href };
    }
    updated() {
        const width = this.width?.trim();
        const cssWidth = width && /^\d+(?:\.\d+)?$/.test(width) ? width + "px" : width;
        if (cssWidth && CSS.supports("width", cssWidth)) {
            this.style.setProperty("--logo-custom-width", cssWidth);
        } else {
            this.style.removeProperty("--logo-custom-width");
        }
    }
    render() {
        const asset = this.asset;
        const image = html`<img class="logo__image" src=${asset.src}
            width=${asset.width} height=${asset.height}
            alt=${this.href && !this.alt ? "PlotWeaver" : this.alt ?? "PlotWeaver"}>`;
        return html`<link rel="stylesheet" href=${new URL("./logo.css", import.meta.url).href}>
            ${this.href ? html`<a class="logo__link" href=${this.href}>${image}</a>` : image}`;
    }
}
customElements.define("pw-logo", PWLogo);
