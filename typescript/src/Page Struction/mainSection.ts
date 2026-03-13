import { getApi } from "../utils/api"
import { saveColors } from "../utils/localStorage";
import rgbHex from 'rgb-hex'

export const mainSection = async () => {
    let data = await getApi();
    //#region MAIN
    const mainSec = document.createElement("section")
    mainSec.classList = "bg-main-background-color lg:flex lg:flex-col lg:mr-20 lg:ml-20"
    //#endregion MAIN

    // #region H2
    const h2  = document.createElement("h2")
    h2.textContent = "Your new colors"
    h2.className = "hidden lg:block lg:text-center lg:text-5xl"
    //#endregion H2

    // #region DIV
    const card = document.createElement("div")
    card.classList = "grid grid-cols-2 gap-2 m-4 p-2 pb-4 lg:grid-cols-5 lg:self-center lg:gap-4 lg:mt-20"
    //#endregion DIV

    // #region BUTTON CONTAINER
    const buttons = document.createElement("div")
    buttons.classList = "flex flex-col gap-2 lg:flex-row lg:col-span-5 lg:mt-30 lg:justify-center lg:gap-4"
    //#endregion BUTTON CONTAINER

    // #region BUTTONS
    const genBtn = document.createElement("button")
    genBtn.textContent = "Generate"
    genBtn.classList = "border-2 lg:text-4xl lg:hover:cursor-pointer lg:hover:scale-110 lg:hover:bg-white/60"
    genBtn.addEventListener("click",async () =>{
        card.innerHTML = ""
        data = await getApi();
        data.result.forEach((element:Array<number>) => {
            const colorContainer = document.createElement("section")
            colorContainer.classList = "flex flex-col"
            const colors = document.createElement("div")
            const pHex = document.createElement("p")
            pHex.innerText = rgbHex(element[0], element[1], element[2])
            colors.classList = "w-36 h-36 lg:w-52 lg:h-52"
            colors.style = `background-color: rgb(${element[0]},${element[1]},${element[2]});`
            colorContainer.append(colors, pHex)
            card.append(colorContainer,buttons)
        });
    })
    console.log(data)
    data.result.forEach((element:Array<number>) => {
        const colorContainer = document.createElement("section")
        colorContainer.classList = "flex flex-col"
        const colors = document.createElement("div")
        const pHex = document.createElement("p")
        pHex.innerText = rgbHex(element[0], element[1], element[2])
        colors.classList = "w-36 h-36 lg:w-52 lg:h-52"
        colors.style = `background-color: rgb(${element[0]},${element[1]},${element[2]});`
        colorContainer.append(colors, pHex)
        card.append(colorContainer,buttons)
    });

    const saveBtn = document.createElement("button")
    saveBtn.textContent = "Save this one"
    saveBtn.classList = "border-2 lg:text-4xl lg:hover:cursor-pointer lg:hover:scale-110 lg:hover:bg-white/60"
    saveBtn.addEventListener("click", () => {
    // Get all divs inside the card
    const colorDivs = card.querySelectorAll("div");

    // Convert the div backgrounds to strings
    const colorsToSave: string[] = Array.from(colorDivs).map(div => {
        return (div as HTMLElement).style.backgroundColor; // e.g. "rgb(255, 0, 0)"
    });

    // Save to localStorage
    saveColors(colorsToSave);
    console.log("Palette saved:", colorsToSave);
});
    //#endregion BUTTONS

    //#region APPENDS
    mainSec.append(h2,card)
    buttons.append(genBtn, saveBtn)

    return mainSec;
}