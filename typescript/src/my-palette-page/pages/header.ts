export const headerNav = () =>{
    // #region HEADER
    const header = document.createElement("header")
    header.classList = "flex gap-4 m-2 p-2 lg:justify-between"
    //#endregion HEADER

    // #region H1
    const h1 = document.createElement("h1")
    h1.textContent = "Colorizer Palette Genereator"
    h1.classList = "text-sm text-center lg:text-3xl"
    //#endregion H1

    // #region NAVIGATION
    const navBar = document.createElement("nav")
    //#endregion NAVIGATION

    //#region UL
    const ul = document.createElement("ul")
    ul.classList = "flex gap-4"
    //#endregion UL

    //#region LI
    const links = [
        { text: "Random Pallete", href: "./index.html" }, 
        { text : "My Palletes", href: "./my-palette-page/index.html" }
    ]
    links.forEach(item => {
        const li = document.createElement("li")
        li.classList = "border-2 text-center px-4 lg:hover:cursor-pointer lg:hover:scale-110 lg:hover:bg-white/60"
        const a = document.createElement("a")
        a.classList = "text-xs lg:text-xl"
        a.textContent = item.text;
        a.href = item.href;

        // <--- APPEND ---> //
        li.append(a);
        ul.append(li);
    });
    //#endregion LI

    // #region APPENDS
    header.append(h1, navBar)
    navBar.append(ul)
    //#endregion APPENDS

    return header;
}