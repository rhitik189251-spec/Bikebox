const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
const searchForm = document.querySelector(".site-search");
const searchInput = document.querySelector("#site-search-input");
const searchMessage = document.querySelector(".search-message");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
    navigation.classList.remove("is-open");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelectorAll(".search-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const willOpen = searchForm.hidden;
    searchForm.hidden = !willOpen;
    document.querySelectorAll(".search-toggle").forEach((toggle) => {
      toggle.setAttribute("aria-expanded", String(willOpen));
      toggle.setAttribute("aria-label", willOpen ? "Close search" : "Open search");
    });
    searchMessage.textContent = "";
    if (willOpen) searchInput.focus();
  });
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    searchMessage.textContent = "Enter a topic to search.";
    searchInput.focus();
    return;
  }

  const destinations = [
    { url: "how-it-works.html", terms: ["how", "step", "process", "measure", "choose", "routine", "setup"] },
    { url: "about.html", terms: ["about", "story", "mission", "idea", "values", "bikebox team"] },
    { url: "why-bikebox.html", terms: ["why", "benefit", "storage", "home", "space", "feature", "secure", "bike"] },
  ];
  const match = destinations.find(({ terms }) => terms.some((term) => query.includes(term)));
  if (match) {
    window.location.href = match.url;
    return;
  }

  searchMessage.textContent = "No matching page. Try benefits, process, or about.";
});

// Call this after authentication succeeds to show the signed-in navigation.
window.setBikeboxAuthenticated = (isAuthenticated) => {
  document.body.dataset.authenticated = String(Boolean(isAuthenticated));
};
