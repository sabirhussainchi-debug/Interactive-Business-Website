document.addEventListener("DOMContentLoaded", () => {
  /* 1. Responsive Navigation Menu */
  const hamburger = document.getElementById("hamburgerBtn");
  const navLinks = document.getElementById("navLinks");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }

  /* 2. Dark Mode Toggle with LocalStorage */
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    if (themeToggle) themeToggle.textContent = "☀️";
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      if (isDark) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙";
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️";
      }
    });
  }

  /* 3. Scroll-to-Top Button */
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  if (scrollTopBtn) {
    window.addEventListener("scroll", () => {
      scrollTopBtn.style.display = window.scrollY > 250 ? "block" : "none";
    });

    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* 4. Typing Animation (Home Page) */
  const typingElement = document.getElementById("typingText");
  if (typingElement) {
    const words = ["Web Applications", "Brand Identities", "Cloud Solutions", "Digital Growth"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
      const currentWord = words[wordIndex];
      typingElement.textContent = isDeleting
        ? currentWord.substring(0, charIndex--)
        : currentWord.substring(0, charIndex++);

      let speed = isDeleting ? 60 : 120;

      if (!isDeleting && charIndex === currentWord.length + 1) {
        isDeleting = true;
        speed = 1500;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
      }

      setTimeout(typeEffect, speed);
    }
    typeEffect();
  }

  /* 5. Animated Counters (About Page) */
  const counters = document.querySelectorAll(".counter");
  if (counters.length > 0) {
    counters.forEach((counter) => {
      const target = +counter.getAttribute("data-target");
      const increment = Math.ceil(target / 60);

      const updateCounter = () => {
        const current = +counter.innerText;
        if (current < target) {
          counter.innerText = Math.min(current + increment, target);
          setTimeout(updateCounter, 25);
        } else {
          counter.innerText = target + "+";
        }
      };
      updateCounter();
    });
  }

  /* 6. FAQ Accordion (Services Page) */
  const accordionHeaders = document.querySelectorAll(".accordion-header");
  accordionHeaders.forEach((header) => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      const isActive = item.classList.contains("active");

      document.querySelectorAll(".accordion-item").forEach((el) => {
        el.classList.remove("active");
        el.querySelector("span").textContent = "+";
      });

      if (!isActive) {
        item.classList.add("active");
        header.querySelector("span").textContent = "−";
      }
    });
  });

  /* 7. Image Slider (Portfolio Page) */
  const slidesContainer = document.getElementById("slides");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");

  if (slidesContainer && prevBtn && nextBtn) {
    const slides = document.querySelectorAll(".slide");
    let currentIndex = 0;

    function updateSlider() {
      slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    nextBtn.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateSlider();
    });

    prevBtn.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateSlider();
    });
  }

  /* 8. Contact Form Validation (Contact Page) */
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;

      const name = document.getElementById("name");
      const email = document.getElementById("email");
      const message = document.getElementById("message");

      const nameError = document.getElementById("nameError");
      const emailError = document.getElementById("emailError");
      const messageError = document.getElementById("messageError");
      const formSuccess = document.getElementById("formSuccess");

      nameError.textContent = "";
      emailError.textContent = "";
      messageError.textContent = "";
      formSuccess.textContent = "";

      if (name.value.trim().length < 2) {
        nameError.textContent = "Please enter your full name (at least 2 characters).";
        isValid = false;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
      }

      if (message.value.trim().length < 10) {
        messageError.textContent = "Please enter a message with at least 10 characters.";
        isValid = false;
      }

      if (isValid) {
        formSuccess.textContent = "Thank you! Your message has been sent to Devixo Solutions.";
        contactForm.reset();
      }
    });
  }
});