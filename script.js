
// WAVELY OFFICIAL WEBSITE

"use strict";

// MOBILE NAVBAR

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const navigationItems = navLinks.querySelectorAll("a");

function closeMenu() {
    menuToggle.classList.remove("open");
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));

});

navigationItems.forEach(link => {

    link.addEventListener("click", () => {

        navigationItems.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

        closeMenu();

    });

});

document.addEventListener("click", event => {

    if (!event.target.closest(".navbar")) {
        closeMenu();
    }

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        const wasOpen = navLinks.classList.contains("open");

        closeMenu();

        if (wasOpen) {
            menuToggle.focus();
        }

    }

});

window.addEventListener("resize", () => {

    if (window.innerWidth > 1024) {
        closeMenu();
    }

});

// LOAD ORIGINAL APP SCREENSHOTS

document.querySelectorAll("[data-screenshot]").forEach(image => {

    const placeholder = image.parentElement.querySelector(
        ".screenshot-placeholder"
    );

    image.addEventListener("load", () => {

        image.hidden = false;

        if (placeholder) {
            placeholder.hidden = true;
        }

    });

    image.addEventListener("error", () => {

        image.hidden = true;

        if (placeholder) {
            placeholder.hidden = false;
        }

    });

    image.src = "assets/screenshots/" + image.dataset.screenshot;

});

// SCROLL REVEAL

const revealElements = document.querySelectorAll(".reveal");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !reducedMotion) {

    document.documentElement.classList.add("js-ready");

    const revealObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                revealObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.08
    });

    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

}

// FAQ ACCORDION

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    item.addEventListener("toggle", () => {

        if (item.open) {

            faqItems.forEach(otherItem => {

                if (otherItem !== item) {
                    otherItem.open = false;
                }

            });

        }

    });

});

// ACTIVE NAVIGATION ON SCROLL

const sections = document.querySelectorAll("main section[id]");
const backToTop = document.getElementById("back-to-top");

function updateScrollState() {

    let currentSection = "home";

    sections.forEach(section => {

        if (section.getBoundingClientRect().top <= 150) {

            currentSection = section.id;

        }

    });

    const featureSections = [
        "smart-scan",
        "translation",
        "live",
        "library"
    ];

    if (featureSections.includes(currentSection)) {
        currentSection = "features";
    }

    if (currentSection === "preview") {
        currentSection = "home";
    }

    if (currentSection === "audience") {
        currentSection = "mission";
    }

    navigationItems.forEach(link => {

        const active = link.getAttribute("href") === "#" + currentSection;

        link.classList.toggle("active", active);

        if (active) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }

    });

    backToTop.hidden = window.scrollY < 600;

}

window.addEventListener("scroll", updateScrollState, {
    passive: true
});

updateScrollState();

// BACK TO TOP

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "instant" : "smooth"
    });

});

// FOOTER YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();

console.log("Wavely official website initialized.");

// Automatic navbar scroll offset

(function () {
    function updateNavOffset() {
        const nav = document.querySelector("header nav")
            || document.querySelector(".navbar")
            || document.querySelector("nav");

        const offset = nav
            ? Math.max(0, nav.getBoundingClientRect().bottom) + 5
            : 100;

        document.documentElement.style.setProperty(
            "--nav-offset", offset + "px"
        );
    }

    window.addEventListener("load", updateNavOffset);
    window.addEventListener("resize", updateNavOffset);
    updateNavOffset();
})();


