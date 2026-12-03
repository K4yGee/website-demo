/* ==========================================================================
   TN ატელიე — სკრიპტები
   --------------------------------------------------------------------------
   სარჩევი:
     1. ჰედერი (ფონი სქროლისას, მობილური მენიუ)
     2. გამოჩენის ანიმაცია სქროლისას
     3. ღიაა / დაკეტილია სტატუსი
     4. ფუტერი — მიმდინარე წელი
   ========================================================================== */

/* ==========================================================================
   ჰედერი
   --------------------------------------------------------------------------
   1. სქროლისას ჰედერს ემატება ფონი (.is-scrolled)
   2. მობილური მენიუს გახსნა/დახურვა (☰ / ✕)
   ========================================================================== */

(function () {
  "use strict";

  const header = document.getElementById("header");
  const toggle = document.getElementById("menuToggle");
  const menu   = document.getElementById("menu");

  if (!header || !toggle || !menu) return;

  /* ---------- 1. ფონი სქროლისას ---------- */

  function updateHeaderBackground() {
    header.classList.toggle("is-scrolled", window.scrollY > 20);
  }

  window.addEventListener("scroll", updateHeaderBackground, { passive: true });
  updateHeaderBackground();

  /* ---------- 2. მობილური მენიუ ---------- */

  function setMenuOpen(isOpen) {
    menu.classList.toggle("is-open", isOpen);
    toggle.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  }

  toggle.addEventListener("click", function () {
    setMenuOpen(!menu.classList.contains("is-open"));
  });

  // ბმულზე დაჭერისას მენიუ იხურება
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenuOpen(false);
    });
  });
})();


/* ==========================================================================
   გამოჩენის ანიმაცია სქროლისას
   --------------------------------------------------------------------------
   ყველა .reveal ელემენტს, ეკრანზე გამოჩენისას, ემატება .is-visible
   (სტილი: style.css → ანიმაციები)
   ========================================================================== */

(function () {
  "use strict";

  const elements = document.querySelectorAll(".reveal");
  const STAGGER_MS = 80; // დაყოვნება მეზობელ ელემენტებს შორის

  // ძველი ბრაუზერი — უბრალოდ ყველაფერს ვაჩენთ
  if (!("IntersectionObserver" in window)) {
    elements.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  elements.forEach(function (el, index) {
    el.style.transitionDelay = (index % 3) * STAGGER_MS + "ms";
    observer.observe(el);
  });
})();


/* ==========================================================================
   „ახლა ღიაა / დაკეტილია“
   --------------------------------------------------------------------------
   ითვლის თბილისის დროით. სამუშაო საათების შეცვლისას შეცვალეთ
   მხოლოდ OPENING_HOURS ობიექტი.
   ========================================================================== */

(function () {
  "use strict";

  const OPENING_HOURS = {
    open: 10,   // 10:00
    close: 21,  // 21:00
    timeZone: "Asia/Tbilisi",
  };

  const TEXT = {
    open:   "● ახლა ღიაა",
    closed: "● ახლა დაკეტილია · გაიხსნება " + OPENING_HOURS.open + ":00-ზე",
  };

  const statusEl = document.getElementById("openStatus");
  if (!statusEl) return;

  function getTbilisiHour() {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      hour: "numeric",
      hour12: false,
      timeZone: OPENING_HOURS.timeZone,
    });
    return Number(formatter.format(new Date()));
  }

  function render() {
    const hour = getTbilisiHour();
    const isOpen = hour >= OPENING_HOURS.open && hour < OPENING_HOURS.close;

    statusEl.textContent = isOpen ? TEXT.open : TEXT.closed;
    statusEl.classList.toggle("is-open", isOpen);
    statusEl.classList.toggle("is-closed", !isOpen);
  }

  render();
  setInterval(render, 60 * 1000); // განახლება ყოველ წუთში
})();


/* ==========================================================================
   ფუტერი — მიმდინარე წელი ©-ის გვერდით
   ========================================================================== */

(function () {
  "use strict";

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
