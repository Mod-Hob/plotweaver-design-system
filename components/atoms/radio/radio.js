import { PWChoice } from "../choice/choice.js";

export class PWRadio extends PWChoice {
    static inputType = "radio";
}
customElements.define("pw-radio", PWRadio);
