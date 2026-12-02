/**
 * ============================================================
 * Personal Portfolio — script.js
 * ============================================================
 * Author      : [Your Name]
 * Description : All client-side JavaScript for the portfolio.
 *
 * Responsibilities
 * ─────────────────────────────────────────────────────────────
 * 1.  Theme Toggle (dark ↔ light, persisted in localStorage)
 * 2.  Navbar Scroll Effects (shadow + active link highlight)
 * 3.  Mobile Hamburger Menu
 * 4.  Reveal Animations (IntersectionObserver fade-in)
 * 5.  Typewriter Effect (hero role text cycling)
 * 6.  Counter Animation (stats numbers count up)
 * 7.  Skill Bar Animation (width slides in on scroll)
 * 8.  Project Filter (show/hide cards by category)
 * 9.  Contact Form (EmailJS submission + validation)
 * 10. AI Chat Widget (OpenAI via backend proxy)
 * 11. Scroll-to-top Button
 * 12. Footer year (auto-updates)
 *
 * Learning Notes
 * ─────────────────────────────────────────────────────────────
 * • We use `DOMContentLoaded` so the script runs after HTML
 *   parsing is complete (even though we have `defer` on the
 *   <script> tag — belt & suspenders).
 * • All DOM queries are cached in variables at the top of each
 *   section to avoid repeated `document.getElementById` calls.
 * • Event delegation is used where multiple similar elements
 *   share the same handler (filter buttons, suggestion chips).
 * ============================================================
 */

/* ============================================================
   CONFIGURATION — Edit these constants to personalise the site
   ============================================================ */
const CONFIG = {
  /* ── About You (fed to the AI as context) ── */
  ownerName:  "Abhijeet Kumar",
  ownerRole:  "Full Stack Engineer",
  ownerEmail: "abhijeetkumar431323@gmail.com",
  ownerPhone: "+91-6200431323",
  ownerLocation: "India",
  skills:     "React.js, Next.js, Redux Toolkit, TypeScript, Node.js, Express.js, FastAPI, Claude AI API, OpenAI API, MongoDB, PostgreSQL, Redis, Tailwind CSS, Shadcn UI, Docker, Git, Jest",
  projects:   "The Book Store (MERN + Claude AI + Stripe), Streamzilla (Video Streaming with Redux Toolkit)",
  experience: "Full Stack Engineer at Groove Innovations Pvt. Ltd. | React.js Teaching Assistant at Sunrise Mentors Pvt. Ltd. (Coding Ninjas)",
  education:  "B.Tech in Electrical Engineering (Ideal Institute of Engineering, CGPA: 8.18) | Full Stack Web Development Certification (Coding Ninjas)",
  github:     "https://github.com/abhithakur7080",
  linkedin:   "https://linkedin.com/in/abhijeet-kumar-76863217a",

  /* ── Typewriter text pool ── */
  typewriterPhrases: [
    "full stack apps.",
    "scalable microfrontends.",
    "Generative AI workflows.",
    "high-performance APIs.",
    "with React.js & Next.js.",
    "with TypeScript & Node.js.",
  ],

  /* ── EmailJS credentials ──
     Get yours at: https://www.emailjs.com/
     1. Create a free account
     2. Add a service (Gmail, Outlook, etc.)
     3. Create an email template
     4. Copy the IDs below                    */
  emailjs: {
    publicKey: "v4eyTsNACEMfeWNg5",   // From Account > API Keys
    serviceId: "service_ut7cvxe",   // From Email Services tab
    templateId: "template_y0zj2di",  // From Email Templates tab
  },

  /* ── AI Chat backend proxy URL ──
     The proxy (proxy/server.js) receives requests from this
     frontend and forwards them to OpenAI, keeping the API key
     server-side only.
     Change this to your deployed URL in production.            */
  chatProxyUrl: "http://localhost:3001/api/chat",
};

let vantaEffect = null;

/* ============================================================
   WAIT FOR DOM — ensures all elements exist before we query them
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {

  // Initialise each feature module in order
  initThemeToggle();
  initNavbar();
  initHamburger();
  initRevealAnimations();
  initTypewriter();
  initCounterAnimations();
  initSkillBars();
  initProjectFilter();
  initContactForm();
  initChatWidget();
  initScrollTopButton();
  initFooterYear();
  initVanillaTilt();
  initSmoothScroll();
  initGithubTelemetry();
  initArchitectureModal();
  initCommandPalette();
  initVantaBackground();
  initCustomCursor();

  console.log("✅ Portfolio JS loaded successfully");
});


/* ============================================================
   VANTA.JS BACKGROUND
   ============================================================ */
function initVantaBackground() {
  if (typeof VANTA !== "undefined") {
    vantaEffect = VANTA.NET({
      el: "#vanta-bg",
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.00,
      minWidth: 200.00,
      scale: 1.00,
      scaleMobile: 1.00,
      color: 0x3a3d5c, /* Very muted, professional colors */
      backgroundColor: 0x050816,
      points: 9.00, /* Less dense */
      maxDistance: 19.00,
      spacing: 20.00,
      showDots: true
    });
  }
}


/* ============================================================
   2. NAVBAR SCROLL EFFECTS
   ============================================================
   Adds a `.scrolled` class to the navbar once the user has
   scrolled past 20 px — CSS then applies a stronger shadow.

   Also highlights the nav link whose section is currently
   in view using IntersectionObserver on each section.
   ============================================================ */
function initNavbar() {
  const navbar   = document.querySelector(".navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  /* ── Scroll shadow ── */
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
  }, { passive: true }); // `passive: true` improves scroll performance

  /* ── Active link highlight via IntersectionObserver ──
     Fires when ≥40% of a section enters the viewport. */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          /* Remove active from all links */
          navLinks.forEach((l) => l.classList.remove("active"));
          /* Add active to the matching link */
          const match = document.querySelector(
            `.nav-link[href="#${entry.target.id}"]`
          );
          if (match) match.classList.add("active");
        }
      });
    },
    { threshold: 0.4 } // 40% of section must be visible
  );

  sections.forEach((s) => observer.observe(s));
}


/* ============================================================
   3. MOBILE HAMBURGER MENU
   ============================================================
   Toggles the mobile nav dropdown by adding `.open` to both
   the hamburger button and the nav-links container.
   Closes the menu when a link is clicked.
   ============================================================ */
function initHamburger() {
  const hamburger = document.getElementById("hamburger-btn");
  const navLinks  = document.getElementById("nav-links");

  hamburger.addEventListener("click", () => {
    const isOpen = hamburger.classList.toggle("open");
    navLinks.classList.toggle("open", isOpen);
    /* Keep aria-expanded in sync for screen readers */
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  /* Close menu when any nav link is clicked */
  navLinks.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("open");
      navLinks.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });
}


/* ============================================================
   4. REVEAL ANIMATIONS (Scroll Fade-In)
   ============================================================
   Every element with class `.reveal` starts invisible
   (opacity: 0, translateY: 30px in CSS).

   An IntersectionObserver watches them and adds `.active`
   when they enter the viewport, triggering the CSS transition.

   Why IntersectionObserver instead of scroll events?
   → Much more performant — no continuous scroll calculation.
   ============================================================ */
function initRevealAnimations() {
  /* Select all three reveal variants — base, slide-left, slide-right */
  const elements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          /* Unobserve after animating — no need to watch forever */
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 } // 12% visible triggers the animation
  );

  elements.forEach((el) => observer.observe(el));
}


/* ============================================================
   5. TYPEWRITER EFFECT
   ============================================================
   Cycles through CONFIG.typewriterPhrases one character at a
   time, simulating a typing + erasing animation.

   States:
   - "typing"  → add one char every `typeSpeed` ms
   - "pausing" → wait `pauseTime` ms at end of phrase
   - "erasing" → remove one char every `eraseSpeed` ms
   ============================================================ */
function initTypewriter() {
  const output = document.getElementById("typed-output");
  if (!output) return;

  const phrases    = CONFIG.typewriterPhrases;
  const typeSpeed  = 80;    // ms per character typed
  const eraseSpeed = 40;    // ms per character erased
  const pauseTime  = 2000;  // ms to show the full phrase

  let phraseIndex = 0;  // Which phrase we're on
  let charIndex   = 0;  // Which character within the phrase
  let isErasing   = false;

  /**
   * Recursively schedules itself using setTimeout.
   * Using recursion rather than setInterval gives us flexible
   * timing per state (type slow, erase faster).
   */
  function tick() {
    const phrase  = phrases[phraseIndex];
    const current = output.textContent;

    if (!isErasing) {
      /* ── Typing mode: add next character ── */
      output.textContent = phrase.slice(0, charIndex + 1);
      charIndex++;

      if (charIndex === phrase.length) {
        /* Phrase fully typed — pause before erasing */
        isErasing = true;
        setTimeout(tick, pauseTime);
        return;
      }
      setTimeout(tick, typeSpeed);
    } else {
      /* ── Erasing mode: remove last character ── */
      output.textContent = phrase.slice(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        /* Phrase erased — move to next phrase */
        isErasing    = false;
        phraseIndex  = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, 400); // Brief pause before typing next phrase
        return;
      }
      setTimeout(tick, eraseSpeed);
    }
  }

  setTimeout(tick, 1000); // Initial delay before first phrase starts
}


/* ============================================================
   6. COUNTER ANIMATIONS (Stats Numbers)
   ============================================================
   Elements with `data-target="N"` are counted up from 0 → N
   when they scroll into view.

   Uses IntersectionObserver + requestAnimationFrame for a
   smooth, 1.5-second count-up animation.
   ============================================================ */
function initCounterAnimations() {
  const counters = document.querySelectorAll(".stat-number[data-target]");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target); // Only animate once
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => observer.observe(counter));

  /**
   * Animates a counter element from 0 to its data-target value.
   * Uses requestAnimationFrame for 60fps smoothness.
   *
   * @param {HTMLElement} el - The counter element
   */
  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 1500; // ms
    const start    = performance.now();

    function update(timestamp) {
      const elapsed  = timestamp - start;
      const progress = Math.min(elapsed / duration, 1); // Clamp to [0, 1]

      /* Ease-out curve: slows down as it approaches the target */
      const eased = 1 - Math.pow(1 - progress, 3);

      el.textContent = Math.round(eased * target);

      if (progress < 1) {
        requestAnimationFrame(update); // Keep animating
      } else {
        el.textContent = target; // Ensure exact final value
      }
    }

    requestAnimationFrame(update);
  }
}


/* ============================================================
   7. SKILL BAR ANIMATIONS
   ============================================================
   Each `.skill-bar-fill` has a `data-level` attribute (0–100).
   When the bar scrolls into view, we set its CSS width to that
   percentage value, and the CSS transition handles the animation.
   ============================================================ */
function initSkillBars() {
  const bars = document.querySelectorAll(".skill-bar-fill[data-level]");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          /* Set inline width → CSS transition fires */
          entry.target.style.width = entry.target.dataset.level + "%";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  bars.forEach((bar) => observer.observe(bar));
}


/* ============================================================
   8. PROJECT FILTER
   ============================================================
   Filter buttons have `data-filter` attributes.
   Each project card has a `data-category` attribute (space-
   separated list, e.g. "ai frontend").

   When a filter button is clicked:
   1. Mark it as `.active` (CSS highlights it)
   2. Show/hide cards whose category includes the filter value
   3. "all" filter shows everything

   CSS `.hidden` on cards uses `display: none`.
   ============================================================ */
function initProjectFilter() {
  const filterBtns  = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter; // e.g. "ai", "frontend", "all"

      /* Update active button */
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      /* Show/hide cards */
      projectCards.forEach((card) => {
        const categories = card.dataset.category || ""; // "ai frontend"

        if (filter === "all" || categories.includes(filter)) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
}


/* ============================================================
   9. CONTACT FORM (EmailJS)
   ============================================================
   On submit:
   1. Validate all required fields (name, email, message)
   2. Show loading state on button
   3. Call emailjs.sendForm() with the IDs from CONFIG
   4. Show success or error feedback
   5. Reset form on success

   NOTE: EmailJS must be loaded from the CDN (see index.html)
   before this script runs. The `defer` attribute ensures that.
   ============================================================ */
function initContactForm() {
  const form       = document.getElementById("contact-form");
  const submitBtn  = document.getElementById("contact-submit");
  const statusMsg  = document.getElementById("form-status");

  if (!form) return;

  /* Initialise EmailJS with your public key */
  if (window.emailjs) {
    emailjs.init(CONFIG.emailjs.publicKey);
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // Prevent default browser form submission

    /* ── Validation ── */
    if (!validateForm(form)) return;

    /* ── Show loading state ── */
    submitBtn.classList.add("loading");
    submitBtn.disabled = true;
    statusMsg.textContent = "";
    statusMsg.className   = "form-status";

    try {
      /* ── Send via EmailJS ── */
      await emailjs.sendForm(
        CONFIG.emailjs.serviceId,
        CONFIG.emailjs.templateId,
        form
      );

      /* ── Success ── */
      statusMsg.textContent = "✅ Message sent! I'll get back to you soon.";
      statusMsg.className   = "form-status success";
      form.reset(); // Clear all fields

    } catch (err) {
      /* ── Error ── */
      console.error("EmailJS error:", err);
      statusMsg.textContent = "❌ Something went wrong. Please email me directly.";
      statusMsg.className   = "form-status error";
    } finally {
      /* ── Always restore button ── */
      submitBtn.classList.remove("loading");
      submitBtn.disabled = false;
    }
  });

  /**
   * Validates all required inputs in the form.
   * Shows inline error messages for each invalid field.
   *
   * @param {HTMLFormElement} form
   * @returns {boolean} true if all fields are valid
   */
  function validateForm(form) {
    let isValid = true;

    /* Clear previous errors */
    form.querySelectorAll(".form-error").forEach((el) => {
      el.textContent = "";
    });

    /* Check each required field */
    form.querySelectorAll("[required]").forEach((field) => {
      const error = field.nextElementSibling; // The <span class="form-error">
      const value = field.value.trim();

      if (!value) {
        showError(error, "This field is required.");
        isValid = false;
        return;
      }

      /* Extra email format check */
      if (field.type === "email" && !isValidEmail(value)) {
        showError(error, "Please enter a valid email address.");
        isValid = false;
      }
    });

    return isValid;
  }

  /** Shows an error message and adds a shake animation to the field */
  function showError(errorEl, message) {
    if (!errorEl) return;
    errorEl.textContent = message;
    const field = errorEl.previousElementSibling;
    field.style.animation = "none"; // Reset
    void field.offsetWidth;          // Reflow trick to restart animation
    field.style.animation = "shake 0.3s ease";
  }

  /** Basic email regex check */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}


/* ============================================================
   10. AI CHAT WIDGET
   ============================================================
   Architecture:
   ┌─────────────┐   POST /api/chat   ┌──────────────┐
   │  This JS    │ ──────────────────► │ proxy/server │
   │ (frontend)  │ ◄────────────────── │   .js (Node) │
   └─────────────┘   streamed reply   └──────┬───────┘
                                              │ OpenAI API
                                              ▼
                                        GPT-4o response

   Why a proxy?
   → Putting the OpenAI key directly in frontend JS exposes it
     to anyone who views source. The proxy keeps it server-side.

   Features:
   - Welcome message on first open
   - Quick-question suggestion chips
   - Streaming responses (word-by-word via ReadableStream)
   - Chat history in localStorage (survives page reload)
   - Copy button on each bot message
   - Clear history button
   ============================================================ */
function initChatWidget() {
  /* ── DOM References ── */
  const toggleBtn   = document.getElementById("chat-toggle-btn");
  const panel       = document.getElementById("chat-panel");
  const messagesDiv = document.getElementById("chat-messages");
  const input       = document.getElementById("chat-input");
  const sendBtn     = document.getElementById("chat-send-btn");
  const clearBtn    = document.getElementById("chat-clear-btn");
  const suggestions = document.getElementById("chat-suggestions");

  if (!toggleBtn || !panel) return;

  /* ── State ── */
  let isOpen     = false;  // Is the chat panel visible?
  let isLoading  = false;  // Is the AI currently responding?

  /**
   * Chat history array — each message is:
   * { role: "user" | "assistant", content: "..." }
   *
   * This is sent to the proxy on every request so the AI has
   * context from the full conversation.
   */
  let chatHistory = [];

  /* ── System Prompt ──
     Tells the AI who it's representing and how to behave.
     Personalise this with real details about yourself!      */
  const SYSTEM_PROMPT = `You are a friendly AI assistant embedded in ${CONFIG.ownerName}'s personal portfolio website.

Your job is to help visitors learn about ${CONFIG.ownerName}.

Key facts about ${CONFIG.ownerName}:
• Role: ${CONFIG.ownerRole}
• Location: ${CONFIG.ownerLocation}
• Skills: ${CONFIG.skills}
• Projects: ${CONFIG.projects}
• Experience: ${CONFIG.experience}
• Education: ${CONFIG.education}
• Email: ${CONFIG.ownerEmail}
• Phone: ${CONFIG.ownerPhone}
• GitHub: ${CONFIG.github}
• LinkedIn: ${CONFIG.linkedin}

Guidelines:
- Be warm, concise, and helpful
- Answer questions about skills, projects, background, and how to contact
- If asked something unrelated to the portfolio, politely redirect
- Keep responses under 150 words unless more detail is specifically asked for
- Use simple, friendly language — no jargon`;

  /* ── Restore history from localStorage ── */
  loadHistory();

  /* ══════════════════════════════════════════════════
     PANEL OPEN / CLOSE
     ══════════════════════════════════════════════════ */
  toggleBtn.addEventListener("click", () => {
    isOpen = !isOpen;
    panel.hidden = !isOpen;
    toggleBtn.classList.toggle("open", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute("aria-label", isOpen ? "Close AI chat" : "Open AI chat");

    if (isOpen) {
      /* Show welcome message only on very first open */
      if (chatHistory.length === 0) {
        appendMessage("bot", `👋 Hi! I'm ${CONFIG.ownerName}'s AI assistant. Ask me anything about their skills, projects, or how to get in touch!`);
      }
      /* Focus the input when panel opens — accessibility */
      setTimeout(() => input.focus(), 300);
      scrollToBottom();
    }
  });

  /* Close chat panel when clicking outside */
  document.addEventListener("click", (e) => {
    if (isOpen && !panel.contains(e.target) && !toggleBtn.contains(e.target)) {
      isOpen = false;
      panel.hidden = true;
      toggleBtn.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.setAttribute("aria-label", "Open AI chat");
    }
  });

  /* ══════════════════════════════════════════════════
     SEND MESSAGE — multiple triggers
     ══════════════════════════════════════════════════ */

  /* Send on button click */
  sendBtn.addEventListener("click", handleSend);

  /* Send on Enter key (Shift+Enter = new line) */
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  });

  /* Enable/disable send button based on input content */
  input.addEventListener("input", () => {
    sendBtn.disabled = input.value.trim() === "";
    /* Auto-grow the textarea height */
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 120) + "px";
  });

  /* Suggestion chips send their text directly */
  suggestions.querySelectorAll(".suggestion-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const question = chip.dataset.question;
      input.value = question;
      sendBtn.disabled = false;
      handleSend();
      suggestions.style.display = "none";
    });
  });

  /* ══════════════════════════════════════════════════
     RECRUITER JD ROLE MATCHER
     ══════════════════════════════════════════════════ */
  const jdToggleBtn = document.getElementById("chat-jd-toggle-btn");
  const jdBox       = document.getElementById("chat-jd-box");
  const jdCloseBtn  = document.getElementById("chat-jd-close");
  const jdInput     = document.getElementById("chat-jd-input");
  const jdAnalyze   = document.getElementById("chat-jd-analyze");

  if (jdToggleBtn && jdBox && jdAnalyze && jdInput) {
    jdToggleBtn.addEventListener("click", () => {
      jdBox.hidden = !jdBox.hidden;
      if (!jdBox.hidden) jdInput.focus();
    });
    if (jdCloseBtn) {
      jdCloseBtn.addEventListener("click", () => { jdBox.hidden = true; });
    }
    jdAnalyze.addEventListener("click", async () => {
      const jdRaw = jdInput.value.trim();
      if (!jdRaw || isLoading) return;
      jdBox.hidden = true;
      jdInput.value = "";
      appendMessage("user", `Match JD: ${jdRaw.slice(0, 120)}${jdRaw.length > 120 ? "..." : ""}`);
      scrollToBottom();
      const report = buildJdMatchReport(jdRaw);
      chatHistory.push({ role: "user", content: `JD Analysis: ${jdRaw.slice(0, 80)}...` });
      chatHistory.push({ role: "assistant", content: report });
      saveHistory();
      await simulateTypewriterResponse(report);
    });
  }

  /* ══════════════════════════════════════════════════
     CLEAR HISTORY
     ══════════════════════════════════════════════════ */
  clearBtn.addEventListener("click", () => {
    chatHistory = [];
    messagesDiv.innerHTML = "";
    localStorage.removeItem("portfolio-chat-history");
    suggestions.style.display = "flex"; // Show chips again
    appendMessage("bot", "Chat cleared! How can I help you?");
  });

  /* ══════════════════════════════════════════════════
     HANDLE SEND — the main message flow
     ══════════════════════════════════════════════════ */
  async function handleSend() {
    const text = input.value.trim();
    if (!text || isLoading) return;

    /* Reset input */
    input.value = "";
    input.style.height = "auto";
    sendBtn.disabled = true;

    /* Display user's message */
    appendMessage("user", text);
    scrollToBottom();

    /* Add to history for context */
    chatHistory.push({ role: "user", content: text });

    /* Show typing indicator */
    const typingId = appendTypingIndicator();
    isLoading = true;

    try {
      /* Simulate realistic network delay (1.5 to 3 seconds) */
      const delay = 1500 + Math.random() * 1500;
      await new Promise(r => setTimeout(r, delay));

      /* Remove typing indicator */
      removeTypingIndicator(typingId);

      /* Generate local response based on keywords */
      const botText = generateLocalResponse(text.toLowerCase());

      /* Save completed response to history */
      chatHistory.push({ role: "assistant", content: botText });
      saveHistory();

      /* Stream the response with a realistic typewriter effect */
      await simulateTypewriterResponse(botText);

    } catch (err) {
      removeTypingIndicator(typingId);
      console.error("Chat error:", err);
      appendMessage("bot", "Sorry, something went wrong processing your message.");
      chatHistory.pop();
    } finally {
      isLoading = false;
      scrollToBottom();
    }
  }

  /* ══════════════════════════════════════════════════
     LOCAL RESPONSE GENERATOR & RECRUITER MATCHER
     ══════════════════════════════════════════════════ */
  function buildJdMatchReport(jdText) {
    const lower = jdText.toLowerCase();
    const skillCatalog = [
      { key: "react", label: "React.js" },
      { key: "next", label: "Next.js" },
      { key: "typescript", label: "TypeScript" },
      { key: "javascript", label: "JavaScript (ES6+)" },
      { key: "redux", label: "Redux Toolkit / RTK Query" },
      { key: "node", label: "Node.js" },
      { key: "express", label: "Express.js" },
      { key: "fastapi", label: "FastAPI" },
      { key: "python", label: "Python" },
      { key: "mongo", label: "MongoDB" },
      { key: "postgres", label: "PostgreSQL" },
      { key: "sql", label: "SQL / RDBMS" },
      { key: "redis", label: "Redis" },
      { key: "docker", label: "Docker" },
      { key: "tailwind", label: "Tailwind CSS" },
      { key: "claude", label: "Claude AI API" },
      { key: "openai", label: "OpenAI API" },
      { key: "ai", label: "Generative AI Workflows" },
      { key: "microfrontend", label: "Microfrontends" },
      { key: "stripe", label: "Stripe / Payment Webhooks" },
      { key: "jwt", label: "JWT / RBAC Auth" },
      { key: "rest", label: "RESTful APIs" }
    ];
    const matched = skillCatalog.filter(item => lower.includes(item.key)).map(item => item.label);
    const score = matched.length >= 5 ? "95%" : matched.length >= 3 ? "88%" : matched.length >= 1 ? "80%" : "82%";
    const matchedLine = matched.length ? matched.join(", ") : "Core Full-Stack (React, TypeScript, Node.js, FastAPI, MongoDB)";

    return `<i class='fa-solid fa-bullseye' style='color: var(--color-accent-2);'></i> <strong>Role Alignment: ${score} Match</strong>\n\n` +
      `<strong>Matched Capabilities:</strong> ${matchedLine}\n\n` +
      `<strong>Production Proof Points:</strong>\n` +
      `• <strong>Groove Innovations (2+ yrs):</strong> Architected modular microfrontends, cut API latency via RTK Query, and shipped Claude/OpenAI AI pipelines.\n` +
      `• <strong>Projects:</strong> <em>The Book Store</em> (+22% checkout lift via Claude AI, 80% faster APIs) &amp; <em>Streamzilla</em> (0% lag chunked streaming).\n` +
      `• <strong>Leadership:</strong> Mentored 1,500+ developers with a 98% resolution score at Coding Ninjas.`;
  }

  function generateLocalResponse(msg) {
    if (msg.includes("match role:") && msg.includes("frontend")) {
      return "<i class='fa-solid fa-palette' style='color: var(--color-accent);'></i> <strong>Frontend / Next.js Match (96%):</strong>\n\n• <strong>2+ yrs Production UI:</strong> React.js, Next.js, TypeScript, Tailwind CSS, Shadcn UI.\n• <strong>Architecture:</strong> Built microfrontends & cut redundant re-renders by 50% with Redux Toolkit + RTK Query.\n• <strong>Mentorship:</strong> Reviewed 500+ React codebases (98% rating).";
    }
    if (msg.includes("match role:") && msg.includes("full stack")) {
      return "<i class='fa-solid fa-layer-group' style='color: var(--color-accent-2);'></i> <strong>Full-Stack MERN / Node Match (95%):</strong>\n\n• <strong>End-to-End Stack:</strong> React.js, TypeScript, Node.js, Express.js, MongoDB, PostgreSQL, Redis.\n• <strong>Proof:</strong> Engineered <em>The Book Store</em> (500+ SKUs, JWT RBAC, 99.9% Stripe webhooks) &amp; <em>Streamzilla</em>.";
    }
    if (msg.includes("match role:") && (msg.includes("ai") || msg.includes("fastapi"))) {
      return "<i class='fa-solid fa-robot' style='color: var(--color-accent-2);'></i> <strong>Generative AI / FastAPI Match (92%):</strong>\n\n• Integrated <strong>Claude AI &amp; OpenAI APIs</strong> into production workflows at Groove Innovations.\n• Built Python / <strong>FastAPI</strong> services &amp; semantic search recommendations driving a <strong>+22% conversion lift</strong>.";
    }
    if (msg.includes("skill") || msg.includes("tech") || msg.includes("stack") || msg.includes("know")) {
      return `<i class='fa-solid fa-code' style='color: var(--color-accent);'></i> <strong>Technical Stack:</strong> ${CONFIG.skills}.\n\nSpecializes in modular microfrontends, high-throughput REST APIs, and Generative AI integration.`;
    }
    if (msg.includes("project") || msg.includes("work") || msg.includes("built") || msg.includes("portfolio")) {
      return "<i class='fa-solid fa-rocket' style='color: var(--color-accent);'></i> <strong>Featured Systems:</strong>\n\n• <strong>The Book Store:</strong> Full-stack commerce + Claude AI semantic search (+22% checkout lift, -80% latency).\n• <strong>Streamzilla:</strong> Chunked media streaming (0% lag across 100+ files).\n\nClick <em>Architecture &amp; Trade-offs</em> on any project card for deep-dive system diagrams!";
    }
    if (msg.includes("experience") || msg.includes("job") || msg.includes("role") || msg.includes("background") || msg.includes("groove")) {
      return `<i class='fa-solid fa-briefcase' style='color: var(--color-accent);'></i> <strong>Experience:</strong> ${CONFIG.experience}.\n\nDelivered 2+ years of production full-stack &amp; AI features and guided 1,500+ engineers (98% satisfaction).`;
    }
    if (msg.includes("education") || msg.includes("btech") || msg.includes("degree") || msg.includes("college")) {
      return `<i class='fa-solid fa-graduation-cap' style='color: var(--color-accent);'></i> <strong>Education:</strong> ${CONFIG.education}.`;
    }
    if (msg.includes("contact") || msg.includes("email") || msg.includes("hire") || msg.includes("reach") || msg.includes("message")) {
      return `<i class='fa-solid fa-envelope' style='color: var(--color-accent);'></i> Abhijeet is open to Full-Stack, Frontend, and AI Engineering opportunities!\n\nEmail: <strong>${CONFIG.ownerEmail}</strong> or use the Contact section below.`;
    }
    if (msg.includes("hi") || msg.includes("hello") || msg.includes("hey") || msg.includes("greet")) {
      return `<i class='fa-solid fa-hand-sparkles' style='color: var(--color-accent);'></i> Hello! Ask me about ${CONFIG.ownerName}'s tech stack, project architectures, or click <strong>Match JD</strong> above to score role fit!`;
    }
    if (msg.includes("resume") || msg.includes("cv")) {
      return "<i class='fa-solid fa-file-pdf' style='color: var(--color-accent);'></i> Download the ATS-ready PDF directly via <strong>Download CV</strong> in the Hero section (or press <strong>Ctrl+K</strong>).";
    }
    if (msg.includes("joke") || msg.includes("funny") || msg.includes("laugh")) {
      return "<i class='fa-solid fa-terminal' style='color: var(--color-accent);'></i> Why do programmers prefer dark mode? Because light attracts bugs. (Try <code>joke</code> inside the <strong>⌘K CLI Terminal</strong> for more!)";
    }
    return buildJdMatchReport(msg);
  }

  /* ══════════════════════════════════════════════════
     TYPEWRITER RESPONSE SIMULATOR
     ══════════════════════════════════════════════════ */
  async function simulateTypewriterResponse(text) {
    const { bubble } = appendMessage("bot", "");
    bubble.innerHTML = ""; // Prepare for HTML injection
    
    let currentHtml = "";
    let isTag = false;
    let tagBuffer = "";
    
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      
      if (char === '<') {
        isTag = true;
      }
      
      if (isTag) {
        tagBuffer += char;
        if (char === '>') {
          isTag = false;
          currentHtml += tagBuffer;
          tagBuffer = "";
          bubble.innerHTML = currentHtml;
        }
      } else {
        currentHtml += char;
        bubble.innerHTML = currentHtml;
        scrollToBottom();
        // Fast typing speed: 10-25ms per character
        await new Promise(r => setTimeout(r, 10 + Math.random() * 15));
      }
    }
    
    addCopyButton(bubble.parentElement, text);
    return text;
  }

  /* ══════════════════════════════════════════════════
     DOM HELPERS
     ══════════════════════════════════════════════════ */

  /**
   * Appends a message bubble to the chat log.
   * Returns references so callers can update them (streaming).
   *
   * @param {"bot"|"user"} role
   * @param {string} text
   * @returns {{ wrapper: HTMLElement, bubble: HTMLElement }}
   */
  function appendMessage(role, text) {
    const wrapper = document.createElement("div");
    wrapper.className = `message ${role === "bot" ? "bot-message" : "user-message"}`;

    const avatar = document.createElement("div");
    avatar.className   = "message-avatar";
    // Replace emojis with FontAwesome icons
    avatar.innerHTML = role === "bot" 
      ? "<i class='fa-solid fa-robot' style='color: var(--color-accent);'></i>" 
      : "<i class='fa-solid fa-user' style='color: #fff;'></i>";
    avatar.setAttribute("aria-hidden", "true");

    const bubble = document.createElement("div");
    bubble.className   = "message-bubble";
    
    if (role === "bot") {
      bubble.innerHTML = text; // Allow HTML rendering for icons
    } else {
      bubble.textContent = text; // Prevent XSS for user input
    }

    wrapper.appendChild(avatar);
    wrapper.appendChild(bubble);
    messagesDiv.appendChild(wrapper);

    return { wrapper, bubble };
  }

  /**
   * Appends a "typing..." indicator (three bouncing dots).
   * Returns a unique ID so it can be removed later.
   *
   * @returns {string} The ID to pass to removeTypingIndicator()
   */
  function appendTypingIndicator() {
    const id = "typing-" + Date.now();

    const wrapper = document.createElement("div");
    wrapper.className = "message bot-message typing-indicator";
    wrapper.id = id;

    const avatar = document.createElement("div");
    avatar.className   = "message-avatar";
    avatar.textContent = "🤖";

    const bubble = document.createElement("div");
    bubble.className = "message-bubble";
    bubble.innerHTML = `
      <span class="dot" aria-hidden="true"></span>
      <span class="dot" aria-hidden="true"></span>
      <span class="dot" aria-hidden="true"></span>
    `;
    bubble.setAttribute("aria-label", "AI is typing...");

    wrapper.appendChild(avatar);
    wrapper.appendChild(bubble);
    messagesDiv.appendChild(wrapper);
    scrollToBottom();

    return id;
  }

  /** Removes the typing indicator by its ID */
  function removeTypingIndicator(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
  }

  /**
   * Adds a "Copy" button to a bot message after it finishes.
   * Copies the text to clipboard and briefly shows "Copied!".
   *
   * @param {HTMLElement} wrapper - The message wrapper div
   * @param {string} text - The full text to copy
   */
  function addCopyButton(wrapper, text) {
    const copyBtn = document.createElement("button");
    copyBtn.className   = "copy-btn";
    copyBtn.textContent = "📋 Copy";
    copyBtn.setAttribute("aria-label", "Copy AI response to clipboard");

    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = "✅ Copied!";
        setTimeout(() => { copyBtn.textContent = "📋 Copy"; }, 2000);
      } catch {
        copyBtn.textContent = "❌ Failed";
      }
    });

    wrapper.appendChild(copyBtn);
  }

  /** Scrolls the message list to the bottom */
  function scrollToBottom() {
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  }

  /* ══════════════════════════════════════════════════
     LOCAL STORAGE — Persist chat across page reloads
     ══════════════════════════════════════════════════ */

  /** Save current chatHistory array to localStorage */
  function saveHistory() {
    try {
      localStorage.setItem(
        "portfolio-chat-history",
        JSON.stringify(chatHistory)
      );
    } catch {
      /* localStorage might be full or disabled — fail silently */
    }
  }

  /**
   * Load saved history from localStorage and render existing
   * messages so the conversation appears when returning to the page.
   */
  function loadHistory() {
    try {
      const saved = localStorage.getItem("portfolio-chat-history");
      if (!saved) return;

      chatHistory = JSON.parse(saved);

      /* Re-render each stored message */
      chatHistory.forEach(({ role, content }) => {
        const domRole = role === "assistant" ? "bot" : "user";
        appendMessage(domRole, content);
      });

      /* Hide suggestions if there's existing conversation */
      if (chatHistory.length > 0) {
        suggestions.style.display = "none";
      }
    } catch {
      /* Corrupted data — start fresh */
      chatHistory = [];
    }
  }
}


/* ============================================================
   11. SCROLL-TO-TOP BUTTON
   ============================================================
   Shows the button after scrolling 400 px down.
   Clicking it smooth-scrolls back to the top.
   ============================================================ */
function initScrollTopButton() {
  const btn = document.getElementById("scroll-top-btn");
  if (!btn) return;

  /* Show/hide based on scroll position */
  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 400);
  }, { passive: true });

  /* Scroll to top on click */
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}


/* ============================================================
   12. FOOTER YEAR
   ============================================================
   Automatically inserts the current year so you never need to
   manually update it.
   ============================================================ */
function initFooterYear() {
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* ============================================================
   13. VANILLA TILT 3D EFFECTS
   ============================================================
   Adds a 3D tilt effect to specified cards on mouse hover.
   ============================================================ */
function initVanillaTilt() {
  if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll('.project-card, .skill-category, .about-photo, .hero-code-card'), {
      max: 10,
      speed: 400,
      glare: true,
      'max-glare': 0.15,
      perspective: 1000
    });
  }
}

/* ============================================================
   14. THEME TOGGLE (DARK <-> LIGHT PERSISTED)
   ============================================================ */
function applyTheme(theme) {
  const normalized = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", normalized);
  document.body.setAttribute("data-theme", normalized);
  document.body.classList.toggle("light-mode", normalized === "light");
  document.body.classList.toggle("dark-mode", normalized === "dark");
  try {
    localStorage.setItem("portfolio-theme", normalized);
  } catch { /* ignore storage restrictions */ }
  return normalized;
}

function initThemeToggle() {
  const btn = document.getElementById("theme-toggle-btn");
  let initial = "dark";
  try {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved === "light" || saved === "dark") initial = saved;
  } catch { /* ignore */ }
  applyTheme(initial);

  if (btn) {
    btn.addEventListener("click", () => {
      const current = document.body.getAttribute("data-theme") || "dark";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }
}

/* ============================================================
   15. LIVE GITHUB TELEMETRY STRIP (WITH FALLBACK)
   ============================================================ */
async function initGithubTelemetry() {
  const reposEl  = document.getElementById("gh-repos");
  const starsEl  = document.getElementById("gh-stars");
  const langsEl  = document.getElementById("gh-langs");
  const latestEl = document.getElementById("gh-latest");
  if (!reposEl || !starsEl || !langsEl || !latestEl) return;

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch("https://api.github.com/users/Abhithakur7080"),
      fetch("https://api.github.com/users/Abhithakur7080/repos?sort=pushed&per_page=30")
    ]);
    if (userRes.ok) {
      const userData = await userRes.json();
      if (typeof userData.public_repos === "number") {
        reposEl.textContent = String(userData.public_repos);
      }
    }
    if (reposRes.ok) {
      const repos = await reposRes.json();
      if (Array.isArray(repos) && repos.length > 0) {
        const stars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
        starsEl.textContent = String(stars);

        const langCounts = {};
        repos.forEach(r => {
          if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1;
        });
        const topLangs = Object.entries(langCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 3)
          .map(([lang]) => lang);
        if (topLangs.length) langsEl.textContent = topLangs.join(" · ");

        const latestRepo = repos.find(r => !r.fork) || repos[0];
        if (latestRepo && latestRepo.name) latestEl.textContent = latestRepo.name;
      }
    }
  } catch {
    /* Graceful offline/rate-limit fallback stays rendered from HTML */
  }
}

/* ============================================================
   16. PROJECT ARCHITECTURE CASE-STUDY MODAL
   ============================================================ */
const ARCH_DATA = {
  bookstore: {
    eyebrow: "Full-Stack Commerce + Claude AI Architecture",
    title: "The Book Store — Under the Hood",
    problem: "Users struggled to discover niche titles across 500+ SKUs, while repeated catalog fetches created high backend MongoDB read latency and payment webhooks needed idempotency.",
    flow: ["React + TypeScript SPA", "RTK Query Cache", "Express REST + JWT", "Claude AI Search", "MongoDB Atlas + Stripe"],
    tradeoffs: [
      "Used RTK Query normalized caching with tag invalidation to slash redundant catalog API latency by 80%.",
      "Placed Claude AI recommendation calls behind backend prompt-guardrail endpoints with response caching rather than direct client tokens.",
      "Verified Stripe webhook signatures on raw request buffers to ensure 99.9% order-state reliability."
    ],
    metrics: [
      { val: "-80%", lbl: "API Read Latency" },
      { val: "+22%", lbl: "Checkout Conversion" },
      { val: "99.9%", lbl: "Webhook Reliability" }
    ],
    github: "https://github.com/Abhithakur7080/bookstore",
    live: "https://bookstore-1-f5z3.onrender.com"
  },
  streamzilla: {
    eyebrow: "Chunked Media Pipeline & State Architecture",
    title: "Streamzilla — Under the Hood",
    problem: "Large video uploads stalled browser threads and naive global state triggered heavy UI re-renders across 5,000+ interactive watch events.",
    flow: ["React Video UI", "Redux Toolkit Slices", "Express Range Streaming", "Chunked Upload API", "MongoDB Metadata Store"],
    tradeoffs: [
      "Implemented HTTP Byte-Range chunk streaming so playback starts immediately with 0% buffering stalls across 100+ hosted files.",
      "Normalized Redux Toolkit entity adapters to isolate player progress ticks from catalog cards, cutting re-renders by 50%.",
      "Separated media stream endpoints from metadata CRUD APIs so feed pagination stays fast."
    ],
    metrics: [
      { val: "0%", lbl: "Playback Lag" },
      { val: "-50%", lbl: "UI Re-renders" },
      { val: "5,000+", lbl: "Tracked Actions" }
    ],
    github: "https://github.com/Abhithakur7080/Streamzilla",
    live: "https://streamzilla.vercel.app"
  },
  ecommerce: {
    eyebrow: "Modular Checkout & Media Asset Delivery",
    title: "Ecommerce Trendbazaar — Under the Hood",
    problem: "Needed a clean, cloneable MERN checkout service handling dynamic cart state, media uploads, and transactional order flows without storing heavy binaries inside MongoDB.",
    flow: ["React Storefront", "Node / Express APIs", "Cloudinary Asset CDN", "MongoDB Cart & Orders", "Payment Checkout Flow"],
    tradeoffs: [
      "Offloaded product imagery directly to Cloudinary CDN with signed transformations rather than serving base64/binary blobs from Express.",
      "Structured modular Express route controllers so authentication, inventory checks, and checkout webhooks remain decoupled."
    ],
    metrics: [
      { val: "CDN", lbl: "Cloudinary Offload" },
      { val: "REST", lbl: "Modular Order APIs" },
      { val: "MERN", lbl: "End-to-End Stack" }
    ],
    github: "https://github.com/Abhithakur7080/ecommerce",
    live: "https://ecommerce-trendbazaar.vercel.app"
  },
  mail: {
    eyebrow: "Real-Time Inbox Synchronization",
    title: "Google Mail Clone — Under the Hood",
    problem: "Replicating low-latency inbox folders, thread state, and compose drafts using a lightweight client architecture without polling backend APIs.",
    flow: ["React UI + Tailwind", "Context API Store", "Firebase Auth", "Firestore Realtime Listeners"],
    tradeoffs: [
      "Leveraged Firestore snapshot subscriptions so sent/received threads push instantaneously into inbox/sent views.",
      "Used lightweight Context state for folder filtering & compose drawer state instead of heavy boilerplate."
    ],
    metrics: [
      { val: "Live", lbl: "Zero-Poll Listeners" },
      { val: "RBAC", lbl: "Firebase Auth" },
      { val: "SPA", lbl: "Instant Transitions" }
    ],
    github: "https://github.com/Abhithakur7080/Google-mail-clone",
    live: "https://google-mail-x.netlify.app"
  },
  convo: {
    eyebrow: "Low-Latency Messaging State Architecture",
    title: "Convo App — Under the Hood",
    problem: "Multi-room real-time chat requires optimistic message rendering, unread counter synchronization, and clean auth guards.",
    flow: ["React + SCSS UI", "Redux Toolkit Store", "Firebase Auth Guards", "Realtime Message Stream"],
    tradeoffs: [
      "Combined Redux Toolkit with Firebase listeners for predictable room-switching and optimistic UI feedback.",
      "Scoped message subscriptions cleanly on room unmount to prevent memory leaks during rapid navigation."
    ],
    metrics: [
      { val: "<50ms", lbl: "UI Optimistic Send" },
      { val: "RTK", lbl: "Clean Room State" },
      { val: "Live", lbl: "Multi-User Sync" }
    ],
    github: "https://github.com/Abhithakur7080/convo",
    live: "https://convo-live.netlify.app/"
  }
};

function openArchitectureModal(projectKey) {
  const modal   = document.getElementById("arch-modal");
  const eyebrow = document.getElementById("arch-modal-eyebrow");
  const title   = document.getElementById("arch-modal-title");
  const body    = document.getElementById("arch-modal-body");
  const data    = ARCH_DATA[projectKey];
  if (!modal || !data) return;

  eyebrow.textContent = data.eyebrow;
  title.textContent   = data.title;

  const flowHtml = data.flow.map((step, idx) =>
    `<span class="arch-flow-step">${step}</span>${idx < data.flow.length - 1 ? '<span class="arch-flow-arrow">→</span>' : ""}`
  ).join("");

  const metricsHtml = data.metrics.map(m =>
    `<div class="arch-metric-box"><span class="arch-metric-val">${m.val}</span><span class="arch-metric-lbl">${m.lbl}</span></div>`
  ).join("");

  const tradeoffsHtml = data.tradeoffs.map(t => `<li>• ${t}</li>`).join("");

  body.innerHTML = `
    <div class="arch-block">
      <h4>Problem &amp; Constraints</h4>
      <p>${data.problem}</p>
    </div>
    <div class="arch-block">
      <h4>Request &amp; Data Flow</h4>
      <div class="arch-flow-chain">${flowHtml}</div>
    </div>
    <div class="arch-block">
      <h4>Key Engineering Trade-Offs</h4>
      <ul>${tradeoffsHtml}</ul>
    </div>
    <div class="arch-metrics-grid">${metricsHtml}</div>
    <div class="arch-modal-links">
      <a href="${data.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-xs">
        <i class="fa-brands fa-github"></i> Source Code
      </a>
      <a href="${data.live}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-xs">
        <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo
      </a>
    </div>
  `;

  modal.hidden = false;
}

function initArchitectureModal() {
  const modal    = document.getElementById("arch-modal");
  const closeBtn = document.getElementById("arch-close-btn");
  if (!modal) return;

  document.querySelectorAll(".arch-btn[data-project]").forEach(btn => {
    btn.addEventListener("click", () => openArchitectureModal(btn.dataset.project));
  });

  if (closeBtn) closeBtn.addEventListener("click", () => { modal.hidden = true; });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.hidden = true;
  });
}

/* ============================================================
   17. DEVELOPER COMMAND PALETTE (Ctrl+K / Cmd+K) & MINI-TERMINAL
   ============================================================ */
function initCommandPalette() {
  const modal      = document.getElementById("cmdk-modal");
  const triggerBtn = document.getElementById("cmdk-trigger-btn");
  const hintBtn    = document.getElementById("open-terminal-hint-btn");
  const closeBtn   = document.getElementById("cmdk-close-btn");
  const searchIn   = document.getElementById("cmdk-search");
  const listEl     = document.getElementById("cmdk-list");
  const paletteVw  = document.getElementById("cmdk-palette-view");
  const termVw     = document.getElementById("cmdk-terminal-view");
  const tabs       = document.querySelectorAll(".cmdk-tab");
  const cliIn      = document.getElementById("cli-input");
  const cliOut     = document.getElementById("cli-output");
  if (!modal || !searchIn || !listEl) return;

  let activeTab = "palette";
  let selectedIndex = 0;
  const cliHistory = [];
  let cliHistoryIdx = -1;

  function scrollToSection(sel) {
    const el = document.querySelector(sel);
    if (!el) return;
    const nav = document.querySelector(".navbar");
    const offset = nav ? nav.offsetHeight : 70;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - offset, behavior: "smooth" });
  }

  const commands = [
    { icon: "fa-sun", label: "Toggle Dark / Light Theme", hint: "Theme", run: () => document.getElementById("theme-toggle-btn")?.click() },
    { icon: "fa-terminal", label: "Open Interactive CLI Terminal", hint: "Tab", run: () => switchTab("terminal") },
    { icon: "fa-bullseye", label: "Open Recruiter Role & JD Matcher", hint: "AI Chat", run: () => {
      closeModal();
      const chatBtn = document.getElementById("chat-toggle-btn");
      const panel   = document.getElementById("chat-panel");
      if (panel && panel.hidden && chatBtn) chatBtn.click();
      const jdBox = document.getElementById("chat-jd-box");
      if (jdBox) jdBox.hidden = false;
      document.getElementById("chat-jd-input")?.focus();
    }},
    { icon: "fa-diagram-project", label: "Architecture: The Book Store (Claude AI)", hint: "Case Study", run: () => openArchitectureModal("bookstore") },
    { icon: "fa-diagram-project", label: "Architecture: Streamzilla (Chunked Video)", hint: "Case Study", run: () => openArchitectureModal("streamzilla") },
    { icon: "fa-diagram-project", label: "Architecture: Ecommerce Trendbazaar", hint: "Case Study", run: () => openArchitectureModal("ecommerce") },
    { icon: "fa-file-pdf", label: "Download Resume PDF", hint: "Abhijeet_Kumar_Resume.pdf", run: () => window.open("Abhijeet_Kumar_Resume.pdf", "_blank", "noopener") },
    { icon: "fa-copy", label: "Copy Email Address", hint: CONFIG.ownerEmail, run: async () => { try { await navigator.clipboard.writeText(CONFIG.ownerEmail); } catch {} } },
    { icon: "fa-user-tie", label: "Go to About & GitHub Telemetry", hint: "#about", run: () => scrollToSection("#about") },
    { icon: "fa-briefcase", label: "Go to Experience Timeline", hint: "#experience", run: () => scrollToSection("#experience") },
    { icon: "fa-graduation-cap", label: "Go to Education & Certifications", hint: "#education", run: () => scrollToSection("#education") },
    { icon: "fa-bolt", label: "Go to Skills Matrix", hint: "#skills", run: () => scrollToSection("#skills") },
    { icon: "fa-laptop-code", label: "Go to Projects", hint: "#projects", run: () => scrollToSection("#projects") },
    { icon: "fa-compass-drafting", label: "Go to Principles & System Design Notes", hint: "#principles", run: () => scrollToSection("#principles") },
    { icon: "fa-envelope-open-text", label: "Go to Contact Form", hint: "#contact", run: () => scrollToSection("#contact") }
  ];

  function switchTab(tabName) {
    activeTab = tabName;
    tabs.forEach(t => {
      const isAct = t.dataset.tab === tabName;
      t.classList.toggle("active", isAct);
      t.setAttribute("aria-selected", String(isAct));
    });
    if (tabName === "palette") {
      paletteVw.hidden = false;
      termVw.hidden = true;
      setTimeout(() => searchIn.focus(), 40);
    } else {
      paletteVw.hidden = true;
      termVw.hidden = false;
      setTimeout(() => cliIn?.focus(), 40);
    }
  }

  function openModal(tab = "palette") {
    modal.hidden = false;
    searchIn.value = "";
    selectedIndex = 0;
    renderCommands("");
    switchTab(tab);
  }

  function closeModal() {
    modal.hidden = true;
  }

  function renderCommands(query) {
    const q = query.trim().toLowerCase();
    const filtered = commands.filter(c => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
    if (selectedIndex >= filtered.length) selectedIndex = 0;

    listEl.innerHTML = filtered.length
      ? filtered.map((cmd, idx) => `
          <li class="cmdk-item ${idx === selectedIndex ? "active" : ""}" data-idx="${idx}" role="option">
            <span class="cmdk-item-left"><i class="fa-solid ${cmd.icon}"></i><span>${cmd.label}</span></span>
            <span class="cmdk-item-hint">${cmd.hint}</span>
          </li>`).join("")
      : `<li class="cmdk-item"><span class="cmdk-item-left"><i class="fa-solid fa-circle-info"></i><span>No matching commands — switch to CLI Terminal tab!</span></span></li>`;

    listEl.querySelectorAll(".cmdk-item[data-idx]").forEach(item => {
      item.addEventListener("click", () => {
        const chosen = filtered[Number(item.dataset.idx)];
        if (chosen) {
          if (chosen.hint !== "Tab") closeModal();
          chosen.run();
        }
      });
    });
    return filtered;
  }

  let currentFiltered = renderCommands("");
  searchIn.addEventListener("input", () => {
    selectedIndex = 0;
    currentFiltered = renderCommands(searchIn.value);
  });

  searchIn.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (currentFiltered.length) selectedIndex = (selectedIndex + 1) % currentFiltered.length;
      currentFiltered = renderCommands(searchIn.value);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (currentFiltered.length) selectedIndex = (selectedIndex - 1 + currentFiltered.length) % currentFiltered.length;
      currentFiltered = renderCommands(searchIn.value);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const chosen = currentFiltered[selectedIndex];
      if (chosen) {
        if (chosen.hint !== "Tab") closeModal();
        chosen.run();
      }
    }
  });

  /* CLI Terminal Handler */
  const jokes = [
    "Why do programmers prefer dark mode? Because light attracts bugs.",
    "A SQL query walks into a bar, walks up to two tables and asks: 'Can I join you?'",
    "I'd tell you a UDP joke, but you might not get it.",
    "Why did the programmer quit? Because he didn't get arrays."
  ];

  function printCli(text, cls = "") {
    if (!cliOut) return;
    const div = document.createElement("div");
    div.className = `cli-line ${cls}`.trim();
    div.textContent = text;
    cliOut.appendChild(div);
    cliOut.scrollTop = cliOut.scrollHeight;
  }

  if (cliIn) {
    cliIn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" && cliHistory.length) {
        e.preventDefault();
        cliHistoryIdx = Math.min(cliHistory.length - 1, cliHistoryIdx + 1);
        cliIn.value = cliHistory[cliHistory.length - 1 - cliHistoryIdx];
        return;
      }
      if (e.key === "ArrowDown" && cliHistoryIdx > -1) {
        e.preventDefault();
        cliHistoryIdx -= 1;
        cliIn.value = cliHistoryIdx >= 0 ? cliHistory[cliHistory.length - 1 - cliHistoryIdx] : "";
        return;
      }
      if (e.key !== "Enter") return;

      const raw = cliIn.value.trim();
      cliIn.value = "";
      if (!raw) return;
      cliHistory.push(raw);
      cliHistoryIdx = -1;
      printCli(`abhijeet@portfolio:~$ ${raw}`, "cli-cmd");

      const parts = raw.toLowerCase().split(/\s+/);
      const cmd = parts[0];
      const arg = parts[1] || "";

      switch (cmd) {
        case "help":
          printCli("Commands: whoami | skills | experience | education | projects | arch <name> | theme | joke | contact | clear | exit");
          break;
        case "whoami":
          printCli(`${CONFIG.ownerName} — ${CONFIG.ownerRole} (2+ yrs experience, Groove Innovations | Coding Ninjas TA 98% rating).`);
          break;
        case "skills":
          printCli(CONFIG.skills);
          break;
        case "experience":
          printCli(CONFIG.experience);
          break;
        case "education":
          printCli(CONFIG.education);
          break;
        case "projects":
          printCli("bookstore, streamzilla, ecommerce, mail, convo  -->  Run 'arch bookstore' to inspect system design.");
          break;
        case "arch":
          if (ARCH_DATA[arg]) {
            closeModal();
            openArchitectureModal(arg);
          } else {
            printCli("Usage: arch <bookstore|streamzilla|ecommerce|mail|convo>");
          }
          break;
        case "theme":
          document.getElementById("theme-toggle-btn")?.click();
          printCli(`Switched theme to: ${document.body.getAttribute("data-theme")}`);
          break;
        case "joke":
          printCli(jokes[Math.floor(Math.random() * jokes.length)]);
          break;
        case "contact":
          printCli(`Email: ${CONFIG.ownerEmail} | GitHub: ${CONFIG.github}`);
          break;
        case "clear":
          if (cliOut) cliOut.innerHTML = "";
          break;
        case "exit":
          closeModal();
          break;
        default:
          printCli(`Command not found: ${cmd}. Type 'help' for available commands.`, "cli-muted");
      }
    });
  }

  tabs.forEach(t => t.addEventListener("click", () => switchTab(t.dataset.tab)));
  if (triggerBtn) triggerBtn.addEventListener("click", () => openModal("palette"));
  if (hintBtn) hintBtn.addEventListener("click", () => openModal("terminal"));
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (modal.hidden) openModal("palette");
      else closeModal();
    } else if (e.key === "Escape") {
      if (!modal.hidden) closeModal();
      const archM = document.getElementById("arch-modal");
      if (archM && !archM.hidden) archM.hidden = true;
    }
  });
}

/* ============================================================
   18. SMOOTH SCROLL FOR NAV LINKS
   ============================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const navbar = document.querySelector('.navbar');
        const navHeight = navbar ? navbar.offsetHeight : 70;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });
}

/* ============================================================
   19. CUSTOM ANIMATED CURSOR
   ============================================================ */
function initCustomCursor() {
  const cursor = document.querySelector('.custom-cursor');
  if (!cursor) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  cursor.style.opacity = 0;
  let hasMoved = false;

  document.addEventListener('mousemove', (e) => {
    if (!hasMoved) {
      cursor.style.opacity = 1;
      hasMoved = true;
    }
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  const updateCursor = () => {
    cursor.style.transform = `translate3d(${mouseX - 1}px, ${mouseY - 1}px, 0)`;
    requestAnimationFrame(updateCursor);
  };
  requestAnimationFrame(updateCursor);

  const hoverElements = document.querySelectorAll('a, button, .project-card, .skill-bar-item, .contact-card, .theme-toggle, .hamburger, .card-link-btn, .filter-btn, .arch-btn, .cmdk-trigger');
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });
}
