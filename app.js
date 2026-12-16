(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const catanMainImg = document.getElementById('catanMainImg');
  const catanCaption = document.getElementById('catanCaption');
  const catanMediaBadge = document.getElementById('catanMediaBadge');
  const catanThumbs = document.getElementById('catanThumbs');
  const catanStageTrigger = document.getElementById('catanStageTrigger');
  const catanModeDetail = document.getElementById('catanModeDetail');
  const catanArchGrid = document.getElementById('catanArchGrid');
  const featuredModsGrid = document.getElementById('featuredModsGrid');
  const otherModsGrid = document.getElementById('otherModsGrid');

  const modal = document.getElementById('caseModal');
  const modalBody = document.getElementById('modalBody');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');

  function setCatanMedia(index) {
    const item = data.catan.media[index];
    if (!item) return;
    catanMainImg.src = item.src;
    catanMainImg.alt = item.label + ' — Catan Online';
    catanCaption.textContent = item.caption;
    catanMediaBadge.textContent = item.badge;
    catanMediaBadge.classList.toggle('is-gif', Boolean(item.isGif));
    catanThumbs.querySelectorAll('.thumb-btn').forEach((btn, i) => {
      btn.classList.toggle('active', i === index);
    });
  }

  function renderCatanThumbs() {
    catanThumbs.innerHTML = data.catan.media
      .map(
        (m, idx) => `
          <button type="button" class="thumb-btn ${idx === 0 ? 'active' : ''}" data-catan-idx="${idx}">
            <img src="${m.thumb}" alt="${m.label}" loading="lazy" />
            <span>${m.label}</span>
          </button>
        `
      )
      .join('');

    catanThumbs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-catan-idx]');
      if (!btn) return;
      setCatanMedia(Number(btn.dataset.catanIdx));
    });
    setCatanMedia(0);
  }

  function renderCatanMode(modeKey) {
    const mode = data.catan.modes[modeKey];
    if (!mode) return;
    catanModeDetail.innerHTML = `
      <h4>${mode.title}</h4>
      <dl class="design-triad">
        <div>
          <dt>Vấn đề thiết kế</dt>
          <dd>${mode.problem}</dd>
        </div>
        <div>
          <dt>Cơ chế áp dụng</dt>
          <dd>${mode.mechanism}</dd>
        </div>
        <div>
          <dt>Đánh đổi &amp; Cân bằng</dt>
          <dd>${mode.tradeoff}</dd>
        </div>
      </dl>
      <div class="rule-cards">
        ${mode.rules
          .map(
            (r) => `
              <div class="rule-card">
                <strong>${r.label}</strong>
                <p>${r.desc}</p>
              </div>
            `
          )
          .join('')}
      </div>
    `;

    document.querySelectorAll('.tab-btn[data-mode]').forEach((btn) => {
      const active = btn.dataset.mode === modeKey;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function renderCatanArchitecture() {
    catanArchGrid.innerHTML = data.catan.architecture
      .map(
        (item) => `
          <div class="arch-note">
            <strong>${item.title}</strong>
            <p>${item.detail}</p>
          </div>
        `
      )
      .join('');
  }

  function renderFeaturedMods() {
    featuredModsGrid.innerHTML = data.featuredMods
      .map((mod) => {
        const slides = [mod.defaultMedia, ...mod.screenshots];
        return `
          <article class="mod-card" data-mod-id="${mod.id}">
            <div class="featured-head">
              <div class="mod-identity">
                <span class="mod-icon-box">
                  <img src="${mod.icon}" alt="Biểu tượng ${mod.name}" class="mod-icon" />
                </span>
                <div>
                  <h3>${mod.name}</h3>
                  <p class="mod-tagline">${mod.tagline}</p>
                </div>
              </div>
              <div class="pill-row">
                ${mod.tags.map((t) => `<span class="pill">${t}</span>`).join('')}
              </div>
            </div>

            <div class="media-panel">
              <div class="preview-frame preview-clickable" data-zoom-mod="${mod.id}" role="button" tabindex="0" aria-label="Phóng to ảnh ${mod.name}">
                <img
                  src="${slides[0].src}"
                  alt="${mod.name} — ${slides[0].label}"
                  class="mod-main-img"
                  loading="eager"
                />
                <span class="media-badge is-gif">${slides[0].badge}</span>
                <span class="zoom-hint">Phóng to ↗</span>
              </div>
              <p class="media-caption">${slides[0].caption}</p>
              <div class="thumb-strip mod-thumbs">
                ${slides
                  .map(
                    (s, i) => `
                      <button type="button" class="thumb-btn ${i === 0 ? 'active' : ''}" data-slide-idx="${i}">
                        <span>${s.label}</span>
                      </button>
                    `
                  )
                  .join('')}
              </div>
            </div>

            <dl class="design-triad compact">
              ${mod.designRows
                .map(
                  (row) => `
                    <div>
                      <dt>${row.k}</dt>
                      <dd>${row.v}</dd>
                    </div>
                  `
                )
                .join('')}
            </dl>

            <div class="card-actions">
              <button type="button" class="btn btn-primary btn-sm" data-open-modal="featured" data-id="${mod.id}">
                Chi tiết thiết kế &amp; kỹ thuật
              </button>
              <a href="${mod.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                Mã nguồn ↗
              </a>
            </div>
          </article>
        `;
      })
      .join('');

    featuredModsGrid.addEventListener('click', (e) => {
      const thumb = e.target.closest('[data-slide-idx]');
      if (thumb) {
        const card = thumb.closest('.mod-card');
        const mod = data.featuredMods.find((m) => m.id === card.dataset.modId);
        if (!mod) return;
        const slides = [mod.defaultMedia, ...mod.screenshots];
        const idx = Number(thumb.dataset.slideIdx);
        const slide = slides[idx];
        if (!slide) return;
        const img = card.querySelector('.mod-main-img');
        const cap = card.querySelector('.media-caption');
        const badge = card.querySelector('.media-badge');
        img.src = slide.src;
        img.alt = `${mod.name} — ${slide.label}`;
        cap.textContent = slide.caption;
        badge.textContent = slide.badge || 'Ảnh chụp';
        badge.classList.toggle('is-gif', Boolean(idx === 0));
        card.querySelectorAll('[data-slide-idx]').forEach((b, i) => {
          b.classList.toggle('active', i === idx);
        });
        return;
      }

      const zoom = e.target.closest('[data-zoom-mod]');
      if (zoom) {
        const card = zoom.closest('.mod-card');
        const img = card.querySelector('.mod-main-img');
        const cap = card.querySelector('.media-caption');
        openLightbox(img.src, cap.textContent);
      }
    });
  }

  function renderOtherMods() {
    otherModsGrid.innerHTML = data.otherMods
      .map(
        (mod) => `
          <article class="showcase-card">
            <div class="preview-frame preview-clickable" data-lightbox-src="${mod.gif}" data-lightbox-cap="${mod.name} — ${mod.summary}" role="button" tabindex="0" aria-label="Phóng to GIF ${mod.name}">
              <img src="${mod.gif}" alt="GIF gameplay ${mod.name}" loading="lazy" />
              <span class="media-badge is-gif">GIF Thực tế</span>
              <span class="zoom-hint">Phóng to ↗</span>
            </div>
            <div class="showcase-body">
              <div class="showcase-head">
                <div class="mod-identity">
                  <span class="mod-icon-box">
                    <img src="${mod.icon}" alt="Biểu tượng ${mod.name}" class="mod-icon" />
                  </span>
                  <div>
                    <h3>${mod.name}</h3>
                    <span class="pill">${mod.tag}</span>
                  </div>
                </div>
              </div>
              <p class="showcase-summary">${mod.summary}</p>
              <div class="card-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-open-modal="other" data-id="${mod.id}">
                  Phân tích &amp; Ảnh tĩnh
                </button>
                <a href="${mod.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">
                  Mã nguồn ↗
                </a>
              </div>
            </div>
          </article>
        `
      )
      .join('');
  }

  function openModal(group, id) {
    const list = group === 'featured' ? data.featuredMods : data.otherMods;
    const item = list.find((m) => m.id === id);
    if (!item) return;

    const shots = item.screenshots || [];
    modalBody.innerHTML = `
      <div class="modal-head">
        <div class="mod-identity">
          <span class="mod-icon-box">
            <img src="${item.icon}" alt="${item.name}" class="mod-icon" />
          </span>
          <div>
            <h2 id="modalTitle">${item.name}</h2>
            <p class="modal-sub">${item.modal.subtitle}</p>
          </div>
        </div>
        <a href="${item.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          Mở trên GitHub ↗
        </a>
      </div>

      <div class="modal-columns">
        <div class="modal-block">
          <h3>Cơ chế trọng tâm &amp; Kiến trúc</h3>
          <ul class="bullet-list">
            ${item.modal.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
        </div>
        <div class="modal-block">
          <h3>Ý đồ thiết kế &amp; Độ cân bằng</h3>
          <ul class="bullet-list">
            ${item.modal.details.map((d) => `<li>${d}</li>`).join('')}
          </ul>
        </div>
      </div>

      ${
        shots.length
          ? `
            <div class="modal-gallery-head">
              <h3>Ảnh chụp chi tiết</h3>
              <span>Nhấn vào từng ảnh để phóng to</span>
            </div>
            <div class="modal-gallery">
              ${shots
                .map(
                  (s) => `
                    <figure class="modal-shot" data-lightbox-src="${s.src}" data-lightbox-cap="${s.caption}" role="button" tabindex="0">
                      <img src="${s.src}" alt="${s.label}" loading="lazy" />
                      <figcaption><strong>${s.label}</strong> — ${s.caption}</figcaption>
                    </figure>
                  `
                )
                .join('')}
            </div>
          `
          : ''
      }
    `;

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeModal() {
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || 'Ảnh xem chi tiết';
    lightboxCaption.textContent = caption || '';
    lightbox.hidden = false;
    lightbox.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.removeAttribute('src');
  }

  document.querySelectorAll('.tab-btn[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => renderCatanMode(btn.dataset.mode));
  });

  catanStageTrigger.addEventListener('click', () => {
    openLightbox(catanMainImg.src, catanCaption.textContent);
  });

  document.addEventListener('click', (e) => {
    const modalBtn = e.target.closest('[data-open-modal]');
    if (modalBtn) {
      openModal(modalBtn.dataset.openModal, modalBtn.dataset.id);
      return;
    }

    const lbTrigger = e.target.closest('[data-lightbox-src]');
    if (lbTrigger) {
      openLightbox(lbTrigger.dataset.lightboxSrc, lbTrigger.dataset.lightboxCap);
      return;
    }

    if (e.target.dataset.closeModal === 'true') closeModal();
    if (e.target.dataset.closeLightbox === 'true') closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!lightbox.hidden) closeLightbox();
      else if (!modal.hidden) closeModal();
    } else if (e.key === 'Enter') {
      const target = document.activeElement;
      if (target && (target.id === 'catanStageTrigger' || target.dataset.zoomMod || target.dataset.lightboxSrc)) {
        target.click();
      }
    }
  });

  modalCloseBtn.addEventListener('click', closeModal);
  lightboxCloseBtn.addEventListener('click', closeLightbox);

  renderCatanThumbs();
  renderCatanMode('classic');
  renderCatanArchitecture();
  renderFeaturedMods();
  renderOtherMods();
})();
