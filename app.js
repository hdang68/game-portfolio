(() => {
  const { PORTFOLIO_PROFILE, CATAN_MODES, CATAN_CASE_STUDY, MINECRAFT_MODS } = window.PORTFOLIO_DATA;

const statsGrid = document.getElementById('statsGrid');
const catanModeDetail = document.getElementById('catanModeDetail');
const modsGrid = document.getElementById('modsGrid');
const caseModal = document.getElementById('caseModal');
const modalKicker = document.getElementById('modalKicker');
const modalTitle = document.getElementById('modalTitle');
const modalSub = document.getElementById('modalSub');
const modalBody = document.getElementById('modalBody');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');

function renderStats() {
  statsGrid.innerHTML = PORTFOLIO_PROFILE.stats
    .map(
      (s) => `
      <div class="stat-card">
        <div class="stat-value">${s.value}</div>
        <div class="stat-label">${s.label}</div>
      </div>`
    )
    .join('');
}

function renderCatanMode(modeKey) {
  const mode = CATAN_MODES[modeKey] || CATAN_MODES.classic;
  catanModeDetail.innerHTML = `
    <h4>${mode.title}</h4>
    <ul>
      ${mode.bullets.map((b) => `<li>${b}</li>`).join('')}
    </ul>
  `;
}

function renderMods(filter = 'all') {
  const items = filter === 'all' ? MINECRAFT_MODS : MINECRAFT_MODS.filter((m) => m.category === filter);

  modsGrid.innerHTML = items
    .map((mod) => {
      const heroShot = mod.screenshots[0];
      const mediaHtml = heroShot
        ? `<img class="shot" src="${heroShot.src}" alt="${mod.name}" data-lightbox-src="${heroShot.src}" data-lightbox-cap="${heroShot.caption}" />
           <div class="mod-icon-badge" title="${mod.name}">
             <img src="${mod.icon}" alt="Icon ${mod.name}" />
           </div>`
        : `<div class="mod-media-fallback">
            <div class="fallback-top">
              <img class="fallback-icon" src="${mod.icon}" alt="Icon ${mod.name}" />
              <div class="fallback-tag">CLIENT RENDER MIXINS &amp; EVENT DIRECTOR</div>
            </div>
            <div class="fallback-list">
              ${(mod.fallbackMixins || []).map((x) => `<span>${x}</span>`).join('')}
            </div>
            <div style="font-size: 0.72rem; color: var(--text-muted);">Hiển thị module cốt lõi từ mã nguồn</div>
          </div>`;

      return `
        <article class="mod-card">
          <div class="mod-media">
            ${mediaHtml}
          </div>
          <div class="mod-body">
            <div class="mod-header-row">
              <h3 class="mod-title">${mod.name}</h3>
              <span class="mod-jar">${mod.categoryLabel}</span>
            </div>
            <p class="mod-subtitle">${mod.tagline}</p>

            <div class="mod-metrics">
              <div><strong>${mod.metrics.loc}</strong><span>Java LOC</span></div>
              <div><strong>${mod.metrics.javaFiles}</strong><span>Java Files</span></div>
              <div><strong>${mod.metrics.mixins}</strong><span>Mixins</span></div>
            </div>

            <div class="badge-row" style="margin-bottom: 0.85rem;">
              ${mod.tags.map((t) => `<span class="pill">${t}</span>`).join('')}
            </div>

            <div class="mod-footer">
              <span class="mod-footer-jar" title="${mod.metrics.jar}">${mod.metrics.jar}</span>
              <button type="button" class="btn btn-secondary btn-sm" data-mod-id="${mod.id}">Case Study</button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function openCaseStudy(item, isCatan = false) {
  modalKicker.textContent = isCatan ? 'Flagship #1 • Real-Time Multiplayer Web Game' : `Minecraft 1.21.1 Fabric Mod • ${item.metrics.jar}`;
  modalTitle.textContent = isCatan ? item.title : `${item.name} — ${item.tagline}`;
  modalSub.textContent = isCatan
    ? item.subtitle
    : `${item.metrics.javaFiles} Java files • ${item.metrics.loc} LOC • ${item.metrics.mixins} Mixin files • ${item.metrics.resources} resource files`;

  const gallery = isCatan ? item.gallery : item.screenshots;
  const galleryHtml =
    gallery && gallery.length > 0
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
        <h4>Bài toán &amp; Thách thức</h4>
        <ul>${item.problem.map((p) => `<li>${p}</li>`).join('')}</ul>
      </div>
      <div class="modal-box">
        <h4>Kiến trúc &amp; Giải pháp triển khai</h4>
        <ul>${item.architecture.map((a) => `<li>${a}</li>`).join('')}</ul>
      </div>
    </div>
    <div class="cmd-box">
      <span>${item.command}</span>
      <button type="button" class="btn btn-secondary btn-sm" data-copy="${item.command}">Sao chép lệnh</button>
    </div>
  `;

  caseModal.classList.add('open');
}

function closeModal() {
  caseModal.classList.remove('open');
}

function openLightbox(src, cap) {
  lightboxImg.src = src;
  lightboxImg.alt = cap || 'Ảnh minh họa dự án';
  lightboxCaption.textContent = cap || '';
  lightbox.classList.add('open');
}

function closeLightbox() {
  lightbox.classList.remove('open');
}

// Event bindings
document.querySelectorAll('.mode-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mode-tab').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderCatanMode(btn.dataset.mode);
  });
});

document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderMods(btn.dataset.filter);
  });
});

document.getElementById('btnOpenCatanModal').addEventListener('click', () => {
  openCaseStudy(CATAN_CASE_STUDY, true);
});

document.getElementById('btnCloseModal').addEventListener('click', closeModal);
caseModal.addEventListener('click', (e) => {
  if (e.target === caseModal) closeModal();
});

document.getElementById('btnCloseLightbox').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (lightbox.classList.contains('open')) closeLightbox();
    else if (caseModal.classList.contains('open')) closeModal();
  }
});

document.addEventListener('click', async (e) => {
  const modBtn = e.target.closest('[data-mod-id]');
  if (modBtn) {
    const found = MINECRAFT_MODS.find((m) => m.id === modBtn.dataset.modId);
    if (found) openCaseStudy(found, false);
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
      copyBtn.textContent = 'Đã sao chép!';
      setTimeout(() => {
        copyBtn.textContent = prev;
      }, 1500);
    } catch {
      // Clipboard fallback when opened via file:// without permissions
      window.prompt('Sao chép lệnh bên dưới:', text);
    }
  }
});

renderStats();
renderCatanMode('classic');
renderMods('all');
})();
