(function () {
    "use strict";

    /* ---------- Typewriter roles ---------- */
    var roles = [
        "AI & ML Student",
        "Full Stack Developer",
        "Python Programmer",
        "Data Analytics Enthusiast"
    ];
    var typingEl = document.getElementById("typing");
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (typingEl) {
        if (reduceMotion) {
            typingEl.textContent = roles.join(" | ");
        } else {
            var r = 0, c = 0, deleting = false;
            (function tick() {
                var word = roles[r];
                typingEl.textContent = word.slice(0, c);
                var delay = deleting ? 40 : 90;

                if (!deleting && c === word.length) { deleting = true; delay = 1400; }
                else if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; delay = 350; }
                else { c += deleting ? -1 : 1; }

                setTimeout(tick, delay);
            })();
        }
    }

    /* ---------- Theme toggle (remembers choice) ---------- */
    var root = document.documentElement;
    var themeBtn = document.getElementById("themeBtn");

    function applyTheme(theme) {
        root.setAttribute("data-theme", theme);
        var icon = themeBtn.querySelector("i");
        icon.className = theme === "light" ? "fa-solid fa-moon" : "fa-solid fa-sun";
        themeBtn.setAttribute("aria-label", theme === "light" ? "Switch to dark mode" : "Switch to light mode");
        try { localStorage.setItem("theme", theme); } catch (e) {}
    }

    var saved = null;
    try { saved = localStorage.getItem("theme"); } catch (e) {}
    applyTheme(saved || "dark");

    themeBtn.addEventListener("click", function () {
        applyTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light");
    });

    /* ---------- Back to top ---------- */
    var topBtn = document.getElementById("topBtn");
    window.addEventListener("scroll", function () {
        topBtn.classList.toggle("show", window.scrollY > 500);
    }, { passive: true });
    topBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });

    /* ---------- Certificate lightbox ---------- */
    var lightbox = document.getElementById("lightbox");
    var lightboxImg = document.getElementById("lightboxImg");
    var lastFocus = null;

    function closeLightbox() {
        lightbox.hidden = true;
        lightboxImg.src = "";
        if (lastFocus) lastFocus.focus();
    }

    document.querySelectorAll(".cert-open, .cert-link").forEach(function (btn) {
        btn.addEventListener("click", function () {
            lastFocus = btn;
            lightboxImg.src = btn.dataset.src;
            lightboxImg.alt = btn.dataset.alt;
            lightbox.hidden = false;
            document.getElementById("lightboxClose").focus();
        });
    });
    document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lightbox.hidden) closeLightbox(); });

    /* ---------- Contact form (opens the visitor's email app) ---------- */
    var form = document.getElementById("contactForm");
    var status = document.getElementById("formStatus");

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = form.name.value.trim();
        var email = form.email.value.trim();
        var message = form.message.value.trim();

        if (!name || !email || !message) {
            status.textContent = "Please fill in your name, email and message.";
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            status.textContent = "Please enter a valid email address.";
            return;
        }

        var subject = encodeURIComponent("Portfolio message from " + name);
        var body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
        status.textContent = "Opening your email app to send the message.";
        window.location.href = "mailto:janhvis806@gmail.com?subject=" + subject + "&body=" + body;
    });
})();
