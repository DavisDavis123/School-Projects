// ===================================================
// Quote Calculator — interactive wizard
// ===================================================

(function () {
  const TOTAL_STEPS = 5;

  const state = {
    step: 1,
    eventType: null,
    guests: 50,
    addOns: [],          // array of ADD_ON ids
    hireItems: loadEnquiry() // from sessionStorage (enquiry-store.js)
  };

  let displayedTotal = 0; // for animated count-up

  // --- Element refs ---
  const progressFill = document.getElementById('progressFill');
  const progressSteps = document.getElementById('progressSteps');
  const steps = document.querySelectorAll('.wizard-step');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const wizardNav = document.querySelector('.wizard-nav');
  const totalValue = document.getElementById('totalValue');

  const eventTypeGrid = document.getElementById('eventTypeGrid');
  const guestSlider = document.getElementById('guestSlider');
  const guestCountDisplay = document.getElementById('guestCountDisplay');
  const guestMinus = document.getElementById('guestMinus');
  const guestPlus = document.getElementById('guestPlus');
  const addonGrid = document.getElementById('addonGrid');
  const hireItemsList = document.getElementById('hireItemsList');
  const hireItemsIntro = document.getElementById('hireItemsIntro');
  const reviewSummary = document.getElementById('reviewSummary');
  const quoteContactForm = document.getElementById('quoteContactForm');
  const successOverlay = document.getElementById('successOverlay');

  const STEP_LABELS = ['Event', 'Guests', 'Add-ons', 'Hire Items', 'Review'];

  // --- Progress bar ---
  function renderProgressSteps() {
    progressSteps.innerHTML = '';
    STEP_LABELS.forEach((label, i) => {
      const dot = document.createElement('div');
      dot.className = 'progress-step';
      dot.innerHTML = `<span class="progress-dot"></span><span class="progress-label">${label}</span>`;
      progressSteps.appendChild(dot);
    });
  }

  function updateProgress() {
    const pct = ((state.step - 1) / (TOTAL_STEPS - 1)) * 100;
    progressFill.style.width = pct + '%';
    document.querySelectorAll('.progress-step').forEach((el, i) => {
      el.classList.toggle('done', i < state.step - 1);
      el.classList.toggle('active', i === state.step - 1);
    });
  }

  // --- Step navigation ---
  function showStep(n) {
    state.step = n;
    steps.forEach(s => {
      s.classList.toggle('active', parseInt(s.dataset.step, 10) === n);
    });
    prevBtn.disabled = n === 1;
    nextBtn.classList.toggle('hidden-nav', n === TOTAL_STEPS);

    if (n === 4) renderHireItemsStep();
    if (n === 5) renderReview();

    updateProgress();
    document.querySelector('.quote-wizard').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function canAdvance() {
    if (state.step === 1 && !state.eventType) {
      pulseInvalid(eventTypeGrid);
      return false;
    }
    return true;
  }

  function pulseInvalid(el) {
    el.classList.add('shake');
    setTimeout(() => el.classList.remove('shake'), 500);
  }

  nextBtn.addEventListener('click', () => {
    if (!canAdvance()) return;
    if (state.step < TOTAL_STEPS) showStep(state.step + 1);
  });

  prevBtn.addEventListener('click', () => {
    if (state.step > 1) showStep(state.step - 1);
  });

  // --- Step 1: Event type ---
  function renderEventTypes() {
    eventTypeGrid.innerHTML = '';
    Object.keys(SERVICES_DATA).forEach(key => {
      const service = SERVICES_DATA[key];
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'event-type-card';
      card.dataset.key = key;
      card.innerHTML = `
        <img src="${service.gallery[0].src}" alt="${service.name}" loading="lazy">
        <span>${service.name}</span>
      `;
      card.addEventListener('click', () => selectEventType(key));
      eventTypeGrid.appendChild(card);
    });
  }

  function selectEventType(key) {
    state.eventType = key;
    document.querySelectorAll('.event-type-card').forEach(card => {
      card.classList.toggle('selected', card.dataset.key === key);
    });
    updateTotal();
    // Small delay so the person sees their selection register before advancing
    setTimeout(() => {
      if (state.step === 1) showStep(2);
    }, 450);
  }

  // --- Step 2: Guest count ---
  function setGuests(value) {
    state.guests = Math.min(500, Math.max(10, value));
    guestSlider.value = state.guests;
    guestCountDisplay.textContent = state.guests;
    guestCountDisplay.classList.remove('pulse');
    void guestCountDisplay.offsetWidth; // restart animation
    guestCountDisplay.classList.add('pulse');
    updateTotal();
  }

  guestSlider.addEventListener('input', (e) => setGuests(parseInt(e.target.value, 10)));
  guestMinus.addEventListener('click', () => setGuests(state.guests - 5));
  guestPlus.addEventListener('click', () => setGuests(state.guests + 5));

  // --- Step 3: Add-ons ---
  function renderAddOns() {
    addonGrid.innerHTML = '';
    ADD_ONS.forEach(addOn => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'addon-card';
      card.dataset.id = addOn.id;
      const priceLabel = addOn.type === 'perGuest'
        ? `R${addOn.price} / guest`
        : `R${addOn.price}`;
      card.innerHTML = `
        <div class="addon-card-top">
          <span class="addon-name">${addOn.name}</span>
          <span class="addon-check">&check;</span>
        </div>
        <p class="addon-desc">${addOn.desc}</p>
        <span class="addon-price">${priceLabel}</span>
      `;
      card.addEventListener('click', () => toggleAddOn(addOn.id, card));
      addonGrid.appendChild(card);
    });
  }

  function toggleAddOn(id, card) {
    const idx = state.addOns.indexOf(id);
    if (idx > -1) {
      state.addOns.splice(idx, 1);
      card.classList.remove('selected');
    } else {
      state.addOns.push(id);
      card.classList.add('selected');
    }
    updateTotal();
  }

  // --- Step 4: Hire items (read-only, sourced from Hire Catalogue) ---
  function renderHireItemsStep() {
    state.hireItems = loadEnquiry();
    hireItemsList.innerHTML = '';

    if (state.hireItems.length === 0) {
      hireItemsIntro.textContent = "You haven't selected any hire items yet. That's okay — you can skip this or add some now.";
      return;
    }

    hireItemsIntro.textContent = 'These items were carried over from your Hire Catalogue selection:';
    state.hireItems.forEach(item => {
      const li = document.createElement('li');
      li.className = 'enquiry-item';
      const priceText = item.price === null ? 'Price to be confirmed' : `R${item.price} x ${item.qty}`;
      li.innerHTML = `
        <div>
          <span class="enquiry-item-name">${item.name}${item.custom ? ' <em>(custom)</em>' : ''}</span>
          <span class="enquiry-item-qty">${priceText}</span>
        </div>
      `;
      hireItemsList.appendChild(li);
    });
  }

  // --- Totals ---
  function calcAddOnsTotal() {
    return state.addOns.reduce((sum, id) => {
      const addOn = ADD_ONS.find(a => a.id === id);
      if (!addOn) return sum;
      return sum + (addOn.type === 'perGuest' ? addOn.price * state.guests : addOn.price);
    }, 0);
  }

  function calcHireTotal() {
    return state.hireItems.reduce((sum, item) => sum + (item.price ? item.price * item.qty : 0), 0);
  }

  function calcTotal() {
    return calcAddOnsTotal() + calcHireTotal();
  }

  function updateTotal() {
    const newTotal = calcTotal();
    animateNumber(displayedTotal, newTotal, (val) => {
      totalValue.textContent = 'R' + Math.round(val).toLocaleString();
    });
    displayedTotal = newTotal;
  }

  function animateNumber(from, to, onUpdate) {
    const duration = 500;
    const start = performance.now();
    function frame(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      onUpdate(from + (to - from) * eased);
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // --- Step 5: Review ---
  function renderReview() {
    state.hireItems = loadEnquiry();
    const service = SERVICES_DATA[state.eventType];
    const addOnRows = state.addOns.map(id => {
      const addOn = ADD_ONS.find(a => a.id === id);
      const cost = addOn.type === 'perGuest' ? addOn.price * state.guests : addOn.price;
      return `<div class="review-row"><span>${addOn.name}</span><span>R${cost.toLocaleString()}</span></div>`;
    }).join('');

    const hireRows = state.hireItems.map(item => {
      const cost = item.price ? item.price * item.qty : null;
      return `<div class="review-row"><span>${item.name} (x${item.qty})</span><span>${cost !== null ? 'R' + cost.toLocaleString() : 'TBC'}</span></div>`;
    }).join('');

    reviewSummary.innerHTML = `
      <div class="review-row review-row-heading"><span>Event Type</span><span>${service ? service.name : '—'}</span></div>
      <div class="review-row review-row-heading"><span>Guests</span><span>${state.guests}</span></div>
      ${addOnRows || '<p class="review-empty">No add-ons selected.</p>'}
      ${hireRows}
      <div class="review-row review-row-total"><span>Estimated Total</span><span>R${calcTotal().toLocaleString()}</span></div>
    `;
  }

  // --- Submit ---
  quoteContactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const phone = document.getElementById('contactPhone').value.trim();
    const service = SERVICES_DATA[state.eventType];

    const lines = [
      `New quote enquiry from ${name}`,
      ``,
      `Event Type: ${service ? service.name : 'Not specified'}`,
      `Guests: ${state.guests}`,
      `Phone: ${phone || 'Not provided'}`,
      ``,
      `Add-ons:`,
      ...state.addOns.map(id => {
        const addOn = ADD_ONS.find(a => a.id === id);
        const cost = addOn.type === 'perGuest' ? addOn.price * state.guests : addOn.price;
        return `- ${addOn.name}: R${cost}`;
      }),
      ``,
      `Hire Items:`,
      ...state.hireItems.map(item => `- ${item.name} x${item.qty}${item.price ? ' (R' + item.price * item.qty + ')' : ' (price TBC)'}`),
      ``,
      `Estimated Total: R${calcTotal().toLocaleString()}`
    ];

    const subject = encodeURIComponent(`Quote Enquiry — ${service ? service.name : 'Event'}`);
    const body = encodeURIComponent(lines.join('\n'));
    window.location.href = `mailto:hello@marakimevents.co.za?subject=${subject}&body=${body}`;

    successOverlay.hidden = false;
  });

  // --- Init ---
  function init() {
    renderProgressSteps();
    renderEventTypes();
    renderAddOns();
    setGuests(state.guests);

    const params = new URLSearchParams(window.location.search);
    const presetType = params.get('type');
    if (presetType && SERVICES_DATA[presetType]) {
      state.eventType = presetType;
      // Highlight without auto-advancing, since we're already on step 1
      requestAnimationFrame(() => {
        const card = document.querySelector(`.event-type-card[data-key="${presetType}"]`);
        if (card) card.classList.add('selected');
        updateTotal();
      });
    }

    showStep(1);
  }

  init();
})();
