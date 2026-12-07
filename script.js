
// MOBILE NAVIGATION
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");
});

// Tutup menu setelah memilih navigasi
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
    });
});

// SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
    ".section, .hero-visual"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});

// CONTACT FORM
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value;

        // GANTI DENGAN EMAIL MILIKMU
        const destinationEmail = "your-email@example.com";

        const body =
            "Nama: " + name +
            "\nEmail: " + email +
            "\n\nPesan:\n" + message;

        const mailtoLink =
            "mailto:" + destinationEmail +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(body);

        document.getElementById("formStatus").textContent =
            "Membuka aplikasi email...";

        window.location.href = mailtoLink;
    });
}

// BACK TO TOP FUNCTION

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", function() {
        if (window.scrollY > 300) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    });

    backToTop.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
