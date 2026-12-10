// ===================================================
// Populates pages/service.html using SERVICES_DATA
// based on the ?type= query parameter.
// ===================================================

(function () {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('type');
  const data = SERVICES_DATA[slug];

  const main = document.querySelector('main');

  if (!data) {
    // Unknown or missing category — show a friendly fallback instead of a blank page.
    main.innerHTML = `
      <section class="category-not-found">
        <h1>We couldn't find that page</h1>
        <p>The event category you're looking for doesn't exist. Take a look at everything we offer instead.</p>
        <a href="../index.html#services" class="btn btn-primary">View All Services</a>
      </section>
    `;
    return;
  }

  // --- Text content & meta ---
  document.title = `${data.name} | MarakiM Events`;
  document.getElementById('pageDescription').setAttribute('content', data.description);
  document.getElementById('breadcrumbCurrent').textContent = data.name;
  document.getElementById('categoryName').textContent = data.name;
  document.getElementById('categoryTagline').textContent = data.tagline;
  document.getElementById('categoryDescription').textContent = data.description;
  document.getElementById('categoryHero').style.backgroundImage = `url('${data.heroImage}')`;
  document.getElementById('quoteBannerText').textContent = `Get a quote for your ${data.name.toLowerCase()}.`;
  document.getElementById('quoteBannerLink').href = `quotes.html?type=${slug}`;

  // --- What's included ---
  const includesList = document.getElementById('includesList');
  data.includes.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    includesList.appendChild(li);
  });

  // --- Gallery ---
  const galleryGrid = document.getElementById('galleryGrid');
  data.gallery.forEach(photo => {
    const item = document.createElement('button');
    item.className = 'gallery-item';
    item.setAttribute('aria-label', `Open larger image: ${photo.alt}`);
    item.innerHTML = `<img src="${photo.src}" alt="${photo.alt}" loading="lazy">`;
    item.addEventListener('click', () => openLightbox(photo.src, photo.alt));
    galleryGrid.appendChild(item);
  });

  // --- Related services (everything except the current category) ---
  const relatedGrid = document.getElementById('relatedGrid');
  Object.keys(SERVICES_DATA)
    .filter(key => key !== slug)
    .forEach(key => {
      const related = SERVICES_DATA[key];
      const card = document.createElement('a');
      card.className = 'related-card';
      card.href = `service.html?type=${key}`;
      card.innerHTML = `
        <img src="${related.gallery[0].src}" alt="${related.name}" loading="lazy">
        <span>${related.name}</span>
      `;
      relatedGrid.appendChild(card);
    });

  // --- Lightbox ---
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(src, alt) {
    lightboxImage.src = src;
    lightboxImage.alt = alt;
    lightbox.hidden = false;
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImage.src = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
  });
})();
