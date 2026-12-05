/* =========================================================
   3D Celebration Card & 4K Video Studio — V2 Pro Controller
   Supports: Tamil/EN/Bilingual switch, 8 bespoke 3D function
   packs, Mix-and-Match 3D builder, Invitation Mode (Maps/RSVP),
   Custom MP3 upload, Local Original-Quality 4K/8K Master MP4
   Render Engine, Cloudflare Publish, & Offline HTML export!
   ========================================================= */
(function () {
  const CLOUD_API = 'https://cardstudio.dprabu73.workers.dev';
  const STORAGE_KEY = 'cardstudio_autosave_v3';

  function slugify(str) {
    return String(str || 'celebration')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || ('card-' + Date.now().toString(36));
  }

  function escapeAttr(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }

  function optimizeImageFile(file, maxDim = 800, quality = 0.84) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Read error'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Invalid image'));
        img.onload = () => {
          const sw = img.naturalWidth || img.width, sh = img.naturalHeight || img.height;
          const scale = Math.min(1, maxDim / Math.max(sw, sh));
          const dw = Math.max(1, Math.round(sw * scale)), dh = Math.max(1, Math.round(sh * scale));
          const c = document.createElement('canvas'); c.width = dw; c.height = dh;
          const ctx = c.getContext('2d');
          ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, dw, dh);
          resolve({
            src: c.toDataURL('image/jpeg', quality),
            rawDataUrl: reader.result, // kept in memory for local HQ original upload!
            w: dw, h: dh, aspect: Number((dw / dh).toFixed(4))
          });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function generateOgPreviewDataUrl(cfg) {
    const c = document.createElement('canvas'); c.width = 1200; c.height = 630;
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 1200, 630);
    grad.addColorStop(0, cfg.colors.bgMid || '#0e224b'); grad.addColorStop(1, cfg.colors.bgDeep || '#050b1b');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 1200, 630);
    ctx.strokeStyle = cfg.colors.accent || '#f5c34b'; ctx.lineWidth = 4; ctx.strokeRect(18, 18, 1164, 594);

    const fx = 52, fy = 42, fw = 468, fh = 546;
    ctx.lineWidth = 7; ctx.strokeRect(fx - 4, fy - 4, fw + 8, fh + 8);
    if (cfg.heroPhoto && cfg.heroPhoto.src) {
      await new Promise((res) => {
        const img = new Image();
        img.onload = () => {
          const ia = img.width / Math.max(1, img.height), ba = fw / fh;
          let sx = 0, sy = 0, sw = img.width, sh = img.height;
          if (ia > ba) { sw = img.height * ba; sx = (img.width - sw) / 2; }
          else { sh = img.width / ba; sy = (img.height - sh) * 0.25; }
          ctx.drawImage(img, sx, sy, sw, sh, fx, fy, fw, fh); res();
        };
        img.onerror = res; img.src = cfg.heroPhoto.src;
      });
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fillRect(fx, fy, fw, fh);
      ctx.fillStyle = cfg.colors.accent || '#f5c34b'; ctx.font = 'bold 140px Georgia, serif'; ctx.textAlign = 'center';
      ctx.fillText(cfg.heroNumber || '★', fx + fw / 2, fy + fh / 2 + 45);
    }

    ctx.textAlign = 'left';
    ctx.fillStyle = cfg.colors.accent || '#f5c34b'; ctx.font = 'bold 20px "Noto Serif Tamil", sans-serif';
    ctx.fillText(cfg.language === 'ta' ? 'சிறப்பு 3D அழைப்பிதழ் & வாழ்த்து அட்டை' : 'INTERACTIVE 3D CELEBRATION CARD', 572, 132, 580);
    ctx.fillStyle = cfg.colors.accentBright || '#fff4c4'; ctx.font = 'italic 40px "Noto Serif Tamil", Georgia, serif';
    ctx.fillText(cfg.greeting || '', 572, 206, 580);
    ctx.fillStyle = cfg.colors.accent || '#f5c34b'; ctx.font = 'bold 56px "Noto Serif Tamil", Georgia, serif';
    ctx.fillText(cfg.recipientName || '', 572, 286, 580);
    ctx.fillStyle = '#d3e3ff'; ctx.font = '23px "Noto Serif Tamil", sans-serif';
    ctx.fillText(cfg.subtitle || '', 572, 354, 580);
    ctx.fillText(cfg.invitation && cfg.invitation.enabled ? (cfg.invitation.venueName || '') : 'Tap ❤️ to bless & leave a wish!', 572, 396, 580);

    ctx.fillStyle = cfg.colors.accent || '#f5c34b'; ctx.fillRect(572, 456, 480, 64);
    ctx.fillStyle = '#1b1000'; ctx.font = 'bold 23px "Noto Serif Tamil", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(cfg.language === 'ta' ? '3D கார்டை திறக்க தொடுங்கள் ✨' : 'Tap to Open 3D Card & Like ✨', 572 + 240, 496);
    return c.toDataURL('image/jpeg', 0.88);
  }

  document.addEventListener('DOMContentLoaded', () => {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !location.hostname.includes('127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    const THEMES = window.CARD_STUDIO_THEMES.THEMES;
    const previewFrame = document.getElementById('preview-frame');
    const previewShell = document.getElementById('preview-shell');
    const studioToast = document.getElementById('studio-toast');
    const localEngineBadge = document.getElementById('local-engine-badge');
    const btnRenderMaster = document.getElementById('btn-render-master');
    const masterRenderStatus = document.getElementById('master-render-status');

    let localEngineAvailable = false;
    // Map of photo id -> local original file path uploaded to local server (for true untouched 4K/8K render!)
    const originalFileMap = {};
    let originalHeroPath = null;
    let originalAudioPath = null;

    let toastTimer = null;
    function showToast(msg, ms = 3000) {
      studioToast.textContent = msg; studioToast.classList.remove('hidden');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => studioToast.classList.add('hidden'), ms);
    }

    // Check if running inside Local Standalone 4K/8K Studio Server (`Launch-3D-Card-Studio.bat`)
    async function detectLocalEngine() {
      try {
        const res = await fetch('/api/local/status', { cache: 'no-store' });
        if (res.ok) {
          const d = await res.json();
          if (d && d.ffmpegReady) {
            localEngineAvailable = true;
            localEngineBadge.textContent = '🟢 Local 4K/8K FFmpeg Ready';
            localEngineBadge.style.background = 'rgba(34, 158, 94, 0.25)';
            localEngineBadge.style.color = '#8ef5be';
            return;
          }
        }
      } catch (e) {}
      localEngineBadge.textContent = 'Run Launch-3D-Card-Studio.bat for 4K/8K';
    }
    detectLocalEngine();

    async function uploadOriginalToLocalServer(file, kind) {
      if (!localEngineAvailable) return null;
      try {
        const res = await fetch(`/api/local/upload?name=${encodeURIComponent(file.name)}&kind=${encodeURIComponent(kind)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/octet-stream' },
          body: file
        });
        if (res.ok) { const d = await res.json(); return d.savedPath; }
      } catch (e) {}
      return null;
    }

    // Load saved v3 config or default Nithik demo
    let config;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) config = JSON.parse(saved);
    } catch (e) {}
    if (!config || !config.scene3d) {
      config = window.NITHIK_MEMORIES
        ? window.CARD_STUDIO_THEMES.createNithikDemoConfig('en')
        : window.CARD_STUDIO_THEMES.createDefaultConfig('birthday', 'en');
    }

    let viewerReady = false, syncTimer = null;
    function pushConfigToPreview(immediate = false) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(config)); } catch (e) {}
      const send = () => {
        if (!viewerReady || !previewFrame.contentWindow) return;
        previewFrame.contentWindow.postMessage({ type: 'STUDIO_UPDATE_CONFIG', config }, '*');
      };
      if (immediate) { if (syncTimer) clearTimeout(syncTimer); send(); }
      else { if (syncTimer) clearTimeout(syncTimer); syncTimer = setTimeout(send, 140); }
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
    function setStageViewBtn(active) { [viewCoverBtn, viewStageBtn, viewCakeBtn].forEach((b) => b.classList.toggle('active', b === active)); }
    viewCoverBtn.addEventListener('click', () => { setStageViewBtn(viewCoverBtn); previewFrame.contentWindow.postMessage({ type: 'STUDIO_SHOW_COVER' }, '*'); });
    viewStageBtn.addEventListener('click', () => { setStageViewBtn(viewStageBtn); previewFrame.contentWindow.postMessage({ type: 'STUDIO_JUMP_CHAPTER', chapter: 0 }, '*'); });
    viewCakeBtn.addEventListener('click', () => { setStageViewBtn(viewCakeBtn); previewFrame.contentWindow.postMessage({ type: 'STUDIO_JUMP_CHAPTER', chapter: 4 }, '*'); });

    const aspectDesk = document.getElementById('aspect-desktop'), aspectPort = document.getElementById('aspect-portrait');
    function setAspect(mode) {
      const isP = mode === 'portrait';
      aspectDesk.classList.toggle('active', !isP); aspectPort.classList.toggle('active', isP);
      previewShell.classList.toggle('portrait-mode', isP);
    }
    aspectDesk.addEventListener('click', () => setAspect('desktop'));
    aspectPort.addEventListener('click', () => setAspect('portrait'));

    // Language Switcher (EN / தமிழ் / Bilingual)
    const langBtns = Array.from(document.querySelectorAll('[data-lang]'));
    function applyThemeAndLanguage(themeId, lang, preservePhotos = true) {
      const fresh = window.CARD_STUDIO_THEMES.createDefaultConfig(themeId, lang);
      if (preservePhotos) {
        fresh.heroPhoto = config.heroPhoto;
        fresh.photos = config.photos || [];
        fresh.videos = config.videos || [];
        fresh.customAudio = config.customAudio;
        if (config.customAudio && config.soundtrack === 'custom') fresh.soundtrack = 'custom';
      }
      config = fresh;
      fSlug.value = slugify(`${config.themeId}-${Date.now().toString(36).slice(-4)}`);
      hydrateFormFromConfig();
      pushConfigToPreview(true);
    }

    langBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;
        applyThemeAndLanguage(config.themeId, lang, true);
        showToast(lang === 'ta' ? '🇮🇳 தமிழ் மொழி இயக்கப்பட்டது!' : lang === 'bilingual' ? '✨ தமிழ் + English mode active!' : '🇬🇧 English mode active!', 2200);
      });
    });

    // 8 Bespoke Function Theme Cards
    const themeGrid = document.getElementById('theme-grid');
    function renderThemeCards() {
      themeGrid.innerHTML = '';
      const isTa = config.language === 'ta';
      Object.values(THEMES).forEach((t) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `theme-card ${config.themeId === t.id ? 'active' : ''}`;
        btn.innerHTML = `
          <div class="theme-swatch" style="background:linear-gradient(135deg,${t.bgMid},${t.accent});">${t.emoji}</div>
          <div class="theme-name">${isTa ? t.nameTa : t.nameEn}<div style="font-size:10px; color:var(--st-muted); font-weight:500;">${isTa ? t.nameEn : t.nameTa}</div></div>
        `;
        btn.addEventListener('click', () => {
          applyThemeAndLanguage(t.id, config.language, true);
          showToast(`${t.emoji} Loaded 3D World: ${isTa ? t.nameTa : t.nameEn}!`, 2400);
        });
        themeGrid.appendChild(btn);
      });
    }

    // Form Elements
    const fName = document.getElementById('f-name'), fGreeting = document.getElementById('f-greeting'), fNumber = document.getElementById('f-number');
    const fEyebrow = document.getElementById('f-eyebrow'), fSubtitle = document.getElementById('f-subtitle'), fDate = document.getElementById('f-date');
    const fSoundtrack = document.getElementById('f-soundtrack'), fDuration = document.getElementById('f-duration');
    const inputCustomAudio = document.getElementById('input-custom-audio'), lblAudioUpload = document.getElementById('lbl-audio-upload');

    const tInvitation = document.getElementById('t-invitation'), inviteFields = document.getElementById('invite-fields');
    const fEventDate = document.getElementById('f-event-date'), fVenueName = document.getElementById('f-venue-name');
    const fVenueAddr = document.getElementById('f-venue-addr'), fVenueSched = document.getElementById('f-venue-sched');
    const fMapsUrl = document.getElementById('f-maps-url'), tRsvp = document.getElementById('t-rsvp');

    const fInsideQuote = document.getElementById('f-inside-quote'), fWishTitle = document.getElementById('f-wish-title');
    const fWishBody = document.getElementById('f-wish-body'), fWishSign = document.getElementById('f-wish-sign');
    const chaptersContainer = document.getElementById('chapters-editor-container');

    const s3Stage = document.getElementById('s3-stage'), s3Center = document.getElementById('s3-centerpiece'), s3Particles = document.getElementById('s3-particles');
    const cBgDeep = document.getElementById('c-bgDeep'), cBgMid = document.getElementById('c-bgMid'), cAccent = document.getElementById('c-accent'), cSecondary = document.getElementById('c-secondary');
    const tCover = document.getElementById('t-cover'), tCrown = document.getElementById('t-crown'), tFoliage = document.getElementById('t-foliage'), tLikes = document.getElementById('t-likes');

    const heroThumbImg = document.getElementById('hero-thumb-img'), inputHeroPhoto = document.getElementById('input-hero-photo');
    const inputGalleryPhotos = document.getElementById('input-gallery-photos'), studioPhotoList = document.getElementById('studio-photo-list'), photoCountLbl = document.getElementById('photo-count-lbl');
    const inputVideoClip = document.getElementById('input-video-clip'), studioVideoList = document.getElementById('studio-video-list'), videoCountLbl = document.getElementById('video-count-lbl');
    const fSlug = document.getElementById('f-slug');

    function renderChaptersEditor() {
      chaptersContainer.innerHTML = '';
      config.chapters.forEach((ch, idx) => {
        const block = document.createElement('div'); block.className = 'chapter-edit-block';
        block.innerHTML = `
          <div class="ch-edit-head"><span>Chapter ${idx + 1}</span><button type="button" class="ch-jump-link" data-jump="${idx}">👁️ Preview Ch ${idx + 1}</button></div>
          <div class="field-row">
            <div class="field"><label>Tab Label</label><input type="text" data-k="pill" maxlength="16" value="${escapeAttr(ch.pill)}" /></div>
            <div class="field"><label>Kicker</label><input type="text" data-k="kicker" maxlength="44" value="${escapeAttr(ch.kicker)}" /></div>
          </div>
          <div class="field"><label>Headline</label><input type="text" data-k="title" maxlength="70" value="${escapeAttr(ch.title)}" /></div>
          <div class="field"><label>Subtitle</label><input type="text" data-k="text" maxlength="160" value="${escapeAttr(ch.text)}" /></div>
        `;
        block.querySelector('[data-jump]').addEventListener('click', () => {
          setStageViewBtn(idx === 4 ? viewCakeBtn : viewStageBtn);
          previewFrame.contentWindow.postMessage({ type: 'STUDIO_JUMP_CHAPTER', chapter: idx }, '*');
        });
        block.querySelectorAll('input').forEach((inp) => inp.addEventListener('input', () => { config.chapters[idx][inp.dataset.k] = inp.value; pushConfigToPreview(); }));
        chaptersContainer.appendChild(block);
      });
    }

    function renderMediaLists() {
      heroThumbImg.src = (config.heroPhoto && config.heroPhoto.src) ? config.heroPhoto.src : 'assets/studio-icon.jpg';
      photoCountLbl.textContent = String((config.photos || []).length);
      studioPhotoList.innerHTML = '';
      if (!config.photos || !config.photos.length) {
        studioPhotoList.innerHTML = '<div style="font-size:12px; color:var(--st-muted); text-align:center; padding:12px;">Upload photos above or click "🎂 Demo".</div>';
      } else {
        config.photos.forEach((p, idx) => {
          const item = document.createElement('div'); item.className = 'photo-item';
          item.innerHTML = `
            <img src="${p.src}" alt="Photo ${idx + 1}" />
            <div class="photo-meta">
              <input type="text" value="${escapeAttr(p.title)}" placeholder="Title" data-k="title" />
              <input type="text" value="${escapeAttr(p.caption)}" placeholder="Caption..." data-k="caption" />
              <select data-k="chapter">
                <option value="2" ${Number(p.chapter) === 2 ? 'selected' : ''}>Chapter 2 Gallery</option>
                <option value="3" ${Number(p.chapter) === 3 ? 'selected' : ''}>Chapter 3 Gallery</option>
                <option value="4" ${Number(p.chapter) === 4 ? 'selected' : ''}>Chapter 4 Gallery</option>
              </select>
            </div>
            <button type="button" class="del-btn">✕</button>
          `;
          item.querySelectorAll('input, select').forEach((el) => el.addEventListener('change', () => { p[el.dataset.k] = el.dataset.k === 'chapter' ? Number(el.value) : el.value; pushConfigToPreview(); }));
          item.querySelector('.del-btn').addEventListener('click', () => { config.photos.splice(idx, 1); renderMediaLists(); pushConfigToPreview(true); });
          studioPhotoList.appendChild(item);
        });
      }

      videoCountLbl.textContent = String((config.videos || []).length);
      studioVideoList.innerHTML = '';
      (config.videos || []).forEach((v, idx) => {
        const item = document.createElement('div'); item.className = 'photo-item'; item.style.gridTemplateColumns = '1fr auto';
        item.innerHTML = `
          <div class="photo-meta">
            <input type="text" value="${escapeAttr(v.title)}" data-k="title" />
            <input type="text" value="${escapeAttr(v.subtitle)}" data-k="subtitle" />
          </div>
          <button type="button" class="del-btn">✕</button>
        `;
        item.querySelectorAll('input').forEach((el) => el.addEventListener('input', () => { v[el.dataset.k] = el.value; pushConfigToPreview(); }));
        item.querySelector('.del-btn').addEventListener('click', () => { config.videos.splice(idx, 1); renderMediaLists(); pushConfigToPreview(true); });
        studioVideoList.appendChild(item);
      });
    }

    function hydrateFormFromConfig() {
      langBtns.forEach((b) => b.classList.toggle('active', b.dataset.lang === (config.language || 'en')));
      renderThemeCards();
      fName.value = config.recipientName || ''; fGreeting.value = config.greeting || ''; fNumber.value = config.heroNumber || '';
      fEyebrow.value = config.eyebrow || ''; fSubtitle.value = config.subtitle || ''; fDate.value = config.dateBadge || '';
      fSoundtrack.value = config.soundtrack || 'happy-birthday'; fDuration.value = String(config.movieDuration || 75);
      lblAudioUpload.textContent = config.customAudio ? `🎵 Custom Song: ${config.customAudio.name}` : '🎵 Upload Your Own Song (.mp3 / .wav)';

      const inv = config.invitation || {};
      tInvitation.checked = !!inv.enabled; inviteFields.classList.toggle('hidden', !inv.enabled);
      fEventDate.value = inv.eventDate || ''; fVenueName.value = inv.venueName || '';
      fVenueAddr.value = inv.venueAddress || ''; fVenueSched.value = inv.scheduleText || '';
      fMapsUrl.value = inv.mapsUrl || ''; tRsvp.checked = inv.enableRsvp !== false;

      fInsideQuote.value = config.insideQuote || ''; fWishTitle.value = config.wishTitle || '';
      fWishBody.value = config.wishBody || ''; fWishSign.value = config.wishSign || '';

      const s3 = config.scene3d || { stageStyle: 'fairy-arch', centerpiece: 'cake', particles: 'balloons' };
      s3Stage.value = s3.stageStyle; s3Center.value = s3.centerpiece; s3Particles.value = s3.particles;

      cBgDeep.value = config.colors.bgDeep || '#050b1b'; cBgMid.value = config.colors.bgMid || '#0e224b';
      cAccent.value = config.colors.accent || '#f5c34b'; cSecondary.value = config.colors.secondary || '#2f7ae5';

      tCover.checked = !!config.features.showCover; tCrown.checked = !!config.features.showCrown;
      tFoliage.checked = !!config.features.showFoliage; tLikes.checked = !!config.features.enableLikes;

      if (!fSlug.value) fSlug.value = config.slug || slugify(`${config.recipientName}-${config.themeId}`);
      renderChaptersEditor();
      renderMediaLists();
    }

    function bindInput(el, fn, imm = false) { el.addEventListener('input', () => { fn(el.value); pushConfigToPreview(imm); }); }
    bindInput(fName, (v) => { config.recipientName = v; });
    bindInput(fGreeting, (v) => { config.greeting = v; });
    bindInput(fNumber, (v) => { config.heroNumber = v; });
    bindInput(fEyebrow, (v) => { config.eyebrow = v; });
    bindInput(fSubtitle, (v) => { config.subtitle = v; });
    bindInput(fDate, (v) => { config.dateBadge = v; });
    fSoundtrack.addEventListener('change', () => { config.soundtrack = fSoundtrack.value; pushConfigToPreview(true); });
    fDuration.addEventListener('change', () => { config.movieDuration = Number(fDuration.value); pushConfigToPreview(true); });
    document.querySelectorAll('.sym-chip').forEach((b) => b.addEventListener('click', () => { fNumber.value = b.dataset.sym; config.heroNumber = b.dataset.sym; pushConfigToPreview(true); }));

    // Custom MP3 Audio Upload!
    inputCustomAudio.addEventListener('change', async () => {
      const file = inputCustomAudio.files && inputCustomAudio.files[0];
      if (!file) return;
      if (file.size > 10 * 1024 * 1024) { showToast('Please choose an MP3 under 10 MB.', 2800); return; }
      originalAudioPath = await uploadOriginalToLocalServer(file, 'audio');
      const reader = new FileReader();
      reader.onload = () => {
        config.customAudio = { name: file.name, src: reader.result };
        config.soundtrack = 'custom';
        fSoundtrack.value = 'custom';
        lblAudioUpload.textContent = `🎵 Custom Song: ${file.name}`;
        pushConfigToPreview(true);
        showToast(`🎵 Loaded custom soundtrack: ${file.name}`, 2800);
      };
      reader.readAsDataURL(file);
      inputCustomAudio.value = '';
    });

    // Invitation Mode bindings
    tInvitation.addEventListener('change', () => { config.invitation.enabled = tInvitation.checked; inviteFields.classList.toggle('hidden', !tInvitation.checked); pushConfigToPreview(true); });
    bindInput(fEventDate, (v) => { config.invitation.eventDate = v; }, true);
    bindInput(fVenueName, (v) => { config.invitation.venueName = v; });
    bindInput(fVenueAddr, (v) => { config.invitation.venueAddress = v; });
    bindInput(fVenueSched, (v) => { config.invitation.scheduleText = v; });
    bindInput(fMapsUrl, (v) => { config.invitation.mapsUrl = v; });
    tRsvp.addEventListener('change', () => { config.invitation.enableRsvp = tRsvp.checked; pushConfigToPreview(true); });

    bindInput(fInsideQuote, (v) => { config.insideQuote = v; });
    bindInput(fWishTitle, (v) => { config.wishTitle = v; });
    bindInput(fWishBody, (v) => { config.wishBody = v; });
    bindInput(fWishSign, (v) => { config.wishSign = v; });

    // Mix & Match 3D Scene Builder bindings!
    s3Stage.addEventListener('change', () => { config.scene3d.stageStyle = s3Stage.value; pushConfigToPreview(true); });
    s3Center.addEventListener('change', () => { config.scene3d.centerpiece = s3Center.value; config.features.showCake = s3Center.value === 'cake'; pushConfigToPreview(true); });
    s3Particles.addEventListener('change', () => { config.scene3d.particles = s3Particles.value; config.features.showBalloons = s3Particles.value === 'balloons'; pushConfigToPreview(true); });

    bindInput(cBgDeep, (v) => { config.colors.bgDeep = v; });
    bindInput(cBgMid, (v) => { config.colors.bgMid = v; });
    bindInput(cAccent, (v) => { config.colors.accent = v; });
    bindInput(cSecondary, (v) => { config.colors.secondary = v; });
    [[tCover, 'showCover'], [tCrown, 'showCrown'], [tFoliage, 'showFoliage'], [tLikes, 'enableLikes']].forEach(([chk, k]) => {
      chk.addEventListener('change', () => { config.features[k] = chk.checked; pushConfigToPreview(true); });
    });

    // Media Upload Handlers (preserves untouched full-resolution originals on local server for 4K/8K!)
    inputHeroPhoto.addEventListener('change', async () => {
      const file = inputHeroPhoto.files && inputHeroPhoto.files[0]; if (!file) return;
      showToast('Loading full-res hero portrait…', 1800);
      try {
        originalHeroPath = await uploadOriginalToLocalServer(file, 'hero');
        const opt = await optimizeImageFile(file, 960, 0.88);
        config.heroPhoto = { id: 'hero', chapter: 1, title: `${config.greeting} ${config.recipientName}`, caption: config.subtitle, src: opt.src, w: opt.w, h: opt.h, aspect: opt.aspect };
        renderMediaLists(); pushConfigToPreview(true);
        showToast(originalHeroPath ? '✅ Hero saved (Original full-res locked for 4K/8K!)' : '✅ Hero portrait updated!', 2600);
      } catch (e) {}
      inputHeroPhoto.value = '';
    });

    inputGalleryPhotos.addEventListener('change', async () => {
      const files = Array.from(inputGalleryPhotos.files || []); if (!files.length) return;
      showToast(`Adding ${files.length} original photo(s)…`, 2400);
      for (let i = 0; i < files.length; i++) {
        try {
          const origPath = await uploadOriginalToLocalServer(files[i], 'photo');
          const opt = await optimizeImageFile(files[i], 760, 0.84);
          const id = 'p-' + Date.now() + '-' + i;
          if (origPath) originalFileMap[id] = origPath;
          const cleanName = files[i].name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').slice(0, 28);
          config.photos.push({ id, chapter: 2 + (config.photos.length % 3), title: cleanName || `Memory ${config.photos.length + 1}`, caption: 'Cherished moment', src: opt.src, w: opt.w, h: opt.h, aspect: opt.aspect });
        } catch (e) {}
      }
      renderMediaLists(); pushConfigToPreview(true);
      showToast(`✅ Added ${files.length} photo(s)!`, 2400);
      inputGalleryPhotos.value = '';
    });

    document.getElementById('btn-clear-photos').addEventListener('click', () => { config.photos = []; renderMediaLists(); pushConfigToPreview(true); });

    inputVideoClip.addEventListener('change', async () => {
      const file = inputVideoClip.files && inputVideoClip.files[0]; if (!file) return;
      if (config.videos.length >= 2) { showToast('Up to 2 video clips supported.', 2400); return; }
      if (file.size > 9 * 1024 * 1024) { showToast('Clip must be under 9 MB for web sharing.', 2800); return; }
      const origPath = await uploadOriginalToLocalServer(file, 'video');
      const reader = new FileReader();
      reader.onload = () => {
        config.videos.push({ title: file.name.replace(/\.[^.]+$/, '').slice(0, 34), subtitle: 'Live memory clip', src: reader.result, _localPath: origPath });
        renderMediaLists(); pushConfigToPreview(true);
      };
      reader.readAsDataURL(file); inputVideoClip.value = '';
    });

    // Demo / Save / Import JSON
    document.getElementById('btn-load-demo').addEventListener('click', () => {
      config = window.CARD_STUDIO_THEMES.createNithikDemoConfig(config.language || 'en');
      fSlug.value = 'nithik-2nd-birthday-demo';
      hydrateFormFromConfig(); pushConfigToPreview(true);
      showToast('🎂 Loaded Nithik’s 2nd Birthday demo!', 2400);
    });
    document.getElementById('btn-save-json').addEventListener('click', () => {
      const a = document.createElement('a'); const url = URL.createObjectURL(new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' }));
      a.href = url; a.download = `${slugify(config.recipientName)}-3d-project.json`; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    });
    const inpImport = document.getElementById('input-import-json');
    document.getElementById('btn-import-json').addEventListener('click', () => inpImport.click());
    inpImport.addEventListener('change', () => {
      const f = inpImport.files && inpImport.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { try { const p = JSON.parse(r.result); if (p && p.recipientName) { config = p; hydrateFormFromConfig(); pushConfigToPreview(true); showToast('📂 Project loaded!', 2200); } } catch (e) {} };
      r.readAsText(f); inpImport.value = '';
    });

    // =========================================================
    // OUTPUT 1: LOCAL TRUE 4K / 8K ORIGINAL-PHOTO MASTER MP4 RENDERER!
    // =========================================================
    btnRenderMaster.addEventListener('click', async () => {
      if (!localEngineAvailable) {
        showToast('Double-click Launch-3D-Card-Studio.bat on your PC to unlock True 4K / 8K FFmpeg Rendering!', 4500);
        return;
      }
      const preset = document.getElementById('render-preset').value;
      const secPerPhoto = Number(document.getElementById('render-sec').value) || 4.5;
      btnRenderMaster.disabled = true;
      btnRenderMaster.textContent = `⏳ Rendering True ${preset.toUpperCase()} Original-Photo Master MP4…`;
      masterRenderStatus.classList.remove('hidden');
      masterRenderStatus.innerHTML = `<div style="font-size:12px; color:var(--st-gold-bright);">🎬 Compositing full-resolution untouched photos + 4K title cards with FFmpeg Lanczos engine… Please wait (20–60s).</div>`;

      try {
        const payload = {
          preset,
          secPerPhoto,
          config: Object.assign({}, config, {
            heroPhoto: config.heroPhoto ? Object.assign({}, config.heroPhoto, { _localPath: originalHeroPath }) : null,
            photos: (config.photos || []).map((p) => Object.assign({}, p, { _localPath: originalFileMap[p.id] || null })),
            _localAudioPath: originalAudioPath
          })
        };
        const res = await fetch('/api/local/render-master', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Render failed');

        masterRenderStatus.innerHTML = `
          <div style="font-size:12px; font-weight:700; color:#8ef5be;">✅ Master Video Rendered: ${data.resolution} (${data.sizeMB} MB)!</div>
          <a href="${data.downloadUrl}" download="${data.filename}" class="action-big-btn primary" style="text-decoration:none; padding:9px;">⬇️ Download ${data.filename}</a>
          <div style="font-size:11px; color:var(--st-muted);">Saved locally at: <code>${data.savedPath}</code></div>
        `;
        showToast(`🎬 ${data.resolution} Master MP4 ready!`, 4200);
      } catch (err) {
        masterRenderStatus.innerHTML = `<div style="font-size:12px; color:#ff8a9b;">⚠️ ${err.message}</div>`;
      } finally {
        btnRenderMaster.disabled = false;
        btnRenderMaster.textContent = '🎬 Render True 4K / 8K Original-Photo MP4';
      }
    });

    // =========================================================
    // OUTPUT 2: PUBLISH LIVE DYNAMIC LINK + RSVP + LIKES TO CLOUDFLARE
    // =========================================================
    const btnPublishCloud = document.getElementById('btn-publish-cloud');
    const publishResult = document.getElementById('publish-result');
    const outCardUrl = document.getElementById('out-card-url'), outStatsUrl = document.getElementById('out-stats-url');

    btnPublishCloud.addEventListener('click', async () => {
      const desiredSlug = slugify(fSlug.value || `${config.recipientName}-${config.themeId}`);
      fSlug.value = desiredSlug; config.slug = desiredSlug;
      btnPublishCloud.disabled = true; btnPublishCloud.textContent = '⏳ Publishing Dynamic Card…';
      try {
        const ogImage = await generateOgPreviewDataUrl(config);
        const cleanCfg = Object.assign({}, config, {
          videos: (config.videos || []).map((v) => ({ title: v.title, subtitle: v.subtitle, src: (v.src || '').startsWith('http') ? v.src : '' })),
          customAudio: (config.customAudio && (config.customAudio.src || '').length < 4500000) ? config.customAudio : null
        });
        const res = await fetch(`${CLOUD_API}/api/cards`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ slug: desiredSlug, config: cleanCfg, ogImage })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Publish failed');

        const localVids = (config.videos || []).filter((v) => v.src && v.src.startsWith('data:'));
        for (let i = 0; i < localVids.length; i++) {
          await fetch(`${CLOUD_API}/api/cards/${encodeURIComponent(data.slug)}/video/${i}`, {
            method: 'PUT', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ dataUrl: localVids[i].src, title: localVids[i].title, subtitle: localVids[i].subtitle })
          });
        }
        outCardUrl.value = data.cardUrl; outStatsUrl.value = data.statsUrl;
        publishResult.classList.remove('hidden');
        showToast('🎉 Live Link + Likes & RSVP Tracker published!', 3800);
      } catch (err) {
        showToast(`⚠️ ${err.message}`, 3600);
      } finally {
        btnPublishCloud.disabled = false; btnPublishCloud.textContent = '🌐 Publish Live 3D Link + Likes & RSVP Tracker';
      }
    });

    function copyTxt(t, m) { if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => showToast(m, 2200)); }
    document.getElementById('btn-copy-card-url').addEventListener('click', () => copyTxt(outCardUrl.value, '🔗 Card link copied!'));
    document.getElementById('btn-copy-stats-url').addEventListener('click', () => copyTxt(outStatsUrl.value, '📊 Tracker link copied!'));
    document.getElementById('btn-copy-whatsapp').addEventListener('click', () => {
      const txt = config.language === 'ta'
        ? `✨ ${config.greeting} — ${config.recipientName}! 👑\nஇந்த 3D சிறப்பு அட்டையை திறந்து பார்த்து உங்கள் ❤️ விருப்பம் மற்றும் வாழ்த்துகளைப் பகிருங்கள்!\n\n${outCardUrl.value}`
        : `✨ ${config.greeting} — ${config.recipientName}! 👑\nTap to open this interactive 3D card, enjoy the celebration & tap ❤️ to send your blessings!\n\n${outCardUrl.value}`;
      copyTxt(txt, '📋 WhatsApp Status message copied!');
    });

    // OUTPUT 3: SINGLE-FILE OFFLINE HTML + QUICK BROWSER VIDEO RECORD
    const btnExportHtml = document.getElementById('btn-export-html');
    btnExportHtml.addEventListener('click', async () => {
      btnExportHtml.disabled = true; btnExportHtml.textContent = '⏳ Packaging Single-File Offline HTML…';
      try {
        const [vHtml, vCss, tJs, thJs, aJs, sJs, vJs] = await Promise.all([
          fetch('viewer.html').then((r) => r.text()), fetch('css/viewer.css').then((r) => r.text()),
          fetch('engine/three.min.js').then((r) => r.text()), fetch('engine/themes.js').then((r) => r.text()),
          fetch('engine/audio.js').then((r) => r.text()), fetch('engine/scene3d.js').then((r) => r.text()),
          fetch('engine/viewer.js').then((r) => r.text())
        ]);
        const safe = (c) => c.replace(/<\/script>/gi, '<\\/script>');
        const bundled = vHtml
          .replace('<link rel="stylesheet" href="css/viewer.css" />', `<style>\n${vCss}\n</style>`)
          .replace('<script src="engine/three.min.js"></script>', `<script>\nwindow.CARD_CONFIG = ${safe(JSON.stringify(config))};\n</script>\n<script>\n${safe(tJs)}\n</script>`)
          .replace('<script src="engine/themes.js"></script>', `<script>\n${safe(thJs)}\n</script>`)
          .replace('<script src="engine/audio.js"></script>', `<script>\n${safe(aJs)}\n</script>`)
          .replace('<script src="engine/scene3d.js"></script>', `<script>\n${safe(sJs)}\n</script>`)
          .replace('<script src="engine/viewer.js"></script>', `<script>\n${safe(vJs)}\n</script>`);
        const url = URL.createObjectURL(new Blob([bundled], { type: 'text/html;charset=utf-8' }));
        const fn = `${slugify(config.recipientName)}-3D-card-offline.html`;
        const a = document.createElement('a'); a.href = url; a.download = fn; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
        showToast(`📦 Downloaded ${fn}!`, 3600);
      } catch (e) { showToast('Run via Launch-3D-Card-Studio.bat or web URL to export HTML.', 3600); }
      finally { btnExportHtml.disabled = false; btnExportHtml.textContent = '📦 Download Single-File Offline Card (.html)'; }
    });

    const exportProgBox = document.getElementById('export-progress'), exportStatusText = document.getElementById('export-status-text');
    const exportPctText = document.getElementById('export-pct-text'), exportProgFill = document.getElementById('export-prog-fill');
    const btnExpPort = document.getElementById('btn-export-video-portrait'), btnExpLand = document.getElementById('btn-export-video-landscape');
    function triggerVideoExport(fmt) {
      setAspect(fmt === 'portrait' ? 'portrait' : 'desktop'); setStageViewBtn(viewStageBtn);
      exportProgBox.classList.remove('hidden'); exportProgFill.style.width = '2%'; exportPctText.textContent = '0%';
      exportStatusText.textContent = fmt === 'portrait' ? '📱 Recording 9:16 3D Capture…' : '🖥️ Recording 16:9 3D Capture…';
      btnExpPort.disabled = true; btnExpLand.disabled = true;
      setTimeout(() => previewFrame.contentWindow.postMessage({ type: 'STUDIO_EXPORT_VIDEO', format: fmt }, '*'), 450);
    }
    btnExpPort.addEventListener('click', () => triggerVideoExport('portrait'));
    btnExpLand.addEventListener('click', () => triggerVideoExport('landscape'));
    document.getElementById('btn-stop-export').addEventListener('click', () => previewFrame.contentWindow.postMessage({ type: 'STUDIO_STOP_EXPORT' }, '*'));

    window.addEventListener('message', (e) => {
      const m = e.data; if (!m || typeof m !== 'object') return;
      if (m.type === 'STUDIO_VIEWER_READY') { viewerReady = true; pushConfigToPreview(true); }
      else if (m.type === 'STUDIO_EXPORT_PROGRESS') { exportProgFill.style.width = `${m.pct}%`; exportPctText.textContent = `${m.pct}% (${m.elapsed})`; }
      else if (m.type === 'STUDIO_EXPORT_DONE') { exportProgBox.classList.add('hidden'); btnExpPort.disabled = false; btnExpLand.disabled = false; showToast(`🎬 Saved ${m.filename}!`, 4000); }
    });

    hydrateFormFromConfig();
  });
})();
