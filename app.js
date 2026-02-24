
function currentLang(){
  return localStorage.getItem("ISS_LANG") || "en";
}

function toggleLang(){
  const next = currentLang() === "de" ? "en" : "de";
  document.documentElement.setAttribute("data-lang", next);
  localStorage.setItem("ISS_LANG", next);
  applyLang();
}

function applyLang(){
  const lang = currentLang();
  const nodes = document.querySelectorAll("[data-de]");
  nodes.forEach(el => {
    el.textContent = (lang === "de") ? el.dataset.de : el.dataset.en;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if(!localStorage.getItem("ISS_LANG")){
    localStorage.setItem("ISS_LANG", "en");
  }
  applyLang();
});
