/* =========================================================
   3D Celebration Card & Video Studio — Controller
   Handles ALL dynamic fields, live 3D iframe sync, client-side
   image optimization, custom 1200x630 WhatsApp OG preview
   generation, Cloudflare Dynamic Publishing, Single-File
   Offline HTML compilation, and 9:16 / 16:9 Video Export!
   ========================================================= */
(function () {
  const CLOUD_API = 'https://cardstudio.dprabu73.workers.dev';
  const STORAGE_KEY = 'cardstudio_autosave_v2';

  function slugify(str) {
    return String(str || 'celebration')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'celebration';
  }

  // Client-side image resize + compression (handles modern EXIF orientation cleanly via createImageBitmap/Image)
  function optimizeImageFile(file, maxDim = 800, quality = 0.84) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read file'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Invalid image'));
        img.onload = () => {
          const sw = img.naturalWidth || img.width;
          const sh = img.naturalHeight || img.height;
          const scale = Math.min(1, maxDim / Math.max(sw, sh));
          const dw = Math.max(1, Math.round(sw * scale));
          const dh = Math.max(1, Math.round(sh * scale));
          const c = document.createElement('canvas');
          c.width = dw; c.height = dh;
          const ctx = c.getContext('2d');
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, dw, dh);
          const dataUrl = c.toDataURL('image/jpeg', quality);
          resolve({
            src: dataUrl,
            w: dw,
            h: dh,
            aspect: Number((dw / dh).toFixed(4))
          });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // Generate crisp 1200x630 WhatsApp Status Open Graph preview JPEG on the fly for ANY dynamic card!
  async function generateOgPreviewDataUrl(cfg) {
    const c = document.createElement('canvas');
    c.width = 1200; c.height = 630;
    const ctx = c.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 1200, 630);
    grad.addColorStop(0, cfg.colors.bgMid || '#0e224b');
    grad.addColorStop(1, cfg.colors.bgDeep || '#050b1b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1200, 630);

    // Outer gold border
    ctx.strokeStyle = cfg.colors.accent || '#f5c34b';
    ctx.lineWidth = 4;
    ctx.strokeRect(18, 18, 1164, 594);

    // Left hero photo frame
    const fx = 52, fy = 42, fw = 468, fh = 546;
    ctx.strokeStyle = cfg.colors.accent || '#f5c34b';
    ctx.lineWidth = 7;
    ctx.strokeRect(fx - 4, fy - 4, fw + 8, fh + 8);

    if (cfg.heroPhoto && cfg.heroPhoto.src) {
      await new Promise((res) => {
        const img = new Image();
        img.onload = () => {
          const ia = img.width / Math.max(1, img.height);
          const ba = fw / fh;
          let sx = 0, sy = 0, sw = img.width, sh = img.height;
          if (ia > ba) { sw = img.height * ba; sx = (img.width - sw) / 2; }
          else { sh = img.width / ba; sy = (img.height - sh) * 0.28; }
          ctx.drawImage(img, sx, sy, sw, sh, fx, fy, fw, fh);
          res();
        };
        img.onerror = res;
        img.src = cfg.heroPhoto.src;
      });
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(fx, fy, fw, fh);
      ctx.fillStyle = cfg.colors.accent || '#f5c34b';
      ctx.font = 'bold 140px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(cfg.heroNumber || '★', fx + fw / 2, fy + fh / 2 + 45);
    }

    // Right dynamic typography
    ctx.textAlign = 'left';
    ctx.fillStyle = cfg.colors.accent || '#f5c34b';
    ctx.font = 'bold 21px sans-serif';
    ctx.fillText('INTERACTIVE 3D CELEBRATION CARD', 572, 134);

    ctx.fillStyle = cfg.colors.accentBright || '#fff4c4';
    ctx.font = 'italic 44px Georgia, serif';
    ctx.fillText(cfg.greeting || 'Happy Birthday', 572, 206, 580);

    ctx.fillStyle = cfg.colors.accent || '#f5c34b';
    ctx.font = 'bold 62px Georgia, serif';
    ctx.fillText(cfg.recipientName || 'Special Day', 572, 286, 580);

    ctx.fillStyle = '#d3e3ff';
    ctx.font = '25px sans-serif';
    ctx.fillText(cfg.subtitle || 'Explore 3D memories & send your love!', 572, 356, 580);
    ctx.fillText('Blow out the candle & tap ❤️ to send blessings!', 572, 396, 580);

    // CTA Pill
    ctx.fillStyle = cfg.colors.accent || '#f5c34b';
    ctx.fillRect(572, 456, 460, 64);
    ctx.fillStyle = '#1b1000';
    ctx.font = 'bold 25px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Tap to Open 3D Card & Like', 572 + 230, 497);

    return c.toDataURL('image/jpeg', 0.88);
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Register PWA service worker if supported
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    const THEMES = window.CARD_STUDIO_THEMES.THEMES;
    const previewFrame = document.getElementById('preview-frame');
    const previewShell = document.getElementById('preview-shell');
    const studioToast = document.getElementById('studio-toast');

    let toastTimer = null;
    function showToast(msg, ms = 3000) {
      studioToast.textContent = msg;
      studioToast.classList.remove('hidden');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => studioToast.classList.add('hidden'), ms);
    }

    // Load saved draft or default Nithik demo!
    let config;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) config = JSON.parse(saved);
    } catch (e) {}
    if (!config) {
      config = window.NITHIK_MEMORIES
        ? window.CARD_STUDIO_THEMES.createNithikDemoConfig()
        : window.CARD_STUDIO_THEMES.createDefaultConfig('royal-jungle');
    }

    let viewerReady = false;
    let syncTimer = null;

    function pushConfigToPreview(immediate = false) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(config)); } catch (e) {}
      const send = () => {
        if (!viewerReady || !previewFrame.contentWindow) return;
        previewFrame.contentWindow.postMessage({ type: 'STUDIO_UPDATE_CONFIG', config }, '*');
      };
      if (immediate) {
        if (syncTimer) clearTimeout(syncTimer);
        send();
      } else {
        if (syncTimer) clearTimeout(syncTimer);
        syncTimer = setTimeout(send, 140);
      }
    }

    // Tabs
    const tabBtns = Array.from(document.querySelectorAll('.tab-btn'));
    const tabPanes = {
      basics: document.getElementById('pane-basics'),
      media: document.getElementById('pane-media'),
      story: document.getElementById('pane-story'),
      effects: document.getElementById('pane-effects'),
      publish: document.getElementById('pane-publish')
    };
    function switchTab(id) {
      tabBtns.forEach((b) => b.classList.toggle('active', b.dataset.tab === id));
      Object.entries(tabPanes).forEach(([k, el]) => el.classList.toggle('hidden', k !== id));
    }
    tabBtns.forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));
    document.getElementById('btn-quick-publish').addEventListener('click', () => switchTab('publish'));

    // Header preview controls
    const viewCoverBtn = document.getElementById('view-cover');
    const viewStageBtn = document.getElementById('view-stage');
    const viewCakeBtn = document.getElementById('view-cake');
    function setStageViewBtn(active) {
      [viewCoverBtn, viewStageBtn, viewCakeBtn].forEach((b) => b.classList.toggle('active', b === active));
    }
    viewCoverBtn.addEventListener('click', () => {
      setStageViewBtn(viewCoverBtn);
      previewFrame.contentWindow.postMessage({ type: 'STUDIO_SHOW_COVER' }, '*');
    });
    viewStageBtn.addEventListener('click', () => {
      setStageViewBtn(viewStageBtn);
      previewFrame.contentWindow.postMessage({ type: 'STUDIO_JUMP_CHAPTER', chapter: 0 }, '*');
    });
    viewCakeBtn.addEventListener('click', () => {
      setStageViewBtn(viewCakeBtn);
      previewFrame.contentWindow.postMessage({ type: 'STUDIO_JUMP_CHAPTER', chapter: 4 }, '*');
    });

    const aspectDesk = document.getElementById('aspect-desktop');
    const aspectPort = document.getElementById('aspect-portrait');
    function setAspect(mode) {
      const isP = mode === 'portrait';
      aspectDesk.classList.toggle('active', !isP);
      aspectPort.classList.toggle('active', isP);
      previewShell.classList.toggle('portrait-mode', isP);
    }
    aspectDesk.addEventListener('click', () => setAspect('desktop'));
    aspectPort.addEventListener('click', () => setAspect('portrait'));

    // Build Theme Preset Grid
    const themeGrid = document.getElementById('theme-grid');
    function renderThemeCards() {
      themeGrid.innerHTML = '';
      Object.values(THEMES).forEach((t) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `theme-card ${config.themeId === t.id ? 'active' : ''}`;
        btn.innerHTML = `
          <div class="theme-swatch" style="background:linear-gradient(135deg,${t.bgMid},${t.accent});">${t.emoji}</div>
          <div class="theme-name">${t.name}</div>
        `;
        btn.addEventListener('click', () => {
          config.themeId = t.id;
          config.colors = {
            bgDeep: t.bgDeep, bgMid: t.bgMid, accent: t.accent,
            accentBright: t.accentBright, accentDeep: t.accentDeep, secondary: t.secondary
          };
          config.soundtrack = t.defaultSoundtrack;
          config.features.showCrown = t.defaults.crownEnabled;
          config.features.showFoliage = t.defaults.foliageEnabled;
          hydrateFormFromConfig();
          pushConfigToPreview(true);
          showToast(`${t.emoji} Applied "${t.name}" theme!`, 2000);
        });
        themeGrid.appendChild(btn);
      });
    }

    // Form Elements
    const fName = document.getElementById('f-name');
    const fGreeting = document.getElementById('f-greeting');
    const fNumber = document.getElementById('f-number');
    const fEyebrow = document.getElementById('f-eyebrow');
    const fSubtitle = document.getElementById('f-subtitle');
    const fDate = document.getElementById('f-date');
    const fSoundtrack = document.getElementById('f-soundtrack');
    const fDuration = document.getElementById('f-duration');

    const fInsideQuote = document.getElementById('f-inside-quote');
    const fWishTitle = document.getElementById('f-wish-title');
    const fWishBody = document.getElementById('f-wish-body');
    const fWishSign = document.getElementById('f-wish-sign');
    const chaptersContainer = document.getElementById('chapters-editor-container');

    const cBgDeep = document.getElementById('c-bgDeep');
    const cBgMid = document.getElementById('c-bgMid');
    const cAccent = document.getElementById('c-accent');
    const cSecondary = document.getElementById('c-secondary');

    const tCover = document.getElementById('t-cover');
    const tCake = document.getElementById('t-cake');
    const tBalloons = document.getElementById('t-balloons');
    const tCrown = document.getElementById('t-crown');
    const tFoliage = document.getElementById('t-foliage');
    const tLikes = document.getElementById('t-likes');

    const heroThumbImg = document.getElementById('hero-thumb-img');
    const inputHeroPhoto = document.getElementById('input-hero-photo');
    const inputGalleryPhotos = document.getElementById('input-gallery-photos');
    const studioPhotoList = document.getElementById('studio-photo-list');
    const photoCountLbl = document.getElementById('photo-count-lbl');
    const inputVideoClip = document.getElementById('input-video-clip');
    const studioVideoList = document.getElementById('studio-video-list');
    const videoCountLbl = document.getElementById('video-count-lbl');

    const fSlug = document.getElementById('f-slug');

    function renderChaptersEditor() {
      chaptersContainer.innerHTML = '';
      config.chapters.forEach((ch, idx) => {
        const block = document.createElement('div');
        block.className = 'chapter-edit-block';
        block.innerHTML = `
          <div class="ch-edit-head">
            <span>Chapter ${idx + 1}</span>
            <button type="button" class="ch-jump-link" data-jump="${idx}">👁️ Preview Ch ${idx + 1}</button>
          </div>
          <div class="field-row">
            <div class="field"><label>Tab Label</label><input type="text" data-ch="${idx}" data-k="pill" maxlength="16" value="${escapeAttr(ch.pill)}" /></div>
            <div class="field"><label>Kicker</label><input type="text" data-ch="${idx}" data-k="kicker" maxlength="42" value="${escapeAttr(ch.kicker)}" /></div>
          </div>
          <div class="field"><label>Headline</label><input type="text" data-ch="${idx}" data-k="title" maxlength="64" value="${escapeAttr(ch.title)}" /></div>
          <div class="field"><label>Subtitle</label><input type="text" data-ch="${idx}" data-k="text" maxlength="140" value="${escapeAttr(ch.text)}" /></div>
        `;
        block.querySelector('[data-jump]').addEventListener('click', () => {
          setStageViewBtn(idx === 4 ? viewCakeBtn : viewStageBtn);
          previewFrame.contentWindow.postMessage({ type: 'STUDIO_JUMP_CHAPTER', chapter: idx }, '*');
        });
        block.querySelectorAll('input').forEach((inp) => {
          inp.addEventListener('input', () => {
            config.chapters[idx][inp.dataset.k] = inp.value;
            pushConfigToPreview();
          });
        });
        chaptersContainer.appendChild(block);
      });
    }

    function escapeAttr(str) {
      return String(str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    }

    function renderMediaLists() {
      heroThumbImg.src = (config.heroPhoto && config.heroPhoto.src) ? config.heroPhoto.src : 'assets/studio-icon.jpg';
      photoCountLbl.textContent = String(config.photos.length);
      studioPhotoList.innerHTML = '';
      if (!config.photos.length) {
        studioPhotoList.innerHTML = '<div style="font-size:12px; color:var(--st-muted); text-align:center; padding:12px;">No gallery photos yet — upload photos above or click "Load Nithik Demo".</div>';
      } else {
        config.photos.forEach((p, idx) => {
          const item = document.createElement('div');
          item.className = 'photo-item';
          item.innerHTML = `
            <img src="${p.src}" alt="Photo ${idx + 1}" />
            <div class="photo-meta">
              <input type="text" value="${escapeAttr(p.title)}" placeholder="Photo Title" data-k="title" />
              <input type="text" value="${escapeAttr(p.caption)}" placeholder="Short memory caption..." data-k="caption" />
              <select data-k="chapter">
                <option value="2" ${Number(p.chapter) === 2 ? 'selected' : ''}>Chapter 2 Gallery</option>
                <option value="3" ${Number(p.chapter) === 3 ? 'selected' : ''}>Chapter 3 Gallery</option>
                <option value="4" ${Number(p.chapter) === 4 ? 'selected' : ''}>Chapter 4 Gallery</option>
              </select>
            </div>
            <button type="button" class="del-btn" title="Remove photo">✕</button>
          `;
          item.querySelectorAll('input, select').forEach((el) => {
            el.addEventListener('change', () => {
              p[el.dataset.k] = el.dataset.k === 'chapter' ? Number(el.value) : el.value;
              pushConfigToPreview();
            });
          });
          item.querySelector('.del-btn').addEventListener('click', () => {
            config.photos.splice(idx, 1);
            renderMediaLists();
            pushConfigToPreview(true);
          });
          studioPhotoList.appendChild(item);
        });
      }

      videoCountLbl.textContent = String((config.videos || []).length);
      studioVideoList.innerHTML = '';
      (config.videos || []).forEach((v, idx) => {
        const item = document.createElement('div');
        item.className = 'photo-item';
        item.style.gridTemplateColumns = '1fr auto';
        item.innerHTML = `
          <div class="photo-meta">
            <input type="text" value="${escapeAttr(v.title)}" placeholder="Video Title" data-k="title" />
            <input type="text" value="${escapeAttr(v.subtitle)}" placeholder="Video description" data-k="subtitle" />
          </div>
          <button type="button" class="del-btn" title="Remove video">✕</button>
        `;
        item.querySelectorAll('input').forEach((el) => {
          el.addEventListener('input', () => { v[el.dataset.k] = el.value; pushConfigToPreview(); });
        });
        item.querySelector('.del-btn').addEventListener('click', () => {
          config.videos.splice(idx, 1);
          renderMediaLists();
          pushConfigToPreview(true);
        });
        studioVideoList.appendChild(item);
      });
    }

    function hydrateFormFromConfig() {
      renderThemeCards();
      fName.value = config.recipientName || '';
      fGreeting.value = config.greeting || '';
      fNumber.value = config.heroNumber || '';
      fEyebrow.value = config.eyebrow || '';
      fSubtitle.value = config.subtitle || '';
      fDate.value = config.dateBadge || '';
      fSoundtrack.value = config.soundtrack || 'happy-birthday';
      fDuration.value = String(config.movieDuration || 75);

      fInsideQuote.value = config.insideQuote || '';
      fWishTitle.value = config.wishTitle || '';
      fWishBody.value = config.wishBody || '';
      fWishSign.value = config.wishSign || '';

      cBgDeep.value = config.colors.bgDeep || '#050b1b';
      cBgMid.value = config.colors.bgMid || '#0e224b';
      cAccent.value = config.colors.accent || '#f5c34b';
      cSecondary.value = config.colors.secondary || '#2f7ae5';

      tCover.checked = !!config.features.showCover;
      tCake.checked = !!config.features.showCake;
      tBalloons.checked = !!config.features.showBalloons;
      tCrown.checked = !!config.features.showCrown;
      tFoliage.checked = !!config.features.showFoliage;
      tLikes.checked = !!config.features.enableLikes;

      if (!fSlug.value) {
        fSlug.value = config.slug || slugify(`${config.recipientName}-${config.greeting}`);
      }
      renderChaptersEditor();
      renderMediaLists();
    }

    // Bind dynamic text/select/color/toggle inputs
    function bindInput(el, setter, immediate = false) {
      el.addEventListener('input', () => { setter(el.value); pushConfigToPreview(immediate); });
    }
    bindInput(fName, (v) => { config.recipientName = v; if (!config.slug) fSlug.value = slugify(`${v}-${config.greeting}`); });
    bindInput(fGreeting, (v) => { config.greeting = v; });
    bindInput(fNumber, (v) => { config.heroNumber = v; });
    bindInput(fEyebrow, (v) => { config.eyebrow = v; });
    bindInput(fSubtitle, (v) => { config.subtitle = v; });
    bindInput(fDate, (v) => { config.dateBadge = v; });
    fSoundtrack.addEventListener('change', () => { config.soundtrack = fSoundtrack.value; pushConfigToPreview(true); });
    fDuration.addEventListener('change', () => { config.movieDuration = Number(fDuration.value); pushConfigToPreview(true); });

    document.querySelectorAll('.sym-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        fNumber.value = btn.dataset.sym;
        config.heroNumber = btn.dataset.sym;
        pushConfigToPreview(true);
      });
    });

    bindInput(fInsideQuote, (v) => { config.insideQuote = v; });
    bindInput(fWishTitle, (v) => { config.wishTitle = v; });
    bindInput(fWishBody, (v) => { config.wishBody = v; });
    bindInput(fWishSign, (v) => { config.wishSign = v; });

    bindInput(cBgDeep, (v) => { config.colors.bgDeep = v; });
    bindInput(cBgMid, (v) => { config.colors.bgMid = v; });
    bindInput(cAccent, (v) => { config.colors.accent = v; });
    bindInput(cSecondary, (v) => { config.colors.secondary = v; });

    [
      [tCover, 'showCover'], [tCake, 'showCake'], [tBalloons, 'showBalloons'],
      [tCrown, 'showCrown'], [tFoliage, 'showFoliage'], [tLikes, 'enableLikes']
    ].forEach(([chk, key]) => {
      chk.addEventListener('change', () => { config.features[key] = chk.checked; pushConfigToPreview(true); });
    });

    // Media Upload Handlers
    inputHeroPhoto.addEventListener('change', async () => {
      const file = inputHeroPhoto.files && inputHeroPhoto.files[0];
      if (!file) return;
      showToast('Optimizing hero portrait…', 1600);
      try {
        const opt = await optimizeImageFile(file, 960, 0.86);
        config.heroPhoto = Object.assign({ id: 'hero', chapter: 1, title: `${config.greeting} ${config.recipientName}`, caption: config.subtitle }, opt);
        renderMediaLists();
        pushConfigToPreview(true);
        showToast('✅ Hero portrait updated!', 2200);
      } catch (e) { showToast('Could not load that image.', 2400); }
      inputHeroPhoto.value = '';
    });

    inputGalleryPhotos.addEventListener('change', async () => {
      const files = Array.from(inputGalleryPhotos.files || []);
      if (!files.length) return;
      showToast(`Optimizing ${files.length} photo(s)…`, 2400);
      for (let i = 0; i < files.length; i++) {
        try {
          const opt = await optimizeImageFile(files[i], 760, 0.82);
          const assignedChapter = 2 + ((config.photos.length) % 3); // evenly distributes across Ch 2, 3, 4!
          const cleanName = files[i].name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').slice(0, 28);
          config.photos.push(Object.assign({
            id: 'p-' + Date.now() + '-' + i,
            chapter: assignedChapter,
            title: cleanName || `Memory ${config.photos.length + 1}`,
            caption: 'A cherished moment full of love and joy.'
          }, opt));
        } catch (e) {}
      }
      renderMediaLists();
      pushConfigToPreview(true);
      showToast(`✅ Added ${files.length} photo(s) to 3D galleries!`, 2600);
      inputGalleryPhotos.value = '';
    });

    document.getElementById('btn-clear-photos').addEventListener('click', () => {
      config.photos = [];
      renderMediaLists();
      pushConfigToPreview(true);
    });

    inputVideoClip.addEventListener('change', () => {
      const file = inputVideoClip.files && inputVideoClip.files[0];
      if (!file) return;
      if (config.videos.length >= 2) { showToast('Up to 2 video clips supported.', 2400); return; }
      if (file.size > 9 * 1024 * 1024) { showToast('Please pick a clip under 9 MB for smooth sharing.', 3000); return; }
      const reader = new FileReader();
      reader.onload = () => {
        config.videos.push({
          title: file.name.replace(/\.[^.]+$/, '').slice(0, 34),
          subtitle: 'Special live memory clip',
          src: reader.result
        });
        renderMediaLists();
        pushConfigToPreview(true);
        showToast('🎬 Video clip added to Chapter 3!', 2400);
      };
      reader.readAsDataURL(file);
      inputVideoClip.value = '';
    });

    // Load Demo / Save / Import Project JSON
    document.getElementById('btn-load-demo').addEventListener('click', () => {
      config = window.CARD_STUDIO_THEMES.createNithikDemoConfig();
      fSlug.value = 'nithik-2nd-birthday-demo';
      hydrateFormFromConfig();
      pushConfigToPreview(true);
      showToast('🎂 Loaded Nithik’s 2nd Birthday full 19-photo demo!', 2600);
    });

    document.getElementById('btn-save-json').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = `${slugify(config.recipientName)}-card-project.json`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      showToast('💾 Project saved as JSON!', 2200);
    });

    const inpImport = document.getElementById('input-import-json');
    document.getElementById('btn-import-json').addEventListener('click', () => inpImport.click());
    inpImport.addEventListener('change', () => {
      const file = inpImport.files && inpImport.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (parsed && parsed.recipientName) {
            config = parsed;
            fSlug.value = config.slug || slugify(config.recipientName);
            hydrateFormFromConfig();
            pushConfigToPreview(true);
            showToast('📂 Project loaded!', 2200);
          }
        } catch (e) { showToast('Invalid project JSON file.', 2400); }
      };
      reader.readAsText(file);
      inpImport.value = '';
    });

    // =========================================================
    // OUTPUT 1: PUBLISH LIVE DYNAMIC WEB LINK TO CLOUDFLARE WORKER
    // =========================================================
    const btnPublishCloud = document.getElementById('btn-publish-cloud');
    const publishResult = document.getElementById('publish-result');
    const outCardUrl = document.getElementById('out-card-url');
    const outStatsUrl = document.getElementById('out-stats-url');

    btnPublishCloud.addEventListener('click', async () => {
      const desiredSlug = slugify(fSlug.value || `${config.recipientName}-${config.greeting}`);
      fSlug.value = desiredSlug;
      config.slug = desiredSlug;

      btnPublishCloud.disabled = true;
      btnPublishCloud.textContent = '⏳ Generating WhatsApp Preview & Publishing…';
      try {
        const ogImageDataUrl = await generateOgPreviewDataUrl(config);
        // Strip inline video data URIs from main JSON if huge, upload them cleanly alongside
        const publishPayload = {
          slug: desiredSlug,
          config: Object.assign({}, config, { videos: (config.videos || []).map((v) => ({ title: v.title, subtitle: v.subtitle, src: v.src.startsWith('http') ? v.src : '' })) }),
          ogImage: ogImageDataUrl
        };

        const res = await fetch(`${CLOUD_API}/api/cards`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(publishPayload)
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Publish failed');

        // If user added local video clips, upload each to KV media endpoint
        const localVids = (config.videos || []).filter((v) => v.src && v.src.startsWith('data:'));
        for (let i = 0; i < localVids.length; i++) {
          btnPublishCloud.textContent = `⏳ Uploading video clip ${i + 1}/${localVids.length}…`;
          await fetch(`${CLOUD_API}/api/cards/${encodeURIComponent(data.slug)}/video/${i}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ dataUrl: localVids[i].src, title: localVids[i].title, subtitle: localVids[i].subtitle })
          });
        }

        outCardUrl.value = data.cardUrl;
        outStatsUrl.value = data.statsUrl;
        publishResult.classList.remove('hidden');
        showToast('🎉 Published live! Link & Likes Tracker ready for WhatsApp Status!', 4200);
      } catch (err) {
        showToast(`⚠️ Publish error: ${err.message}`, 4000);
      } finally {
        btnPublishCloud.disabled = false;
        btnPublishCloud.textContent = '🌐 Publish Live 3D Link + Likes Tracker';
      }
    });

    function copyText(text, msg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(msg, 2200));
      } else {
        showToast(msg, 2200);
      }
    }
    document.getElementById('btn-copy-card-url').addEventListener('click', () => copyText(outCardUrl.value, '🔗 Card link copied!'));
    document.getElementById('btn-copy-stats-url').addEventListener('click', () => copyText(outStatsUrl.value, '📊 Likes tracker link copied!'));
    document.getElementById('btn-copy-whatsapp').addEventListener('click', () => {
      const txt = `🎂✨ ${config.greeting}, ${config.recipientName}! 👑\nTap the link to open the interactive 3D Celebration Card, explore memories, blow out the candle & tap ❤️ to send your blessings!\n\n${outCardUrl.value}`;
      copyText(txt, '📋 WhatsApp Status message copied!');
    });

    // =========================================================
    // OUTPUT 2: COMPILE SINGLE-FILE PORTABLE OFFLINE HTML
    // =========================================================
    const btnExportHtml = document.getElementById('btn-export-html');
    btnExportHtml.addEventListener('click', async () => {
      btnExportHtml.disabled = true;
      btnExportHtml.textContent = '⏳ Packaging Single-File Offline 3D Card…';
      try {
        const [viewerHtml, viewerCss, threeJs, themesJs, audioJs, sceneJs, viewerJs] = await Promise.all([
          fetch('viewer.html').then((r) => r.text()),
          fetch('css/viewer.css').then((r) => r.text()),
          fetch('engine/three.min.js').then((r) => r.text()),
          fetch('engine/themes.js').then((r) => r.text()),
          fetch('engine/audio.js').then((r) => r.text()),
          fetch('engine/scene3d.js').then((r) => r.text()),
          fetch('engine/viewer.js').then((r) => r.text())
        ]);

        // Safely escape </script> sequences inside embedded JS/JSON
        const safe = (code) => code.replace(/<\/script>/gi, '<\\/script>');
        const offlineConfig = Object.assign({}, config);
        offlineConfig.features = Object.assign({}, config.features);

        let bundled = viewerHtml
          .replace('<link rel="stylesheet" href="css/viewer.css" />', `<style>\n${viewerCss}\n</style>`)
          .replace('<script src="engine/three.min.js"></script>', `<script>\nwindow.CARD_CONFIG = ${safe(JSON.stringify(offlineConfig))};\n</script>\n<script>\n${safe(threeJs)}\n</script>`)
          .replace('<script src="engine/themes.js"></script>', `<script>\n${safe(themesJs)}\n</script>`)
          .replace('<script src="engine/audio.js"></script>', `<script>\n${safe(audioJs)}\n</script>`)
          .replace('<script src="engine/scene3d.js"></script>', `<script>\n${safe(sceneJs)}\n</script>`)
          .replace('<script src="engine/viewer.js"></script>', `<script>\n${safe(viewerJs)}\n</script>`);

        const blob = new Blob([bundled], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const filename = `${slugify(config.recipientName)}-3D-card-offline.html`;
        const a = document.createElement('a');
        a.href = url; a.download = filename;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
        showToast(`📦 Downloaded ${filename}! Works offline anywhere!`, 4000);
      } catch (err) {
        showToast('Offline export requires opening Studio via Launch-3D-Card-Studio.bat or live URL.', 4200);
      } finally {
        btnExportHtml.disabled = false;
        btnExportHtml.textContent = '📦 Download Single-File Offline Card (.html)';
      }
    });

    // =========================================================
    // OUTPUT 3: AUTOMATED 9:16 WHATSAPP STATUS & 16:9 HD VIDEO EXPORT
    // =========================================================
    const exportProgBox = document.getElementById('export-progress');
    const exportStatusText = document.getElementById('export-status-text');
    const exportPctText = document.getElementById('export-pct-text');
    const exportProgFill = document.getElementById('export-prog-fill');
    const btnExpPort = document.getElementById('btn-export-video-portrait');
    const btnExpLand = document.getElementById('btn-export-video-landscape');
    const btnStopExport = document.getElementById('btn-stop-export');

    function triggerVideoExport(format) {
      setAspect(format === 'portrait' ? 'portrait' : 'desktop');
      setStageViewBtn(viewStageBtn);
      exportProgBox.classList.remove('hidden');
      exportProgFill.style.width = '2%';
      exportPctText.textContent = '0%';
      exportStatusText.textContent = format === 'portrait'
        ? '📱 Recording 9:16 WhatsApp Status Video…'
        : '🖥️ Recording 16:9 Landscape HD Video…';
      btnExpPort.disabled = true;
      btnExpLand.disabled = true;
      setTimeout(() => {
        previewFrame.contentWindow.postMessage({ type: 'STUDIO_EXPORT_VIDEO', format }, '*');
      }, 450);
    }

    btnExpPort.addEventListener('click', () => triggerVideoExport('portrait'));
    btnExpLand.addEventListener('click', () => triggerVideoExport('landscape'));
    btnStopExport.addEventListener('click', () => {
      previewFrame.contentWindow.postMessage({ type: 'STUDIO_STOP_EXPORT' }, '*');
    });

    // Listen to preview iframe events
    window.addEventListener('message', (e) => {
      const msg = e.data;
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'STUDIO_VIEWER_READY') {
        viewerReady = true;
        pushConfigToPreview(true);
      } else if (msg.type === 'STUDIO_EXPORT_PROGRESS') {
        exportProgFill.style.width = `${msg.pct}%`;
        exportPctText.textContent = `${msg.pct}% (${msg.elapsed})`;
      } else if (msg.type === 'STUDIO_EXPORT_DONE') {
        exportProgBox.classList.add('hidden');
        btnExpPort.disabled = false;
        btnExpLand.disabled = false;
        showToast(`🎬 Video downloaded: ${msg.filename}!`, 4500);
      }
    });

    hydrateFormFromConfig();
  });
})();
