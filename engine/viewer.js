/* =========================================================
   3D Card Studio — Universal Dynamic Card Viewer Engine
   Works seamlessly in:
   1. Live Dynamic Cloudflare URLs (/c/:slug)
   2. Standalone Offline Exported .html files
   3. Creator Studio Live Preview iframe (?studio=1)
   Includes 9:16 WhatsApp Status & 16:9 HD MP4/WebM Video Export!
   ========================================================= */
(function () {
  const DEFAULT_API = 'https://cardstudio.dprabu73.workers.dev';

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r < 10 ? '0' : ''}${r}`;
  }

  function makeFallbackAvatarDataUrl(cfg) {
    const c = document.createElement('canvas');
    c.width = 400; c.height = 400;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(200, 160, 20, 200, 200, 210);
    g.addColorStop(0, cfg.colors.bgMid || '#17346d');
    g.addColorStop(1, cfg.colors.bgDeep || '#060d1f');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 400, 400);
    ctx.fillStyle = cfg.colors.accent || '#f5c34b';
    ctx.font = 'bold 124px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const initial = (cfg.recipientName || '★').trim().charAt(0).toUpperCase() || '★';
    ctx.fillText(initial, 200, 208);
    return c.toDataURL('image/jpeg', 0.85);
  }

  document.addEventListener('DOMContentLoaded', async () => {
    const params = new URLSearchParams(window.location.search);
    const isStudioMode = params.get('studio') === '1';
    const querySlug = params.get('card') || '';
    const apiBase = window.CARD_API_BASE || DEFAULT_API;
    let cardSlug = window.CARD_SLUG || querySlug || '';

    // Determine initial configuration
    let config = window.CARD_CONFIG || null;
    if (!config && cardSlug) {
      try {
        const res = await fetch(`${apiBase}/api/cards/${encodeURIComponent(cardSlug)}`, { cache: 'no-store' });
        if (res.ok) config = await res.json();
      } catch (e) {}
    }
    if (!config) {
      config = window.CARD_STUDIO_THEMES.createDefaultConfig('royal-jungle');
    }

    // DOM references
    const canvas = document.getElementById('stage-canvas');
    const coverOverlay = document.getElementById('card-cover-overlay');
    const cardScene = document.getElementById('card-3d-scene');
    const birthdayCard = document.getElementById('birthday-card-3d');
    const foilSheen = document.getElementById('foil-sheen');

    const coverHeroImg = document.getElementById('cover-hero-img');
    const coverHeroBadge = document.getElementById('cover-hero-badge');
    const coverCrownSvg = document.getElementById('cover-crown-svg');
    const coverEyebrow = document.getElementById('cover-eyebrow');
    const coverGreeting = document.getElementById('cover-greeting');
    const coverName = document.getElementById('cover-name');
    const coverSubtitle = document.getElementById('cover-subtitle');
    const coverLeftQuote = document.getElementById('cover-left-quote');
    const coverDateBadge = document.getElementById('cover-date-badge');
    const insideEmoji = document.getElementById('inside-emoji');
    const insideGreeting = document.getElementById('inside-greeting');
    const insideName = document.getElementById('inside-name');
    const coverInsideWish = document.getElementById('cover-inside-wish');
    const coverInsideSign = document.getElementById('cover-inside-sign');
    const coverLiveTip = document.getElementById('cover-live-tip');

    const hud = document.getElementById('hud');
    const hudThemeEmoji = document.getElementById('hud-theme-emoji');
    const hudRecipientName = document.getElementById('hud-recipient-name');
    const hudGreetingPill = document.getElementById('hud-greeting-pill');
    const hudChapterLabel = document.getElementById('hud-chapter-label');
    const cinemaCaptionWrap = document.getElementById('cinema-caption-wrap');
    const captionEl = document.getElementById('story-caption');
    const captionKicker = document.getElementById('caption-kicker');
    const captionTitle = document.getElementById('caption-title');
    const captionText = document.getElementById('caption-text');
    const actionHint = document.getElementById('action-hint');

    const btnOpenMovie = document.getElementById('btn-open-movie');
    const btnOpenExplore = document.getElementById('btn-open-explore');
    const btnCoverVideos = document.getElementById('btn-cover-videos');
    const btnCloseCard = document.getElementById('btn-close-card');
    const btnMusic = document.getElementById('btn-music');
    const btnFireworks = document.getElementById('btn-fireworks');
    const btnVideos = document.getElementById('btn-videos');
    const btnRecord = document.getElementById('btn-record');
    const recordLabel = document.getElementById('record-label');
    const recordingBanner = document.getElementById('recording-banner');
    const recTimerEl = document.getElementById('rec-timer');
    const btnStopRecInline = document.getElementById('btn-stop-record-inline');

    const btnPlayPause = document.getElementById('btn-play-pause');
    const playIcon = document.getElementById('play-icon');
    const chapterPills = Array.from(document.querySelectorAll('.ch-pill'));
    const scrubber = document.getElementById('timeline-scrubber');
    const timeCurrent = document.getElementById('time-current');
    const timeTotal = document.getElementById('time-total');
    const btnResetCamera = document.getElementById('btn-reset-camera');

    const cakeControls = document.getElementById('cake-controls');
    const btnBlowCandle = document.getElementById('btn-blow-candle');
    const blowBtnLabel = document.getElementById('blow-btn-label');
    const btnMicBlow = document.getElementById('btn-mic-blow');
    const btnRelightCandle = document.getElementById('btn-relight-candle');

    const wishPlaque = document.getElementById('wish-plaque');
    const plaqueBadge = document.getElementById('plaque-badge');
    const plaqueTitle = document.getElementById('plaque-title');
    const plaqueBody = document.getElementById('plaque-body');
    const plaqueSign = document.getElementById('plaque-sign');
    const plaqueLiveRow = document.getElementById('plaque-live-row');
    const btnClosePlaque = document.getElementById('btn-close-plaque');
    const btnPlaqueLike = document.getElementById('btn-plaque-like');
    const btnPlaqueRelight = document.getElementById('btn-plaque-relight');
    const btnPlaqueFireworks = document.getElementById('btn-plaque-fireworks');

    const btnCoverLike = document.getElementById('btn-cover-like');
    const btnHudLike = document.getElementById('btn-hud-like');
    const btnModalLike = document.getElementById('btn-modal-like');
    const btnCoverGuestbook = document.getElementById('btn-cover-guestbook');
    const btnGuestbook = document.getElementById('btn-guestbook');
    const guestbookModal = document.getElementById('guestbook-modal');
    const guestbookHeading = document.getElementById('guestbook-heading');
    const btnCloseGuestbook = document.getElementById('btn-close-guestbook');
    const btnRefreshStats = document.getElementById('btn-refresh-stats');
    const guestbookForm = document.getElementById('guestbook-form');
    const gbName = document.getElementById('gb-name');
    const gbMessage = document.getElementById('gb-message');
    const btnGbSubmit = document.getElementById('btn-gb-submit');
    const guestbookList = document.getElementById('guestbook-list');

    const photoModal = document.getElementById('photo-modal');
    const modalPhotoImg = document.getElementById('modal-photo-img');
    const modalPhotoChapter = document.getElementById('modal-photo-chapter');
    const modalPhotoTitle = document.getElementById('modal-photo-title');
    const modalPhotoCaption = document.getElementById('modal-photo-caption');
    const photoCounter = document.getElementById('photo-counter');
    const btnClosePhoto = document.getElementById('btn-close-photo');
    const btnPrevPhoto = document.getElementById('btn-prev-photo');
    const btnNextPhoto = document.getElementById('btn-next-photo');

    const videoModal = document.getElementById('video-modal');
    const videoModalHeading = document.getElementById('video-modal-heading');
    const videoGrid = document.getElementById('video-grid');
    const btnCloseVideo = document.getElementById('btn-close-video');
    const toastEl = document.getElementById('toast');

    let toastTimer = null;
    function showToast(msg, ms = 2800) {
      toastEl.textContent = msg;
      toastEl.classList.remove('hidden');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.add('hidden'), ms);
    }

    const audio = new window.BirthdayAudioEngine(config.soundtrack);
    let currentPhotoIdx = 0;
    let isScrubbing = false;
    let activeChapterInfo = { index: 0, title: '', text: '', kicker: '', hint: '' };
    let micStream = null, micCtx = null, micRaf = null, blowFrames = 0;
    let isRecording = false, isAutoExporting = false, autoCandleBlown = false;
    let mediaRecorder = null, recChunks = [], recRaf = null, recStart = 0, recTimerInt = null;

    function getAllClickablePhotos() {
      const list = [];
      if (config.heroPhoto && config.heroPhoto.src) list.push(config.heroPhoto);
      (config.photos || []).forEach((p) => { if (p && p.src) list.push(p); });
      return list;
    }

    const world = new window.DynamicCardWorld3D(canvas, config, {
      onChapterChange(ch) {
        activeChapterInfo = ch;
        updateChapterUI(ch);
      },
      onTimeUpdate(t, dur) {
        if (!isScrubbing) scrubber.value = Math.round((t / Math.max(1, dur)) * 1000);
        timeCurrent.textContent = formatTime(t);
        // During automated video export, automatically blow out the candle near the finale!
        if (isAutoExporting && !autoCandleBlown && config.features.showCake && t >= dur * 0.91) {
          autoCandleBlown = true;
          handleBlowCandle(true);
        }
      },
      onMovieEnd() {
        syncPlayIcon(false);
        if (isAutoExporting) {
          setTimeout(() => stopRecording(), 2400);
        } else if (world.candleLit && config.features.showCake) {
          showToast(`🎂 Tap the glowing "${config.heroNumber || ''}" candle to make a wish!`, 3800);
        }
      },
      onBalloonPop() { audio.playBalloonPop(); },
      onFireworkSound() { audio.playFireworkBurst(); },
      onPhotoClick(mem) {
        audio.playFrameClick();
        const all = getAllClickablePhotos();
        const idx = all.findIndex((m) => m.id === mem.id);
        openPhotoModal(idx >= 0 ? idx : 0);
      },
      onCakeClick() { handleBlowCandle(false); },
      onVideoPortalClick() { audio.playFrameClick(); openVideoModal(); }
    });

    function syncPlayIcon(playing) { playIcon.textContent = playing ? '⏸' : '▶'; }
    function syncMusicButton(playing) {
      btnMusic.classList.toggle('active', playing);
      btnMusic.querySelector('.icon').textContent = playing ? '🎵' : '🔇';
    }

    function applyConfigToDOM(cfg) {
      config = cfg;
      window.CARD_STUDIO_THEMES.applyCssTheme(cfg);
      audio.setTrack(cfg.soundtrack || 'happy-birthday');

      const theme = window.CARD_STUDIO_THEMES.THEMES[cfg.themeId] || window.CARD_STUDIO_THEMES.THEMES['royal-jungle'];
      document.title = `${cfg.greeting} ${cfg.recipientName}! ✨ 3D Card`;

      // Cover dynamic fields
      coverEyebrow.textContent = cfg.eyebrow || '';
      coverGreeting.textContent = cfg.greeting || '';
      coverName.textContent = cfg.recipientName || '';
      coverSubtitle.textContent = cfg.subtitle || '';
      coverHeroBadge.textContent = cfg.heroNumber || '★';
      coverCrownSvg.classList.toggle('hidden', !cfg.features.showCrown);
      coverLeftQuote.textContent = cfg.insideQuote || '';
      coverDateBadge.textContent = cfg.dateBadge || '';
      insideEmoji.textContent = theme.emoji || '👑';
      insideGreeting.textContent = cfg.greeting || '';
      insideName.textContent = cfg.recipientName || '';
      coverInsideWish.textContent = cfg.wishBody || '';
      coverInsideSign.textContent = cfg.wishSign || '';

      coverHeroImg.src = (cfg.heroPhoto && cfg.heroPhoto.src) ? cfg.heroPhoto.src : makeFallbackAvatarDataUrl(cfg);

      // HUD dynamic fields
      hudThemeEmoji.textContent = theme.emoji || '👑';
      hudRecipientName.textContent = cfg.recipientName || '';
      hudGreetingPill.textContent = cfg.greeting || 'Celebration';
      timeTotal.textContent = formatTime(cfg.movieDuration || 75);

      const chapters = world.getChapters();
      chapterPills.forEach((pill, i) => {
        const lbl = pill.querySelector('.ch-lbl');
        if (lbl && chapters[i]) lbl.textContent = chapters[i].pill;
      });

      // Wish plaque dynamic fields
      plaqueBadge.textContent = `✨ ${(cfg.greeting || 'CELEBRATION').toUpperCase()} ✨`;
      plaqueTitle.textContent = cfg.wishTitle || `Dear ${cfg.recipientName},`;
      plaqueBody.textContent = cfg.wishBody || '';
      plaqueSign.textContent = cfg.wishSign || '';
      blowBtnLabel.textContent = `Blow Out the "${cfg.heroNumber || ''}" Candle & Make a Wish!`;
      guestbookHeading.textContent = `Likes & Wishes for ${cfg.recipientName}`;
      videoModalHeading.textContent = `${cfg.recipientName}’s Video Moments`;

      // Feature visibility
      const hasVideos = Array.isArray(cfg.videos) && cfg.videos.length > 0;
      btnCoverVideos.classList.toggle('hidden', !hasVideos);
      btnVideos.classList.toggle('hidden', !hasVideos);

      const likesEnabled = !!cfg.features.enableLikes;
      [btnCoverLike, btnCoverGuestbook, coverLiveTip, btnHudLike, btnGuestbook, plaqueLiveRow].forEach((el) => {
        if (el) el.classList.toggle('hidden', !likesEnabled);
      });
      if (btnPlaqueLike) btnPlaqueLike.classList.toggle('hidden', !likesEnabled);
      btnCloseCard.classList.toggle('hidden', !cfg.features.showCover);

      // If showCover is disabled, enter 3D stage right away
      if (!cfg.features.showCover && !world.isCardOpen) {
        coverOverlay.classList.add('hidden');
        hud.classList.remove('hidden');
        world.openCard(false);
        syncPlayIcon(false);
      }
      updateChapterUI(world.getChapters()[world.currentChapter] || chapters[0]);
    }

    function updateChapterUI(ch) {
      if (!ch) return;
      hudChapterLabel.textContent = `Chapter ${ch.index + 1} • ${ch.title}`;
      chapterPills.forEach((pill, i) => pill.classList.toggle('active', i === ch.index));

      captionEl.classList.add('swapping');
      setTimeout(() => {
        captionKicker.textContent = ch.kicker;
        captionTitle.textContent = ch.title;
        captionText.textContent = ch.text;
        if (ch.hint) {
          actionHint.textContent = ch.hint;
          actionHint.classList.remove('hidden');
        } else {
          actionHint.classList.add('hidden');
        }
        captionEl.classList.remove('swapping');
      }, 150);

      const isCakeCh = ch.index === 4 && config.features.showCake;
      cakeControls.classList.toggle('hidden', !isCakeCh);
      if (ch.index !== 4) {
        wishPlaque.classList.add('hidden');
        cinemaCaptionWrap.classList.remove('tucked');
        stopMicBlow();
      } else if (!config.features.showCake && typeof world !== 'undefined' && world && world.isCardOpen) {
        wishPlaque.classList.remove('hidden');
      }
    }

    // Cover tilt + open/close
    cardScene.addEventListener('mousemove', (e) => {
      if (birthdayCard.classList.contains('is-open')) return;
      const rect = cardScene.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      birthdayCard.style.transform = `rotateY(${nx * 24}deg) rotateX(${-ny * 18}deg)`;
      foilSheen.style.transform = `translate(${nx * 46}px, ${ny * 36}px)`;
    });
    cardScene.addEventListener('mouseleave', () => {
      if (birthdayCard.classList.contains('is-open')) return;
      birthdayCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
      foilSheen.style.transform = 'translate(0px, 0px)';
    });

    function openCardExperience(autoPlay, instant = false) {
      if (instant) {
        coverOverlay.classList.add('hidden');
        hud.classList.remove('hidden');
        world.openCard(autoPlay);
        syncPlayIcon(autoPlay);
        return;
      }
      if (coverOverlay.classList.contains('opening')) return;
      coverOverlay.classList.add('opening');
      birthdayCard.style.transform = '';
      birthdayCard.classList.add('is-open');
      audio.playCardOpen();
      setTimeout(() => {
        if (config.soundtrack !== 'silent') { audio.startMusic(); syncMusicButton(true); }
      }, 650);
      setTimeout(() => {
        world.openCard(autoPlay);
        syncPlayIcon(autoPlay);
        coverOverlay.classList.add('faded-out');
        hud.classList.remove('hidden');
      }, 1100);
      setTimeout(() => coverOverlay.classList.add('hidden'), 1950);
    }

    function closeBackToCover() {
      stopMicBlow();
      if (isRecording) stopRecording();
      world.closeCard();
      audio.stopMusic();
      syncMusicButton(false);
      wishPlaque.classList.add('hidden');
      cinemaCaptionWrap.classList.remove('tucked');
      hud.classList.add('hidden');
      coverOverlay.classList.remove('hidden', 'opening', 'faded-out');
      birthdayCard.classList.remove('is-open');
      birthdayCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
    }

    btnOpenMovie.addEventListener('click', () => openCardExperience(true));
    btnOpenExplore.addEventListener('click', () => openCardExperience(false));
    btnCoverVideos.addEventListener('click', () => openVideoModal());
    btnCloseCard.addEventListener('click', closeBackToCover);

    btnMusic.addEventListener('click', () => {
      const p = audio.toggleMusic();
      syncMusicButton(p);
      showToast(p ? '🎵 Music on' : '🔇 Music paused', 1600);
    });
    btnFireworks.addEventListener('click', () => {
      world.launchFireworkShow(6);
      world.spawnConfettiShower(120);
    });
    btnVideos.addEventListener('click', () => openVideoModal());
    btnPlayPause.addEventListener('click', () => {
      const n = !world.isPlayingMovie;
      world.setPlaying(n);
      syncPlayIcon(n);
    });
    chapterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        world.jumpToChapter(Number(pill.dataset.chapter));
        scrubber.value = Math.round((world.movieTime / world.getTotalDuration()) * 1000);
        timeCurrent.textContent = formatTime(world.movieTime);
      });
    });
    scrubber.addEventListener('input', () => {
      isScrubbing = true;
      const targetSec = (Number(scrubber.value) / 1000) * world.getTotalDuration();
      world.seekToTime(targetSec);
      timeCurrent.textContent = formatTime(targetSec);
    });
    scrubber.addEventListener('change', () => { isScrubbing = false; });
    btnResetCamera.addEventListener('click', () => world.resetOrbit());

    // Candle Blow-Out & Mic Blow Detector
    function handleBlowCandle(quietUi = false) {
      if (!world.candleLit) {
        world.launchFireworkShow(5);
        if (!quietUi) { wishPlaque.classList.remove('hidden'); cinemaCaptionWrap.classList.add('tucked'); }
        return;
      }
      if (world.blowOutCandle()) {
        stopMicBlow();
        audio.playBlowCandle();
        btnBlowCandle.classList.add('hidden');
        btnMicBlow.classList.add('hidden');
        btnRelightCandle.classList.remove('hidden');
        if (!quietUi) {
          showToast(`✨ Wish made! ${config.greeting}, ${config.recipientName}! 🎉`, 3600);
          setTimeout(() => {
            if (world.isCardOpen) { wishPlaque.classList.remove('hidden'); cinemaCaptionWrap.classList.add('tucked'); }
          }, 1050);
        }
      }
    }

    function handleRelightCandle() {
      world.relightCandle();
      wishPlaque.classList.add('hidden');
      cinemaCaptionWrap.classList.remove('tucked');
      btnBlowCandle.classList.remove('hidden');
      btnMicBlow.classList.remove('hidden');
      btnRelightCandle.classList.add('hidden');
    }

    btnBlowCandle.addEventListener('click', () => handleBlowCandle(false));
    btnRelightCandle.addEventListener('click', handleRelightCandle);
    btnPlaqueRelight.addEventListener('click', handleRelightCandle);
    btnPlaqueFireworks.addEventListener('click', () => { world.launchFireworkShow(6); world.spawnConfettiShower(140); });
    btnPlaqueLike.addEventListener('click', (e) => handleLikeToggle(e, true));
    btnClosePlaque.addEventListener('click', () => { wishPlaque.classList.add('hidden'); cinemaCaptionWrap.classList.remove('tucked'); });

    function stopMicBlow() {
      if (micRaf) cancelAnimationFrame(micRaf); micRaf = null;
      if (micStream) { micStream.getTracks().forEach((tr) => tr.stop()); micStream = null; }
      if (micCtx) { try { micCtx.close(); } catch (e) {} micCtx = null; }
      blowFrames = 0;
      btnMicBlow.classList.remove('listening');
      btnMicBlow.innerHTML = '<span>🎤</span> Blow via Mic';
    }
    btnMicBlow.addEventListener('click', async () => {
      if (micStream) { stopMicBlow(); return; }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showToast('Tap the candle button to blow it out!', 2600); return;
      }
      try {
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        micCtx = new (window.AudioContext || window.webkitAudioContext)();
        const analyser = micCtx.createAnalyser(); analyser.fftSize = 256;
        micCtx.createMediaStreamSource(micStream).connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);
        btnMicBlow.classList.add('listening');
        btnMicBlow.innerHTML = '<span>🌬️</span> Blow Now!';
        const loop = () => {
          if (!micStream || !world.candleLit) { stopMicBlow(); return; }
          analyser.getByteFrequencyData(data);
          let sum = 0; for (let i = 0; i < 32; i++) sum += data[i];
          if (sum / 32 > 78) { blowFrames++; if (blowFrames > 7) { handleBlowCandle(false); return; } }
          else blowFrames = Math.max(0, blowFrames - 1);
          micRaf = requestAnimationFrame(loop);
        };
        loop();
      } catch (e) { stopMicBlow(); }
    });

    // Photo Lightbox
    function openPhotoModal(idx) {
      const all = getAllClickablePhotos();
      if (!all.length) return;
      currentPhotoIdx = (idx + all.length) % all.length;
      const m = all[currentPhotoIdx];
      modalPhotoImg.src = m.src;
      modalPhotoTitle.textContent = m.title || 'Precious Memory';
      modalPhotoCaption.textContent = m.caption || '';
      modalPhotoChapter.textContent = m.id === 'hero' ? 'CENTERPIECE PORTRAIT' : `CHAPTER ${m.chapter || 2} MEMORY`;
      photoCounter.textContent = `${currentPhotoIdx + 1} / ${all.length}`;
      photoModal.classList.remove('hidden');
    }
    function closePhotoModal() { photoModal.classList.add('hidden'); }
    btnClosePhoto.addEventListener('click', closePhotoModal);
    btnPrevPhoto.addEventListener('click', () => openPhotoModal(currentPhotoIdx - 1));
    btnNextPhoto.addEventListener('click', () => openPhotoModal(currentPhotoIdx + 1));
    photoModal.addEventListener('click', (e) => { if (e.target === photoModal) closePhotoModal(); });

    // Live Video Cinema Modal
    function openVideoModal() {
      const vids = config.videos || [];
      if (!vids.length) return;
      videoGrid.innerHTML = '';
      vids.forEach((v) => {
        const tile = document.createElement('div'); tile.className = 'video-tile';
        const shell = document.createElement('div'); shell.className = 'video-shell';
        const video = document.createElement('video');
        video.controls = true; video.playsInline = true; video.src = v.src;
        video.addEventListener('play', () => audio.setDucked(true));
        shell.appendChild(video);
        const cap = document.createElement('div'); cap.className = 'video-caption';
        const st = document.createElement('strong'); st.textContent = v.title || 'Special Video';
        const sp = document.createElement('span'); sp.textContent = v.subtitle || '';
        cap.appendChild(st); cap.appendChild(sp);
        tile.appendChild(shell); tile.appendChild(cap);
        videoGrid.appendChild(tile);
      });
      videoModal.classList.remove('hidden');
      audio.setDucked(true);
    }
    function closeVideoModal() {
      videoGrid.querySelectorAll('video').forEach((v) => v.pause());
      videoModal.classList.add('hidden');
      audio.setDucked(false);
    }
    btnCloseVideo.addEventListener('click', closeVideoModal);
    videoModal.addEventListener('click', (e) => { if (e.target === videoModal) closeVideoModal(); });

    // =========================================================
    // PER-CARD LIVE LIKES, VIEWS & WISHES WALL
    // =========================================================
    function getDeviceId() {
      const k = 'cardstudio_device_id';
      try {
        let id = localStorage.getItem(k);
        if (!id) {
          id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'dev-' + Math.random().toString(36).slice(2) + Date.now();
          localStorage.setItem(k, id);
        }
        return id;
      } catch (e) { return 'dev-' + Date.now(); }
    }
    const deviceId = getDeviceId();
    const liveState = { likes: 0, views: 0, wishesCount: 0, liked: false, wishes: [], busy: false };

    function spawnFloatingHearts(anchorEl) {
      let x = window.innerWidth / 2, y = window.innerHeight * 0.55;
      if (anchorEl && anchorEl.getBoundingClientRect) {
        const r = anchorEl.getBoundingClientRect();
        x = r.left + r.width / 2; y = r.top + r.height / 2;
      }
      ['❤️', '💛', '💖', '✨', '🎂', '❤️', '💛', '✨', '❤️'].forEach((ico, i) => {
        const s = document.createElement('span'); s.className = 'floating-heart'; s.textContent = ico;
        s.style.left = `${x + (Math.random() - 0.5) * 32}px`; s.style.top = `${y}px`;
        s.style.setProperty('--dx', `${(Math.random() - 0.5) * 140}px`);
        s.style.setProperty('--rot', `${(Math.random() - 0.5) * 44}deg`);
        s.style.animationDelay = `${i * 40}ms`;
        document.body.appendChild(s); setTimeout(() => s.remove(), 1500);
      });
    }

    function syncLiveStatsUI() {
      document.querySelectorAll('[data-like-count]').forEach((el) => { el.textContent = String(liveState.likes); });
      document.querySelectorAll('[data-view-count]').forEach((el) => { el.textContent = String(liveState.views); });
      document.querySelectorAll('[data-wish-count]').forEach((el) => { el.textContent = String(liveState.wishesCount); });
      const heart = liveState.liked ? '❤️' : '🤍';
      [btnCoverLike, btnHudLike, btnModalLike].forEach((b) => {
        if (!b) return;
        b.classList.toggle('is-liked', liveState.liked);
        const ico = b.querySelector('.heart-ico'); if (ico) ico.textContent = heart;
      });
      if (btnCoverLike) { const t = btnCoverLike.querySelector('.like-text'); if (t) t.textContent = liveState.liked ? 'Loved!' : 'Like & Bless'; }
      if (btnModalLike) { const t = btnModalLike.querySelector('.like-text'); if (t) t.textContent = liveState.liked ? 'Loved! Thank you ❤️' : 'Tap to Like & Bless!'; }
      if (btnPlaqueLike) btnPlaqueLike.textContent = liveState.liked ? '❤️ Loved!' : '❤️ Send Like';

      guestbookList.innerHTML = '';
      if (!liveState.wishes.length) {
        const em = document.createElement('div'); em.className = 'gb-empty';
        em.textContent = 'Be the first to send a blessing! ✨'; guestbookList.appendChild(em);
      } else {
        liveState.wishes.forEach((w) => {
          const item = document.createElement('div'); item.className = 'gb-item';
          const h = document.createElement('div'); h.className = 'gb-item-head';
          const s = document.createElement('strong'); s.textContent = `💛 ${w.name}`;
          const tm = document.createElement('span'); tm.textContent = new Date(w.at || Date.now()).toLocaleDateString();
          h.appendChild(s); h.appendChild(tm);
          const p = document.createElement('p'); p.textContent = w.message;
          item.appendChild(h); item.appendChild(p);
          guestbookList.appendChild(item);
        });
      }
    }

    async function fetchLiveStats(silent = true) {
      if (!cardSlug || isStudioMode) return;
      try {
        const r = await fetch(`${apiBase}/api/cards/${encodeURIComponent(cardSlug)}/stats?deviceId=${encodeURIComponent(deviceId)}`, { cache: 'no-store' });
        if (!r.ok) return;
        const d = await r.json();
        liveState.likes = Number(d.likes) || 0;
        liveState.views = Number(d.views) || 0;
        liveState.wishesCount = Number(d.wishesCount) || 0;
        liveState.liked = !!d.liked;
        if (Array.isArray(d.wishes)) liveState.wishes = d.wishes;
        syncLiveStatsUI();
        if (!silent) showToast(`🔄 ${liveState.likes} likes • ${liveState.views} views`, 2000);
      } catch (e) {}
    }

    async function recordViewOnce() {
      if (!cardSlug || isStudioMode) return;
      const sk = `viewed_${cardSlug}`;
      try {
        if (sessionStorage.getItem(sk) !== '1') {
          sessionStorage.setItem(sk, '1');
          await fetch(`${apiBase}/api/cards/${encodeURIComponent(cardSlug)}/view`, {
            method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ deviceId })
          });
        }
      } catch (e) {}
      fetchLiveStats(true);
    }

    async function handleLikeToggle(e, likeOnly = false) {
      if (liveState.busy) return;
      const act = (likeOnly || !liveState.liked) ? 'like' : 'unlike';
      if (act === 'like') { spawnFloatingHearts(e && e.currentTarget); audio.playFrameClick(); }
      const prevL = liveState.liked, prevN = liveState.likes;
      if (act === 'like' && !liveState.liked) { liveState.liked = true; liveState.likes++; }
      else if (act === 'unlike' && liveState.liked) { liveState.liked = false; liveState.likes = Math.max(0, liveState.likes - 1); }
      syncLiveStatsUI();

      if (!cardSlug || isStudioMode) {
        if (liveState.liked) showToast('❤️ Preview Like! Publish live to track real likes across phones.', 2600);
        return;
      }
      liveState.busy = true;
      try {
        const r = await fetch(`${apiBase}/api/cards/${encodeURIComponent(cardSlug)}/like`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ deviceId, action: act })
        });
        if (r.ok) {
          const d = await r.json();
          liveState.likes = Number(d.likes) || 0;
          liveState.views = Number(d.views) || 0;
          liveState.liked = !!d.liked;
          syncLiveStatsUI();
          if (liveState.liked) showToast(`❤️ Thank you! ${liveState.likes} people blessed ${config.recipientName}!`, 2600);
        }
      } catch (err) { liveState.liked = prevL; liveState.likes = prevN; syncLiveStatsUI(); }
      finally { liveState.busy = false; }
    }

    btnCoverLike.addEventListener('click', (e) => handleLikeToggle(e, false));
    btnHudLike.addEventListener('click', (e) => handleLikeToggle(e, false));
    btnModalLike.addEventListener('click', (e) => handleLikeToggle(e, false));
    btnCoverGuestbook.addEventListener('click', () => { guestbookModal.classList.remove('hidden'); fetchLiveStats(true); });
    btnGuestbook.addEventListener('click', () => { guestbookModal.classList.remove('hidden'); fetchLiveStats(true); });
    btnCloseGuestbook.addEventListener('click', () => guestbookModal.classList.add('hidden'));
    btnRefreshStats.addEventListener('click', () => fetchLiveStats(false));
    guestbookModal.addEventListener('click', (e) => { if (e.target === guestbookModal) guestbookModal.classList.add('hidden'); });

    guestbookForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = gbName.value.trim(), message = gbMessage.value.trim();
      if (!name || !message) return;
      if (!cardSlug || isStudioMode) {
        liveState.wishes.unshift({ name, message, at: Date.now() });
        liveState.wishesCount = liveState.wishes.length;
        if (!liveState.liked) { liveState.liked = true; liveState.likes++; }
        gbName.value = ''; gbMessage.value = '';
        syncLiveStatsUI(); spawnFloatingHearts(btnGbSubmit);
        showToast('💌 Preview wish added! Publish live to collect real wishes.', 2800);
        return;
      }
      btnGbSubmit.disabled = true;
      try {
        const r = await fetch(`${apiBase}/api/cards/${encodeURIComponent(cardSlug)}/wish`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ deviceId, name, message })
        });
        if (r.ok) {
          const d = await r.json();
          liveState.likes = Number(d.likes) || liveState.likes;
          liveState.wishesCount = Number(d.wishesCount) || liveState.wishesCount;
          liveState.liked = !!d.liked;
          if (Array.isArray(d.wishes)) liveState.wishes = d.wishes;
          gbName.value = ''; gbMessage.value = '';
          syncLiveStatsUI(); spawnFloatingHearts(btnGbSubmit); audio.playCardOpen();
          showToast('💌 Your blessing is live!', 3000);
        }
      } finally { btnGbSubmit.disabled = false; }
    });

    // =========================================================
    // BUILT-IN 9:16 WHATSAPP STATUS & 16:9 HD VIDEO EXPORTER
    // Prefers native MP4 (H.264/AAC) when supported, falls back to WebM!
    // =========================================================
    function startRecording(format = 'landscape', autoFullMovie = false) {
      if (!window.MediaRecorder) {
        showToast('Video recording is not supported in this browser.', 3000);
        return;
      }
      const isPortrait = format === 'portrait';
      const outW = isPortrait ? 720 : 1280;
      const outH = isPortrait ? 1280 : 720;

      const recCanvas = document.createElement('canvas');
      recCanvas.width = outW; recCanvas.height = outH;
      const recCtx = recCanvas.getContext('2d');

      isAutoExporting = !!autoFullMovie;
      autoCandleBlown = false;

      if (!world.isCardOpen) openCardExperience(true, true);
      if (autoFullMovie) {
        handleRelightCandle();
        world.seekToTime(0);
        world.setPlaying(true);
        syncPlayIcon(true);
      } else if (!world.isPlayingMovie) {
        if (world.movieTime >= world.getTotalDuration() - 1) world.seekToTime(0);
        world.setPlaying(true);
        syncPlayIcon(true);
      }
      if (!audio.isPlaying && config.soundtrack !== 'silent') {
        audio.startMusic(); syncMusicButton(true);
      }

      const drawFrame = () => {
        if (!isRecording) return;
        const sw = canvas.width, sh = canvas.height;
        const srcA = sw / Math.max(1, sh), dstA = outW / outH;
        let sx = 0, sy = 0, cw = sw, ch = sh;
        if (srcA > dstA) { cw = sh * dstA; sx = (sw - cw) / 2; }
        else { ch = sw / dstA; sy = (sh - ch) / 2; }
        recCtx.drawImage(canvas, sx, sy, cw, ch, 0, 0, outW, outH);

        // Top subtle gradient + dynamic title badge
        const topG = recCtx.createLinearGradient(0, 0, 0, 120);
        topG.addColorStop(0, 'rgba(6,13,30,0.68)'); topG.addColorStop(1, 'rgba(6,13,30,0)');
        recCtx.fillStyle = topG; recCtx.fillRect(0, 0, outW, 120);

        recCtx.fillStyle = config.colors.accentBright || '#fff4c4';
        recCtx.font = `bold ${isPortrait ? 22 : 20}px Georgia, serif`;
        recCtx.textAlign = isPortrait ? 'center' : 'left';
        recCtx.fillText(`${config.greeting} • ${config.recipientName}`, isPortrait ? outW / 2 : 34, 46, outW - 60);

        // Bottom caption overlay
        const botH = isPortrait ? 210 : 155;
        const botG = recCtx.createLinearGradient(0, outH - botH, 0, outH);
        botG.addColorStop(0, 'rgba(6,13,30,0)'); botG.addColorStop(1, 'rgba(6,13,30,0.82)');
        recCtx.fillStyle = botG; recCtx.fillRect(0, outH - botH, outW, botH);

        recCtx.textAlign = 'center';
        recCtx.fillStyle = config.colors.accent || '#ffd978';
        recCtx.font = `bold ${isPortrait ? 28 : 30}px Georgia, serif`;
        recCtx.fillText(activeChapterInfo.title || config.recipientName, outW / 2, outH - (isPortrait ? 92 : 66), outW - 64);
        recCtx.fillStyle = 'rgba(242,246,255,0.92)';
        recCtx.font = `${isPortrait ? 17 : 18}px sans-serif`;
        recCtx.fillText(activeChapterInfo.text || '', outW / 2, outH - (isPortrait ? 52 : 32), outW - 72);

        recRaf = requestAnimationFrame(drawFrame);
      };

      isRecording = true;
      drawFrame();

      const vStream = recCanvas.captureStream(30);
      const aStream = audio.getAudioStream();
      const tracks = [...vStream.getVideoTracks()];
      if (aStream) aStream.getAudioTracks().forEach((tr) => tracks.push(tr));

      const candidates = [
        { mime: 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', ext: 'mp4' },
        { mime: 'video/mp4', ext: 'mp4' },
        { mime: 'video/webm;codecs=vp9,opus', ext: 'webm' },
        { mime: 'video/webm;codecs=vp8,opus', ext: 'webm' },
        { mime: 'video/webm', ext: 'webm' }
      ];
      const chosen = candidates.find((c) => MediaRecorder.isTypeSupported(c.mime)) || { mime: '', ext: 'webm' };

      recChunks = [];
      mediaRecorder = new MediaRecorder(
        new MediaStream(tracks),
        chosen.mime ? { mimeType: chosen.mime, videoBitsPerSecond: 4800000 } : undefined
      );
      mediaRecorder.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) recChunks.push(ev.data); };
      mediaRecorder.onstop = () => {
        const blob = new Blob(recChunks, { type: chosen.mime || 'video/webm' });
        const url = URL.createObjectURL(blob);
        const safeName = (config.recipientName || 'celebration').toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const filename = `${safeName}-${isPortrait ? 'status-9x16' : 'hd-16x9'}.${chosen.ext}`;
        const a = document.createElement('a');
        a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
        showToast(`🎥 Saved ${filename}!`, 4000);
        if (window.parent !== window) {
          window.parent.postMessage({ type: 'STUDIO_EXPORT_DONE', filename, format: chosen.ext }, '*');
        }
      };

      mediaRecorder.start(250);
      recStart = Date.now();
      btnRecord.classList.add('recording');
      recordLabel.textContent = 'Stop';
      recordingBanner.classList.remove('hidden');
      recTimerInt = setInterval(() => {
        const elap = (Date.now() - recStart) / 1000;
        recTimerEl.textContent = formatTime(elap);
        if (window.parent !== window && isAutoExporting) {
          const pct = Math.min(99, Math.round((world.movieTime / Math.max(1, world.getTotalDuration())) * 100));
          window.parent.postMessage({ type: 'STUDIO_EXPORT_PROGRESS', pct, elapsed: formatTime(elap) }, '*');
        }
      }, 400);
      showToast(`🎥 Recording ${isPortrait ? '9:16 WhatsApp Status' : '16:9 HD'} (${chosen.ext.toUpperCase()})…`, 3200);
    }

    function stopRecording() {
      if (!isRecording) return;
      isRecording = false; isAutoExporting = false;
      if (recRaf) cancelAnimationFrame(recRaf);
      if (recTimerInt) clearInterval(recTimerInt);
      if (mediaRecorder && mediaRecorder.state !== 'inactive') mediaRecorder.stop();
      btnRecord.classList.remove('recording');
      recordLabel.textContent = 'Record';
      recordingBanner.classList.add('hidden');
    }

    btnRecord.addEventListener('click', () => {
      if (isRecording) stopRecording();
      else startRecording(window.innerWidth < window.innerHeight ? 'portrait' : 'landscape', false);
    });
    btnStopRecInline.addEventListener('click', stopRecording);

    // Resize listener
    window.addEventListener('resize', () => world.resize(window.innerWidth, window.innerHeight));
    world.resize(window.innerWidth, window.innerHeight);

    // Studio Parent Frame Live Bridge!
    window.addEventListener('message', (e) => {
      const msg = e.data;
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'STUDIO_UPDATE_CONFIG' && msg.config) {
        applyConfigToDOM(msg.config);
        world.rebuild(msg.config);
      } else if (msg.type === 'STUDIO_SHOW_COVER') {
        closeBackToCover();
      } else if (msg.type === 'STUDIO_OPEN_STAGE') {
        openCardExperience(!!msg.autoPlay, true);
      } else if (msg.type === 'STUDIO_JUMP_CHAPTER') {
        if (!world.isCardOpen) openCardExperience(false, true);
        world.jumpToChapter(Number(msg.chapter) || 0);
      } else if (msg.type === 'STUDIO_EXPORT_VIDEO') {
        startRecording(msg.format || 'portrait', true);
      } else if (msg.type === 'STUDIO_STOP_EXPORT') {
        stopRecording();
      }
    });

    // Apply initial config & start live stats
    applyConfigToDOM(config);
    if (cardSlug && !isStudioMode) {
      recordViewOnce();
      setInterval(() => fetchLiveStats(true), 30000);
    }

    // Signal ready to Studio parent iframe
    if (window.parent !== window) {
      window.parent.postMessage({ type: 'STUDIO_VIEWER_READY' }, '*');
    }
  });
})();
