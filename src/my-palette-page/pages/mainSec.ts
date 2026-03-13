import { loadPalette } from "../../utils/loadPalettes";

// Save updated palettes to localStorage after deletion
const saveUpdatedPalettes = (palettes: string[][]) => {
  localStorage.setItem("userPalettes", JSON.stringify(palettes));
};

// palettePage function
export const palettePage = () => {
  const mainSec = document.createElement("section");
  mainSec.className = "bg-main-background-color lg:flex lg:flex-col lg:mr-20 lg:ml-20";

  const h2 = document.createElement("h2");
  h2.textContent = "Saved Palettes";
  h2.className = "text-center text-4xl mt-10 mb-6";
  mainSec.appendChild(h2);

  const container = document.createElement("div");
  container.className = "grid grid-cols-1 gap-4 m-4 p-2 lg:grid-cols-2 lg:mb-60 lg:items-center";

  let palettes = loadPalette();

  const renderPalettes = () => {
    container.innerHTML = ""; // Clear existing palettes

    palettes.forEach((palette, paletteIndex) => {
      const paletteDiv = document.createElement("div");
      paletteDiv.className = "flex flex-col gap-2 p-2 border rounded lg:w-4/5";

      // Display the colors
      const colorsRow = document.createElement("div");
      colorsRow.className = "flex gap-4";
      palette.forEach((color) => {
        const colorBox = document.createElement("div");
        colorBox.className = "w-12 h-12 lg:w-25 lg:h-20 border-2 rounded";
        colorBox.style.backgroundColor = color;
        colorsRow.appendChild(colorBox);
      });

      // Set Active button
      const setActiveBtn = document.createElement("button");
      setActiveBtn.textContent = "Set Active";
      setActiveBtn.className = "border-2 px-2 py-1 rounded hover:bg-gray-200";
      setActiveBtn.addEventListener("click", () => {
        // Save palette as active
        localStorage.setItem("activePalette", JSON.stringify(palette));
      });

      // Delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.className = "border-2 px-2 py-1 rounded hover:bg-red-200";
      deleteBtn.addEventListener("click", () => {
        palettes.splice(paletteIndex, 1);
        saveUpdatedPalettes(palettes);
        renderPalettes(); // Re-render the page
      });

      paletteDiv.appendChild(colorsRow);
      paletteDiv.appendChild(setActiveBtn);
      paletteDiv.appendChild(deleteBtn);
      container.appendChild(paletteDiv);
    });
  };

  renderPalettes();
  mainSec.appendChild(container);

  return mainSec;
};