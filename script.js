

const WHATSAPP_NUMBER = "01114215219";
const COMPANY_EMAIL = "hazeahmed552@gmail.com";


// Mobile Menu

const menuToggle = document.getElementById("menuToggle");

const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {

    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.textContent = isOpen ? "×" : "☰";

});


mainNav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        mainNav.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.textContent = "☰";

    });

});



document.getElementById("year").textContent =
    new Date().getFullYear();


// Email Settings

document.getElementById("emailLink").textContent =
    COMPANY_EMAIL;

document.getElementById("emailLink").href =
    `mailto:${COMPANY_EMAIL}`;

document.getElementById("emailFallback").href =
    `mailto:${COMPANY_EMAIL}`;


// WhatsApp Settings

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;

document.getElementById("whatsappLink").href =
    whatsappUrl;


// Contact Form

document.getElementById("contactForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const message = document.getElementById("message").value.trim();


        if (!name || !email || !message) {
            return;
        }


        // Prepare WhatsApp Message

        const text =
            `مرحباً، أنا ${name}\n` +
            `البريد الإلكتروني: ${email}\n\n` +
            `${message}`;


        // Open WhatsApp

        const url =
            `${whatsappUrl}?text=${encodeURIComponent(text)}`;

        window.open(
            url,
            "_blank",
            "noopener,noreferrer"
        );

    }
);