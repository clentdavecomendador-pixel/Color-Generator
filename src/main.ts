import "./style.css"
// #region BODY
const body = document.body;
body.classList = "bg-body-background-color font-Karla text-text-color"
export const root = document.getElementById("root")
//#endregion BODY
// #region API
import { getApi } from "./utils/api";

await getApi()
//#endregion API
//#region HEADER
import { headerSection } from "./Page Struction/headerAndnav";

if (root){
    root.append(headerSection())
}
//#endregion HEADER
// #region MAIN
import { mainSection } from "./Page Struction/mainSection";

if (root){
    root.append(await mainSection())
}
//#endregion MAIN
// #region FOOTER
import { footerSec } from "./Page Struction/footer";

if(root) {
    root.append(footerSec())
}
//#endregion FOOTER