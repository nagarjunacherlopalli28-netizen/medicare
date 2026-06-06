/* ============================================================
   Medicare Pharmacy – script.js
   Complete JavaScript: Cart, Filter, Search, Validation,
   Carousel, Animations, Smooth Scroll, Loader
   Author: Medicare Pharmacy Project
   ============================================================ */

'use strict';

/* ─────────────────────────────────────────────────────────────
   1. DATA – Medicines & Doctors
   ───────────────────────────────────────────────────────────── */
const medicines = [
  { id: 1,  name: 'Paracetamol 500mg',  brand: 'Calpol',      cat: 'Pain Relief', emoji: '💊', price: 45,  mrp: 60,  rating: 4.5, reviews: 120 },
  { id: 2,  name: 'Ibuprofen 400mg',    brand: 'Brufen',      cat: 'Pain Relief', emoji: '🔵', price: 78,  mrp: 95,  rating: 4.3, reviews: 98 },
  { id: 3,  name: 'Amoxicillin 500mg',  brand: 'Novamox',     cat: 'Antibiotics', emoji: '💉', price: 120, mrp: 150, rating: 4.6, reviews: 200 },
  { id: 4,  name: 'Azithromycin 250mg', brand: 'Azithral',    cat: 'Antibiotics', emoji: '🟡', price: 155, mrp: 190, rating: 4.4, reviews: 85 },
  { id: 5,  name: 'Vitamin C 1000mg',   brand: 'Limcee',      cat: 'Vitamins',    emoji: '🍊', price: 55,  mrp: 70,  rating: 4.7, reviews: 310 },
  { id: 6,  name: 'Vitamin D3 60K',     brand: 'Calcirol',    cat: 'Vitamins',    emoji: '☀️', price: 88,  mrp: 110, rating: 4.5, reviews: 175 },
  { id: 7,  name: 'Atorvastatin 20mg',  brand: 'Lipitor',     cat: 'Heart Care',  emoji: '❤️', price: 200, mrp: 245, rating: 4.8, reviews: 420 },
  { id: 8,  name: 'Amlodipine 5mg',     brand: 'Norvasc',     cat: 'Heart Care',  emoji: '💓', price: 95,  mrp: 120, rating: 4.6, reviews: 280 },
  { id: 9,  name: 'Metformin 500mg',    brand: 'Glucophage',  cat: 'Diabetes',    emoji: '🩸', price: 65,  mrp: 85,  rating: 4.4, reviews: 190 },
  { id: 10, name: 'Glimepiride 2mg',    brand: 'Amaryl',      cat: 'Diabetes',    emoji: '🟣', price: 110, mrp: 140, rating: 4.5, reviews: 145 },
  { id: 11, name: 'Cetirizine 10mg',    brand: 'Zyrtec',      cat: 'Cold & Flu',  emoji: '🤧', price: 35,  mrp: 50,  rating: 4.3, reviews: 230 },
  { id: 12, name: 'Levocetirizine 5mg', brand: 'Xyzal',       cat: 'Cold & Flu',  emoji: '🌡️', price: 52,  mrp: 65,  rating: 4.4, reviews: 160 },
];

const doctors = [
  { id: 1, name: 'Dr. Priya Sharma',  spec: 'Cardiologist',      exp: '12 Years', emoji: '👩‍⚕️', rating: 4.9, reviews: 520 },
  { id: 2, name: 'Dr. Arjun Mehta',   spec: 'General Physician', exp: '8 Years',  emoji: '👨‍⚕️', rating: 4.7, reviews: 380 },
  { id: 3, name: 'Dr. Sneha Rao',     spec: 'Dermatologist',     exp: '10 Years', emoji: '👩‍⚕️', rating: 4.8, reviews: 290 },
  { id: 4, name: 'Dr. Kiran Patel',   spec: 'Neurologist',       exp: '15 Years', emoji: '👨‍⚕️', rating: 4.9, reviews: 610 },
];

const reviews = [
  { name: 'Ravi Kumar',     location: 'Nellore, AP',  emoji: '🙂', text: 'Excellent service! My medicines arrived within 3 hours. The consultation with the doctor was very professional and helpful.', rating: 5 },
  { name: 'Anitha Reddy',   location: 'Hyderabad',    emoji: '😊', text: 'Verified medicines at affordable prices. The app is very easy to use and the delivery was faster than expected.', rating: 5 },
  { name: 'Suresh Babu',    location: 'Vijayawada',   emoji: '🙂', text: 'The doctor consultation feature is fantastic. I got a prescription online and my medicines were delivered the same day!', rating: 4 },
  { name: 'Meena Lakshmi',  location: 'Chennai',      emoji: '😊', text: '100% genuine products. I have been using Medicare Pharmacy for 2 years and never had any issues. Highly recommended!', rating: 5 },
  { name: 'Rajesh Varma',   location: 'Bengaluru',    emoji: '🙂', text: 'Customer support is very responsive. They helped me track my order and even arranged an urgent delivery. Great experience!', rating: 4 },
];

/* ─────────────────────────────────────────────────────────────
   2. CART STATE
   ───────────────────────────────────────────────────────────── */
let cart = [];       // { id, name, price, emoji, qty }
let selectedSlot = null;
let promoApplied   = false;

/* ─────────────────────────────────────────────────────────────
   3. LOADER
   ───────────────────────────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hide');
  }, 1800);
});

/* ─────────────────────────────────────────────────────────────
   4. NAVBAR – Scroll Behaviour
   ───────────────────────────────────────────────────────────── */
const navbar = document.getElementById('mainNavbar');
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  const y = window.scrollY;

  // Navbar style
  if (y > 80) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Scroll-to-top button
  if (y > 400) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }

  // AOS (Animate on Scroll)
  animateOnScroll();
});

/* ─────────────────────────────────────────────────────────────
   5. ANIMATE ON SCROLL (Lightweight AOS)
   ───────────────────────────────────────────────────────────── */
function animateOnScroll() {
  const els = document.querySelectorAll('[data-aos]:not(.aos-animate)');
  els.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add('aos-animate');
    }
  });
}

// Run once on page load
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(animateOnScroll, 300);
});

/* ─────────────────────────────────────────────────────────────
   6. SMOOTH SCROLL – Navbar Links
   ───────────────────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
      // Close mobile menu
      const menu = document.getElementById('navMenu');
      if (menu.classList.contains('show')) {
        document.querySelector('.navbar-toggler').click();
      }
    }
  });
});

/* ─────────────────────────────────────────────────────────────
   7. RENDER MEDICINE CARDS
   ───────────────────────────────────────────────────────────── */
function renderMedicines(list) {
  const grid = document.getElementById('medicineGrid');
  const noResult = document.getElementById('noResult');
  grid.innerHTML = '';

  if (list.length === 0) {
    noResult.classList.remove('d-none');
    return;
  }
  noResult.classList.add('d-none');

  list.forEach((med, i) => {
    const discount = Math.round(((med.mrp - med.price) / med.mrp) * 100);
    const stars    = renderStars(med.rating);
    const inCart   = cart.find(c => c.id === med.id);

    const col = document.createElement('div');
    col.className = 'col-sm-6 col-lg-4';
    col.setAttribute('data-aos', 'fade-up');
    col.setAttribute('data-aos-delay', String((i % 3) * 100));
    col.innerHTML = `
      <div class="medicine-card" data-id="${med.id}">
        <div class="medicine-img">
          <span>${med.emoji}</span>
          <span class="medicine-cat-badge">${med.cat}</span>
          <span class="medicine-discount-badge">-${discount}%</span>
        </div>
        <div class="medicine-body">
          <h5>${med.name}</h5>
          <div class="brand-name-tag">by ${med.brand}</div>
          <div class="medicine-rating">
            ${stars}
            <span>(${med.reviews} reviews)</span>
          </div>
          <div class="price-row">
            <span class="price-current">₹${med.price.toFixed(2)}</span>
            <span class="price-original">₹${med.mrp.toFixed(2)}</span>
          </div>
          <button class="btn-add-cart ${inCart ? 'added' : ''}"
            id="btn-med-${med.id}"
            onclick="addToCart(${med.id})">
            ${inCart
              ? '<i class="fa-solid fa-check me-2"></i>Added to Cart'
              : '<i class="fa-solid fa-cart-plus me-2"></i>Add to Cart'
            }
          </button>
        </div>
      </div>`;
    grid.appendChild(col);
  });

  // Trigger animation for newly added elements
  setTimeout(animateOnScroll, 50);
}

function renderStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) html += '<i class="fa-solid fa-star"></i>';
    else if (i - rating < 1)    html += '<i class="fa-solid fa-star-half-stroke"></i>';
    else                         html += '<i class="fa-regular fa-star"></i>';
  }
  return html;
}

/* ─────────────────────────────────────────────────────────────
   8. FILTER MEDICINES
   ───────────────────────────────────────────────────────────── */
function filterMedicines(category, btnEl) {
  // Update active filter button
  if (btnEl) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btnEl.classList.add('active');
  }

  const filtered = category === 'All'
    ? medicines
    : medicines.filter(m => m.cat === category);

  renderMedicines(filtered);

  // Scroll to medicines section
  const section = document.getElementById('medicines');
  if (section) {
    const top = section.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

/* ─────────────────────────────────────────────────────────────
   9. SEARCH MEDICINES
   ───────────────────────────────────────────────────────────── */
function searchMedicines() {
  const query = document.getElementById('searchInput').value.trim().toLowerCase();
  if (!query) {
    renderMedicines(medicines);
    return;
  }
  const filtered = medicines.filter(m =>
    m.name.toLowerCase().includes(query) ||
    m.brand.toLowerCase().includes(query) ||
    m.cat.toLowerCase().includes(query)
  );
  renderMedicines(filtered);

  // Reset filter buttons
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));

  // Scroll to medicines section
  document.getElementById('medicines').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Allow Enter key in search box
document.getElementById('searchInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') searchMedicines();
});

/* ─────────────────────────────────────────────────────────────
   10. CART SYSTEM
   ───────────────────────────────────────────────────────────── */

/** Add item to cart */
function addToCart(medId) {
  const med = medicines.find(m => m.id === medId);
  if (!med) return;

  const existing = cart.find(c => c.id === medId);
  if (existing) {
    existing.qty++;
    showToast(`${med.name} quantity updated!`, 'success');
  } else {
    cart.push({ id: med.id, name: med.name, price: med.price, emoji: med.emoji, qty: 1 });
    showToast(`${med.name} added to cart!`, 'success');
  }

  // Update button state
  const btn = document.getElementById(`btn-med-${medId}`);
  if (btn) {
    btn.classList.add('added');
    btn.innerHTML = '<i class="fa-solid fa-check me-2"></i>Added to Cart';
  }

  updateCartUI();
}

/** Remove item from cart */
function removeFromCart(medId) {
  cart = cart.filter(c => c.id !== medId);
  updateCartUI();
  renderCartSection();
  updateMedButtonState(medId, false);
  showToast('Item removed from cart.', '');
}

/** Update quantity */
function updateQty(medId, delta) {
  const item = cart.find(c => c.id === medId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(medId);
    return;
  }
  updateCartUI();
  renderCartSection();
}

/** Update cart count badge and sidebar */
function updateCartUI() {
  const totalItems = cart.reduce((sum, c) => sum + c.qty, 0);
  document.getElementById('cartCount').textContent = totalItems;
  document.getElementById('sidebarCount').textContent = totalItems;
  renderCartSidebar();
  renderCartSection();
  updateOrderSummary();
}

/** Render cart items inside the Order section */
function renderCartSection() {
  const cartItemsEl = document.getElementById('cartItems');
  const cartEmptyEl = document.getElementById('cartEmpty');

  if (cart.length === 0) {
    cartEmptyEl.style.display = 'block';
    cartItemsEl.innerHTML = '';
    return;
  }
  cartEmptyEl.style.display = 'none';

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item" id="cart-row-${item.id}">
      <div class="cart-item-icon">${item.emoji}</div>
      <div class="cart-item-info">
        <h6>${item.name}</h6>
        <small>₹${item.price.toFixed(2)} each</small>
      </div>
      <div class="qty-control">
        <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
        <span class="qty-val">${item.qty}</span>
        <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
      </div>
      <span class="cart-item-price">₹${(item.price * item.qty).toFixed(2)}</span>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Remove">
        <i class="fa-solid fa-trash"></i>
      </button>
    </div>
  `).join('');
}

/** Render sidebar mini-cart */
function renderCartSidebar() {
  const el = document.getElementById('cartSidebarItems');
  if (cart.length === 0) {
    el.innerHTML = '<div class="cart-empty-msg"><i class="fa-solid fa-cart-shopping mb-2 d-block fa-2x" style="color:var(--border)"></i>Your cart is empty!</div>';
    document.getElementById('sidebarTotal').textContent = '₹0.00';
    return;
  }
  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  el.innerHTML = cart.map(item => `
    <div class="sidebar-cart-item">
      <div class="sidebar-item-icon">${item.emoji}</div>
      <div class="sidebar-item-info">
        <h6>${item.name}</h6>
        <small>Qty: ${item.qty}</small>
      </div>
      <span class="sidebar-item-price">₹${(item.price * item.qty).toFixed(2)}</span>
    </div>
  `).join('');
  document.getElementById('sidebarTotal').textContent = `₹${total.toFixed(2)}`;
}

/** Update order summary totals */
function updateOrderSummary() {
  const subtotal  = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const delivery  = subtotal > 0 ? 40 : 0;
  const discount  = promoApplied ? subtotal * 0.1 : 0;
  const total     = subtotal + delivery - discount;

  document.getElementById('summSubtotal').textContent = `₹${subtotal.toFixed(2)}`;
  document.getElementById('summDelivery').textContent  = subtotal > 0 ? `₹${delivery.toFixed(2)}` : 'Free';
  document.getElementById('summDiscount').textContent  = `-₹${discount.toFixed(2)}`;
  document.getElementById('summTotal').textContent     = `₹${total.toFixed(2)}`;
}

/** Reset button state for removed item */
function updateMedButtonState(medId, isInCart) {
  const btn = document.getElementById(`btn-med-${medId}`);
  if (!btn) return;
  if (isInCart) {
    btn.classList.add('added');
    btn.innerHTML = '<i class="fa-solid fa-check me-2"></i>Added to Cart';
  } else {
    btn.classList.remove('added');
    btn.innerHTML = '<i class="fa-solid fa-cart-plus me-2"></i>Add to Cart';
  }
}

/* Open / Close Cart Sidebar */
function openCart() {
  document.getElementById('cartSidebar').classList.add('show');
  document.getElementById('cartOverlay').classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  document.getElementById('cartSidebar').classList.remove('show');
  document.getElementById('cartOverlay').classList.remove('show');
  document.body.style.overflow = '';
}

/** Promo code */
function applyPromo() {
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  if (code === 'SAVE10') {
    if (!promoApplied) {
      promoApplied = true;
      showToast('Promo code SAVE10 applied! 10% off.', 'success');
      updateOrderSummary();
    } else {
      showToast('Promo code already applied.', '');
    }
  } else if (code === '') {
    showToast('Please enter a promo code.', 'error');
  } else {
    showToast(`Invalid promo code: "${code}"`, 'error');
  }
}

/** Checkout */
function checkout() {
  if (cart.length === 0) {
    showToast('Your cart is empty!', 'error');
    return;
  }
  showToast('🎉 Order placed successfully! Delivery in 2–4 hrs.', 'success');
  cart = [];
  promoApplied = false;
  updateCartUI();
  // Reset promo input
  document.getElementById('promoInput').value = '';
}

/* ─────────────────────────────────────────────────────────────
   11. RENDER DOCTOR CARDS
   ───────────────────────────────────────────────────────────── */
function renderDoctors() {
  const grid = document.getElementById('doctorGrid');
  doctors.forEach((doc, i) => {
    const stars = renderStars(doc.rating);
    const col   = document.createElement('div');
    col.className = 'col-sm-6 col-lg-3';
    col.setAttribute('data-aos', 'fade-up');
    col.setAttribute('data-aos-delay', String(i * 100));
    col.innerHTML = `
      <div class="doctor-card">
        <div class="doctor-avatar">${doc.emoji}</div>
        <div class="doctor-body">
          <h5>${doc.name}</h5>
          <div class="doctor-spec">${doc.spec}</div>
          <div class="doctor-exp"><i class="fa-solid fa-briefcase-medical me-1"></i>${doc.exp} Experience</div>
          <div class="doctor-rating">
            ${stars}
            <span>(${doc.reviews})</span>
          </div>
          <button class="btn-consult" onclick="scrollToAppt('${doc.name} – ${doc.spec}')">
            <i class="fa-solid fa-calendar-check me-2"></i>Book Now
          </button>
        </div>
      </div>`;
    grid.appendChild(col);
  });
}

function scrollToAppt(docName) {
  const select = document.getElementById('apptDoctor');
  // Pre-select doctor in dropdown if option exists
  Array.from(select.options).forEach(opt => {
    if (opt.text.includes(docName.split('–')[0].trim())) {
      select.value = opt.value;
    }
  });
  // Scroll to form
  document.querySelector('.appt-form-wrap').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* ─────────────────────────────────────────────────────────────
   12. TIME SLOT SELECTION
   ───────────────────────────────────────────────────────────── */
function selectSlot(btn) {
  document.querySelectorAll('.time-slot').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  selectedSlot = btn.textContent;
}

/* ─────────────────────────────────────────────────────────────
   13. RENDER REVIEWS CAROUSEL
   ───────────────────────────────────────────────────────────── */
function renderReviews() {
  const inner = document.getElementById('reviewInner');
  reviews.forEach((rev, i) => {
    const stars = renderStars(rev.rating);
    const item  = document.createElement('div');
    item.className = `carousel-item ${i === 0 ? 'active' : ''}`;
    item.innerHTML = `
      <div class="review-card">
        <div class="review-stars">${stars}</div>
        <p class="review-text">"${rev.text}"</p>
        <div class="review-author-avatar">${rev.emoji}</div>
        <div class="review-name">${rev.name}</div>
        <div class="review-location"><i class="fa-solid fa-location-dot me-1"></i>${rev.location}</div>
      </div>`;
    inner.appendChild(item);
  });
}

/* ─────────────────────────────────────────────────────────────
   14. FORM VALIDATION – Appointment
   ───────────────────────────────────────────────────────────── */
document.getElementById('appointmentForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name   = document.getElementById('apptName');
  const phone  = document.getElementById('apptPhone');
  const doctor = document.getElementById('apptDoctor');
  const date   = document.getElementById('apptDate');

  let valid = true;

  // Name validation
  if (!name.value.trim() || name.value.trim().length < 3) {
    name.classList.add('is-invalid'); valid = false;
  } else name.classList.remove('is-invalid');

  // Phone validation (10 digit Indian number)
  const phoneRegex = /^[6-9]\d{9}$/;
  const phoneVal   = phone.value.replace(/\D/g, '');
  if (!phoneRegex.test(phoneVal)) {
    phone.classList.add('is-invalid'); valid = false;
  } else phone.classList.remove('is-invalid');

  // Doctor validation
  if (!doctor.value) {
    doctor.classList.add('is-invalid'); valid = false;
  } else doctor.classList.remove('is-invalid');

  // Date validation
  const today = new Date(); today.setHours(0,0,0,0);
  const chosen = new Date(date.value);
  if (!date.value || chosen < today) {
    date.classList.add('is-invalid'); valid = false;
  } else date.classList.remove('is-invalid');

  if (valid) {
    const slot = selectedSlot ? ` at ${selectedSlot}` : '';
    showToast(`✅ Appointment booked${slot}! Confirmation SMS sent.`, 'success');
    this.reset();
    document.querySelectorAll('.time-slot').forEach(b => b.classList.remove('selected'));
    selectedSlot = null;
    // Remove validation states
    [name, phone, doctor, date].forEach(el => {
      el.classList.remove('is-invalid', 'is-valid');
    });
  }
});

/* ─────────────────────────────────────────────────────────────
   15. FORM VALIDATION – Contact
   ───────────────────────────────────────────────────────────── */
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name    = document.getElementById('cName');
  const email   = document.getElementById('cEmail');
  const subject = document.getElementById('cSubject');
  const message = document.getElementById('cMessage');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let valid = true;

  // Name
  if (!name.value.trim() || name.value.trim().length < 2) {
    name.classList.add('is-invalid'); valid = false;
  } else name.classList.remove('is-invalid');

  // Email
  if (!emailRegex.test(email.value.trim())) {
    email.classList.add('is-invalid'); valid = false;
  } else email.classList.remove('is-invalid');

  // Subject
  if (!subject.value) {
    subject.classList.add('is-invalid'); valid = false;
  } else subject.classList.remove('is-invalid');

  // Message
  if (!message.value.trim() || message.value.trim().length < 10) {
    message.classList.add('is-invalid'); valid = false;
  } else message.classList.remove('is-invalid');

  if (valid) {
    showToast('📩 Message sent! We will reply within 24 hours.', 'success');
    this.reset();
    [name, email, subject, message].forEach(el => {
      el.classList.remove('is-invalid', 'is-valid');
    });
  }
});

/* ─────────────────────────────────────────────────────────────
   16. TOAST NOTIFICATION
   ───────────────────────────────────────────────────────────── */
function showToast(msg, type = '') {
  const wrap = document.getElementById('toastWrap');
  const toast = document.createElement('div');
  toast.className = `toast-msg ${type}`;

  // Icon based on type
  const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';
  toast.innerHTML = `<span>${icon}</span><span>${msg}</span>`;
  wrap.appendChild(toast);

  // Auto-remove after 3.5 seconds
  setTimeout(() => {
    toast.style.animation = 'none';
    toast.style.transform  = 'translateX(120%)';
    toast.style.opacity    = '0';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* ─────────────────────────────────────────────────────────────
   17. SET MIN DATE for appointment
   ───────────────────────────────────────────────────────────── */
function setMinDate() {
  const dateInput = document.getElementById('apptDate');
  if (dateInput) {
    const today = new Date();
    const yyyy  = today.getFullYear();
    const mm    = String(today.getMonth() + 1).padStart(2, '0');
    const dd    = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }
}

/* ─────────────────────────────────────────────────────────────
   18. ACTIVE NAVBAR HIGHLIGHT on Scroll
   ───────────────────────────────────────────────────────────── */
function highlightNavLink() {
  const sections = ['home','about','medicines','doctors','order','contact'];
  const y = window.scrollY + 100;

  sections.forEach(id => {
    const sec = document.getElementById(id);
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (!sec || !link) return;

    const top    = sec.offsetTop;
    const bottom = top + sec.offsetHeight;
    if (y >= top && y < bottom) {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}
window.addEventListener('scroll', highlightNavLink);

/* ─────────────────────────────────────────────────────────────
   19. HERO SECTION – Pulse animation on SVG
   ───────────────────────────────────────────────────────────── */
function animatePulseLine() {
  const svg = document.querySelector('.pulse-line polyline');
  if (!svg) return;

  let offset = 0;
  function frame() {
    offset = (offset + 0.5) % 500;
    svg.style.strokeDashoffset = -offset;
    requestAnimationFrame(frame);
  }

  // Set dash array
  svg.style.strokeDasharray = '500';
  svg.style.strokeDashoffset = '0';
  requestAnimationFrame(frame);
}

/* ─────────────────────────────────────────────────────────────
   20. INIT — Run Everything
   ───────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Render dynamic content
  renderMedicines(medicines);
  renderDoctors();
  renderReviews();
  setMinDate();
  animatePulseLine();

  // Initial cart render
  updateCartUI();

  // Initial AOS
  setTimeout(animateOnScroll, 600);

  console.log('%c💊 Medicare Pharmacy Loaded Successfully!', 'color:#0052cc; font-size:14px; font-weight:bold;');
  console.log('%c🛒 Cart system | 🔍 Search | 📅 Appointment | ✅ Validation — All Active!', 'color:#00c96e; font-size:12px;');
});
