import { PWChoice } from "../choice/choice.js";

export class PWCheckbox extends PWChoice {
    static inputType = "checkbox";
}
customElements.define("pw-checkbox", PWCheckbox);
