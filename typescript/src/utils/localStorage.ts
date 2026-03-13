export function saveColors(data: string[]){
    if (!data) return;


    const existingPalettes: string [][] = JSON.parse(
        localStorage.getItem("userPalettes") || "[]"
    );

    const newPalette = JSON.stringify(data);

    for (const palette of existingPalettes) {
        if (JSON.stringify(palette) === newPalette){
            return;
        }
    };

    existingPalettes.unshift(data);
    localStorage.setItem("userPalettes", JSON.stringify(existingPalettes));
}
