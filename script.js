const modebtn = document.getElementById("mode-change");
const currtheme = localStorage.getItem("theme") || "light";

document.documentElement.setAttribute("data-theme", currtheme);
modebtn.textContent = currtheme === "dark" ? "light" : "dark";

modebtn.addEventListener("click", () => {
  if (document.documentElement.getAttribute("data-theme") === "dark") {
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.setItem("data-theme", "light");
    modebtn.textContent = "dark";
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("data-theme", "dark");
    modebtn.textContent = "light";
  }
});
