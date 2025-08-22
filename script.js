// config

// Ocean Accountants Website JavaScript

document.addEventListener("DOMContentLoaded", function () {
    // Initialize all functionality
    initSmoothScrolling();
    initFormValidation();
    initScrollAnimations();
    initNavbarEffects();
});

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach((link) => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            const targetId = this.getAttribute("href");
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const navbarHeight =
                    document.querySelector(".navbar").offsetHeight;
                const targetPosition =
                    targetSection.offsetTop - navbarHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth",
                });

                // Close mobile menu if open
                const navbarCollapse =
                    document.querySelector(".navbar-collapse");
                if (navbarCollapse.classList.contains("show")) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            }
        });
    });
}

// Form validation and submission
function initFormValidation() {
    const form = document.getElementById("contactForm");
    const successMessage = document.getElementById("successMessage");

    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        e.stopPropagation();

        // Validate form
        if (form.checkValidity()) {
            handleFormSubmission(form, successMessage);
        } else {
            // Show validation errors
            form.classList.add("was-validated");
        }
    });

    // Real-time validation for better UX
    const inputs = form.querySelectorAll("input[required], textarea[required]");
    inputs.forEach((input) => {
        input.addEventListener("blur", function () {
            validateField(this);
        });

        input.addEventListener("input", function () {
            if (this.classList.contains("is-invalid")) {
                validateField(this);
            }
        });
    });
}

// Validate individual form field
function validateField(field) {
    const isValid = field.checkValidity();

    if (isValid) {
        field.classList.remove("is-invalid");
        field.classList.add("is-valid");
    } else {
        field.classList.remove("is-valid");
        field.classList.add("is-invalid");
    }

    return isValid;
}

// EmailJS Configuration - Replace with your actual credentials from https://dashboard.emailjs.com
const EMAIL_CONFIG = {
    serviceID: "YOUR_SERVICE_ID",
    templateID: "YOUR_TEMPLATE_ID",
    publicKey: "YOUR_PUBLIC_KEY",
};

// Initialize EmailJS
document.addEventListener("DOMContentLoaded", function () {
    if (EMAIL_CONFIG.publicKey !== "YOUR_PUBLIC_KEY") {
        emailjs.init(EMAIL_CONFIG.publicKey);
        console.log("EmailJS initialized successfully");
    } else {
        console.warn("EmailJS not configured. Please update EMAIL_CONFIG with your credentials.");
    }
});

// Handle form submission
function handleFormSubmission(form, successMessage) {
    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.innerHTML;

    // Show loading state
    submitButton.disabled = true;
    submitButton.classList.add("btn-loading");
    submitButton.innerHTML = "Sending...";

    // Collect form data
    const formData = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim() || "Not provided",
        message: form.message.value.trim(),
        timestamp: new Date().toISOString(),
    };

    // Send email using EmailJS
    emailjs
        .send(EMAIL_CONFIG.serviceID, EMAIL_CONFIG.templateID, formData)
        .then(() => {
            // Success - Reset button state
            submitButton.disabled = false;
            submitButton.classList.remove("btn-loading");
            submitButton.innerHTML = originalButtonText;

            // Show success message
            successMessage.classList.remove("d-none");

            // Reset form
            form.reset();
            form.classList.remove("was-validated");

            // Remove validation classes
            const validatedFields = form.querySelectorAll(
                ".is-valid, .is-invalid",
            );
            validatedFields.forEach((field) => {
                field.classList.remove("is-valid", "is-invalid");
            });

            // Scroll to success message
            successMessage.scrollIntoView({
                behavior: "smooth",
                block: "center",
            });

            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.classList.add("d-none");
            }, 5000);
        })
        .catch((error) => {
            // Error handling
            console.error("EmailJS Error:", error);

            // Reset button state
            submitButton.disabled = false;
            submitButton.classList.remove("btn-loading");
            submitButton.innerHTML = originalButtonText;

            // Show error message
            alert(
                "Sorry, there was an error sending your message. Please try again or contact us directly.",
            );
        });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, observerOptions);

    // Add fade-in class to elements that should animate
    const animatedElements = document.querySelectorAll(
        ".service-card, .feature-item, .contact-info-item",
    );
    animatedElements.forEach((el) => {
        el.classList.add("fade-in");
        observer.observe(el);
    });
}

// Navbar effects on scroll
function initNavbarEffects() {
    const navbar = document.querySelector(".navbar");
    let lastScrollTop = 0;

    window.addEventListener("scroll", () => {
        const scrollTop =
            window.pageYOffset || document.documentElement.scrollTop;

        // Add shadow when scrolled
        if (scrollTop > 50) {
            navbar.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
        } else {
            navbar.style.boxShadow = "none";
        }

        // Update active nav link based on scroll position
        updateActiveNavLink();

        lastScrollTop = scrollTop;
    });
}

// Update active navigation link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

    let currentSection = "";
    const scrollPosition = window.pageYOffset + 100;

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone validation helper (Singapore format)
function isValidSingaporePhone(phone) {
    // Basic Singapore phone number validation
    const phoneRegex = /^(\+65|65)?\s?[689]\d{7}$/;
    return phoneRegex.test(phone.replace(/\s/g, ""));
}

// Utility function to format phone number
function formatPhoneNumber(phone) {
    // Remove all non-digit characters except +
    let cleaned = phone.replace(/[^\d+]/g, "");

    // Add +65 if not present and number starts with 6, 8, or 9
    if (!cleaned.startsWith("+65") && !cleaned.startsWith("65")) {
        if (cleaned.length === 8 && /^[689]/.test(cleaned)) {
            cleaned = "+65" + cleaned;
        }
    }

    return cleaned;
}

// Enhanced form validation for Singapore context
function validateSingaporeSpecific() {
    const phoneField = document.getElementById("phone");

    if (phoneField) {
        phoneField.addEventListener("blur", function () {
            const phone = this.value.trim();
            if (phone && !isValidSingaporePhone(phone)) {
                this.setCustomValidity(
                    "Please enter a valid Singapore phone number",
                );
                this.classList.add("is-invalid");
            } else {
                this.setCustomValidity("");
                if (phone) {
                    this.value = formatPhoneNumber(phone);
                    this.classList.remove("is-invalid");
                    this.classList.add("is-valid");
                }
            }
        });
    }
}

// Initialize Singapore-specific validations
document.addEventListener("DOMContentLoaded", function () {
    validateSingaporeSpecific();
});

// Accessibility improvements
function initAccessibilityFeatures() {
    // Skip to main content link
    const skipLink = document.createElement("a");
    skipLink.href = "#home";
    skipLink.textContent = "Skip to main content";
    skipLink.className = "sr-only sr-only-focusable";
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        width: 1px;
        height: 1px;
        padding: 8px 16px;
        margin: 0;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        background: #000;
        color: #fff;
        text-decoration: none;
        border-radius: 4px;
        z-index: 9999;
    `;

    skipLink.addEventListener("focus", function () {
        this.style.cssText = this.style.cssText.replace(
            "top: -40px",
            "top: 6px",
        );
        this.style.width = "auto";
        this.style.height = "auto";
        this.style.clip = "auto";
    });

    skipLink.addEventListener("blur", function () {
        this.style.cssText = this.style.cssText.replace(
            "top: 6px",
            "top: -40px",
        );
        this.style.width = "1px";
        this.style.height = "1px";
        this.style.clip = "rect(0, 0, 0, 0)";
    });

    document.body.insertBefore(skipLink, document.body.firstChild);

    // Keyboard navigation for service cards
    const serviceCards = document.querySelectorAll(".service-card");
    serviceCards.forEach((card) => {
        card.setAttribute("tabindex", "0");
        card.setAttribute("role", "region");
        card.setAttribute("aria-label", card.querySelector("h4").textContent);
    });
}

// Initialize accessibility features
document.addEventListener("DOMContentLoaded", function () {
    initAccessibilityFeatures();
});

// Performance optimization - lazy loading for icons
function initLazyLoading() {
    if ("IntersectionObserver" in window) {
        const lazyIcons = document.querySelectorAll(".hero-icon, .about-icon");

        const iconObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = "1";
                    iconObserver.unobserve(entry.target);
                }
            });
        });

        lazyIcons.forEach((icon) => {
            icon.style.opacity = "0";
            icon.style.transition = "opacity 0.5s ease";
            iconObserver.observe(icon);
        });
    }
}

// Initialize lazy loading
document.addEventListener("DOMContentLoaded", function () {
    initLazyLoading();
});
