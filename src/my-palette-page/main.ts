import "../style.css"
// #region BODY
const body = document.body;
body.classList = "bg-body-background-color font-Karla text-text-color"
export const root = document.getElementById("root")
//#endregion BODY
//#region API
import { getApi } from "../utils/api";

await getApi()
//#endregion API
// #region HEADER
import { headerNav } from "./pages/header";

if (root) {
    root.append(headerNav())
}
//#endregion HEADER
//#region MAIN
import { palettePage } from "./pages/mainSec";

if (root) {
    root.append(palettePage())
}
//#endregion MAIN
//#region FOOTER
import { footerSection } from "./pages/footer";

if (root) {
    root.append(footerSection())
}
//#endregion FOOTER