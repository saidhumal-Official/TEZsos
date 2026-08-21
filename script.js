// ===== NAV ACTIVE STATE + SCROLLSPY =====
const navLinks = document.querySelectorAll('.site-nav a');

// Add click event to set active link
navLinks.forEach(link => {
  link.addEventListener('click', function () {
    navLinks.forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});

// ScrollSpy — highlight link based on current section
const sections = document.querySelectorAll('section');

function updateNavActiveState() {
  let scrollPos = window.scrollY + 150;

  let activeFound = false;
  const mainLogo = document.getElementById('main-logo');

  sections.forEach(section => {
    if (
      scrollPos >= section.offsetTop &&
      scrollPos < section.offsetTop + section.offsetHeight
    ) {
      const id = section.getAttribute('id');

      if (id) {
        navLinks.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${id}`
          );
        });
      }

      // Handle Logo update based on section background
      if (mainLogo) {
        const lightBgSections = [
          'about',
          'how-it-works',
          'why',
          'stories',
          'faq'
        ];

        if (id && lightBgSections.includes(id)) {
          mainLogo.src =
            "resources/logo/svg files/Combination logo black.svg";
        } else {
          mainLogo.src =
            "resources/logo/svg files/Combination logo white.svg";
        }
      }

      activeFound = true;
    }
  });

  // If no section matches (top of page), highlight Home
  if (window.scrollY < 50 || !activeFound) {
    navLinks.forEach(l => l.classList.remove('active'));

    document
      .querySelector('.site-nav a[href="#"]')
      ?.classList.add('active');

    if (mainLogo && window.scrollY < 50) {
      mainLogo.src =
        "resources/logo/svg files/Combination logo white.svg";
    }
  }
}

window.addEventListener('scroll', updateNavActiveState);

// Set initial active state
updateNavActiveState();

window.onbeforeunload = function () {
  window.scrollTo(0, 0);
};


// ===== MOBILE NAVIGATION =====
const menuBtn = document.getElementById("menu-btn");
const mobileNav = document.getElementById("mobileNav");
const closeNav = document.getElementById("closeNav");

// OPEN NAV
if (menuBtn && mobileNav) {
  menuBtn.addEventListener("click", () => {
    mobileNav.classList.add("open");
  });
}

// CLOSE NAV
if (closeNav && mobileNav) {
  closeNav.addEventListener("click", () => {
    mobileNav.classList.remove("open");
  });
}

// Close menu when clicking any link inside drawer
document.querySelectorAll(".mobile-links a").forEach(link => {
  link.addEventListener("click", () => {
    if (mobileNav) {
      mobileNav.classList.remove("open");
    }
  });
});

// Close when clicking outside nav
document.addEventListener("click", (e) => {
  if (
    mobileNav &&
    menuBtn &&
    mobileNav.classList.contains("open") &&
    !mobileNav.contains(e.target) &&
    e.target !== menuBtn
  ) {
    mobileNav.classList.remove("open");
  }
});


// ===== STORY SLIDER =====
document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("storySlider");
  const btnLeft = document.getElementById("slideLeft");
  const btnRight = document.getElementById("slideRight");

  if (!slider || !btnLeft || !btnRight) return;

  btnLeft.addEventListener("click", () => {
    slider.scrollLeft -= slider.clientWidth * 0.9;
  });

  btnRight.addEventListener("click", () => {
    slider.scrollLeft += slider.clientWidth * 0.9;
  });
});


// ===== HOW IT WORKS SLIDER =====
document.addEventListener("DOMContentLoaded", () => {
  const hiwSlider = document.getElementById("hiwSlider");
  const hiwBtnLeft = document.getElementById("hiwSlideLeft");
  const hiwBtnRight = document.getElementById("hiwSlideRight");

  if (!hiwSlider || !hiwBtnLeft || !hiwBtnRight) return;

  function hiwStep() {
    const card = hiwSlider.querySelector(".hiw-card");

    if (!card) {
      return hiwSlider.clientWidth * 0.6;
    }

    const gap = parseFloat(
      getComputedStyle(hiwSlider).columnGap ||
      getComputedStyle(hiwSlider).gap ||
      0
    );

    return card.getBoundingClientRect().width + gap;
  }

  hiwBtnLeft.addEventListener("click", () => {
    hiwSlider.scrollLeft -= hiwStep();
  });

  hiwBtnRight.addEventListener("click", () => {
    hiwSlider.scrollLeft += hiwStep();
  });
});


// ===== REGISTER POPUP SCROLL TRIGGER STATE =====
let registerAutoTriggerY =
  2 * (window.innerHeight || document.documentElement.clientHeight);

let registerAutoTriggerArmed = true;

function rearmRegisterAutoTrigger() {
  const pageHeight =
    window.innerHeight || document.documentElement.clientHeight;

  registerAutoTriggerY = window.scrollY + 3 * pageHeight;
  registerAutoTriggerArmed = true;
}


// ===== REGISTER MODAL LOGIC =====
document.addEventListener("DOMContentLoaded", () => {
  const registerModal = document.getElementById("registerModal");
  const closeRegister = document.getElementById("closeRegister");
  const registerOverlay = document.querySelector(".register-overlay");

  // Select all links that point to #quote
  const registerBtns = document.querySelectorAll('a[href="#quote"]');

  function openModal(e) {
    if (e) {
      e.preventDefault();
    }

    if (registerModal) {
      registerModal.classList.add("active");
    }
  }

  function closeModal() {
    if (registerModal) {
      registerModal.classList.remove("active");
    }

    rearmRegisterAutoTrigger();
  }

  // Open on button click
  registerBtns.forEach(btn => {
    if (
      btn.textContent
        .trim()
        .toLowerCase()
        .includes("register")
    ) {
      console.log(
        "Attaching click listener to register button",
        btn
      );

      btn.addEventListener("click", (e) => {
        console.log("Register button clicked");
        openModal(e);
      });
    }
  });

  // Close on X click
  if (closeRegister) {
    closeRegister.addEventListener("click", closeModal);
  }

  // Close on overlay click
  if (registerOverlay) {
    registerOverlay.addEventListener("click", closeModal);
  }

  // Auto-open based on scroll depth
  window.addEventListener("scroll", () => {
    if (!registerModal || !registerAutoTriggerArmed) {
      return;
    }

    if (registerModal.classList.contains("active")) {
      return;
    }

    if (window.scrollY >= registerAutoTriggerY) {
      registerAutoTriggerArmed = false;
      openModal();
    }
  });
});


// =====================================================
// REGISTER API CONFIGURATION
// =====================================================

// IMPORTANT:
// This is your real AWS API Gateway endpoint.
// Do NOT put Markdown []() syntax here.
const REGISTER_API_URL =
  "https://dcw1ekoc27.execute-api.ap-south-1.amazonaws.com/prod/register";


// =====================================================
// REGISTER API REQUEST
// =====================================================

async function submitRegistration(payload) {
  const response = await fetch(REGISTER_API_URL, {
    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify(payload)
  });

  let result;

  try {
    result = await response.json();
  } catch (error) {
    throw new Error(
      `Invalid response from server. Status: ${response.status}`
    );
  }

  if (!response.ok) {
    throw new Error(
      result.message ||
      `Request failed with status ${response.status}`
    );
  }

  return result;
}


// =====================================================
// REGISTER FORM SUBMISSION
// =====================================================

document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("registerForm");

  if (!registerForm) {
    console.error("Register form not found.");
    return;
  }

  registerForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const nameInput = document.getElementById("reg-name");
    const emailInput = document.getElementById("reg-email");
    const phoneInput = document.getElementById("reg-phone");

    if (!nameInput || !emailInput || !phoneInput) {
      console.error("Registration input fields not found.");
      showRegisterToast("Form configuration error.");
      return;
    }

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();

    // Frontend validation
    if (!name) {
      showRegisterToast("Please enter your name.");
      return;
    }

    if (!email) {
      showRegisterToast("Please enter your email.");
      return;
    }

    const payload = {
      name: name,
      email: email,
      phone: phone
    };

    console.log("Sending registration:", payload);
    console.log("API URL:", REGISTER_API_URL);

    try {
      const res = await submitRegistration(payload);

      console.log("API RESPONSE:", res);

      if (res.success) {
        showRegisterToast(
          "Registration submitted successfully!"
        );

        registerForm.reset();

        setTimeout(() => {
          const registerModal =
            document.getElementById("registerModal");

          if (registerModal) {
            registerModal.classList.remove("active");
          }

          rearmRegisterAutoTrigger();
        }, 1500);

      } else {
        showRegisterToast(
          res.message ||
          "Registration failed. Please try again."
        );
      }

    } catch (error) {
      console.error(
        "Error submitting registration:",
        error
      );

      showRegisterToast(
        "Something went wrong. Please try again."
      );
    }
  });
});


// =====================================================
// NEWSLETTER SUBSCRIPTION
// =====================================================

document.addEventListener("DOMContentLoaded", () => {
  const newsletterForm =
    document.getElementById("newsletterForm") ||
    document.querySelector(".newsletter-form");

  console.log(
    "Newsletter form found:",
    newsletterForm
  );

  if (!newsletterForm) {
    console.error(
      "CRITICAL: Newsletter form NOT found in DOM."
    );
    return;
  }

  newsletterForm.addEventListener(
    "submit",
    async function (e) {
      e.preventDefault();

      console.log(
        "Newsletter form submitted"
      );

      const emailInput =
        document.getElementById("newsletter-email") ||
        newsletterForm.querySelector(
          'input[type="email"]'
        );

      const email =
        emailInput ?
        emailInput.value.trim() :
        "";

      if (!email) {
        return;
      }

      try {
        const response = await fetch(
          "https://dcw1ekoc27.execute-api.ap-south-1.amazonaws.com/prod/subscribe",
          {
            method: "POST",

            headers: {
              "Content-Type": "application/json"
            },

            body: JSON.stringify({
              email: email
            })
          }
        );

        const res = await response.json();

        console.log(
          "Newsletter response:",
          res
        );

        if (res.success) {
          showToast(
            "Subscribed successfully!"
          );

          if (emailInput) {
            emailInput.value = "";
          }

        } else {
          showToast(
            "Subscription failed. Please try again."
          );
        }

      } catch (error) {
        console.error(
          "Error subscribing:",
          error
        );

        showToast(
          "An error occurred. Please try again later."
        );
      }
    }
  );
});


// =====================================================
// AMBULANCE SERVICES
// =====================================================

const ambulanceDropdown =
  document.getElementById("ambulanceDropdown");

const ambulanceTrigger =
  document.getElementById("ambulanceTrigger");


function positionAmbulanceDropdown() {
  if (
    !ambulanceDropdown ||
    !ambulanceTrigger
  ) {
    return;
  }

  if (window.innerWidth <= 880) {
    ambulanceDropdown.style.left = "";
    return;
  }

  const triggerRect =
    ambulanceTrigger.getBoundingClientRect();

  const panelWidth =
    ambulanceDropdown.offsetWidth;

  let left =
    triggerRect.left +
    (triggerRect.width / 2) -
    (panelWidth / 2);

  left = Math.max(
    12,
    Math.min(
      left,
      window.innerWidth -
      panelWidth -
      12
    )
  );

  ambulanceDropdown.style.left =
    `${left}px`;
}


function setAmbulanceView(view) {
  if (!ambulanceDropdown) {
    return;
  }

  ambulanceDropdown.classList.toggle(
    "detail",
    view !== "menu"
  );

  ambulanceDropdown
    .querySelectorAll(".ambulance-view")
    .forEach(panel => {
      panel.classList.toggle(
        "active",
        panel.dataset.ambViewPanel === view
      );
    });

  // Ground Ambulance always opens on Overview
  const groundPanel =
    ambulanceDropdown.querySelector(
      '[data-amb-view-panel="ground"]'
    );

  if (
    view === "ground" &&
    groundPanel
  ) {
    groundPanel
      .querySelectorAll(".ambulance-tab")
      .forEach(tab => {
        tab.classList.toggle(
          "active",
          tab.dataset.ambSubtab === "overview"
        );
      });

    groundPanel
      .querySelectorAll(".ambulance-subview")
      .forEach(sub => {
        sub.classList.toggle(
          "active",
          sub.dataset.ambSubpanel === "overview"
        );
      });
  }

  ambulanceDropdown.scrollTop = 0;

  positionAmbulanceDropdown();
}


function openAmbulancePanel(view) {
  if (!ambulanceDropdown) {
    return;
  }

  ambulanceDropdown.classList.add("open");

  if (ambulanceTrigger) {
    ambulanceTrigger.classList.add("open");
  }

  setAmbulanceView(view);
}


function closeAmbulancePanel() {
  if (!ambulanceDropdown) {
    return;
  }

  ambulanceDropdown.classList.remove("open");

  if (ambulanceTrigger) {
    ambulanceTrigger.classList.remove("open");
  }
}


document.addEventListener("DOMContentLoaded", () => {

  // Desktop trigger
  if (ambulanceTrigger) {
    ambulanceTrigger.addEventListener(
      "click",
      (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (
          ambulanceDropdown &&
          ambulanceDropdown.classList.contains("open")
        ) {
          closeAmbulancePanel();
        } else {
          openAmbulancePanel("menu");
        }
      }
    );
  }


  // Ground Ambulance sub-tabs
  document
    .querySelectorAll(".ambulance-tab")
    .forEach(tab => {

      tab.addEventListener(
        "click",
        () => {

          const panel =
            tab.closest(".ambulance-view");

          if (!panel) {
            return;
          }

          panel
            .querySelectorAll(".ambulance-tab")
            .forEach(t => {
              t.classList.toggle(
                "active",
                t === tab
              );
            });

          panel
            .querySelectorAll(".ambulance-subview")
            .forEach(sv => {
              sv.classList.toggle(
                "active",
                sv.dataset.ambSubpanel ===
                tab.dataset.ambSubtab
              );
            });
        }
      );
    });


  // UI-only Book Ambulance forms
  document
    .querySelectorAll(".ambulance-book-form")
    .forEach(form => {

      form.addEventListener(
        "submit",
        (e) => {

          e.preventDefault();

          if (!form.reportValidity()) {
            return;
          }

          const label =
            form.dataset.ambBook ||
            "Ambulance";

          showToast(
            `Request received! We'll call you shortly to confirm your ${label} booking.`
          );

          form.reset();
        }
      );
    });


  // Delegated ambulance handler
  document.addEventListener(
    "click",
    (e) => {

      const openTrigger =
        e.target.closest(
          "[data-amb-open]"
        );

      if (openTrigger) {
        e.preventDefault();

        if (mobileNav) {
          mobileNav.classList.remove("open");
        }

        openAmbulancePanel(
          openTrigger.dataset.ambOpen
        );

        return;
      }

      if (
        ambulanceDropdown &&
        ambulanceDropdown.classList.contains("open") &&
        !ambulanceDropdown.contains(e.target) &&
        e.target !== ambulanceTrigger
      ) {
        closeAmbulancePanel();
      }
    }
  );


  document.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Escape") {
        closeAmbulancePanel();
      }
    }
  );


  window.addEventListener(
    "resize",
    () => {

      if (
        ambulanceDropdown &&
        ambulanceDropdown.classList.contains("open")
      ) {
        positionAmbulanceDropdown();
      }
    }
  );
});


// =====================================================
// FAQ ACCORDION
// =====================================================

document.addEventListener("DOMContentLoaded", () => {

  const faqGrid =
    document.getElementById("faqGrid");

  if (!faqGrid) {
    return;
  }

  const faqCards =
    faqGrid.querySelectorAll(".faq-card");


  function closeAllFaqs() {

    faqCards.forEach(card => {

      card.classList.remove(
        "active"
      );

      const question =
        card.querySelector(
          ".faq-question"
        );

      if (question) {
        question.setAttribute(
          "aria-expanded",
          "false"
        );
      }
    });
  }


  // Only one FAQ answer open at a time
  faqCards.forEach(card => {

    const question =
      card.querySelector(
        ".faq-question"
      );

    if (!question) {
      return;
    }

    question.addEventListener(
      "click",
      () => {

        const wasActive =
          card.classList.contains(
            "active"
          );

        closeAllFaqs();

        if (!wasActive) {

          card.classList.add(
            "active"
          );

          question.setAttribute(
            "aria-expanded",
            "true"
          );
        }
      }
    );
  });


  // View More / View Less
  const viewMoreBtn =
    document.getElementById(
      "faqViewMoreBtn"
    );

  const viewMoreLabel =
    viewMoreBtn
      ? viewMoreBtn.querySelector(
          ".faq-view-more-label"
        )
      : null;


  if (viewMoreBtn) {

    viewMoreBtn.addEventListener(
      "click",
      () => {

        const expanded =
          faqGrid.classList.toggle(
            "expanded"
          );

        viewMoreBtn.classList.toggle(
          "is-open",
          expanded
        );

        if (viewMoreLabel) {
          viewMoreLabel.textContent =
            expanded
              ? "View Less"
              : "View More";
        }

        closeAllFaqs();

        if (!expanded) {
          document
            .getElementById("faq")
            ?.scrollIntoView({
              behavior: "smooth",
              block: "start"
            });
        }
      }
    );
  }
});


// =====================================================
// TOAST FUNCTIONS
// =====================================================

function showToast(message) {

  const toast =
    document.getElementById(
      "toast"
    );

  if (toast) {

    const msg =
      toast.querySelector(
        ".toast-message"
      );

    if (msg) {
      msg.textContent = message;
    }

    toast.classList.add(
      "show"
    );

    setTimeout(() => {
      toast.classList.remove(
        "show"
      );
    }, 3000);

  } else {

    alert(message);
  }
}


function showRegisterToast(message) {

  const toast =
    document.getElementById(
      "registerToast"
    );

  if (toast) {

    const msg =
      toast.querySelector(
        ".toast-message"
      );

    if (msg) {
      msg.textContent = message;
    }

    toast.classList.add(
      "show"
    );

    setTimeout(() => {
      toast.classList.remove(
        "show"
      );
    }, 3000);

  } else {

    alert(message);
  }
} 