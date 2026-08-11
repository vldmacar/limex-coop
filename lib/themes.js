// The three design directions. The switcher only flips the `data-theme`
// attribute on <html>; every colour, font and radius lives in globals.css.
export const themes = [
  {
    id: "limex",
    // Swatches are only used to draw the little preview chips in the panel.
    swatches: ["#F9FAFB", "#006AA7", "#E8B23A"],
  },
  {
    id: "clean",
    swatches: ["#FFFFFF", "#163A5F", "#C6363C"],
  },
  {
    id: "modern",
    swatches: ["#080C14", "#5CA0FF", "#F5C760"],
  },
];

export const defaultTheme = "limex";
export const themeIds = themes.map((t) => t.id);
export const STORAGE_KEY = "cps-theme";
