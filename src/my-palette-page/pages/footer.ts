export const footerSection = () =>{
    //#region FOOTER
    const footer = document.createElement("footer")
    footer.classList = "text-xs mt-10 text-center lg:mt-55 lg:text-xl"
    //#endregion FOOTER
    
    // #region DIV FOR FIRST P
    const pDiv = document.createElement("div")
    pDiv.classList= "flex flex-col lg:flex-row lg:justify-center lg:gap-4"
    //#endregion DIV FOR FIRST P

    // #region FIRST P
    const firstP1 = document.createElement("p")
    firstP1.textContent = "Colorizer Palette Generator"
    firstP1.classList = ""

    const firstP2 = document.createElement("p")
    firstP2.textContent = "Created by Mike Montgomery"
    //#endregion FIRST P

    //#region LAST P
    const p = document.createElement("p")
    p.textContent = "Made possible by colormind.io palette API"
    //#endregion LAST P

    //#region APPENDS
    footer.append(pDiv,p)
    pDiv.append(firstP1, firstP2)
    return footer;
}