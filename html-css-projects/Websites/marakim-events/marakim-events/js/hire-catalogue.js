// ===================================================
// Hire Catalogue — filtering + enquiry list
// Uses loadEnquiry()/saveEnquiry() from enquiry-store.js
// so selections carry through to the Quote Calculator.
// ===================================================

(function () {
  const filtersWrap = document.getElementById('categoryFilters');
  const grid = document.getElementById('hireGrid');
  const enquiryList = document.getElementById('enquiryList');
  const enquiryEmpty = document.getElementById('enquiryEmpty');
  const clearBtn = document.getElementById('clearEnquiry');
  const customForm = document.getElementById('customRequestForm');

  const categoryKeys = Object.keys(HIRE_DATA);
  let activeCategory = categoryKeys[0];

  // --- Filters ---
  function renderFilters() {
    filtersWrap.innerHTML = '';
    categoryKeys.forEach(key => {
      const btn = document.createElement('button');
      btn.className = 'filter-btn' + (key === activeCategory ? ' active' : '');
      btn.textContent = HIRE_DATA[key].label;
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', key === activeCategory);
      btn.addEventListener('click', () => {
        activeCategory = key;
        renderFilters();
        renderGrid();
      });
      filtersWrap.appendChild(btn);
    });
  }

  // --- Grid ---
  function renderGrid() {
    grid.innerHTML = '';
    HIRE_DATA[activeCategory].items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'hire-card';
      card.innerHTML = `
        <img src="${item.image}" alt="${item.name}" loading="lazy">
        <div class="hire-card-body">
          <h3>${item.name}</h3>
          <p class="hire-price">R${item.price} <span>${item.unit}</span></p>
          <div class="hire-card-actions">
            <input type="number" class="qty-input" min="1" value="1" aria-label="Quantity for ${item.name}">
            <button type="button" class="btn btn-primary btn-small">Add to Enquiry</button>
          </div>
        </div>
      `;
      const qtyInput = card.querySelector('.qty-input');
      const addBtn = card.querySelector('.btn-small');
      addBtn.addEventListener('click', () => {
        const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
        addItem({ id: item.id, name: item.name, price: item.price, unit: item.unit, qty, custom: false });
        flashButton(addBtn);
      });
      grid.appendChild(card);
    });
  }

  function flashButton(btn) {
    const original = btn.textContent;
    btn.textContent = 'Added ✓';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
    }, 900);
  }

  // --- Enquiry ---
  function addItem(newItem) {
    const list = loadEnquiry();
    const existing = list.find(i => i.id === newItem.id);
    if (existing) {
      existing.qty += newItem.qty;
    } else {
      list.push(newItem);
    }
    saveEnquiry(list);
    renderEnquiry();
  }

  function removeItem(id) {
    const list = loadEnquiry().filter(i => i.id !== id);
    saveEnquiry(list);
    renderEnquiry();
  }

  function renderEnquiry() {
    const list = loadEnquiry();
    enquiryList.innerHTML = '';

    if (list.length === 0) {
      enquiryEmpty.style.display = 'block';
      enquiryList.style.display = 'none';
      return;
    }

    enquiryEmpty.style.display = 'none';
    enquiryList.style.display = 'block';

    list.forEach(item => {
      const li = document.createElement('li');
      li.className = 'enquiry-item';
      li.innerHTML = `
        <div>
          <span class="enquiry-item-name">${item.name}${item.custom ? ' <em>(custom)</em>' : ''}</span>
          <span class="enquiry-item-qty">Qty: ${item.qty}${item.note ? ` &middot; ${item.note}` : ''}</span>
        </div>
        <button type="button" class="remove-btn" aria-label="Remove ${item.name}">&times;</button>
      `;
      li.querySelector('.remove-btn').addEventListener('click', () => removeItem(item.id));
      enquiryList.appendChild(li);
    });
  }

  clearBtn.addEventListener('click', () => {
    saveEnquiry([]);
    renderEnquiry();
  });

  // --- Custom item request ---
  customForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('customItemName').value.trim();
    const qty = Math.max(1, parseInt(document.getElementById('customItemQty').value, 10) || 1);
    const note = document.getElementById('customItemNote').value.trim();
    if (!name) return;

    addItem({
      id: 'custom-' + Date.now(),
      name,
      price: null,
      unit: 'Price to be confirmed',
      qty,
      note,
      custom: true
    });

    customForm.reset();
    document.getElementById('customItemQty').value = 1;
  });

  renderFilters();
  renderGrid();
  renderEnquiry();
})();
