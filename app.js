/**
 * Lumina Freelance Marketplace - Multi-Page Application Controller
 * Each page detects its context via document.body.dataset.page
 * and initialises only the relevant features.
 */

// ─── Shared Utilities ─────────────────────────────────────────────────────────

const PAGES = {
  HOME:          'home',
  SERVICES:      'services',
  SERVICE_DETAIL:'service-detail',
  SELLER_PROFILE:'seller-profile',
  ABOUT:         'about',
  CONTACT:       'contact'
};

// Safe localStorage wishlist read
const getWishlist = () => {
  try { return JSON.parse(localStorage.getItem('lumina_wishlist')) || []; }
  catch (e) { return []; }
};

// Hamburger toggle (shared across all pages)
function initNavbar() {
  const hamburger = document.getElementById('nav-hamburger-toggle');
  const navMenu   = document.getElementById('nav-links-menu');
  const navbar    = document.getElementById('app-navbar');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navMenu.classList.toggle('open');
    });
    // Close menu when any nav link is clicked
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });
  }

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('navbar-scrolled', window.scrollY > 20);
    });
  }
}

// Toast notification system
function showToast(title, message, type = 'info') {
  const container = document.getElementById('toast-notifications-container');
  if (!container) return;

  const id = `toast-${Date.now()}`;
  const icon = type === 'success' ? 'fa-circle-check'
             : type === 'error'   ? 'fa-circle-exclamation'
             :                      'fa-circle-info';

  container.insertAdjacentHTML('beforeend', `
    <div class="toast toast-${type}" id="${id}">
      <div class="toast-icon"><i class="fa-solid ${icon}"></i></div>
      <div class="toast-text">
        <h4>${title}</h4>
        <p>${message}</p>
      </div>
      <button class="toast-close" onclick="document.getElementById('${id}').remove()" aria-label="Close">
        <i class="fa-solid fa-xmark"></i>
      </button>
    </div>
  `);

  setTimeout(() => {
    const el = document.getElementById(id);
    if (el) {
      el.style.animation = 'toastEnter 0.4s cubic-bezier(0.16,1,0.3,1) reverse forwards';
      setTimeout(() => el.remove(), 400);
    }
  }, 4500);
}
window.showToast = showToast;

// Newsletter form (shared footer element on all pages)
function initNewsletter() {
  const form = document.getElementById('newsletter-form-element');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = document.getElementById('newsletter-email');
    if (input && input.value.trim()) {
      showToast('Subscribed!', 'Thank you for joining the Lumina creative digest.', 'success');
      form.reset();
    }
  });
}

// Wishlist toggle helper (delegated – works on dynamically rendered cards)
function initWishlistDelegation() {
  document.addEventListener('click', e => {
    const btn = e.target.closest('.wishlist-btn');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const id = btn.getAttribute('data-id');
    const list = getWishlist();
    const idx  = list.indexOf(id);
    if (idx === -1) {
      list.push(id);
      btn.classList.add('active');
      showToast('Saved!', 'Added to your wishlist.', 'info');
    } else {
      list.splice(idx, 1);
      btn.classList.remove('active');
      showToast('Removed', 'Removed from your wishlist.', 'info');
    }
    localStorage.setItem('lumina_wishlist', JSON.stringify(list));
  });
}

// Build a service card HTML string
function buildServiceCard(service, seller) {
  const wishlist = getWishlist();
  const loved    = wishlist.includes(service.id);
  const stars    = Array(5).fill('').map((_, i) => {
    if (i < Math.floor(service.rating))                           return '<i class="fa-solid fa-star"></i>';
    if (i === Math.floor(service.rating) && service.rating % 1)   return '<i class="fa-solid fa-star-half-stroke"></i>';
    return '<i class="fa-regular fa-star"></i>';
  }).join('');

  return `
    <article class="service-card" data-id="${service.id}">
      <div class="card-img-wrapper">
        <img src="${service.image}" alt="${service.title}" loading="lazy">
        <button class="wishlist-btn ${loved ? 'active' : ''}" data-id="${service.id}" aria-label="Save to Wishlist">
          <i class="fa-solid fa-heart"></i>
        </button>
        <span class="category-tag">${service.category}</span>
      </div>
      <div class="card-body">
        <div class="seller-info-compact">
          <img src="${seller.avatar}" alt="${seller.name}">
          <span class="name">${seller.name}</span>
        </div>
        <h3 class="card-title">
          <a href="service-detail.html?id=${service.id}">${service.title}</a>
        </h3>
        <div class="card-rating-row">
          ${stars}
          <span class="score">${service.rating}</span>
          <span class="count">(${seller.reviewsCount})</span>
        </div>
      </div>
      <div class="card-footer">
        <div class="price-start">
          <h6>Starting at</h6>
          <p>$${service.price}</p>
        </div>
        <a href="service-detail.html?id=${service.id}" class="btn btn-secondary btn-sm">View Details</a>
      </div>
    </article>
  `;
}

// ─── PAGE: HOME ───────────────────────────────────────────────────────────────
function initHome() {
  const grid = document.getElementById('home-featured-services-container');
  if (!grid) return;

  const featured = window.LuminaDB.getServices().slice(0, 3);
  grid.innerHTML  = '';
  featured.forEach(s => {
    grid.insertAdjacentHTML('beforeend', buildServiceCard(s, window.LuminaDB.getSellerById(s.sellerId)));
  });

  // Category quick-links
  document.querySelectorAll('.category-card-preview').forEach(card => {
    card.addEventListener('click', () => {
      const cat = card.getAttribute('data-category');
      window.location.href = `services.html?category=${cat}`;
    });
  });
}

// ─── PAGE: SERVICES ───────────────────────────────────────────────────────────
function initServices() {
  const grid        = document.getElementById('marketplace-services-grid');
  const countText   = document.getElementById('results-count-text');
  const searchInput = document.getElementById('search-services-input');
  const sortSelect  = document.getElementById('sort-services-select');
  const minPrice    = document.getElementById('filter-price-min');
  const maxPrice    = document.getElementById('filter-price-max');
  const clearBtn    = document.getElementById('btn-clear-filters');
  const filterList  = document.getElementById('category-filter-list-element');

  if (!grid) return;

  // Read initial category from URL query string
  const params   = new URLSearchParams(window.location.search);
  let activeCategory = params.get('category') || 'all';
  let searchQuery    = '';
  let sortBy         = 'default';
  let priceMin       = null;
  let priceMax       = null;

  // Update category badge counts
  function updateCounts() {
    const all = window.LuminaDB.getServices();
    const el  = id => document.getElementById(id);
    if (el('count-all'))         el('count-all').textContent         = all.length;
    if (el('count-design'))      el('count-design').textContent      = all.filter(s => s.category === 'design').length;
    if (el('count-development')) el('count-development').textContent = all.filter(s => s.category === 'development').length;
    if (el('count-writing'))     el('count-writing').textContent     = all.filter(s => s.category === 'writing').length;
    if (el('count-video'))       el('count-video').textContent       = all.filter(s => s.category === 'video').length;
    if (el('count-marketing'))   el('count-marketing').textContent   = all.filter(s => s.category === 'marketing').length;
  }

  // Sync sidebar active button
  function syncFilterBtns() {
    if (!filterList) return;
    filterList.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-category') === activeCategory);
    });
  }

  function renderGrid() {
    let list = window.LuminaDB.getServicesByCategory(activeCategory);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(s => {
        const seller = window.LuminaDB.getSellerById(s.sellerId);
        return s.title.toLowerCase().includes(q)
            || s.description.toLowerCase().includes(q)
            || seller.name.toLowerCase().includes(q)
            || s.features.some(f => f.toLowerCase().includes(q));
      });
    }
    if (priceMin !== null) list = list.filter(s => s.price >= priceMin);
    if (priceMax !== null) list = list.filter(s => s.price <= priceMax);

    if (sortBy === 'price-asc')  list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating')     list.sort((a, b) => b.rating - a.rating);

    if (countText) countText.textContent = `Showing ${list.length} service${list.length !== 1 ? 's' : ''}`;

    grid.innerHTML = '';
    if (!list.length) {
      grid.innerHTML = `
        <div style="grid-column:1/-1; text-align:center; padding:60px 20px; background:#fff; border-radius:var(--radius-lg); border:1px dashed var(--border-focus);">
          <i class="fa-solid fa-folder-open" style="font-size:48px; color:var(--text-muted); display:block; margin-bottom:16px;"></i>
          <h3 style="margin-bottom:8px;">No services match your filters</h3>
          <p style="color:var(--text-light); margin-bottom:20px;">Try adjusting the search term, selecting a different category, or resetting the price range.</p>
          <button class="btn btn-primary btn-sm" id="btn-empty-reset">Reset All Filters</button>
        </div>`;
      document.getElementById('btn-empty-reset')?.addEventListener('click', resetFilters);
      return;
    }
    list.forEach(s => grid.insertAdjacentHTML('beforeend', buildServiceCard(s, window.LuminaDB.getSellerById(s.sellerId))));
  }

  function resetFilters() {
    activeCategory = 'all';
    searchQuery    = '';
    sortBy         = 'default';
    priceMin       = null;
    priceMax       = null;
    if (searchInput) searchInput.value = '';
    if (sortSelect)  sortSelect.value  = 'default';
    if (minPrice)    minPrice.value    = '';
    if (maxPrice)    maxPrice.value    = '';
    syncFilterBtns();
    renderGrid();
  }

  // Bind sidebar category filters
  if (filterList) {
    filterList.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-category');
        syncFilterBtns();
        renderGrid();
      });
    });
  }

  if (searchInput) searchInput.addEventListener('input', e => { searchQuery = e.target.value; renderGrid(); });
  if (sortSelect)  sortSelect.addEventListener('change', e => { sortBy = e.target.value; renderGrid(); });
  if (minPrice)    minPrice.addEventListener('input', e  => { priceMin = e.target.value ? parseFloat(e.target.value) : null; renderGrid(); });
  if (maxPrice)    maxPrice.addEventListener('input', e  => { priceMax = e.target.value ? parseFloat(e.target.value) : null; renderGrid(); });
  if (clearBtn)    clearBtn.addEventListener('click', resetFilters);

  updateCounts();
  syncFilterBtns();
  renderGrid();
}

// ─── PAGE: SERVICE DETAIL ─────────────────────────────────────────────────────
function initServiceDetail() {
  const container = document.getElementById('service-details-layout-container');
  if (!container) return;

  const params    = new URLSearchParams(window.location.search);
  const serviceId = params.get('id');
  const service   = window.LuminaDB.getServiceById(serviceId);

  if (!service) {
    container.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:80px 20px;">
        <h2>Service not found</h2>
        <p style="color:var(--text-light); margin:16px 0 24px;">The requested listing could not be found.</p>
        <a href="services.html" class="btn btn-primary">Back to Services</a>
      </div>`;
    return;
  }

  const seller       = window.LuminaDB.getSellerById(service.sellerId);
  const reviewsCount = service.reviews.length;

  function starHTML(rating, size = '') {
    return Array(5).fill('').map((_, i) => {
      if (i < Math.floor(rating))                       return `<i class="fa-solid fa-star${size}"></i>`;
      if (i === Math.floor(rating) && rating % 1)       return `<i class="fa-solid fa-star-half-stroke${size}"></i>`;
      return `<i class="fa-regular fa-star${size}"></i>`;
    }).join('');
  }

  // Update page title
  document.title = `${service.title} | Lumina`;

  container.innerHTML = `
    <!-- ─ Main Left Column ─ -->
    <div class="details-main">

      <div class="details-breadcrumb">
        <a href="index.html">Home</a>
        <i class="fa-solid fa-chevron-right"></i>
        <a href="services.html?category=${service.category}">${service.category.charAt(0).toUpperCase() + service.category.slice(1)}</a>
        <i class="fa-solid fa-chevron-right"></i>
        <span>Service Details</span>
      </div>

      <div class="details-header">
        <h1>${service.title}</h1>
        <div class="meta-row">
          <div class="meta-item rating">
            <i class="fa-solid fa-star"></i>
            <span><strong>${service.rating}</strong> (${reviewsCount} reviews)</span>
          </div>
          <div class="meta-item">
            <i class="fa-solid fa-circle-check" style="color:var(--success)"></i>
            <span>Verified Seller</span>
          </div>
          <div class="meta-item">
            <i class="fa-solid fa-truck-fast"></i>
            <span>Fast Delivery: ${service.deliveryTime}</span>
          </div>
        </div>
      </div>

      <div class="details-gallery">
        <img src="${service.image}" alt="${service.title}">
      </div>

      <div class="details-desc-box">
        <h2>About This Service</h2>
        <p>${service.description}</p>
        <h3 style="font-size:16px; margin:24px 0 16px;">What's included in the deliverables:</h3>
        <div class="bullets-grid">
          ${service.features.map(f => `<div class="bullet-item"><i class="fa-solid fa-circle-check"></i><span>${f}</span></div>`).join('')}
        </div>
      </div>

      <div class="details-faq">
        <h2>Frequently Asked Questions</h2>
        <div class="faq-list">
          ${service.faqs.map((faq, i) => `
            <div class="faq-item" data-index="${i}">
              <button class="faq-question">
                <span>${faq.q}</span>
                <i class="fa-solid fa-chevron-down"></i>
              </button>
              <div class="faq-answer">
                <div class="faq-answer-inner"><p>${faq.a}</p></div>
              </div>
            </div>`).join('')}
        </div>
      </div>

      <div class="details-reviews">
        <h2>Client Feedback &amp; Reviews</h2>
        <div class="reviews-grid-summary">
          <div class="overall-score-card">
            <h3>${service.rating}</h3>
            <div class="stars-row">${starHTML(service.rating)}</div>
            <p>Based on ${reviewsCount} review${reviewsCount !== 1 ? 's' : ''}</p>
          </div>
          <div class="breakdown-bars">
            ${[['5 Star','90%'],['4 Star','10%'],['3 Star','0%'],['2 Star','0%'],['1 Star','0%']].map(([label, pct]) => `
              <div class="breakdown-bar-item">
                <span class="bar-num">${label}</span>
                <div class="bar-container"><div class="bar-fill" style="width:${pct}"></div></div>
                <span class="bar-percent">${pct}</span>
              </div>`).join('')}
          </div>
        </div>
        <div class="reviews-list">
          ${reviewsCount ? service.reviews.map(rev => `
            <div class="review-item">
              <div class="review-user-header">
                <div class="review-user-info">
                  <img src="${rev.avatar}" alt="${rev.name}">
                  <div><h4>${rev.name}</h4><p>${rev.date}</p></div>
                </div>
                <div class="review-rating-stars">${starHTML(rev.rating)}</div>
              </div>
              <p class="review-text">${rev.text}</p>
            </div>`).join('')
            : '<p style="color:var(--text-light);text-align:center;">No reviews yet for this listing.</p>'}
        </div>
      </div>
    </div>

    <!-- ─ Sidebar ─ -->
    <aside class="sidebar-sticky">
      <div class="pricing-card">
        <div class="pricing-tabs" id="pricing-tab-selectors">
          <button class="tab-btn active" data-tab="basic">Basic</button>
          <button class="tab-btn"        data-tab="standard">Standard</button>
          <button class="tab-btn"        data-tab="premium">Premium</button>
        </div>

        ${['basic','standard','premium'].map((tier, idx) => {
          const pkg = service.packages[tier];
          return `
            <div class="pricing-tab-content ${idx === 0 ? 'active' : ''}" id="pkg-${tier}">
              <div class="price-header">
                <h3>${pkg.title}</h3>
                <span class="price-val">$${pkg.price}</span>
              </div>
              <p class="pricing-desc">${pkg.description}</p>
              <div class="delivery-revisions">
                <span><i class="fa-solid fa-clock"></i> ${pkg.delivery} Delivery</span>
                <span><i class="fa-solid fa-rotate"></i> ${pkg.revisions}</span>
              </div>
              <ul class="pricing-features-list">
                ${pkg.features.map(f => `<li><i class="fa-solid fa-check"></i> ${f}</li>`).join('')}
              </ul>
              <button class="btn btn-primary btn-checkout-action" style="width:100%;">
                Order Package ($${pkg.price})
              </button>
            </div>`;
        }).join('')}
      </div>

      <div class="seller-widget">
        <div class="seller-widget-header">
          <img src="${seller.avatar}" alt="${seller.name}">
          <div class="seller-title-name">
            <h3><a href="profile.html?seller=${seller.id}">${seller.name}</a></h3>
            <p>${seller.title}</p>
          </div>
        </div>
        <div class="seller-stats-mini">
          <div class="mini-stat-box"><h5>Rating</h5><p>${seller.rating}★ (${seller.reviewsCount})</p></div>
          <div class="mini-stat-box"><h5>Response Time</h5><p>${seller.responseTime}</p></div>
        </div>
        <a href="profile.html?seller=${seller.id}" class="btn btn-secondary btn-sm" style="text-align:center; width:100%; display:block;">View Seller Profile</a>
        <a href="contact.html" class="btn btn-accent btn-sm" style="text-align:center; width:100%; display:block;">Get Custom Quote</a>
      </div>
    </aside>
  `;

  // Pricing tabs
  const tabContainer = document.getElementById('pricing-tab-selectors');
  tabContainer?.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tabContainer.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.pricing-tab-content').forEach(c => c.classList.remove('active'));
      document.getElementById(`pkg-${btn.dataset.tab}`)?.classList.add('active');
    });
  });

  // FAQ accordion
  container.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item   = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('active');

      // Close all
      container.querySelectorAll('.faq-item').forEach(el => {
        el.classList.remove('active');
        el.querySelector('.faq-answer').style.maxHeight = '0';
      });

      // Toggle clicked
      if (!isOpen) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // Checkout buttons
  container.querySelectorAll('.btn-checkout-action').forEach(btn => {
    btn.addEventListener('click', () => {
      showToast('Order Placed! 🎉', "Your order has been registered. You'll receive a confirmation email shortly.", 'success');
    });
  });
}

// ─── PAGE: SELLER PROFILE ─────────────────────────────────────────────────────
function initSellerProfile() {
  const container = document.getElementById('seller-profile-layout-container');
  if (!container) return;

  const params   = new URLSearchParams(window.location.search);
  const sellerId = params.get('seller') || 'alex-rivera';
  const seller   = window.LuminaDB.getSellerById(sellerId);

  if (!seller) {
    container.innerHTML = `
      <div style="text-align:center; padding:80px 20px;">
        <h2>Seller not found</h2>
        <p style="color:var(--text-light); margin:16px 0 24px;">This freelancer account could not be located.</p>
        <a href="services.html" class="btn btn-primary">Browse Services</a>
      </div>`;
    return;
  }

  document.title = `${seller.name} | Lumina`;

  const sellerServices = window.LuminaDB.getServicesBySeller(seller.id);
  const listingsHTML   = sellerServices.map(s => buildServiceCard(s, seller)).join('');

  container.innerHTML = `
    <div class="profile-cover">
      <img src="${seller.coverImage}" alt="${seller.name} cover">
    </div>

    <div class="profile-header-card">
      <div class="profile-avatar-row">
        <div class="profile-avatar-wrapper">
          <img src="${seller.avatar}" alt="${seller.name}">
        </div>
        <div class="profile-headline-details">
          <h2>${seller.name}</h2>
          <p class="title">${seller.title}</p>
          <div class="profile-meta-line">
            <span><i class="fa-solid fa-star" style="color:var(--warning)"></i> <strong>${seller.rating}</strong> (${seller.reviewsCount} reviews)</span>
            <span><i class="fa-solid fa-language" style="color:var(--primary)"></i> ${seller.languages.join(', ')}</span>
            <span><i class="fa-solid fa-calendar" style="color:var(--primary)"></i> Member since ${seller.memberSince}</span>
          </div>
        </div>
        <a href="contact.html" class="btn btn-primary btn-sm" style="margin-left: auto; align-self: flex-start;">
          <i class="fa-solid fa-envelope"></i> Contact Seller
        </a>
      </div>

      <div class="profile-bio-stats-grid">
        <div class="bio-section">
          <h3>About Me</h3>
          <p>${seller.bio}</p>
        </div>
        <div class="stats-skills-section">
          <div class="stats-pill-grid">
            <div class="stat-pill-item">
              <h4>${seller.completedProjects}</h4>
              <p>Completed Gigs</p>
            </div>
            <div class="stat-pill-item">
              <h4>${seller.responseTime}</h4>
              <p>Response Time</p>
            </div>
          </div>
          <div class="skills-pill-box">
            <h4>Featured Skills</h4>
            <div class="skills-container">
              ${seller.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="profile-listings-row">
      <h2 style="font-size:22px; margin-bottom:24px; padding-bottom:8px; border-bottom:2px solid var(--border-light); position:relative; display:inline-block;">
        Active Services (${sellerServices.length})
        <span style="position:absolute; bottom:-2px; left:0; width:100%; height:2px; background:var(--primary);"></span>
      </h2>
      <div class="services-grid">${listingsHTML}</div>
    </div>
  `;
}

// ─── PAGE: CONTACT ────────────────────────────────────────────────────────────
function initContact() {
  const form = document.getElementById('contact-form-element');
  if (!form) return;

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Real-time error clearing
  form.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('input', () => {
      if (input.value.trim()) input.closest('.form-group')?.classList.remove('error');
    });
  });

  // FAQ accordion on contact page
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item   = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('active');

      document.querySelectorAll('.faq-item').forEach(el => {
        el.classList.remove('active');
        el.querySelector('.faq-answer').style.maxHeight = '0';
      });

      if (!isOpen) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();

    const nameEl    = document.getElementById('contact-name');
    const emailEl   = document.getElementById('contact-email');
    const subjectEl = document.getElementById('contact-subject');
    const msgEl     = document.getElementById('contact-message');
    let   valid     = true;

    // Clear previous errors
    form.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));

    if (!nameEl.value.trim()) {
      nameEl.closest('.form-group').classList.add('error');
      valid = false;
    }
    if (!emailEl.value.trim()) {
      const errEl = document.getElementById('email-error-msg');
      if (errEl) errEl.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Email address is required';
      emailEl.closest('.form-group').classList.add('error');
      valid = false;
    } else if (!validateEmail(emailEl.value.trim())) {
      const errEl = document.getElementById('email-error-msg');
      if (errEl) errEl.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Please enter a valid email format';
      emailEl.closest('.form-group').classList.add('error');
      valid = false;
    }
    if (subjectEl && !subjectEl.value.trim()) {
      subjectEl.closest('.form-group').classList.add('error');
      valid = false;
    }
    if (!msgEl.value.trim()) {
      msgEl.closest('.form-group').classList.add('error');
      valid = false;
    }

    if (!valid) {
      showToast('Incomplete Form', 'Please fix the highlighted fields before submitting.', 'error');
      return;
    }

    // Simulate loading state
    const submitBtn = document.getElementById('contact-submit-btn');
    const btnText   = document.getElementById('btn-text');
    if (submitBtn) submitBtn.disabled = true;
    if (btnText)   btnText.innerHTML  = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

    setTimeout(() => {
      showToast('Message Sent! ✅', `Thanks ${nameEl.value.trim()}, we'll reply to ${emailEl.value.trim()} shortly.`, 'success');
      form.reset();
      if (submitBtn) submitBtn.disabled = false;
      if (btnText)   btnText.innerHTML  = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
    }, 1200);
  });
}

// ─── PAGE: ABOUT (no dynamic content needed — handled purely in HTML) ─────────
// Nothing to do here except the shared navbar/newsletter init below.

// ─── Bootstrap ────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initWishlistDelegation();
  initNewsletter();

  const page = document.body.getAttribute('data-page');

  switch (page) {
    case PAGES.HOME:           initHome();          break;
    case PAGES.SERVICES:       initServices();      break;
    case PAGES.SERVICE_DETAIL: initServiceDetail(); break;
    case PAGES.SELLER_PROFILE: initSellerProfile(); break;
    case PAGES.CONTACT:        initContact();       break;
    // 'about' needs no extra JS
  }
});
