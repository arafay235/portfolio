// Set the palette before the first paint.
const themeKey = "rafay-portfolio-theme"
let themeChoice
try { themeChoice = localStorage.getItem(themeKey) } catch {}
document.documentElement.dataset.theme = themeChoice === "light" ? "light" : "dark"
