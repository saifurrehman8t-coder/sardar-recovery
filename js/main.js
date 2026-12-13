// Sardar Recovery Service — site scripts
(function () {
  var WHATSAPP_NUMBER = "923044010091"; // international format, no + or spaces

  // Mobile menu
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Quote form -> WhatsApp
  var form = document.getElementById("quote");
  var err = document.getElementById("formError");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var phone = f.phone.value.trim();
      var from = f.from.value.trim();
      f.phone.classList.toggle("invalid", !phone);
      f.from.classList.toggle("invalid", !from);
      if (!phone || !from) {
        err.textContent = "Please enter your phone number and pickup location.";
        return;
      }
      err.textContent = "";
      var lines = [
        "Hello, I need a car recovery service.",
        "",
        "Name: " + (f.name.value.trim() || "-"),
        "Phone: " + phone,
        "Pickup: " + from,
        "Drop: " + (f.to.value.trim() || "-"),
        "Vehicle: " + f.vehicle.value,
        "Problem: " + f.problem.value
      ];
      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
    });
  }

  // Reveal on scroll
  var items = document.querySelectorAll(".card, .steps li, .coverage__box, .why__list li, .faq details, .contact__list li");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }
})();
