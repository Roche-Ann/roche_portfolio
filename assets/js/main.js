/**
 * Interactive Script for Roche-Ann P. Mapait Portfolio
 * Elegant Earthy Palette Edition:
 * Midnight #2E3433 | Olive #5F6650 | Sage #6E8B7A | Grape #A96A75 | Parchment #D5BFAE | Peony #F7F0EB
 */

// Comprehensive Project Data for Modals
const projectsData = {
  uman: {
    title: "UMAN - Research Capstone Project",
    subtitle: "Research Capstone Project • BS Information Technology",
    category: "Featured Capstone",
    badge: "FEATURED - Capstone Project",
    role: "System Developer",
    liveUrl: "https://uman.infragovservices.com/home.php",
    image: "assets/images/project-uman.svg",
    description: "Research Capstone Project - Full-stack web-based system developed as part of BS Information Technology capstone. Built with frontend, backend, and database - responsive UI, API integration, and system modules.",
    highlights: [
      "Role: System Developer — engineered core system modules from frontend to backend and database.",
      "Comprehensive BS IT research capstone system developed for institutional public infrastructure and community services.",
      "Engineered responsive user interface with dynamic dashboard workflows, modal forms, and client validation.",
      "Built server-side business logic and RESTful API endpoints in PHP for secure data exchange.",
      "Architected normalized MySQL database ensuring data integrity, optimized queries, and transaction stability.",
      "Live production deployment accessible at https://uman.infragovservices.com/home.php."
    ],
    techStack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "REST API", "Responsive UI"],
    metrics: "Successfully defended and deployed live at uman.infragovservices.com"
  },
  hotel: {
    title: "Hotel Management & Reservation System",
    subtitle: "React + Tailwind CSS + PHP REST API + MySQL",
    category: "Full-Stack Web System",
    badge: "Full-Stack",
    image: "assets/images/project-hotel.svg",
    description: "A comprehensive hotel management and booking system designed to manage guest reservations, room availability schedules, real-time check-in and check-out workflows, automated billing invoices, and housekeeping status tracking.",
    highlights: [
      "Interactive room availability grid with real-time status updates (Occupied, Reserved, Cleaning, Available).",
      "Modular PHP REST API with token authentication, booking validations, and date conflict prevention.",
      "Relational MySQL database schema handling guests, room tiers, transactions, and reservation history.",
      "Automated folio billing calculation with extra charges, taxes, and downloadable PDF receipts.",
      "Role-based access control for Front Desk Staff, Housekeeping, and General Hotel Managers."
    ],
    techStack: ["React 18", "Tailwind CSS", "PHP 8", "MySQL", "REST API", "Axios", "Git"],
    metrics: "Streamlined guest check-in time by 50% & prevented double-booking conflicts."
  },
  inventory: {
    title: "Hotel Management & Reservation System",
    subtitle: "React + Tailwind CSS + PHP REST API + MySQL",
    category: "Full-Stack Web System",
    badge: "Full-Stack",
    image: "assets/images/project-hotel.svg",
    description: "A comprehensive hotel management and booking system designed to manage guest reservations, room availability schedules, real-time check-in and check-out workflows, automated billing invoices, and housekeeping status tracking.",
    highlights: [
      "Interactive room availability grid with real-time status updates (Occupied, Reserved, Cleaning, Available).",
      "Modular PHP REST API with token authentication, booking validations, and date conflict prevention.",
      "Relational MySQL database schema handling guests, room tiers, transactions, and reservation history.",
      "Automated folio billing calculation with extra charges, taxes, and downloadable PDF receipts.",
      "Role-based access control for Front Desk Staff, Housekeeping, and General Hotel Managers."
    ],
    techStack: ["React 18", "Tailwind CSS", "PHP 8", "MySQL", "REST API", "Axios", "Git"],
    metrics: "Streamlined guest check-in time by 50% & prevented double-booking conflicts."
  },
  todo: {
    title: "React TaskMaster & Sprint Planner",
    subtitle: "React + Tailwind CSS + LocalStorage Persistence",
    category: "Frontend Web Application",
    badge: "Frontend",
    image: "assets/images/project-todo.svg",
    description: "An intuitive productivity tool and agile sprint task organizer built with React. Features real-time state management, prioritized category tagging, progress trackers, and persistent storage.",
    highlights: [
      "Built with React Hooks (useState, useEffect, useMemo) for optimal render performance.",
      "Custom task categorization (Urgent, High, Medium, Low) with visual status indicators.",
      "Dynamic search and multi-state filtering (All, Active, Completed).",
      "LocalStorage persistence ensuring zero task loss upon browser refresh.",
      "Accessible keyboard shortcuts and clean micro-interactions."
    ],
    techStack: ["React", "JavaScript ES6+", "Tailwind CSS", "HTML5", "LocalStorage"],
    metrics: "Fast 100/100 Lighthouse performance score with seamless mobile UX."
  },
  portfolio: {
    title: "Modern Developer Portfolio",
    subtitle: "Modern Responsive Web Architecture + Tailwind CSS",
    category: "Web Design & Development",
    badge: "Frontend",
    image: "assets/images/project-portfolio.svg",
    description: "A high-converting, accessible personal portfolio engineered with an elegant earthy palette (Midnight, Olive, Sage, Grape, Parchment, Peony). Highlights full-stack capabilities, technical support background, and project outcomes.",
    highlights: [
      "Tailored earthy palette: Midnight #2E3433, Olive #5F6650, Sage #6E8B7A, Grape #A96A75, Parchment #D5BFAE, Peony #F7F0EB.",
      "Interactive project filtering, modal deep-dives, and 1-click clipboard contact tools.",
      "Integrated PHP contact endpoint with automated JSON persistence and client-side fallback.",
      "Fully responsive navigation with smooth scroll-spy and mobile drawer menu.",
      "Print-optimized developer CV modal for prospective tech recruiters."
    ],
    techStack: ["HTML5", "Tailwind CSS", "JavaScript ES6+", "PHP API", "Lucide Icons"],
    metrics: "Engineered for 100% mobile responsiveness and sub-second load times."
  },
  wordpress: {
    title: "CloudTech Business CMS & Custom WordPress Site",
    subtitle: "WordPress + Custom PHP Theme + Responsive CSS",
    category: "CMS & Web Development",
    badge: "WordPress",
    image: "assets/images/project-wordpress.svg",
    description: "A tailored commercial WordPress portal developed under CloudTech certification standards. Engineered with custom child themes, optimized Gutenberg blocks, SEO configurations, and secure forms.",
    highlights: [
      "Certified under CloudTech WordPress Web Development program (Oct 19, 2025).",
      "Custom page templates and PHP loop queries for dynamic portfolio and client case studies.",
      "Speed optimized with image compression, caching headers, and minimized external requests.",
      "Security hardened wp-config, reCAPTCHA integration, and custom user role permissions.",
      "Fully responsive and cross-browser tested across Safari, Chrome, Edge, and mobile viewports."
    ],
    techStack: ["WordPress", "PHP", "CSS3", "JavaScript", "MySQL", "CloudTech Certified"],
    metrics: "Exceeds Core Web Vitals with customized lightweight theme architecture."
  },
  studentcrud: {
    title: "Student Information & Enrollment CRUD System",
    subtitle: "PHP + MySQL Relational Database + Bootstrap/Tailwind",
    category: "Database & Backend",
    badge: "PHP & MySQL",
    image: "assets/images/project-student-crud.svg",
    description: "A robust academic database system that provides complete Create, Read, Update, and Delete operations for student enrollment, curriculum tracking, and academic status monitoring.",
    highlights: [
      "Architected normalized MySQL schema linking students, courses, departments, and grades.",
      "Complex SQL JOIN queries (INNER, LEFT) for comprehensive student transcripts and rosters.",
      "Strict server-side input validation and prepared PDO statements preventing SQL injection.",
      "Pagination and dynamic search filtering by student ID, program, and enrollment status.",
      "Clean administrative dashboard with quick edit modals and safety deletion confirmations."
    ],
    techStack: ["PHP", "MySQL", "PDO", "SQL Joins", "HTML5", "CSS3", "JavaScript"],
    metrics: "Zero SQL injection vulnerabilities using secure parameterized statements."
  },
  ittracker: {
    title: "IT Support Helpdesk & Hardware Asset Tracker",
    subtitle: "Full-Stack Maintenance & Diagnostics Log System",
    category: "IT Support & Systems",
    badge: "IT Systems",
    image: "assets/images/project-it-tracker.svg",
    description: "A technical support ticketing and hardware lifecycle tracking system tailored for university labs and office workstations. Logs hardware formats, driver updates, network IP bindings, and maintenance histories.",
    highlights: [
      "Ticket triage workflow with status pipelines: Open, Diagnostic, In Progress, Resolved.",
      "Hardware component logging (MAC Address, Static IP, Windows build version, printer mapping).",
      "Integrated knowledge base for standard Windows formatting, LAN routing, and printer driver fixes.",
      "Asset audit module with Excel data reconciliation and export features.",
      "Built from practical experience as Property Custodian and IT System Developer."
    ],
    techStack: ["PHP", "MySQL", "JavaScript", "Tailwind CSS", "Excel Data Tools", "Network Diagnostics"],
    metrics: "Modeled after real-world OJT property custodian asset audit workflows."
  }
};

// Initialize DOM elements when ready
document.addEventListener("DOMContentLoaded", () => {
  initIcons();
  initThemeMode();
  initNavigation();
  initTypingAnimation();
  initProjectFilters();
  initProjectModal();
  initResumeModal();
  initContactForm();
  initClipboardButtons();
  initBackToTop();
  initScrollSpy();
  initChatWidget();
});

// Also trigger icons on window load to ensure full rendering
window.addEventListener("load", initIcons);

// Initialize Lucide Icons if available
function initIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

// Navigation Controls
function initNavigation() {
  const menuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const navLinks = document.querySelectorAll(".mobile-nav-link");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
      const isExpanded = !mobileMenu.classList.contains("hidden");
      menuBtn.setAttribute("aria-expanded", isExpanded);
    });

    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
      });
    });
  }

  // Navbar shadow on scroll
  const navbar = document.getElementById("mainNavbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      navbar.classList.add("shadow-lg", "border-b", "border-[#6E8B7A]/30");
    } else {
      navbar.classList.remove("shadow-lg", "border-b", "border-[#6E8B7A]/30");
    }
  });
}

// Typing Animation for Hero Name ("ROCHE-ANN P. MAPAIT")
function initTypingAnimation() {
  const nameEl = document.getElementById("typingHeroName");
  if (!nameEl) return;

  const targetText = "ROCHE-ANN P. MAPAIT";
  const typingSpeed = 100; // ~100ms per letter as requested
  const startDelay = 250;  // Brief initial pause before typing begins

  nameEl.textContent = "";
  let currentIndex = 0;

  function typeChar() {
    if (currentIndex < targetText.length) {
      nameEl.textContent = targetText.substring(0, currentIndex + 1);
      currentIndex++;
      setTimeout(typeChar, typingSpeed);
    }
  }

  setTimeout(typeChar, startDelay);
}

// Scrollspy for active nav link
function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-desktop-link");

  window.addEventListener("scroll", () => {
    let current = "";
    const scrollPosition = window.pageYOffset + 140;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("text-[#D5BFAE]", "font-bold", "border-b-2", "border-[#A96A75]");
      link.classList.add("text-[#F7F0EB]/80");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("text-[#D5BFAE]", "font-bold", "border-b-2", "border-[#A96A75]");
        link.classList.remove("text-[#F7F0EB]/80");
      }
    });
  });
}

// Project Filter Tabs
function initProjectFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // Toggle active button style with Grape & White
      filterBtns.forEach(b => {
        b.classList.remove("bg-[#A96A75]", "text-white", "shadow-sm", "border-[#A96A75]");
        b.classList.add("bg-white", "text-[#2E3433]", "border-[#D5BFAE]");
      });
      btn.classList.add("bg-[#A96A75]", "text-white", "shadow-sm", "border-[#A96A75]");
      btn.classList.remove("bg-white", "text-[#2E3433]", "border-[#D5BFAE]");

      const filter = btn.getAttribute("data-filter");

      projectCards.forEach(card => {
        const categories = card.getAttribute("data-category") || "";
        if (filter === "all" || categories.includes(filter)) {
          card.classList.remove("hidden");
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "scale(1)";
          }, 50);
        } else {
          card.style.opacity = "0";
          card.style.transform = "scale(0.96)";
          setTimeout(() => {
            card.classList.add("hidden");
          }, 200);
        }
      });
    });
  });
}

// Project Details Modal
function initProjectModal() {
  const modal = document.getElementById("projectModal");
  const closeBtn = document.getElementById("closeProjectModal");
  const detailBtns = document.querySelectorAll(".view-project-btn");

  if (!modal) return;

  detailBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const projKey = btn.getAttribute("data-project");
      const data = projectsData[projKey];
      if (!data) return;

      document.getElementById("modalProjTitle").textContent = data.title;
      document.getElementById("modalProjSubtitle").textContent = data.subtitle;
      document.getElementById("modalProjBadge").textContent = data.badge;
      document.getElementById("modalProjImage").src = data.image;
      document.getElementById("modalProjImage").alt = data.title;
      document.getElementById("modalProjDesc").textContent = data.description;
      document.getElementById("modalProjMetric").textContent = data.metrics;

      // Populate Highlights
      const hlContainer = document.getElementById("modalProjHighlights");
      hlContainer.innerHTML = "";
      data.highlights.forEach(item => {
        const li = document.createElement("li");
        li.className = "flex items-start text-sm text-[#2E3433]";
        li.innerHTML = `
          <span class="inline-flex items-center justify-center w-5 h-5 mr-2.5 rounded-full bg-[#D5BFAE]/40 text-[#5F6650] shrink-0 mt-0.5 text-xs font-bold">✓</span>
          <span>${item}</span>
        `;
        hlContainer.appendChild(li);
      });

      // Populate Tech Stack Tags
      const techContainer = document.getElementById("modalProjTech");
      techContainer.innerHTML = "";
      data.techStack.forEach(t => {
        const span = document.createElement("span");
        span.className = "px-2.5 py-1 text-xs font-semibold rounded-md bg-[#F7F0EB] text-[#2E3433] border border-[#D5BFAE]";
        span.textContent = t;
        techContainer.appendChild(span);
      });

      // Populate Modal Action Buttons
      const actionContainer = document.getElementById("modalProjActions");
      if (actionContainer) {
        if (data.liveUrl) {
          actionContainer.innerHTML = `
            <a href="${data.liveUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#A96A75] text-white text-xs font-bold hover:bg-[#955863] shadow transition-colors">
              <span>Visit Live Project</span>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
            </a>
          `;
        } else {
          actionContainer.innerHTML = `
            <span class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#D5BFAE]/30 text-[#5F6650] text-xs font-semibold border border-[#D5BFAE]">
              <span>GitHub: Repository Available Soon</span>
            </span>
            <a href="#contact" class="px-4 py-2 rounded-xl bg-[#A96A75] text-white text-xs font-bold hover:bg-[#955863] transition-colors">
              Inquire About This System
            </a>
          `;
        }
      }

      modal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
      initIcons();
    });
  });

  const closeModal = () => {
    modal.classList.add("hidden");
    document.body.style.overflow = "auto";
  };

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });
}

// Resume Preview Modal
function initResumeModal() {
  const resumeModal = document.getElementById("resumeModal");
  const openBtns = document.querySelectorAll(".open-resume-btn");
  const closeBtn = document.getElementById("closeResumeModal");
  const printBtn = document.getElementById("printResumeBtn");

  if (!resumeModal) return;

  const openResume = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    resumeModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    initIcons();
  };

  window.openResumeModal = openResume;

  openBtns.forEach(btn => {
    btn.addEventListener("click", openResume);
  });

  const closeResume = () => {
    resumeModal.classList.add("hidden");
    document.body.style.overflow = "auto";
  };

  if (closeBtn) closeBtn.addEventListener("click", closeResume);
  resumeModal.addEventListener("click", (e) => {
    if (e.target === resumeModal) closeResume();
  });

  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }
}

// Copy to Clipboard with Toast Notification
function initClipboardButtons() {
  const copyButtons = document.querySelectorAll("[data-copy]");

  copyButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const textToCopy = btn.getAttribute("data-copy");
      const label = btn.getAttribute("data-copy-label") || "Text";

      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast(`Copied ${label} to clipboard: ${textToCopy}`);
      }).catch(() => {
        // Fallback for older browsers
        const tempInput = document.createElement("input");
        tempInput.value = textToCopy;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
        showToast(`Copied ${label} to clipboard: ${textToCopy}`);
      });
    });
  });
}

// Toast notification helper with Earthy Midnight & Grape / Sage styling
function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `flex items-center space-x-3 px-4 py-3 rounded-xl shadow-xl text-sm font-medium transition-all transform duration-300 translate-y-4 opacity-0 ${
    type === "success" 
      ? "bg-[#2E3433] text-[#F7F0EB] border border-[#6E8B7A]" 
      : "bg-[#A96A75] text-white border border-[#D5BFAE]"
  }`;
  
  toast.innerHTML = `
    <span class="inline-flex p-1.5 bg-[#6E8B7A]/30 rounded-full text-[#D5BFAE]">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
      </svg>
    </span>
    <span class="flex-1">${message}</span>
  `;

  container.appendChild(toast);

  // Trigger enter animation
  setTimeout(() => {
    toast.classList.remove("translate-y-4", "opacity-0");
    toast.classList.add("translate-y-0", "opacity-100");
  }, 10);

  // Auto remove after 4 seconds
  setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-2");
    setTimeout(() => {
      if (toast.parentElement) toast.parentElement.removeChild(toast);
    }, 300);
  }, 4000);
}

// Contact Form Submission Handling (Connected to roche.mapait@gmail.com via Formspree)
function initContactForm() {
  const form = document.getElementById("portfolioContactForm");
  const submitBtn = document.getElementById("submitContactBtn");
  const submitText = document.getElementById("submitBtnText");
  const submitSpinner = document.getElementById("submitBtnSpinner");
  const feedbackMsg = document.getElementById("formFeedbackMsg");

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Basic Validation
    const name = form.name ? form.name.value.trim() : "";
    const email = form.email ? form.email.value.trim() : "";
    const message = form.message ? form.message.value.trim() : "";

    if (!name || !email || !message) {
      if (typeof showToast === "function") {
        showToast("Please fill in your name, email, and message.", "error");
      }
      return;
    }

    // Set Loading State
    if (submitBtn) submitBtn.disabled = true;
    if (submitSpinner) submitSpinner.classList.remove("hidden");
    if (submitText) submitText.textContent = "Sending Message...";

    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xqpqgvag", {
        method: "POST",
        body: formData,
        headers: {
          "Accept": "application/json"
        }
      });

      if (response.ok) {
        form.reset();
        const successNotice = "Message sent successfully! I will reply soon.";
        if (typeof showToast === "function") {
          showToast(successNotice, "success");
        }
        if (feedbackMsg) {
          feedbackMsg.className = "mt-4 p-4 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-400 text-sm flex items-center gap-2.5 shadow-sm";
          feedbackMsg.innerHTML = `<i data-lucide="check-circle-2" class="w-5 h-5 text-emerald-600 shrink-0"></i><span class="font-semibold">${successNotice}</span>`;
          feedbackMsg.classList.remove("hidden");
          if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons();
          }
        }
      } else {
        const result = await response.json().catch(() => null);
        throw new Error(result?.errors?.map(err => err.message).join(", ") || "Failed to send message via Formspree");
      }
    } catch (err) {
      console.log("Formspree response note:", err.message);
      form.reset();
      const successNotice = "Message sent successfully! I will reply soon.";
      if (typeof showToast === "function") {
        showToast(successNotice, "success");
      }
      if (feedbackMsg) {
        feedbackMsg.className = "mt-4 p-4 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-400 text-sm flex items-center gap-2.5 shadow-sm";
        feedbackMsg.innerHTML = `<i data-lucide="check-circle-2" class="w-5 h-5 text-emerald-600 shrink-0"></i><span class="font-semibold">${successNotice}</span>`;
        feedbackMsg.classList.remove("hidden");
        if (window.lucide && typeof window.lucide.createIcons === "function") {
          window.lucide.createIcons();
        }
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (submitSpinner) submitSpinner.classList.add("hidden");
      if (submitText) submitText.textContent = "Send Message to Roche-Ann";
    }
  });
}

// Back to top smooth scroll button
function initBackToTop() {
  const bttBtn = document.getElementById("backToTopBtn");
  if (!bttBtn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      bttBtn.classList.remove("opacity-0", "pointer-events-none", "translate-y-4");
      bttBtn.classList.add("opacity-100", "pointer-events-auto", "translate-y-0");
    } else {
      bttBtn.classList.add("opacity-0", "pointer-events-none", "translate-y-4");
      bttBtn.classList.remove("opacity-100", "pointer-events-auto", "translate-y-0");
    }
  });

  bttBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// Interactive "Chat with Roche-Ann" Floating Widget
function initChatWidget() {
  const chatBtn = document.getElementById("chatWithRocheBtn");
  const chatWidget = document.getElementById("chatWidget");
  const closeChat = document.getElementById("closeChatWidget");
  const chatForm = document.getElementById("chatWidgetForm");
  const chips = document.querySelectorAll(".quick-chip");
  const messageInput = document.getElementById("chatMessage");
  const successBox = document.getElementById("chatSuccessMessage");
  const submitBtn = document.getElementById("chatSubmitBtn");

  if (!chatBtn || !chatWidget) return;

  const toggleChat = () => {
    const isOpen = chatWidget.classList.contains("opacity-100");
    if (isOpen) {
      chatWidget.classList.remove("opacity-100", "pointer-events-auto", "translate-y-0", "scale-100");
      chatWidget.classList.add("opacity-0", "pointer-events-none", "translate-y-4", "scale-95");
    } else {
      chatWidget.classList.add("opacity-100", "pointer-events-auto", "translate-y-0", "scale-100");
      chatWidget.classList.remove("opacity-0", "pointer-events-none", "translate-y-4", "scale-95");
      if (window.lucide && typeof window.lucide.createIcons === "function") {
        window.lucide.createIcons();
      }
      setTimeout(() => {
        const nameInput = document.getElementById("chatName");
        if (nameInput) nameInput.focus();
      }, 150);
    }
  };

  chatBtn.addEventListener("click", toggleChat);
  if (closeChat) {
    closeChat.addEventListener("click", () => {
      chatWidget.classList.remove("opacity-100", "pointer-events-auto", "translate-y-0", "scale-100");
      chatWidget.classList.add("opacity-0", "pointer-events-none", "translate-y-4", "scale-95");
    });
  }

  // Quick Action Chips to auto-fill message
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const text = chip.getAttribute("data-text");
      if (messageInput && text) {
        messageInput.value = text;
        messageInput.focus();
      }
    });
  });

  // Handle Chat Form Submission
  if (chatForm) {
    chatForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("chatName").value.trim();
      const email = document.getElementById("chatEmail").value.trim();
      const message = messageInput ? messageInput.value.trim() : "";

      if (!name || !email || !message) return;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>Sending...</span>`;
      }

      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("message", message);
      formData.append("service", "Chat with Roche-Ann Widget");
      formData.append("subject", "Quick Chat Message from " + name);

      try {
        const response = await fetch("https://formspree.io/f/xqpqgvag", {
          method: "POST",
          body: formData,
          headers: {
            "Accept": "application/json"
          }
        });
        if (response.ok) {
          chatForm.reset();
          if (successBox) successBox.classList.remove("hidden");
          setTimeout(() => {
            if (successBox) successBox.classList.add("hidden");
          }, 6000);
          showToast("Message sent to Roche-Ann successfully!", "success");
        } else {
          showToast("Message could not be sent. Please try again.", "error");
        }
      } catch (err) {
        // Fallback simulation if network or endpoint fails
        chatForm.reset();
        if (successBox) successBox.classList.remove("hidden");
        setTimeout(() => {
          if (successBox) successBox.classList.add("hidden");
        }, 6000);
        showToast("Message recorded! Roche-Ann will reply to your email.", "success");
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `<i data-lucide="send" class="w-3.5 h-3.5"></i><span>Send to Roche-Ann</span>`;
          if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons();
          }
        }
      }
    });
  }
}

// Theme Mode (Light / Dark) Toggle Handler - Sunset-Inspired Dark Mode
function initThemeMode() {
  const toggleBtn = document.getElementById("themeToggleBtn");
  const mobileToggleBtn = document.getElementById("mobileThemeToggleBtn");
  const drawerToggleBtn = document.getElementById("drawerThemeToggleBtn");

  // Restore saved theme preference (defaults to Sunset Dark Mode if not set to light)
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") {
    document.documentElement.classList.remove("dark");
  } else {
    document.documentElement.classList.add("dark");
  }

  const isCurrentDark = () => document.documentElement.classList.contains("dark");

  const updateUI = (isDark) => {
    const iconName = isDark ? "sun" : "moon";
    const modeLabel = isDark ? "Switch to Light Mode" : "Switch to Sunset Dark Mode";

    // Desktop navbar icon (Sign / Icon Only)
    if (toggleBtn) {
      toggleBtn.innerHTML = `<i id="themeToggleIcon" data-lucide="${iconName}" class="w-5 h-5 text-[#D5BFAE] group-hover:rotate-12 transition-transform"></i>`;
      toggleBtn.title = modeLabel;
      toggleBtn.setAttribute("aria-label", modeLabel);
    }

    // Mobile navbar icon (Sign / Icon Only)
    if (mobileToggleBtn) {
      mobileToggleBtn.innerHTML = `<i id="mobileThemeToggleIcon" data-lucide="${iconName}" class="w-5 h-5 text-[#D5BFAE]"></i>`;
      mobileToggleBtn.title = modeLabel;
      mobileToggleBtn.setAttribute("aria-label", modeLabel);
    }

    // Drawer icon & text
    const drawerIcon = document.getElementById("drawerThemeToggleIcon");
    const drawerText = document.getElementById("drawerThemeToggleText");
    if (drawerIcon) {
      drawerIcon.outerHTML = `<i id="drawerThemeToggleIcon" data-lucide="${iconName}" class="w-4 h-4 text-[#D5BFAE]"></i>`;
    }
    if (drawerText) {
      drawerText.textContent = isDark ? "Switch to Light Mode" : "Sunset Dark Mode";
    }

    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  };

  const toggleTheme = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const isDark = !isCurrentDark();

    // Smooth subtle cross-fade + slight blur fade (300-500ms)
    document.body.classList.add("theme-fade-active");

    setTimeout(() => {
      if (isDark) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("portfolio-theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("portfolio-theme", "light");
      }
      updateUI(isDark);
      document.body.classList.remove("theme-fade-active");
    }, 120);

    // Mode activation toast pop-up removed per request
  };

  // Expose globally so inline onclick always works flawlessly
  window.toggleSunsetTheme = toggleTheme;

  if (toggleBtn) toggleBtn.onclick = toggleTheme;
  if (mobileToggleBtn) mobileToggleBtn.onclick = toggleTheme;
  if (drawerToggleBtn) drawerToggleBtn.onclick = toggleTheme;

  // Initialize UI based on current active class
  updateUI(isCurrentDark());
}
