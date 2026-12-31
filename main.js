
document.addEventListener("DOMContentLoaded", function () {

    // MOBILE MENU
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            const isOpen = mainNav.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", isOpen);
        });
    }

    // DROPDOWN MENU
    const dropdowns = document.querySelectorAll(".nav-dropdown");

    document.querySelectorAll(".dropdown-trigger").forEach(button => {
        button.addEventListener("click", function () {

            const parent = this.closest(".nav-dropdown");
            const wasOpen = parent.classList.contains("open");

            dropdowns.forEach(dropdown => {
                dropdown.classList.remove("open");
            });

            if (!wasOpen) {
                parent.classList.add("open");
            }
        });
    });

    // CLOSE MOBILE MENU
    document.querySelectorAll(".main-nav > a").forEach(link => {
        link.addEventListener("click", function () {
            if (mainNav) mainNav.classList.remove("active");
            if (menuToggle) {
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    });

    // MINIMUM EVENT DATE
    const eventDate = document.getElementById("eventDate");

    if (eventDate) {
        const today = new Date();

        const localToday = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        eventDate.min = localToday;
    }

    // WHATSAPP ENQUIRY FORM
    const eventForm = document.getElementById("eventForm");
    const submitBtn = document.getElementById("submitBtn");
    const formMessage = document.getElementById("formMessage");

    // CHANGE THIS TO YOUR BUSINESS WHATSAPP NUMBER
    const whatsappNumber = "918320295663";

    if (eventForm) {

        eventForm.addEventListener("submit", function (e) {

            e.preventDefault();

            if (!eventForm.reportValidity()) return;

            const formData = new FormData(eventForm);

            const customerName = formData.get("customerName");
            const phone = formData.get("phone");
            const eventType = formData.get("eventType");
            const guestCount = formData.get("guestCount");
            const eventDateValue = formData.get("eventDate");
            const eventCity = formData.get("eventCity");

            // CREATE WHATSAPP MESSAGE
            const message = `
*NEW EVENT ENQUIRY*
*Global Events & Wedding Planner*

Hello, I want to enquire about an event.

*Customer Details*

Name: ${customerName}
Phone: ${phone}

*Event Details*

Event Type: ${eventType}
Expected Guest Count: ${guestCount}
Event Date: ${eventDateValue}
Event City: ${eventCity}

Please contact me regarding this enquiry.

Thank you!
            `;

            const whatsappURL =
                "https://wa.me/" +
                whatsappNumber +
                "?text=" +
                encodeURIComponent(message);

            // OPEN WHATSAPP
            window.open(whatsappURL, "_blank");

            if (formMessage) {
                formMessage.textContent =
                    "WhatsApp opened! Please send your enquiry to complete the booking.";

                formMessage.className = "form-message success";
            }

        });
    }

});

// CLOSE DROPDOWN ON OUTSIDE CLICK
document.addEventListener("click", function (e) {

    if (!e.target.closest(".nav-dropdown")) {
        document.querySelectorAll(".nav-dropdown.open")
            .forEach(item => item.classList.remove("open"));
    }

});

/* ======================================
   SIGNATURE SERVICES AUTO CAROUSEL
====================================== */

document.addEventListener("DOMContentLoaded", function () {

    const carousel = document.querySelector(".ge-carousel");
    const track = document.querySelector(".ge-carousel-track");

    if (!carousel || !track) return;

    const prevBtn = document.querySelector(".ge-prev");
    const nextBtn = document.querySelector(".ge-next");
    const progress = document.querySelector(".ge-progress-fill");

    const originalCards = Array.from(
        track.querySelectorAll(".ge-service-card")
    );

    if (!originalCards.length) return;

    // Duplicate cards for seamless continuous sliding
    originalCards.forEach(card => {
        const clone = card.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        track.appendChild(clone);
    });

    let currentIndex = 0;
    let autoSlide;
    let isAnimating = false;

    function getVisibleCards() {
        if (window.innerWidth <= 600) return 1;
        if (window.innerWidth <= 1024) return 2;
        return 4;
    }

    function getStep() {
        const card = track.querySelector(".ge-service-card");

        const gap = parseFloat(
            getComputedStyle(track).gap
        ) || 0;

        return card.getBoundingClientRect().width + gap;
    }

    function updateSlider(animate = true) {

        track.style.transition = animate
            ? "transform .7s cubic-bezier(.22,.61,.36,1)"
            : "none";

        track.style.transform =
            `translateX(-${currentIndex * getStep()}px)`;

        const progressPercent =
            ((currentIndex % originalCards.length) + 1) /
            originalCards.length * 100;

        progress.style.width = progressPercent + "%";

    }

    function nextSlide() {

        if (isAnimating) return;

        isAnimating = true;
        currentIndex++;

        updateSlider(true);

        if (currentIndex === originalCards.length) {

            setTimeout(() => {

                currentIndex = 0;
                updateSlider(false);
                isAnimating = false;

            }, 750);

        } else {

            setTimeout(() => {
                isAnimating = false;
            }, 750);

        }

    }

    function previousSlide() {

        if (isAnimating) return;

        if (currentIndex === 0) {

            currentIndex = originalCards.length;
            updateSlider(false);

        }

        setTimeout(() => {

            currentIndex--;
            isAnimating = true;

            updateSlider(true);

            setTimeout(() => {
                isAnimating = false;
            }, 750);

        }, 20);

    }

    function startAutoSlide() {

        stopAutoSlide();

        autoSlide = setInterval(() => {
            nextSlide();
        }, 3500);

    }

    function stopAutoSlide() {
        clearInterval(autoSlide);
    }

    nextBtn.addEventListener("click", () => {
        nextSlide();
        startAutoSlide();
    });

    prevBtn.addEventListener("click", () => {
        previousSlide();
        startAutoSlide();
    });

    // Pause when mouse enters
    carousel.addEventListener("mouseenter", stopAutoSlide);

    // Resume when mouse leaves
    carousel.addEventListener("mouseleave", startAutoSlide);

    // Pause when tab is inactive
    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {
            stopAutoSlide();
        } else {
            startAutoSlide();
        }

    });

    // Recalculate after screen resize
    window.addEventListener("resize", () => {
        updateSlider(false);
    });

    updateSlider(false);
    startAutoSlide();

});
function getVisibleCards() {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 900) return 2;
    return 4;
}
document.addEventListener("DOMContentLoaded", function () {

  const slider = document.querySelector(".ge-circle-slider");
  const track = document.querySelector(".ge-circle-track");
  const prev = document.querySelector(".ge-circle-prev");
  const next = document.querySelector(".ge-circle-next");

  if (!slider || !track || !prev || !next) return;

  const originalCards = Array.from(
    track.querySelectorAll(".ge-circle-card")
  );

  if (originalCards.length < 2) return;

  let currentIndex = 0;
  let visible = 5;
  let autoSlide;
  let resizeTimer;
  let isMoving = false;

  function getVisibleCards() {
    if (window.innerWidth <= 600) return 2;
    if (window.innerWidth <= 1000) return 3;
    return 5;
  }

  function updatePosition(animate = true) {
    const cards = track.querySelectorAll(".ge-circle-card");
    const card = cards[currentIndex];

    if (!card) return;

    track.style.transition = animate
      ? "transform .65s cubic-bezier(.22,.61,.36,1)"
      : "none";

    track.style.transform = `translateX(-${card.offsetLeft}px)`;
  }

  function buildSlider() {
    visible = Math.min(getVisibleCards(), originalCards.length);

    track.innerHTML = "";

    // Previous cards for seamless looping
    originalCards.slice(-visible).forEach(card => {
      track.appendChild(card.cloneNode(true));
    });

    // Original cards
    originalCards.forEach(card => {
      track.appendChild(card.cloneNode(true));
    });

    // Next cards for seamless looping
    originalCards.slice(0, visible).forEach(card => {
      track.appendChild(card.cloneNode(true));
    });

    currentIndex = visible;
    updatePosition(false);
  }

  function nextSlide() {
    if (isMoving) return;
    isMoving = true;
    currentIndex++;
    updatePosition(true);
  }

  function prevSlide() {
    if (isMoving) return;
    isMoving = true;
    currentIndex--;
    updatePosition(true);
  }

  track.addEventListener("transitionend", function () {
    const total = originalCards.length;

    if (currentIndex >= visible + total) {
      currentIndex = visible;
      updatePosition(false);
    }

    if (currentIndex < visible) {
      currentIndex = visible + total - 1;
      updatePosition(false);
    }

    isMoving = false;
  });

  function stopAutoSlide() {
    clearInterval(autoSlide);
  }

  function startAutoSlide() {
    stopAutoSlide();
    autoSlide = setInterval(nextSlide, 3200);
  }

  next.addEventListener("click", function () {
    nextSlide();
    startAutoSlide();
  });

  prev.addEventListener("click", function () {
    prevSlide();
    startAutoSlide();
  });

  slider.addEventListener("mouseenter", stopAutoSlide);
  slider.addEventListener("mouseleave", startAutoSlide);

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stopAutoSlide();
    } else {
      startAutoSlide();
    }
  });

  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(function () {
      buildSlider();
      startAutoSlide();
    }, 200);
  });

  buildSlider();
  startAutoSlide();

});
document.addEventListener("DOMContentLoaded", function () {
  const slider = document.querySelector(".ge-floral-slider");
  const track = document.querySelector(".ge-floral-track");
  const prev = document.querySelector(".ge-floral-prev");
  const next = document.querySelector(".ge-floral-next");

  if (!slider || !track || !prev || !next) return;

  const originalCards = Array.from(track.children);
  const total = originalCards.length;

  let current = 0;
  let visible = 4;
  let timer;
  let resizeTimer;
  let moving = false;

  function getVisible() {
    if (window.innerWidth <= 600) return 2;
    if (window.innerWidth <= 1000) return 2;
    return 4;
  }

  function buildSlider() {
    visible = Math.min(getVisible(), total);
    track.innerHTML = "";

    originalCards.slice(-visible).forEach(card => {
      track.appendChild(card.cloneNode(true));
    });

    originalCards.forEach(card => {
      track.appendChild(card.cloneNode(true));
    });

    originalCards.slice(0, visible).forEach(card => {
      track.appendChild(card.cloneNode(true));
    });

    current = visible;
    updatePosition(false);
  }

  function updatePosition(animate = true) {
    const cards = track.querySelectorAll(".ge-floral-card");
    if (!cards[current]) return;

    track.style.transition = animate
      ? "transform .65s cubic-bezier(.22,.61,.36,1)"
      : "none";

    track.style.transform =
      `translateX(-${cards[current].offsetLeft}px)`;
  }

  function nextSlide() {
    if (moving) return;
    moving = true;
    current++;
    updatePosition();
  }

  function prevSlide() {
    if (moving) return;
    moving = true;
    current--;
    updatePosition();
  }

  track.addEventListener("transitionend", function () {
    if (current >= visible + total) {
      current = visible;
      updatePosition(false);
    }

    if (current < visible) {
      current = visible + total - 1;
      updatePosition(false);
    }

    moving = false;
  });

  function stopAuto() {
    clearInterval(timer);
  }

  function startAuto() {
    stopAuto();
    timer = setInterval(nextSlide, 3500);
  }

  next.addEventListener("click", function () {
    nextSlide();
    startAuto();
  });

  prev.addEventListener("click", function () {
    prevSlide();
    startAuto();
  });

  slider.addEventListener("mouseenter", stopAuto);
  slider.addEventListener("mouseleave", startAuto);

  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      buildSlider();
      startAuto();
    }, 200);
  });

  buildSlider();
  startAuto();
});
document.addEventListener("DOMContentLoaded", function () {

  const slider = document.querySelector(".ge-venues-slider");
  const track = document.querySelector(".ge-venues-track");
  const prev = document.querySelector(".ge-venue-prev");
  const next = document.querySelector(".ge-venue-next");

  if (!slider || !track || !prev || !next) return;

  const originalCards = Array.from(track.children);
  const total = originalCards.length;

  let current = 0;
  let visible = 3;
  let timer;
  let resizeTimer;
  let moving = false;

  function getVisible() {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 1000) return 2;
    return 3;
  }

  function updatePosition(animate = true) {
    const cards = track.querySelectorAll(".ge-venue-card");
    const card = cards[current];

    if (!card) return;

    track.style.transition = animate
      ? "transform .65s cubic-bezier(.22,.61,.36,1)"
      : "none";

    track.style.transform = `translateX(-${card.offsetLeft}px)`;
  }

  function buildSlider() {
    visible = Math.min(getVisible(), total);
    track.innerHTML = "";

    originalCards.slice(-visible).forEach(card => {
      track.appendChild(card.cloneNode(true));
    });

    originalCards.forEach(card => {
      track.appendChild(card.cloneNode(true));
    });

    originalCards.slice(0, visible).forEach(card => {
      track.appendChild(card.cloneNode(true));
    });

    current = visible;
    updatePosition(false);
  }

  function nextSlide() {
    if (moving) return;
    moving = true;
    current++;
    updatePosition();
  }

  function prevSlide() {
    if (moving) return;
    moving = true;
    current--;
    updatePosition();
  }

  track.addEventListener("transitionend", function () {
    if (current >= visible + total) {
      current = visible;
      updatePosition(false);
    }

    if (current < visible) {
      current = visible + total - 1;
      updatePosition(false);
    }

    moving = false;
  });

  function stopAuto() {
    clearInterval(timer);
  }

  function startAuto() {
    stopAuto();
    timer = setInterval(nextSlide, 3500);
  }

  next.addEventListener("click", function () {
    nextSlide();
    startAuto();
  });

  prev.addEventListener("click", function () {
    prevSlide();
    startAuto();
  });

  slider.addEventListener("mouseenter", stopAuto);
  slider.addEventListener("mouseleave", startAuto);

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stopAuto();
    else startAuto();
  });

  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      buildSlider();
      startAuto();
    }, 200);
  });

  buildSlider();
  startAuto();

});
document.addEventListener("DOMContentLoaded", function () {
  const slider = document.querySelector(".ge-testimonial-slider");
  const track = document.querySelector(".ge-testimonial-track");
  const prev = document.querySelector(".ge-test-prev");
  const next = document.querySelector(".ge-test-next");
  const dotsBox = document.querySelector(".ge-testimonial-dots");

  if (!slider || !track || !prev || !next || !dotsBox) return;

  const originals = Array.from(track.children);
  const total = originals.length;

  let visible = 2;
  let current = 0;
  let timer;
  let moving = false;
  let resizeTimer;

  function getVisible() {
    return window.innerWidth <= 650 ? 1 : 2;
  }

  function position(animate = true) {
    const cards = track.querySelectorAll(".ge-testimonial-card");
    const card = cards[current];
    if (!card) return;

    track.style.transition = animate ? "transform .65s ease" : "none";
    track.style.transform = `translateX(-${card.offsetLeft}px)`;
  }

  function build() {
    visible = Math.min(getVisible(), total);
    track.innerHTML = "";
    dotsBox.innerHTML = "";

    originals.slice(-visible).forEach(card =>
      track.appendChild(card.cloneNode(true))
    );

    originals.forEach(card =>
      track.appendChild(card.cloneNode(true))
    );

    originals.slice(0, visible).forEach(card =>
      track.appendChild(card.cloneNode(true))
    );

    const pages = Math.ceil(total / visible);

    for (let i = 0; i < pages; i++) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Go to testimonial group ${i + 1}`);
      dot.addEventListener("click", () => {
        current = visible + i * visible;
        position();
        updateDots();
        startAuto();
      });
      dotsBox.appendChild(dot);
    }

    current = visible;
    position(false);
    updateDots();
  }

  function updateDots() {
    const dots = dotsBox.querySelectorAll("button");
    const active = Math.min(
      Math.floor((current - visible) / visible),
      dots.length - 1
    );

    dots.forEach((dot, i) => dot.classList.toggle("active", i === active));
  }

  function move(direction) {
    if (moving) return;
    moving = true;
    current += direction;
    position();
  }

  track.addEventListener("transitionend", function () {
    if (current >= visible + total) {
      current = visible;
      position(false);
    } else if (current < visible) {
      current = visible + total - visible;
      position(false);
    }

    moving = false;
    updateDots();
  });

  function stopAuto() {
    clearInterval(timer);
  }

  function startAuto() {
    stopAuto();
    timer = setInterval(() => move(1), 4500);
  }

  next.addEventListener("click", () => {
    move(1);
    startAuto();
  });

  prev.addEventListener("click", () => {
    move(-1);
    startAuto();
  });

  slider.addEventListener("mouseenter", stopAuto);
  slider.addEventListener("mouseleave", startAuto);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAuto();
    else startAuto();
  });

  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      build();
      startAuto();
    }, 200);
  });

  build();
  startAuto();
});
document.addEventListener("DOMContentLoaded", function () {
  const track = document.querySelector(".ge-insta-track");

  if (!track || track.dataset.cloned === "true") return;

  const originalCards = Array.from(track.children);

  originalCards.forEach(card => {
    const clone = card.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone);
  });

  track.dataset.cloned = "true";
});

/* CONTACT FORM - WHATSAPP */

document.addEventListener("DOMContentLoaded", function () {

  const contactForm = document.getElementById("geContactForm");

  if (!contactForm) return;

  const eventDate = document.getElementById("geDate");

  if (eventDate) {
    const today = new Date();
    const localToday = new Date(
      today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    eventDate.min = localToday;
  }

  contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    if (!contactForm.reportValidity()) return;

    const name = document.getElementById("geName").value.trim();
    const phone = document.getElementById("gePhone").value.trim();
    const email = document.getElementById("geEmail").value.trim();
    const event = document.getElementById("geEvent").value;
    const date = document.getElementById("geDate").value;
    const guests = document.getElementById("geGuests").value;
    const message = document.getElementById("geMessage").value.trim();

    const whatsappNumber = "918320295663";

    const whatsappMessage =
`Hello Global Events & Wedding Planner,

I would like to enquire about your event planning services.

Name: ${name}
Phone: ${phone}
Email: ${email || "Not provided"}
Event Type: ${event}
Event Date: ${date || "Not decided"}
Expected Guests: ${guests || "Not specified"}

Event Details:
${message || "No additional details provided."}

Please contact me to discuss further.

Thank you.`;

    const whatsappURL =
      "https://wa.me/" + whatsappNumber +
      "?text=" + encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank", "noopener");

  });

});
