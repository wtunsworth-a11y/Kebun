(function () {
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var navToggle = document.getElementById("nav-toggle");
  var mainNav = document.getElementById("main-nav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var form = document.getElementById("inquiry-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = new FormData(form);
      var subject = encodeURIComponent("Kebun Inquiry: " + (data.get("interest") || "General"));
      var bodyLines = [
        "Name: " + data.get("name"),
        "Company/Estate: " + (data.get("company") || "-"),
        "Email: " + data.get("email"),
        "Inquiry Type: " + data.get("interest"),
        "",
        data.get("message") || ""
      ];
      var body = encodeURIComponent(bodyLines.join("\n"));
      window.location.href = "mailto:corporate@kebun.com?subject=" + subject + "&body=" + body;
    });
  }
})();
