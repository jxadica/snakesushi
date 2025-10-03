// year in footer
document.getElementById("y")?.append(new Date().getFullYear());

// mobile menu toggle
const toggleBtn = document.querySelector(".nav-toggle");
const nav = document.getElementById("primary-nav");

toggleBtn?.addEventListener("click", () => {
  const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
  toggleBtn.setAttribute("aria-expanded", String(!expanded));
  nav?.classList.toggle("open");
});

// close menu when clicking a link (mobile)
nav?.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    toggleBtn?.setAttribute("aria-expanded", "false");
  });
});

// active link based on path
(function markActiveLink(){
  const path = window.location.pathname.replace(/\/+$/, ""); // trim trailing slash
  const links = document.querySelectorAll(".nav a");
  links.forEach(a => {
    const href = a.getAttribute("href") || "";
    // treat /index.html and / as same
    const normalized = href.endsWith("/index.html") ? "/" : href.replace(/\/+$/, "");
    if (normalized === "" && (path === "" || path === "/")) a.classList.add("active");
    else if (normalized && path.endsWith(normalized)) a.classList.add("active");
  });
})();



