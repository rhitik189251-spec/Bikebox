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

const bookingForm = document.querySelector("#booking-form");
if (bookingForm) {
  const dropoffDate = document.querySelector("#dropoff-date");
  const pickupDate = document.querySelector("#pickup-date");
  const pickupTime = document.querySelector("#pickup-time");
  const bookingStatus = document.querySelector("#booking-status");
  const photoInput = document.querySelector("#vehicle-photo");
  const photoFilename = document.querySelector("#photo-filename");
  const today = new Date();
  const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  dropoffDate.min = localDate;
  pickupDate.min = localDate;
  dropoffDate.addEventListener("change", () => {
    pickupDate.min = dropoffDate.value || localDate;
    bookingStatus.textContent = "";
  });

  photoInput.addEventListener("change", () => {
    photoFilename.textContent = photoInput.files[0]?.name || "No photo selected";
  });

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const dropoffValue = `${dropoffDate.value}T${document.querySelector("#dropoff-time").value}`;
    const pickupValue = `${pickupDate.value}T${pickupTime.value}`;
    pickupDate.setCustomValidity(new Date(pickupValue) <= new Date(dropoffValue) ? "Pick-up must be after drop-off." : "");

    if (!bookingForm.reportValidity()) {
      bookingStatus.textContent = "Please check the required booking details.";
      return;
    }

    bookingStatus.textContent = "Your details are ready. Booking submission is not connected yet.";
  });
}

// Call this after authentication succeeds to show the signed-in navigation.
window.setBikeboxAuthenticated = (isAuthenticated) => {
  document.body.dataset.authenticated = String(Boolean(isAuthenticated));
};
