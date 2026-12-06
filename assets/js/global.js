(function () {
  var root = document.documentElement;

  // Theme toggle (the initial theme is set by the inline script in <head>).
  var themeButton = document.querySelector(".theme-toggle");
  function syncTheme() {
    if (!themeButton) return;
    var dark = root.classList.contains("dark");
    themeButton.innerHTML = dark ? '<i class="ri-sun-line"></i>' : '<i class="ri-moon-line"></i>';
    themeButton.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  }
  syncTheme();
  if (themeButton) {
    themeButton.addEventListener("click", function () {
      root.classList.toggle("dark");
      localStorage.setItem("theme", root.classList.contains("dark") ? "dark" : "light");
      syncTheme();
    });
  }

  // Mobile menu.
  var openMenu = document.querySelector(".menu-toggle");
  var closeMenu = document.querySelector(".close-menu");
  var mobileMenu = document.querySelector(".mobile-menu");
  function setMenu(open) {
    if (!mobileMenu) return;
    mobileMenu.classList.toggle("hidden", !open);
    mobileMenu.classList.toggle("flex", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    if (openMenu) openMenu.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (openMenu) openMenu.addEventListener("click", function () { setMenu(true); });
  if (closeMenu) closeMenu.addEventListener("click", function () { setMenu(false); });
  if (mobileMenu) {
    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
  }
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && mobileMenu && !mobileMenu.classList.contains("hidden")) setMenu(false);
  });

  // Footer year.
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Project filters (projects page).
  var filters = document.querySelectorAll("[data-filter]");
  var cards = document.querySelectorAll("[data-category]");
  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      var value = button.getAttribute("data-filter");
      filters.forEach(function (b) { b.setAttribute("aria-pressed", String(b === button)); });
      cards.forEach(function (card) {
        var show = value === "all" || card.getAttribute("data-category").split(" ").indexOf(value) !== -1;
        card.classList.toggle("!hidden", !show);
      });
    });
  });

  // Rotating headline words (home page): flip to the next word every few seconds.
  var rotator = document.querySelector("[data-rotator]");
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (rotator && !still) {
    var words = rotator.children;
    var current = 0;
    setInterval(function () {
      if (document.hidden) return;
      var next = (current + 1) % words.length;
      var outgoing = words[current];
      var incoming = words[next];
      outgoing.classList.remove("is-in");
      outgoing.classList.add("is-out");
      // Start the incoming word from below without animating that reset.
      incoming.style.transition = "none";
      incoming.classList.remove("is-out");
      void incoming.offsetWidth;
      incoming.style.transition = "";
      incoming.classList.add("is-in");
      current = next;
    }, 2600);
  }

  // Print the CV (about page).
  document.querySelectorAll("[data-print]").forEach(function (button) {
    button.addEventListener("click", function () { window.print(); });
  });

  // Reveal on scroll.
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    items.forEach(function (item) { item.classList.add("visible"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    items.forEach(function (item) { observer.observe(item); });
  }
})();
