/* ==========================================================================
   AG Jewellers — Interactive Scripts
   ========================================================================== */

(function () {
  "use strict";

  const PRODUCTS = [
    {
      id: "ag-bridal-01",
      title: "Maharani Filigree Bridal Set",
      category: "bridal",
      categoryLabel: "Bridal Set",
      purity: "22K (HUID)",
      weight: "64.5 g",
      tag: "Bridal Signature",
      image: "assets/images/hero-1.jpg",
      description:
        "Handcrafted Bengali bridal choker and layered Rani Haar with matching jhumkas in rich antique-finish 22K gold."
    },
    {
      id: "ag-neck-01",
      title: "Rajwada Peacock Rani Haar",
      category: "necklaces",
      categoryLabel: "Necklace",
      purity: "22K (HUID)",
      weight: "42.0 g",
      tag: "Bestseller",
      image: "assets/images/col-necklace.jpg",
      description:
        "Regal long gold haar featuring an intricately carved peacock motif pendant and hand-strung gold ghungroo beads."
    },
    {
      id: "ag-bang-01",
      title: "Sona-Chur & Kangan Pair",
      category: "bangles",
      categoryLabel: "Bangles",
      purity: "22K (HUID)",
      weight: "36.2 g",
      tag: "Traditional",
      image: "assets/images/hero-2.jpg",
      description:
        "Classic Bengali filigree chur and embossed kangan bangles crafted for wedding trousseaus and festive gifting."
    },
    {
      id: "ag-ear-01",
      title: "Noor Filigree Jhumka",
      category: "earrings",
      categoryLabel: "Earrings",
      purity: "22K (HUID)",
      weight: "14.8 g",
      tag: "Handcrafted",
      image: "assets/images/col-earrings.jpg",
      description:
        "Dome-shaped 22K gold jhumkas adorned with fine wire filigree and delicate gold drops for graceful movement."
    },
    {
      id: "ag-ear-02",
      title: "Chandni Crescent Chandbali",
      category: "earrings",
      categoryLabel: "Earrings",
      purity: "22K (HUID)",
      weight: "16.5 g",
      tag: "Festive Favourite",
      image: "assets/images/ear-chandbali.jpg",
      description:
        "Regal crescent-shaped 22K gold Chandbali earrings with intricate filigree lattice and shimmering gold bead drops."
    },
    {
      id: "ag-ear-03",
      title: "Pushpa Kanphool Gold Studs",
      category: "earrings",
      categoryLabel: "Earrings",
      purity: "22K (HUID)",
      weight: "6.2 g",
      tag: "Daily Wear",
      image: "assets/images/ear-studs.jpg",
      description:
        "Lightweight floral 22K gold kanphool stud earrings with delicate petal filigree, ideal for everyday elegance."
    },
    {
      id: "ag-ring-01",
      title: "Shubh Mangalsutra & Ring Duo",
      category: "rings",
      categoryLabel: "Hand Rings & Mangalsutra",
      purity: "22K (HUID)",
      weight: "18.4 g",
      tag: "Daily & Ceremonial",
      image: "assets/images/col-rings.jpg",
      description:
        "A timeless floral-pendant gold mangalsutra paired with lightweight 22K handcrafted gold hand rings."
    },
    {
      id: "ag-ring-02",
      title: "Padma Lotus Bridal Hand Ring",
      category: "rings",
      categoryLabel: "Hand Rings",
      purity: "22K (HUID)",
      weight: "8.6 g",
      tag: "Bridal Statement",
      image: "assets/images/ring-cocktail.jpg",
      description:
        "Royal 22K gold bridal statement hand ring sculpted with a traditional lotus and filigree motif."
    },
    {
      id: "ag-ring-03",
      title: "Sankha Engraved Gold Bands",
      category: "rings",
      categoryLabel: "Hand Rings",
      purity: "22K (HUID)",
      weight: "11.2 g",
      tag: "Couple & Gifting",
      image: "assets/images/ring-band.jpg",
      description:
        "Classic 22K gold engraved wedding band hand rings and solitaire-style ring for men and women."
    },
    {
      id: "ag-neck-02",
      title: "Kanak Temple Heritage Choker",
      category: "bridal",
      categoryLabel: "Bridal & Temple",
      purity: "22K (HUID)",
      weight: "48.0 g",
      tag: "Artisan Piece",
      image: "assets/images/hero-3.jpg",
      description:
        "Temple-inspired 22K gold choker and maang tikka ensemble crafted by master karigars for grand celebrations."
    }
  ];

  // State
  let currentSlide = 0;
  let sliderTimer = null;
  let activeFilter = "all";
  let shortlist = [];

  try {
    const saved = localStorage.getItem("ag_jewellers_shortlist");
    if (saved) shortlist = JSON.parse(saved);
  } catch {
    shortlist = [];
  }

  // DOM Elements
  const siteHeader = document.getElementById("site-header");
  const heroSlider = document.getElementById("heroSlider");
  const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
  const heroDots = Array.from(document.querySelectorAll(".slider-dot"));
  const heroPrev = document.getElementById("heroPrev");
  const heroNext = document.getElementById("heroNext");

  const productsGrid = document.getElementById("productsGrid");
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const categoryCards = Array.from(document.querySelectorAll(".category-card"));

  const openMenuBtn = document.getElementById("openMenuBtn");
  const closeMenuBtn = document.getElementById("closeMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const mobileNavLinks = Array.from(document.querySelectorAll(".mobile-nav-link"));

  const openShortlistBtn = document.getElementById("openShortlistBtn");
  const closeShortlistBtn = document.getElementById("closeShortlistBtn");
  const shortlistDrawer = document.getElementById("shortlistDrawer");
  const shortlistBackdrop = document.getElementById("shortlistBackdrop");
  const shortlistCount = document.getElementById("shortlistCount");
  const shortlistItems = document.getElementById("shortlistItems");
  const shortlistWhatsappBtn = document.getElementById("shortlistWhatsappBtn");

  const productModalBackdrop = document.getElementById("productModalBackdrop");
  const closeProductModal = document.getElementById("closeProductModal");
  const modalBody = document.getElementById("modalBody");

  const estPurity = document.getElementById("estPurity");
  const estWeight = document.getElementById("estWeight");
  const estMaking = document.getElementById("estMaking");
  const estGoldVal = document.getElementById("estGoldVal");
  const estExtraVal = document.getElementById("estExtraVal");
  const estTotalVal = document.getElementById("estTotalVal");

  const inquiryForm = document.getElementById("inquiryForm");
  const formFeedback = document.getElementById("formFeedback");
  const toastEl = document.getElementById("toast");

  // Helpers
  function formatINR(num) {
    return "₹" + Math.round(num).toLocaleString("en-IN");
  }

  let toastTimeout = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2600);
  }

  // Sticky Header Scroll State
  window.addEventListener("scroll", () => {
    if (!siteHeader) return;
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 18);
  });

  // ========================================================================
  // 1. HERO 3-IMAGE SLIDER (No text overlay, touch-swipe + autoplay)
  // ========================================================================
  function goToSlide(index) {
    if (!heroSlides.length) return;
    currentSlide = (index + heroSlides.length) % heroSlides.length;

    heroSlides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === currentSlide);
    });
    heroDots.forEach((dot, i) => {
      const active = i === currentSlide;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function startAutoplay() {
    stopAutoplay();
    sliderTimer = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 4500);
  }

  function stopAutoplay() {
    if (sliderTimer) clearInterval(sliderTimer);
  }

  if (heroPrev) {
    heroPrev.addEventListener("click", () => {
      goToSlide(currentSlide - 1);
      startAutoplay();
    });
  }

  if (heroNext) {
    heroNext.addEventListener("click", () => {
      goToSlide(currentSlide + 1);
      startAutoplay();
    });
  }

  heroDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.dataset.slideTo || 0);
      goToSlide(idx);
      startAutoplay();
    });
  });

  // Touch swipe support for mobile
  if (heroSlider) {
    let touchStartX = 0;
    heroSlider.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    heroSlider.addEventListener("touchend", (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 40) {
        goToSlide(diff < 0 ? currentSlide + 1 : currentSlide - 1);
        startAutoplay();
      }
    }, { passive: true });

    heroSlider.addEventListener("mouseenter", stopAutoplay);
    heroSlider.addEventListener("mouseleave", startAutoplay);
  }

  startAutoplay();

  // ========================================================================
  // 2. MOBILE NAVIGATION DRAWER
  // ========================================================================
  function setMobileMenu(open) {
    if (!mobileDrawer || !drawerBackdrop || !openMenuBtn) return;
    mobileDrawer.classList.toggle("is-open", open);
    drawerBackdrop.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    openMenuBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (openMenuBtn) openMenuBtn.addEventListener("click", () => setMobileMenu(true));
  if (closeMenuBtn) closeMenuBtn.addEventListener("click", () => setMobileMenu(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => setMobileMenu(false));
  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => setMobileMenu(false));
  });

  // ========================================================================
  // 3. PRODUCTS RENDER, FILTER & QUICK VIEW MODAL
  // ========================================================================
  function renderProducts() {
    if (!productsGrid) return;
    const filtered = activeFilter === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeFilter);

    productsGrid.innerHTML = filtered
      .map((item) => {
        const isSaved = shortlist.includes(item.id);
        return `
          <article class="product-card">
            <div class="product-media">
              <img src="${item.image}" alt="${item.title}" loading="lazy" />
              <span class="product-tag">${item.tag}</span>
              <button type="button" class="wishlist-toggle ${isSaved ? "is-saved" : ""}" data-wishlist-id="${item.id}" aria-label="${isSaved ? "Remove from shortlist" : "Add to shortlist"}">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
            </div>
            <div class="product-body">
              <span class="product-meta">${item.categoryLabel} &bull; ${item.purity}</span>
              <h3>${item.title}</h3>
              <p class="product-desc">${item.description}</p>
              <div class="product-footer">
                <span class="product-weight">Approx. ${item.weight}</span>
                <button type="button" class="btn btn-outline-maroon" data-quick-view="${item.id}">View Details</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function setFilter(filter) {
    activeFilter = filter;
    filterBtns.forEach((btn) => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    renderProducts();
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => setFilter(btn.dataset.filter || "all"));
  });

  categoryCards.forEach((card) => {
    card.addEventListener("click", () => {
      const target = card.dataset.filterTarget || "all";
      setFilter(target);
      const colSection = document.getElementById("collections");
      if (colSection) colSection.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Event delegation on productsGrid
  if (productsGrid) {
    productsGrid.addEventListener("click", (e) => {
      const wishBtn = e.target.closest("[data-wishlist-id]");
      if (wishBtn) {
        toggleShortlist(wishBtn.dataset.wishlistId);
        return;
      }
      const viewBtn = e.target.closest("[data-quick-view]");
      if (viewBtn) {
        openProductModal(viewBtn.dataset.quickView);
      }
    });
  }

  function openProductModal(id) {
    const item = PRODUCTS.find((p) => p.id === id);
    if (!item || !modalBody || !productModalBackdrop) return;

    const waText = encodeURIComponent(
      `Hello AG Jewellers, I am interested in "${item.title}" (${item.purity}, Approx. ${item.weight}). Please share current pricing and availability.`
    );

    modalBody.innerHTML = `
      <div class="modal-grid">
        <img src="${item.image}" alt="${item.title}" class="modal-img" />
        <div>
          <span class="eyebrow">${item.categoryLabel} &bull; ${item.purity}</span>
          <h2 id="modalTitle">${item.title}</h2>
          <p>${item.description}</p>
          <p><strong>Indicative Weight:</strong> ${item.weight}<br />
             <strong>Hallmark:</strong> BIS HUID Verified<br />
             <strong>Showroom:</strong> Barrackpore Road, 700120</p>
          <div style="display:grid;gap:10px;margin-top:18px;">
            <a href="https://wa.me/916291318681?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-full">Enquire on WhatsApp</a>
            <a href="tel:+916291318681" class="btn btn-outline-maroon btn-full">Call +91 6291318681</a>
          </div>
        </div>
      </div>
    `;

    productModalBackdrop.classList.add("is-open");
    productModalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!productModalBackdrop) return;
    productModalBackdrop.classList.remove("is-open");
    productModalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (closeProductModal) closeProductModal.addEventListener("click", closeModal);
  if (productModalBackdrop) {
    productModalBackdrop.addEventListener("click", (e) => {
      if (e.target === productModalBackdrop) closeModal();
    });
  }

  // ========================================================================
  // 4. SHORTLIST / WISHLIST DRAWER
  // ========================================================================
  function saveShortlist() {
    try {
      localStorage.setItem("ag_jewellers_shortlist", JSON.stringify(shortlist));
    } catch {
      // ignore storage errors
    }
  }

  function toggleShortlist(id) {
    if (shortlist.includes(id)) {
      shortlist = shortlist.filter((item) => item !== id);
      showToast("Removed from your shortlist");
    } else {
      shortlist.push(id);
      showToast("Saved to your shortlist");
    }
    saveShortlist();
    renderProducts();
    renderShortlist();
  }

  function renderShortlist() {
    if (shortlistCount) shortlistCount.textContent = String(shortlist.length);
    if (!shortlistItems) return;

    if (!shortlist.length) {
      shortlistItems.innerHTML =
        '<p class="shortlist-empty">No pieces saved yet. Tap the heart icon on any ornament to shortlist it.</p>';
      if (shortlistWhatsappBtn) {
        shortlistWhatsappBtn.href =
          "https://wa.me/916291318681?text=Hello%20AG%20Jewellers%2C%20I%20would%20like%20to%20enquire%20about%20gold%20jewellery.";
      }
      return;
    }

    const items = PRODUCTS.filter((p) => shortlist.includes(p.id));
    shortlistItems.innerHTML = items
      .map(
        (item) => `
      <div class="shortlist-item">
        <img src="${item.image}" alt="${item.title}" />
        <div class="shortlist-item-info">
          <strong>${item.title}</strong>
          <span>${item.purity} &bull; ${item.weight}</span>
        </div>
        <button type="button" class="shortlist-remove" data-remove-id="${item.id}" aria-label="Remove ${item.title}">&times;</button>
      </div>
    `
      )
      .join("");

    if (shortlistWhatsappBtn) {
      const names = items.map((i) => `${i.title} (${i.weight})`).join(", ");
      shortlistWhatsappBtn.href = `https://wa.me/916291318681?text=${encodeURIComponent(
        `Hello AG Jewellers, I shortlisted these pieces: ${names}. Please share details.`
      )}`;
    }
  }

  if (shortlistItems) {
    shortlistItems.addEventListener("click", (e) => {
      const rmBtn = e.target.closest("[data-remove-id]");
      if (rmBtn) toggleShortlist(rmBtn.dataset.removeId);
    });
  }

  function setShortlistDrawer(open) {
    if (!shortlistDrawer || !shortlistBackdrop) return;
    shortlistDrawer.classList.toggle("is-open", open);
    shortlistBackdrop.classList.toggle("is-open", open);
    shortlistDrawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (openShortlistBtn) openShortlistBtn.addEventListener("click", () => setShortlistDrawer(true));
  if (closeShortlistBtn) closeShortlistBtn.addEventListener("click", () => setShortlistDrawer(false));
  if (shortlistBackdrop) shortlistBackdrop.addEventListener("click", () => setShortlistDrawer(false));

  // ========================================================================
  // 5. GOLD VALUE ESTIMATOR
  // ========================================================================
  function updateEstimator() {
    if (!estPurity || !estWeight || !estMaking) return;
    const rate = Number(estPurity.value) || 7210;
    const weight = Math.max(0.5, Number(estWeight.value) || 0);
    const makingPct = Math.max(0, Number(estMaking.value) || 0);

    const goldVal = rate * weight;
    const makingVal = goldVal * (makingPct / 100);
    const subTotal = goldVal + makingVal;
    const gst = subTotal * 0.03;
    const total = subTotal + gst;

    if (estGoldVal) estGoldVal.textContent = formatINR(goldVal);
    if (estExtraVal) estExtraVal.textContent = formatINR(makingVal + gst);
    if (estTotalVal) estTotalVal.textContent = formatINR(total);
  }

  [estPurity, estWeight, estMaking].forEach((el) => {
    if (el) el.addEventListener("input", updateEstimator);
  });

  // ========================================================================
  // 6. INQUIRY FORM VALIDATION & SUBMISSION
  // ========================================================================
  if (inquiryForm && formFeedback) {
    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("custName").value.trim();
      const phone = document.getElementById("custPhone").value.trim();

      if (!name || phone.length < 10) {
        formFeedback.textContent = "Please enter your name and a valid 10-digit mobile number.";
        formFeedback.className = "form-feedback is-error";
        return;
      }

      formFeedback.textContent = `Thank you, ${name}! Our Barrackpore Road showroom team will call ${phone} shortly.`;
      formFeedback.className = "form-feedback is-success";
      showToast("Enquiry received! We will call you soon.");
      inquiryForm.reset();
    });
  }

  // ========================================================================
  // 7. SCROLL REVEAL ANIMATIONS & ESCAPE KEY
  // ========================================================================
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setMobileMenu(false);
      setShortlistDrawer(false);
      closeModal();
    }
  });

  // Initialize
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderProducts();
  renderShortlist();
  updateEstimator();
})();
