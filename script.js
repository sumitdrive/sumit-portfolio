
document.addEventListener("DOMContentLoaded", () => {
  // Theme toggle
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");
  const initialTheme = savedTheme || "dark";

  document.body.classList.toggle("light-theme", initialTheme === "light");
  if (themeToggle) {
    themeToggle.setAttribute("aria-label", initialTheme === "light"
      ? "Switch to dark mode"
      : "Switch to light mode");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isLight = document.body.classList.toggle("light-theme");
      localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
      themeToggle.setAttribute("aria-label", isLight
        ? "Switch to dark mode"
        : "Switch to light mode");
    });
  }

  // Navbar active link on scroll
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", () => {
    let currentSectionId = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      if (pageYOffset >= sectionTop - 150) {
        currentSectionId = section.getAttribute("id");
      }
    });
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSectionId}`) {
        link.classList.add("active");
      }
    });
  });

  // Hamburger menu toggle
  const hamburger = document.getElementById("hamburger-menu");
  const navLinksMenu = document.querySelector(".nav-links");
  if (hamburger && navLinksMenu) {
    hamburger.addEventListener("click", () => {
      navLinksMenu.classList.toggle("active");
      hamburger.classList.toggle("open");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navLinksMenu.classList.remove("active");
        hamburger.classList.remove("open");
      });
    });
  }

  // Chat widget behavior
  const chatToggle = document.getElementById("chat-toggle");
  const chatClose = document.getElementById("chat-close");
  const chatWindow = document.getElementById("chat-window");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const chatBody = document.getElementById("chat-body");

  const addMessage = (text, sender = "bot") => {
    const message = document.createElement("div");
    message.className = `chat-message ${sender}`;
    const bubble = document.createElement("div");
    bubble.className = "message-text";
    bubble.textContent = text;
    message.appendChild(bubble);
    chatBody.appendChild(message);
    chatBody.scrollTop = chatBody.scrollHeight;
  };

  const generateBotReply = (userMessage) => {
    const normalized = userMessage.toLowerCase();
    if (normalized.includes("project")) {
      return "I build responsive portfolio websites, React apps, and REST APIs using the MERN stack.";
    }
    if (normalized.includes("skills") || normalized.includes("tech")) {
      return "My strengths include HTML, CSS, JavaScript, React, Node.js, Express, and MongoDB.";
    }
    if (normalized.includes("contact") || normalized.includes("email")) {
      return "You can reach me via email at sumitofficial32@gmail.com or connect with me on LinkedIn.";
    }
    return "I’m here to help! Ask me about my projects, skills, or availability.";
  };

  if (chatToggle && chatClose && chatWindow && chatForm && chatInput) {
    chatToggle.addEventListener("click", () => {
      chatWindow.classList.toggle("open");
    });

    chatClose.addEventListener("click", () => {
      chatWindow.classList.remove("open");
    });

    chatForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;
      addMessage(text, "user");
      chatInput.value = "";
      setTimeout(() => {
        addMessage(generateBotReply(text), "bot");
      }, 600);
    });
  }
});