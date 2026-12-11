/* ============================================
   Portfolio Liam van Krimpen - script.js
   Sprint 1 t/m 4
   ============================================ */

document.addEventListener("DOMContentLoaded", function () {

  console.log("script.js is geladen.");

  /* ---------- Hulpfuncties voor cookies (Sprint 4 - should have) ---------- */
  function zetCookie(naam, waarde, dagen) {
    let datum = new Date();
    datum.setTime(datum.getTime() + dagen * 24 * 60 * 60 * 1000);
    document.cookie = naam + "=" + waarde + "; expires=" + datum.toUTCString() + "; path=/";
  }

  function leesCookie(naam) {
    let delen = document.cookie.split("; ");
    for (let i = 0; i < delen.length; i++) {
      let stuk = delen[i].split("=");
      if (stuk[0] === naam) {
        return stuk[1];
      }
    }
    return null;
  }

  /* ---------- 1. Cookie popup (Sprint 2 + Sprint 4) ---------- */
  // Keuze wordt opgeslagen in een cookie, dus je hoeft maar 1x te kiezen.
  // Bij openen vanaf je computer (file://) slaat de browser soms geen cookies op,
  // daarom wordt de keuze ook in localStorage bewaard als reserve.
  let cookieKeuze = leesCookie("cookieKeuze") || localStorage.getItem("cookieKeuze");

  if (cookieKeuze === null) {
    let accepteren = confirm("Deze website maakt gebruik van cookies. Wil je cookies accepteren?");
    cookieKeuze = accepteren ? "geaccepteerd" : "geweigerd";

    zetCookie("cookieKeuze", cookieKeuze, 365);
    localStorage.setItem("cookieKeuze", cookieKeuze);

    if (accepteren) {
      console.log("De gebruiker heeft de cookie popup geaccepteerd.");
    } else {
      console.log("De gebruiker heeft de cookie popup geweigerd.");
    }
  } else {
    console.log("Cookiekeuze was al gemaakt: " + cookieKeuze + ". Popup wordt niet opnieuw getoond.");
  }

  /* ---------- 2. Light / dark mode (Sprint 2 + Sprint 4 - could have) ---------- */
  // Er wordt geen class op de body gezet maar een attribuut op <html>.
  // De CSS-variabelen in :root bepalen daarmee de kleuren.
  let themaKnop = document.getElementById("thema-knop");
  let thema = localStorage.getItem("thema") || "light";

  function zetThema(nieuwThema) {
    document.documentElement.setAttribute("data-thema", nieuwThema);
    localStorage.setItem("thema", nieuwThema);
    if (themaKnop !== null) {
      themaKnop.textContent = nieuwThema === "dark" ? "Light mode" : "Dark mode";
    }
  }

  zetThema(thema);

  if (themaKnop !== null) {
    themaKnop.addEventListener("click", function () {
      thema = thema === "dark" ? "light" : "dark";
      zetThema(thema);
      console.log(thema === "dark" ? "Dark mode staat aan." : "Light mode staat aan.");
    });
  }

  /* ---------- 3. Acties loggen (Sprint 2) ---------- */
  let afbeeldingen = document.querySelectorAll("img");
  afbeeldingen.forEach(function (img) {
    img.addEventListener("mouseenter", function () {
      console.log("De gebruiker hovert over een afbeelding: " + img.alt);
    });
  });

  let links = document.querySelectorAll("nav a");
  links.forEach(function (link) {
    link.addEventListener("click", function () {
      console.log("De gebruiker klikt op de link: " + link.textContent);
    });
  });

  let formulier = document.querySelector("form");
  if (formulier !== null) {
    formulier.addEventListener("submit", function (e) {
      e.preventDefault();
      console.log("Het contactformulier is verstuurd.");
      alert("Bedankt voor je bericht!");
      formulier.reset();
    });
  }

  /* ---------- 4. Welkomstbericht (Sprint 3) ---------- */
  // Alleen op de homepage. Staat er geen element met id="welkom",
  // dan wordt het automatisch onder de h1 gezet.
  let hero = document.querySelector(".hero");
  let welkom = document.getElementById("welkom");

  if (welkom === null && hero !== null) {
    welkom = document.createElement("p");
    welkom.id = "welkom";
    let h1 = hero.querySelector("h1");
    h1.insertAdjacentElement("afterend", welkom);
  }

  if (welkom !== null) {
    let uur = new Date().getHours();
    let groet;

    if (uur >= 6 && uur < 12) {
      groet = "Goedemorgen";
    } else if (uur >= 12 && uur < 18) {
      groet = "Goedemiddag";
    } else if (uur >= 18) {
      groet = "Goedenavond";
    } else {
      groet = "Goedenacht";
    }

    welkom.textContent = groet + ", welkom op mijn portfolio!";
    console.log("Welkomstbericht: " + groet);
  }

  /* ---------- 5. Hamburger menu (Sprint 3) ---------- */
  let menuKnop = document.getElementById("menu-knop");
  let menu = document.getElementById("menu");

  if (menuKnop !== null && menu !== null) {
    menuKnop.addEventListener("click", function () {
      let open = menu.classList.toggle("open");
      menuKnop.textContent = open ? "\u2715" : "\u2630";
      console.log(open ? "Menu geopend." : "Menu gesloten.");
    });

    // Op een groot scherm gaat het menu weer dicht
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 768 && menu.classList.contains("open")) {
        menu.classList.remove("open");
        menuKnop.textContent = "\u2630";
      }
    });
  }

  /* ---------- 6. Countdown (Sprint 4) ---------- */
  // Alleen op de homepage. Wordt automatisch onder "Over mij" gezet.
  if (hero !== null) {
    let main = document.querySelector("main");
    let blok = document.createElement("section");
    blok.className = "blok";
    blok.innerHTML =
      "<h2>Countdown naar de inleverdatum</h2>" +
      "<p>Inleveren: maandag 14 december 2026 om 11:30 uur.</p>" +
      "<p id='countdown'></p>";
    main.appendChild(blok);

    let countdown = document.getElementById("countdown");
    let deadline = new Date(2026, 11, 14, 11, 30, 0); // maand 11 = december

    function updateCountdown() {
      let verschil = deadline - new Date();

      if (verschil <= 0) {
        countdown.textContent = "De inleverdatum is voorbij!";
        clearInterval(timer);
        return;
      }

      let dagen = Math.floor(verschil / (1000 * 60 * 60 * 24));
      let uren = Math.floor((verschil / (1000 * 60 * 60)) % 24);
      let minuten = Math.floor((verschil / (1000 * 60)) % 60);
      let seconden = Math.floor((verschil / 1000) % 60);

      countdown.textContent =
        dagen + " dagen, " + uren + " uren, " + minuten + " minuten en " + seconden + " seconden";
    }

    updateCountdown();
    let timer = setInterval(updateCountdown, 1000);
    console.log("Countdown gestart.");
  }

});
