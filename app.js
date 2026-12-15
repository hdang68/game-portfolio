(() => {
  const { PROFILE, DESIGN_PILLARS, CATAN, FEATURED_MODS, OTHER_MODS } = window.PORTFOLIO_DATA;

  const statsGrid = document.getElementById('statsGrid');
  const pillarsGrid = document.getElementById('pillarsGrid');
  const catanModeDetail = document.getElementById('catanModeDetail');
  const catanArchGrid = document.getElementById('catanArchGrid');
  const catanMainImg = document.getElementById('catanMainImg');
  const catanMainCap = document.getElementById('catanMainCap');
  const catanThumbs = document.getElementById('catanThumbs');
  const featuredModsGrid = document.getElementById('featuredModsGrid');
  const otherModsGrid = document.getElementById('otherModsGrid');

  const caseModal = document.getElementById('caseModal');
  const modalKicker = document.getElementById('modalKicker');
  const modalTitle = document.getElementById('modalTitle');
  const modalSub = document.getElementById('modalSub');
  const modalBody = document.getElementById('modalBody');

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  function renderStats() {
    statsGrid.innerHTML = PROFILE.stats
      .map(
        (s) => `
        <div class="stat-card">
          <div class="stat-value">${s.value}</div>
          <div class="stat-label">${s.label}</div>
          ${s.sub ? `<div class="stat-sub">${s.sub}</div>` : ''}
        </div>`
      )
      .join('');
  }

  function renderDesignPillars() {
    if (!pillarsGrid || !Array.isArray(DESIGN_PILLARS)) return;
    pillarsGrid.innerHTML = DESIGN_PILLARS.map(
      (p) => `
      <article class="pillar-card">
        <div class="pillar-tag">${p.domain}</div>
        <h3>${p.title}</h3>
        <p class="pillar-block"><strong>Bài toán:</strong> ${p.problem}</p>
        <p class="pillar-block"><strong>Cơ chế &amp; Logic:</strong> ${p.logic}</p>
        <div class="pillar-foot">${p.project}</div>
      </article>`
    ).join('');
  }

  function renderCatanMode(key) {
    const mode = CATAN.modes[key] || CATAN.modes.classic;
    catanModeDetail.innerHTML = `
      <h4>${mode.title}</h4>
      <ul>${mode.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
    `;
  }

  function renderCatanArchitecture() {
    if (!catanArchGrid || !Array.isArray(CATAN.architecture)) return;
    catanArchGrid.innerHTML = CATAN.architecture
      .map(
        (item) => `
        <div class="catan-arch-item">
          <strong>${item.title}</strong>
          <p>${item.detail}</p>
        </div>`
      )
      .join('');
  }

  function renderCatanPreview(shotId = 'board') {
    const shot = CATAN.screenshots.find((s) => s.id === shotId) || CATAN.screenshots[0];
    catanMainImg.src = shot.src;
    catanMainImg.alt = shot.label;
    catanMainImg.dataset.lightboxSrc = shot.src;
    catanMainImg.dataset.lightboxCap = shot.caption;
    catanMainCap.textContent = shot.caption;

    catanThumbs.innerHTML = CATAN.screenshots
      .map(
        (s) => `
        <button type="button" class="thumb-btn ${s.id === shot.id ? 'active' : ''}" data-catan-shot="${s.id}">
          ${s.label}
        </button>`
      )
      .join('');
  }

  function renderFeaturedMods() {
    featuredModsGrid.innerHTML = FEATURED_MODS.map((mod) => {
      const first = mod.screenshots[0];
      return `
        <article class="featured-mod-card" data-featured-id="${mod.id}">
          <div class="featured-head">
            <div class="featured-title-wrap">
              <img class="mod-icon-sq" src="${mod.icon}" alt="Icon ${mod.name}" />
              <div>
                <h3 style="font-size: 1.2rem;">${mod.name}</h3>
                <div class="featured-sub">${mod.subtitle}</div>
              </div>
            </div>
            <a href="${mod.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">GitHub ↗</a>
          </div>

          <div class="featured-gallery">
            <div class="preview-frame">
              <img
                class="featured-main-img"
                src="${first.src}"
                alt="${mod.name}"
                data-lightbox-src="${first.src}"
                data-lightbox-cap="${first.caption}"
              />
              <div class="preview-caption featured-main-cap">${first.caption}</div>
            </div>
            <div class="featured-gallery-thumbs">
              ${mod.screenshots
                .map(
                  (s, idx) => `
                  <button
                    type="button"
                    class="${idx === 0 ? 'active' : ''}"
                    data-mod-shot="${mod.id}:${idx}"
                  >
                    Ảnh ${idx + 1}
                  </button>`
                )
                .join('')}
            </div>
          </div>

          <div class="mod-metrics">
            <div><strong>${mod.designPillars[0].value}</strong><span>${mod.designPillars[0].label}</span></div>
            <div><strong>${mod.designPillars[1].value}</strong><span>${mod.designPillars[1].label}</span></div>
            <div><strong>${mod.designPillars[2].value}</strong><span>${mod.designPillars[2].label}</span></div>
          </div>

          <div class="badge-row" style="margin-bottom: 0;">
            ${mod.tags.map((t) => `<span class="pill emerald">${t}</span>`).join('')}
          </div>

          <ul class="bullet-list">
            ${mod.bullets.map((b) => `<li>${b}</li>`).join('')}
          </ul>

          <div class="action-row" style="justify-content: space-between; margin-top: auto;">
            <span style="font-family: var(--font-mono); font-size: 0.74rem; color: var(--text-dim);">${mod.metrics.loc} LOC • ${mod.metrics.java} Java • ${mod.metrics.mixins} Mixin</span>
            <button type="button" class="btn btn-secondary btn-sm" data-open-id="${mod.id}">Phân tích Logic</button>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderOtherMods() {
    otherModsGrid.innerHTML = OTHER_MODS.map(
      (mod) => {
        const thumb = mod.screenshots && mod.screenshots[0];
        return `
      <article class="compact-card">
        <div class="compact-head">
          <img class="compact-icon" src="${mod.icon}" alt="Icon ${mod.name}" />
          <div>
            <h3 style="font-size: 0.98rem;">${mod.name}</h3>
            <div class="compact-meta">${mod.metrics.loc} LOC • ${mod.metrics.java} file</div>
          </div>
        </div>
        ${
          thumb
            ? `<img class="compact-thumb" src="${thumb.src}" alt="${thumb.caption}" data-lightbox-src="${thumb.src}" data-lightbox-cap="${thumb.caption}" />`
            : ''
        }
        <p class="compact-summary">${mod.summary}</p>
        <div class="action-row" style="justify-content: space-between;">
          <a href="${mod.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">GitHub ↗</a>
          <button type="button" class="btn btn-secondary btn-sm" data-open-id="${mod.id}">Chi tiết (${(mod.screenshots || []).length} ảnh)</button>
        </div>
      </article>`;
      }
    ).join('');
  }

  function openModal(item, isCatan = false) {
    modalKicker.textContent = isCatan ? 'Web Game • Node.js / Socket.IO' : `Minecraft 1.21.1 • ${item.metrics.jar}`;
    modalTitle.textContent = isCatan ? item.title : item.name;
    modalSub.textContent = isCatan
      ? item.subtitle
      : `${item.metrics.java} file Java • ${item.metrics.loc} dòng • ${item.metrics.mixins} Mixin`;

    const gallery = isCatan ? CATAN.screenshots : item.screenshots || [];
    const galleryHtml = gallery.length
      ? `<div class="modal-gallery">
          ${gallery
            .map(
              (g) => `
            <figure>
              <img src="${g.src}" alt="${g.caption}" data-lightbox-src="${g.src}" data-lightbox-cap="${g.caption}" />
              <figcaption>${g.caption}</figcaption>
            </figure>`
            )
            .join('')}
        </div>`
      : '';

    modalBody.innerHTML = `
      ${galleryHtml}
      <div class="modal-columns">
        <div class="modal-box">
          <h4>Bài toán thiết kế &amp; Logic xử lý</h4>
          <ul>${item.whatIDid.map((x) => `<li>${x}</li>`).join('')}</ul>
        </div>
        <div class="modal-box">
          <h4>Kiểm chứng &amp; Triển khai</h4>
          <ul>${item.notes.map((n) => `<li>${n}</li>`).join('')}</ul>
        </div>
      </div>
      <div class="cmd-box">
        <span>${item.command}</span>
        <div class="action-row">
          <a href="${item.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Mở GitHub ↗</a>
          <button type="button" class="btn btn-secondary btn-sm" data-copy="${item.command}">Copy</button>
        </div>
      </div>
    `;
    caseModal.classList.add('open');
  }

  function openLightbox(src, cap) {
    lightboxImg.src = src;
    lightboxImg.alt = cap || '';
    lightboxCaption.textContent = cap || '';
    lightbox.classList.add('open');
  }

  document.querySelectorAll('.mode-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mode-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCatanMode(btn.dataset.mode);
    });
  });

  document.getElementById('btnOpenCatanModal').addEventListener('click', () => {
    openModal(CATAN.caseStudy, true);
  });

  document.getElementById('btnCloseModal').addEventListener('click', () => caseModal.classList.remove('open'));
  caseModal.addEventListener('click', (e) => {
    if (e.target === caseModal) caseModal.classList.remove('open');
  });

  document.getElementById('btnCloseLightbox').addEventListener('click', () => lightbox.classList.remove('open'));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('open');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox.classList.contains('open')) lightbox.classList.remove('open');
      else if (caseModal.classList.contains('open')) caseModal.classList.remove('open');
    }
  });

  document.addEventListener('click', async (e) => {
    const catanThumb = e.target.closest('[data-catan-shot]');
    if (catanThumb) {
      renderCatanPreview(catanThumb.dataset.catanShot);
      return;
    }

    const modShotBtn = e.target.closest('[data-mod-shot]');
    if (modShotBtn) {
      const [modId, idxStr] = modShotBtn.dataset.modShot.split(':');
      const mod = FEATURED_MODS.find((m) => m.id === modId);
      const idx = Number(idxStr);
      if (mod && mod.screenshots[idx]) {
        const card = modShotBtn.closest('[data-featured-id]');
        const img = card.querySelector('.featured-main-img');
        const cap = card.querySelector('.featured-main-cap');
        img.src = mod.screenshots[idx].src;
        img.dataset.lightboxSrc = mod.screenshots[idx].src;
        img.dataset.lightboxCap = mod.screenshots[idx].caption;
        cap.textContent = mod.screenshots[idx].caption;
        card.querySelectorAll('[data-mod-shot]').forEach((b) => b.classList.remove('active'));
        modShotBtn.classList.add('active');
      }
      return;
    }

    const openBtn = e.target.closest('[data-open-id]');
    if (openBtn) {
      const allMods = [...FEATURED_MODS, ...OTHER_MODS];
      const mod = allMods.find((m) => m.id === openBtn.dataset.openId);
      if (mod) openModal(mod, false);
      return;
    }

    const lbImg = e.target.closest('[data-lightbox-src]');
    if (lbImg) {
      openLightbox(lbImg.dataset.lightboxSrc, lbImg.dataset.lightboxCap);
      return;
    }

    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      const text = copyBtn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        const prev = copyBtn.textContent;
        copyBtn.textContent = 'Đã copy';
        setTimeout(() => {
          copyBtn.textContent = prev;
        }, 1200);
      } catch {
        window.prompt('Copy lệnh:', text);
      }
    }
  });

  renderStats();
  renderDesignPillars();
  renderCatanMode('classic');
  renderCatanArchitecture();
  renderCatanPreview('board');
  renderFeaturedMods();
  renderOtherMods();
})();
