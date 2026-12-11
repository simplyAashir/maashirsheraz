// Apply a validated preference before CSS paints, including on owner pages.
try {
  const theme = localStorage.getItem("portfolio-theme");
  document.documentElement.dataset.theme = [
    "dark",
    "light",
    "blue",
    "green",
  ].includes(theme)
    ? theme
    : "dark";
} catch {
  document.documentElement.dataset.theme = "dark";
}
