/* =========================================================
   3D Celebration Card & 4K Video Studio — V2 Pro 3D Engine
   Modular Three.js World supporting ALL 8 Bespoke Function
   Centerpieces (Cake, Mandap/Kalasam, Diamond Rings, Crescent
   Cradle, Dream Home + Kuthuvilakku, 12 Diyas + Kolam,
   Christmas Tree, Grand Opening Ribbon Cut), 3 Stage Arches,
   5 Particle Atmospheres, 0-99/★/♥ 3D Marquee, & Color-True
   Original Photo Rendering (toneMapped: false, max anisotropy)!
   ========================================================= */
(function () {
  const BASE_KEYFRAMES = [
    { u: 0.00, pos: [0.0, 4.4, 13.6],    look: [0.0, 2.55, 0.0] },
    { u: 0.07, pos: [-2.6, 3.9, 12.2],   look: [0.0, 2.55, 0.0] },
    { u: 0.15, pos: [2.6, 3.9, 12.2],    look: [0.0, 2.55, 0.0] },
    { u: 0.19, pos: [-3.5, 4.0, 10.2],   look: [-7.0, 2.8, -1.0] },

    { u: 0.22, pos: [-14.2, 3.35, 3.0],  look: [-27.2, 2.95, 1.2] },
    { u: 0.29, pos: [-13.2, 3.35, -2.0], look: [-27.8, 2.95, -2.0] },
    { u: 0.39, pos: [-14.2, 3.35, -6.5], look: [-27.2, 2.95, -4.8] },

    { u: 0.44, pos: [-4.2, 3.45, -16.0], look: [-2.5, 2.95, -29.2] },
    { u: 0.52, pos: [0.0, 3.45, -14.8],  look: [0.0, 2.90, -29.2] },
    { u: 0.60, pos: [4.2, 3.45, -16.0],  look: [2.5, 2.95, -29.2] },

    { u: 0.65, pos: [14.2, 3.35, -6.5],  look: [27.2, 2.95, -4.8] },
    { u: 0.73, pos: [13.2, 3.35, -2.0],  look: [27.8, 2.95, -2.0] },
    { u: 0.81, pos: [14.2, 3.35, 3.0],   look: [27.2, 2.95, 1.2] },

    { u: 0.87, pos: [3.2, 3.55, 10.2],   look: [0.0, 2.45, 3.4] },
    { u: 0.93, pos: [0.0, 3.25, 9.05],   look: [0.0, 2.48, 3.4] },
    { u: 1.00, pos: [-0.7, 3.25, 8.95],  look: [0.0, 2.48, 3.3] }
  ];

  const CHAPTER_BOUNDS = [
    { startU: 0.00, endU: 0.20, jumpU: 0.015 },
    { startU: 0.20, endU: 0.41, jumpU: 0.293 },
    { startU: 0.41, endU: 0.63, jumpU: 0.520 },
    { startU: 0.63, endU: 0.83, jumpU: 0.728 },
    { startU: 0.83, endU: 1.00, jumpU: 0.935 }
  ];

  const DIGIT_STROKES = {
    '0': [[ [0, 1.05], [0.58, 0.72], [0.65, 0], [0.52, -0.76], [0, -1.05], [-0.52, -0.76], [-0.65, 0], [-0.58, 0.72], [0, 1.05] ]],
    '1': [[ [-0.36, 0.68], [0.05, 1.05], [0.05, -1.02] ], [ [-0.48, -1.02], [0.56, -1.02] ]],
    '2': [[ [-0.58, 0.56], [-0.36, 0.98], [0.12, 1.05], [0.56, 0.74], [0.52, 0.22], [0.02, -0.32], [-0.62, -1.02], [0.66, -1.02] ]],
    '3': [[ [-0.54, 0.72], [-0.10, 1.04], [0.46, 0.84], [0.54, 0.38], [0.06, 0.05], [-0.14, 0.04], [0.22, -0.04], [0.60, -0.42], [0.46, -0.88], [-0.08, -1.05], [-0.58, -0.76] ]],
    '4': [[ [0.28, -1.04], [0.28, 1.04], [-0.64, -0.26], [0.68, -0.26] ]],
    '5': [[ [0.58, 1.02], [-0.46, 1.02], [-0.52, 0.14], [0.06, 0.26], [0.56, -0.02], [0.58, -0.62], [0.16, -1.04], [-0.44, -0.96], [-0.62, -0.66] ]],
    '6': [[ [0.44, 0.90], [-0.08, 1.04], [-0.54, 0.54], [-0.62, -0.24], [-0.42, -0.88], [0.12, -1.04], [0.58, -0.68], [0.54, -0.10], [0.06, 0.16], [-0.52, -0.06] ]],
    '7': [[ [-0.60, 1.02], [0.62, 1.02], [0.12, 0.02], [-0.26, -1.04] ]],
    '8': [
      [ [0, 1.05], [0.48, 0.82], [0.48, 0.34], [0, 0.06], [-0.48, 0.34], [-0.48, 0.82], [0, 1.05] ],
      [ [0, 0.06], [0.58, -0.24], [0.58, -0.78], [0, -1.05], [-0.58, -0.78], [-0.58, -0.24], [0, 0.06] ]
    ],
    '9': [[ [0.52, 0.08], [0.02, -0.14], [-0.52, 0.12], [-0.54, 0.72], [-0.06, 1.05], [0.46, 0.82], [0.60, 0.12], [0.46, -0.64], [0.02, -1.04], [-0.44, -0.90] ]]
  };

  function smoothstep(x) { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); }

  function createGlowTexture(inner, mid, outer, size = 128) {
    const c = document.createElement('canvas'); c.width = size; c.height = size;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, inner); g.addColorStop(0.36, mid); g.addColorStop(1, outer);
    ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(c); tex.needsUpdate = true;
    return tex;
  }

  function createStageFloorTexture(accentHex, showKolam = false) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(256, 256, 20, 256, 256, 256);
    if (showKolam) {
      grad.addColorStop(0, '#54121b'); grad.addColorStop(0.65, '#330b11'); grad.addColorStop(1, '#1d0508');
    } else {
      grad.addColorStop(0, '#c78a47'); grad.addColorStop(0.65, '#9d6229'); grad.addColorStop(1, '#6f4116');
    }
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 512, 512);

    if (showKolam) {
      // Ornate South Indian Rangoli / Kolam Lotus Mandala!
      ctx.save(); ctx.translate(256, 256);
      for (let ring = 0; ring < 2; ring++) {
        const petals = ring === 0 ? 12 : 16;
        const r = ring === 0 ? 115 : 190;
        for (let i = 0; i < petals; i++) {
          ctx.save(); ctx.rotate((i / petals) * Math.PI * 2);
          ctx.fillStyle = ring === 0 ? 'rgba(255, 204, 72, 0.34)' : 'rgba(255, 110, 90, 0.28)';
          ctx.strokeStyle = '#ffd56b'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.ellipse(0, -r * 0.72, 22, r * 0.32, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.restore();
        }
      }
      ctx.strokeStyle = '#fff3c2'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, 226, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    } else {
      ctx.strokeStyle = 'rgba(58,28,6,0.24)'; ctx.lineWidth = 2;
      for (let y = 0; y < 512; y += 36) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke(); }
      ctx.strokeStyle = accentHex || '#f5c34b'; ctx.globalAlpha = 0.6; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(256, 256, 224, 0, Math.PI * 2); ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(c); tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createCakeWrapTexture(style, accentHex, dripHex) {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 360;
    const ctx = c.getContext('2d');
    const bg = ctx.createLinearGradient(0, 0, 0, 360);
    bg.addColorStop(0, style === 'berry' ? '#fff7fa' : '#fffcf2');
    bg.addColorStop(1, style === 'berry' ? '#f8dce6' : '#f0deb9');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 1024, 360);
    ctx.strokeStyle = accentHex || '#e8b339'; ctx.lineWidth = 5;
    for (let x = 0; x < 1024; x += 128) {
      ctx.beginPath(); ctx.moveTo(x, 42); ctx.quadraticCurveTo(x + 64, 96, x + 128, 42); ctx.stroke();
    }
    if (style === 'safari') {
      for (let x = 20; x < 1024; x += 68) {
        ctx.save(); ctx.translate(x, 345);
        ctx.fillStyle = '#2b7d4f'; ctx.beginPath(); ctx.ellipse(-18, -45, 18, 52, -0.45, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#3ca168'; ctx.beginPath(); ctx.ellipse(18, -38, 16, 46, 0.42, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      for (let i = 0; i < 4; i++) {
        const cx = 128 + i * 256;
        ctx.fillStyle = '#c87316';
        for (let a = 0; a < 10; a++) { const ang = (a / 10) * Math.PI * 2; ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * 30, 192 + Math.sin(ang) * 30, 13, 0, Math.PI * 2); ctx.fill(); }
        ctx.fillStyle = '#f8c963'; ctx.beginPath(); ctx.arc(cx, 192, 26, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#2d1a08'; ctx.beginPath(); ctx.arc(cx - 9, 188, 3.5, 0, Math.PI * 2); ctx.arc(cx + 9, 188, 3.5, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      ctx.strokeStyle = 'rgba(210,160,70,0.3)'; ctx.lineWidth = 2;
      for (let x = -360; x < 1400; x += 64) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 360, 360); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + 360, 0); ctx.lineTo(x, 360); ctx.stroke();
      }
    }
    const tex = new THREE.CanvasTexture(c); tex.encoding = THREE.sRGBEncoding; tex.wrapS = THREE.RepeatWrapping;
    return tex;
  }

  function createPlaqueTexture(title, tag, accentHex, bgDeepHex) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 112;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bgDeepHex || '#08142e'; ctx.fillRect(0, 0, 512, 112);
    ctx.strokeStyle = accentHex || '#f0bc46'; ctx.lineWidth = 6; ctx.strokeRect(5, 5, 502, 102);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff5d6'; ctx.font = 'bold 31px "Noto Serif Tamil", Georgia, serif';
    ctx.fillText(title || 'Precious Memory', 256, 54, 470);
    ctx.fillStyle = accentHex || '#f0bc46'; ctx.font = 'bold 17px "Noto Serif Tamil", sans-serif';
    ctx.fillText(tag || '✦ MEMORY ✦', 256, 88, 470);
    const tex = new THREE.CanvasTexture(c); tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createMonogramPortraitTexture(config) {
    const c = document.createElement('canvas'); c.width = 640; c.height = 740;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 640, 740);
    g.addColorStop(0, config.colors.bgMid || '#142c5c'); g.addColorStop(1, config.colors.bgDeep || '#060d1f');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 740);
    ctx.strokeStyle = config.colors.accent || '#f5c34b'; ctx.lineWidth = 10; ctx.strokeRect(24, 24, 592, 692);
    ctx.lineWidth = 2; ctx.strokeRect(42, 42, 556, 656);
    ctx.textAlign = 'center';
    ctx.fillStyle = config.colors.accentBright || '#fff4c4';
    ctx.font = 'italic 40px "Noto Serif Tamil", Georgia, serif';
    ctx.fillText(config.greeting || 'Celebration', 320, 220, 520);
    ctx.fillStyle = config.colors.accent || '#f5c34b';
    ctx.font = 'bold 54px "Noto Serif Tamil", Georgia, serif';
    ctx.fillText(config.recipientName || 'Special Day', 320, 336, 520);
    ctx.font = 'bold 104px Georgia, serif';
    ctx.fillText(config.heroNumber || '★', 320, 488);
    ctx.fillStyle = 'rgba(255,248,230,0.82)';
    ctx.font = '22px "Noto Serif Tamil", sans-serif';
    ctx.fillText(config.subtitle || '', 320, 608, 520);
    const tex = new THREE.CanvasTexture(c); tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createStarShape(outerR, innerR) {
    const s = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      if (i === 0) s.moveTo(Math.cos(a) * r, Math.sin(a) * r); else s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    s.closePath(); return s;
  }

  function createHeartShape(scale = 1) {
    const s = new THREE.Shape(), k = scale;
    s.moveTo(0, -0.95 * k);
    s.bezierCurveTo(1.2 * k, -0.15 * k, 1.15 * k, 1.05 * k, 0, 0.45 * k);
    s.bezierCurveTo(-1.15 * k, 1.05 * k, -1.2 * k, -0.15 * k, 0, -0.95 * k);
    return s;
  }

  function createJungleLeaf(length, width, colorHex) {
    const s = new THREE.Shape();
    s.moveTo(0, 0); s.quadraticCurveTo(width, length * 0.42, 0, length); s.quadraticCurveTo(-width, length * 0.42, 0, 0);
    const g = new THREE.ShapeGeometry(s, 10);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) pos.setZ(i, -Math.sin((pos.getY(i) / length) * Math.PI * 0.85) * length * 0.22);
    g.computeVertexNormals();
    return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.48, metalness: 0.08, side: THREE.DoubleSide }));
  }

  function addBulbDot(parent, x, y, z, bulbGeo, glowTex, collector, phaseIdx) {
    const b = new THREE.Mesh(bulbGeo, new THREE.MeshBasicMaterial({ color: 0xfff8dc }));
    b.position.set(x, y, z); parent.add(b);
    const gl = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTex, color: 0xffcb57, transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending, depthWrite: false
    }));
    gl.scale.set(0.54, 0.54, 1); b.add(gl);
    if (collector) collector.push({ mesh: b, glow: gl, phase: phaseIdx * 0.45 + 3.0 });
  }

  function buildDynamicGlyphGroup(rawStr, scale, metalMat, addBulbs, bulbGeo, glowTex, bulbCollector) {
    const text = String(rawStr || '2').trim().slice(0, 2) || '2';
    const root = new THREE.Group();
    const chars = Array.from(text);
    const isDouble = chars.length === 2;
    const charScale = isDouble ? scale * 0.72 : scale;
    const spacing = isDouble ? charScale * 1.48 : 0;

    chars.forEach((ch, ci) => {
      const charGroup = new THREE.Group();
      charGroup.position.x = isDouble ? (ci === 0 ? -spacing / 2 : spacing / 2) : 0;
      if (ch === '★' || ch === '*') {
        const geo = new THREE.ExtrudeGeometry(createStarShape(1.12 * charScale, 0.50 * charScale), {
          depth: 0.30 * charScale, bevelEnabled: true, bevelThickness: 0.05 * charScale, bevelSize: 0.05 * charScale, bevelSegments: 3
        });
        geo.center(); charGroup.add(new THREE.Mesh(geo, metalMat));
        if (addBulbs) {
          for (let k = 0; k < 5; k++) { const a = (k * 2 * Math.PI) / 5 - Math.PI / 2; addBulbDot(charGroup, Math.cos(a) * 0.78 * charScale, Math.sin(a) * 0.78 * charScale, 0.21 * charScale, bulbGeo, glowTex, bulbCollector, k); }
          addBulbDot(charGroup, 0, 0, 0.22 * charScale, bulbGeo, glowTex, bulbCollector, 6);
        }
      } else if (ch === '♥' || ch === '❤') {
        const geo = new THREE.ExtrudeGeometry(createHeartShape(1.05 * charScale), {
          depth: 0.30 * charScale, bevelEnabled: true, bevelThickness: 0.05 * charScale, bevelSize: 0.05 * charScale, bevelSegments: 3
        });
        geo.center(); charGroup.add(new THREE.Mesh(geo, metalMat));
        if (addBulbs) {
          [[0, -0.7], [0.55, -0.15], [0.65, 0.42], [0.28, 0.65], [0, 0.32], [-0.28, 0.65], [-0.65, 0.42], [-0.55, -0.15]].forEach(([px, py], k) =>
            addBulbDot(charGroup, px * charScale, py * charScale, 0.21 * charScale, bulbGeo, glowTex, bulbCollector, k)
          );
        }
      } else {
        const strokes = DIGIT_STROKES[ch] || DIGIT_STROKES['2'];
        const tubeR = 0.21 * charScale;
        const capGeo = new THREE.SphereGeometry(tubeR, 12, 12);
        strokes.forEach((pts2d, sIdx) => {
          const vecs = pts2d.map(([px, py]) => new THREE.Vector3(px * charScale, py * charScale, 0));
          const curve = new THREE.CatmullRomCurve3(vecs, false, 'centripetal', 0.45);
          charGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 36, tubeR, 14, false), metalMat));
          const c1 = new THREE.Mesh(capGeo, metalMat); c1.position.copy(vecs[0]); charGroup.add(c1);
          const c2 = new THREE.Mesh(capGeo, metalMat); c2.position.copy(vecs[vecs.length - 1]); charGroup.add(c2);
          if (addBulbs) {
            const count = Math.max(4, Math.min(10, Math.round(curve.getLength() / (0.46 * charScale))));
            for (let b = 0; b <= count; b++) {
              const p = curve.getPointAt(b / count);
              addBulbDot(charGroup, p.x, p.y, tubeR + 0.03 * charScale, bulbGeo, glowTex, bulbCollector, b + sIdx * 7 + ci * 13);
            }
          }
        });
      }
      root.add(charGroup);
    });
    return root;
  }

  function createFlameGroup(flameGlowTex, scale = 1.0) {
    const grp = new THREE.Group();
    const outer = new THREE.Mesh(new THREE.SphereGeometry(0.10 * scale, 12, 12), new THREE.MeshBasicMaterial({ color: 0xff6200, transparent: true, opacity: 0.85 }));
    outer.scale.set(0.75, 1.9, 0.75); grp.add(outer);
    const mid = new THREE.Mesh(new THREE.SphereGeometry(0.07 * scale, 10, 10), new THREE.MeshBasicMaterial({ color: 0xffc824 }));
    mid.scale.set(0.7, 1.6, 0.7); mid.position.y = -0.02 * scale; grp.add(mid);
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.04 * scale, 10, 10), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    core.scale.set(0.65, 1.3, 0.65); core.position.y = -0.045 * scale; grp.add(core);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: flameGlowTex, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, depthWrite: false
    }));
    halo.scale.set(1.5 * scale, 1.7 * scale, 1); halo.position.y = 0.03 * scale; grp.add(halo);
    return grp;
  }

  class DynamicCardWorld3D {
    constructor(canvas, config, callbacks) {
      this.canvas = canvas;
      this.callbacks = callbacks || {};
      this.config = config;

      this.width = canvas.clientWidth || window.innerWidth;
      this.height = canvas.clientHeight || window.innerHeight;
      this.clock = new THREE.Clock();
      this.elapsed = 0;

      this.isCardOpen = false;
      this.isPlayingMovie = false;
      this.movieTime = 0;
      this.currentChapter = 0;

      this.orbitYaw = 0; this.orbitPitch = 0; this.orbitZoom = 0;
      this.targetOrbitYaw = 0; this.targetOrbitPitch = 0; this.targetOrbitZoom = 0;
      this.camCurrentPos = new THREE.Vector3(0, 4.4, 13.8);
      this.camCurrentLook = new THREE.Vector3(0, 2.55, 0.0);

      this.isDragging = false; this.dragMoved = false;
      this.pointerDownPos = { x: 0, y: 0 };
      this.raycaster = new THREE.Raycaster();

      this.fireworkSystems = [];
      this.confettiPieces = [];
      this.smokePuffs = [];
      this.ritualTriggered = false;
      this.candleLit = true;

      this.initRenderer();
      this.contentGroup = new THREE.Group();
      this.scene.add(this.contentGroup);

      this.rebuild(config);
      this.bindEvents();
      this.animate();
    }

    getTotalDuration() { return Number(this.config.movieDuration) || 75; }

    getScene3D() {
      const s = this.config.scene3d || {};
      return {
        stageStyle: s.stageStyle || 'fairy-arch',
        centerpiece: s.centerpiece || (this.config.features && this.config.features.showCake ? 'cake' : 'mandap'),
        particles: s.particles || (this.config.features && this.config.features.showBalloons ? 'balloons' : 'petals')
      };
    }

    getChapters() {
      const dur = this.getTotalDuration();
      const raw = this.config.chapters || [];
      const s3 = this.getScene3D();
      const isTa = this.config.language === 'ta';
      const defaultHints = [
        s3.particles === 'balloons'
          ? (isTa ? '🎈 பலூன்களைத் தொட்டு உடையுங்கள் • 3D-இல் சுற்றிப் பாருங்கள்' : '🎈 Tap floating balloons to pop • Drag anywhere to orbit in 3D')
          : (isTa ? '✨ 3D விழா மேடையை சுற்றிப் பாருங்கள்' : '✨ Drag anywhere to admire the 3D celebration stage'),
        isTa ? '🖼️ முழு புகைப்படத்தைப் பார்க்க எந்த சட்டத்தையும் தொடுங்கள்' : '🖼️ Click any golden frame to view the original photo',
        (this.config.videos && this.config.videos.length)
          ? (isTa ? '🎬 கீழே உள்ள வீடியோ பொத்தானை அழுத்தி வீடியோக்களைப் பாருங்கள்!' : '🎬 Click the Cinema Medallion below to watch live videos!')
          : (isTa ? '🖼️ எந்தப் புகைப்படத்தையும் தொட்டுப் பாருங்கள்' : '🖼️ Click any photo frame to inspect closely'),
        isTa ? '🖼️ புகைப்படங்களைத் தொட்டுப் பாருங்கள்' : '🖼️ Click any photo frame to inspect • Drag to orbit',
        ''
      ];
      return CHAPTER_BOUNDS.map((b, idx) => {
        const src = raw[idx] || {};
        return {
          index: idx, start: b.startU * dur, end: b.endU * dur, jumpTime: b.jumpU * dur,
          pill: src.pill || `Ch ${idx + 1}`, kicker: src.kicker || `CHAPTER ${idx + 1}`,
          title: src.title || '', text: src.text || '', hint: defaultHints[idx]
        };
      });
    }

    initRenderer() {
      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(48, Math.max(0.3, this.width / Math.max(1, this.height)), 0.1, 150);
      this.camera.position.copy(this.camCurrentPos);

      this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: false, preserveDrawingBuffer: true });
      this.renderer.setSize(this.width, this.height, false);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.outputEncoding = THREE.sRGBEncoding;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.12;

      this.goldGlowTex = createGlowTexture('rgba(255,250,220,1)', 'rgba(255,204,88,0.52)', 'rgba(255,170,30,0)');
      this.blueGlowTex = createGlowTexture('rgba(220,240,255,1)', 'rgba(70,145,255,0.45)', 'rgba(20,70,200,0)');
      this.flameGlowTex = createGlowTexture('rgba(255,255,220,1)', 'rgba(255,140,20,0.82)', 'rgba(255,60,0,0)');

      this.hemiLight = new THREE.HemisphereLight(0x6e9be0, 0x261a0e, 0.72); this.scene.add(this.hemiLight);
      this.keyLight = new THREE.DirectionalLight(0xffe1a6, 1.32); this.keyLight.position.set(7, 13, 10); this.scene.add(this.keyLight);
      this.rimLight = new THREE.DirectionalLight(0x4b94ff, 0.68); this.rimLight.position.set(-10, 9, -12); this.scene.add(this.rimLight);
      this.stageWarmLight = new THREE.PointLight(0xffbe55, 2.2, 22, 1.6); this.stageWarmLight.position.set(0, 4.4, 2.2); this.scene.add(this.stageWarmLight);
      [[-18, 5.5, -2], [0, 5.5, -21], [18, 5.5, -2]].forEach(([x, y, z]) => {
        const pl = new THREE.PointLight(0xffd27d, 1.8, 28, 1.4); pl.position.set(x, y, z); this.scene.add(pl);
      });
    }

    resize(w, h) {
      if (!w || !h) return;
      this.width = w; this.height = h;
      this.camera.aspect = w / h;
      this.camera.fov = (w / h) < 0.78 ? 64 : 48;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h, false);
    }

    clearDynamicContent() {
      while (this.contentGroup.children.length > 0) {
        const child = this.contentGroup.children[0];
        this.contentGroup.remove(child);
        child.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
            else obj.material.dispose();
          }
        });
      }
      this.interactiveFrames = [];
      this.balloons = [];
      this.petals = [];
      this.lanterns = [];
      this.snowflakes = null;
      this.marqueeBulbs = [];
      this.hangingStars = [];
      this.leaves = [];
      this.ritualHitTargets = [];
      this.ritualFlames = [];
      this.ribbonHalves = null;
      this.treeBaubles = [];
      this.centerTurntable = null;
      this.flameGroup = null;
      this.candleLight = null;
      this.crownGroup = null;
      this.videoPortalMesh = null;
      this.videoPortalGroup = null;
      this.starField = null;
      this.fireflies = null;
      this.ritualTriggered = false;
      this.candleLit = true;
    }

    rebuild(newConfig) {
      this.config = newConfig;
      this.clearDynamicContent();

      const theme = (window.CARD_STUDIO_THEMES && window.CARD_STUDIO_THEMES.THEMES[newConfig.themeId]) || {
        bgDeep: '#050b1b', bgMid: '#0e224b', accent: '#f5c34b', secondary: '#2f7ae5',
        balloons: ['#1d63d6', '#f4be3c', '#fcf6e8', '#3684f2'],
        confetti: ['#ffd24c', '#2b76e8', '#fff4d1', '#ff6e89'],
        leafColors: ['#1c633d', '#267d4d', '#359660'],
        cakeStyle: 'safari', cakeTier: '#fff8ea', cakeDrip: '#f9d16b'
      };
      this.activeTheme = theme;
      const bgDeepCol = new THREE.Color(newConfig.colors.bgDeep || theme.bgDeep);
      const accentCol = new THREE.Color(newConfig.colors.accent || theme.accent);
      const secCol = new THREE.Color(newConfig.colors.secondary || theme.secondary);
      const s3 = this.getScene3D();

      this.scene.background = bgDeepCol;
      this.scene.fog = new THREE.FogExp2(bgDeepCol.getHex(), 0.021);
      this.rimLight.color.copy(secCol);
      this.stageWarmLight.color.copy(accentCol);

      this.buildAtmosphere(bgDeepCol, accentCol, secCol);
      this.buildGrandStage(theme, accentCol, secCol, s3);
      this.buildMemoryGalleries(theme, accentCol);
      this.buildBespokeCenterpiece(s3.centerpiece, theme, accentCol, secCol);
      this.buildAtmosphereParticles(s3.particles, theme, accentCol, secCol);
      this.checkChapterChange(true);
    }

    buildAtmosphere(bgDeepCol, accentCol, secCol) {
      const floor = new THREE.Mesh(
        new THREE.CircleGeometry(75, 64),
        new THREE.MeshStandardMaterial({ color: bgDeepCol.clone().multiplyScalar(0.85), roughness: 0.68, metalness: 0.16 })
      );
      floor.rotation.x = -Math.PI / 2;
      this.contentGroup.add(floor);

      [[0, 0.5, 17, 0.25], [-22, -2, 16, 0.16], [0, -25, 18, 0.18], [22, -2, 16, 0.16]].forEach(([px, pz, sz, op]) => {
        const pool = new THREE.Mesh(new THREE.PlaneGeometry(sz, sz), new THREE.MeshBasicMaterial({
          map: this.goldGlowTex, color: accentCol, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending
        }));
        pool.rotation.x = -Math.PI / 2; pool.position.set(px, 0.02, pz);
        this.contentGroup.add(pool);
      });

      const starCount = 1350;
      const starPos = new Float32Array(starCount * 3), starCols = new Float32Array(starCount * 3);
      const pal = [new THREE.Color(0xfff4d2), accentCol, secCol, new THREE.Color(0xffffff)];
      for (let i = 0; i < starCount; i++) {
        const radius = 34 + Math.random() * 52, theta = Math.random() * Math.PI * 2, phi = Math.random() * Math.PI * 0.48;
        starPos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        starPos[i * 3 + 1] = 2.0 + radius * Math.cos(phi);
        starPos[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) - 8;
        const c = pal[i % pal.length]; starCols[i * 3] = c.r; starCols[i * 3 + 1] = c.g; starCols[i * 3 + 2] = c.b;
      }
      const sGeo = new THREE.BufferGeometry();
      sGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
      sGeo.setAttribute('color', new THREE.BufferAttribute(starCols, 3));
      this.starField = new THREE.Points(sGeo, new THREE.PointsMaterial({
        size: 0.56, map: this.goldGlowTex, vertexColors: true, transparent: true, opacity: 0.88, depthWrite: false, blending: THREE.AdditiveBlending
      }));
      this.contentGroup.add(this.starField);

      const ffCount = 160;
      this.fireflySeeds = [];
      const ffPos = new Float32Array(ffCount * 3);
      for (let i = 0; i < ffCount; i++) {
        const bx = (Math.random() - 0.5) * 60, by = 0.8 + Math.random() * 8.0, bz = (Math.random() - 0.5) * 44 - 10;
        this.fireflySeeds.push({ bx, by, bz, sx: 0.35 + Math.random() * 0.6, sy: 0.45 + Math.random() * 0.7, phase: Math.random() * 6.28 });
        ffPos[i * 3] = bx; ffPos[i * 3 + 1] = by; ffPos[i * 3 + 2] = bz;
      }
      const fGeo = new THREE.BufferGeometry();
      fGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3));
      this.fireflies = new THREE.Points(fGeo, new THREE.PointsMaterial({
        size: 0.38, map: this.goldGlowTex, color: accentCol, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending
      }));
      this.contentGroup.add(this.fireflies);
    }

    buildGrandStage(theme, accentCol, secCol, s3) {
      const stageGroup = new THREE.Group();
      this.contentGroup.add(stageGroup);

      const showKolam = s3.centerpiece === 'diyas' || s3.centerpiece === 'mandap' || s3.centerpiece === 'home';
      const stageTex = createStageFloorTexture(this.config.colors.accent, showKolam);
      const goldTrimMat = new THREE.MeshStandardMaterial({ color: accentCol, roughness: 0.24, metalness: 0.82 });

      const podiumBase = new THREE.Mesh(new THREE.CylinderGeometry(4.75, 4.98, 0.56, 64), new THREE.MeshStandardMaterial({ map: stageTex, roughness: 0.42, metalness: 0.16 }));
      podiumBase.position.y = 0.28; stageGroup.add(podiumBase);
      const topRing = new THREE.Mesh(new THREE.TorusGeometry(4.76, 0.065, 16, 72), goldTrimMat);
      topRing.rotation.x = Math.PI / 2; topRing.position.y = 0.56; stageGroup.add(topRing);

      const bulbGeo = new THREE.SphereGeometry(0.085, 12, 12);
      for (let i = 0; i < 30; i++) {
        const ang = (i / 30) * Math.PI * 2;
        const bulb = new THREE.Mesh(bulbGeo, new THREE.MeshBasicMaterial({ color: 0xfff0be }));
        bulb.position.set(Math.cos(ang) * 4.88, 0.30, Math.sin(ang) * 4.88); stageGroup.add(bulb);
        const glow = new THREE.Sprite(new THREE.SpriteMaterial({
          map: this.goldGlowTex, color: accentCol, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false
        }));
        glow.scale.set(0.52, 0.52, 1); bulb.add(glow);
        this.marqueeBulbs.push({ mesh: bulb, glow, phase: i * 0.45 });
      }

      // STAGE ARCH ARCHITECTURE (3 Bespoke Styles!)
      const archRadius = 5.5, archCenterY = 0.7, archZ = -1.95;
      if (s3.stageStyle === 'floral-mandap') {
        // Traditional Royal Mandap Pillars + Marigold Garland Toran + Hanging Golden Temple Bells!
        const crimsonMat = new THREE.MeshStandardMaterial({ color: 0x8f1126, roughness: 0.55 });
        [-4.9, 4.9].forEach((px) => {
          const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.30, 5.4, 20), goldTrimMat);
          pillar.position.set(px, 3.2, archZ); stageGroup.add(pillar);
          const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.24, 0.4, 20), goldTrimMat);
          cap.position.set(px, 5.95, archZ); stageGroup.add(cap);
          const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.48, 0.4, 20), crimsonMat);
          base.position.set(px, 0.72, archZ); stageGroup.add(base);
        });
        const beam = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.42, 0.48), crimsonMat);
        beam.position.set(0, 6.08, archZ); stageGroup.add(beam);
        const goldStrip = new THREE.Mesh(new THREE.BoxGeometry(11.0, 0.12, 0.54), goldTrimMat);
        goldStrip.position.set(0, 5.88, archZ); stageGroup.add(goldStrip);

        // Beaded Marigold & Jasmine Toran Swags + Hanging Golden Bells!
        const marigoldMat = new THREE.MeshStandardMaterial({ color: 0xffa617, roughness: 0.5 });
        const jasmineMat = new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: 0.5 });
        for (let sw = 0; sw < 4; sw++) {
          const x0 = -4.8 + sw * 2.4, x1 = x0 + 2.4;
          for (let b = 0; b <= 10; b++) {
            const f = b / 10;
            const bx = x0 + (x1 - x0) * f;
            const by = 5.85 - Math.sin(f * Math.PI) * 0.72;
            const bead = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), b % 2 === 0 ? marigoldMat : jasmineMat);
            bead.position.set(bx, by, archZ + 0.28); stageGroup.add(bead);
          }
          // Hanging golden temple bell at each swag valley!
          const bellPivot = new THREE.Group();
          bellPivot.position.set((x0 + x1) / 2, 5.15, archZ + 0.28);
          const bell = new THREE.Mesh(new THREE.ConeGeometry(0.20, 0.36, 16, 1, true), goldTrimMat);
          bell.position.y = -0.35; bellPivot.add(bell);
          const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), goldTrimMat);
          clapper.position.y = -0.52; bellPivot.add(clapper);
          stageGroup.add(bellPivot);
          this.hangingStars.push({ pivot: bellPivot, starMesh: bell, phase: sw * 1.1 });
        }
      } else {
        // Fairy Arch OR Cathedral Double-Rib Gold Arch
        const archMesh = new THREE.Mesh(new THREE.TorusGeometry(archRadius, 0.14, 16, 64, Math.PI), goldTrimMat);
        archMesh.position.set(0, archCenterY, archZ); stageGroup.add(archMesh);
        if (s3.stageStyle === 'cathedral-gold') {
          const innerArch = new THREE.Mesh(new THREE.TorusGeometry(archRadius - 0.55, 0.08, 12, 64, Math.PI), goldTrimMat);
          innerArch.position.set(0, archCenterY, archZ); stageGroup.add(innerArch);
        }
        for (let i = 1; i < 33; i++) {
          const a = (i / 33) * Math.PI;
          const bulb = new THREE.Mesh(bulbGeo, new THREE.MeshBasicMaterial({ color: 0xfff5d4 }));
          bulb.position.set(Math.cos(a) * archRadius, archCenterY + Math.sin(a) * archRadius, archZ + 0.13); stageGroup.add(bulb);
          const glow = new THREE.Sprite(new THREE.SpriteMaterial({
            map: this.goldGlowTex, color: accentCol, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false
          }));
          glow.scale.set(0.62, 0.62, 1); bulb.add(glow);
          this.marqueeBulbs.push({ mesh: bulb, glow, phase: i * 0.32 + 2.0 });
        }

        const starGeo = new THREE.ExtrudeGeometry(createStarShape(0.24, 0.11), {
          depth: 0.06, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2
        });
        starGeo.center();
        const starMat = new THREE.MeshStandardMaterial({ color: accentCol, emissive: accentCol.clone().multiplyScalar(0.45), metalness: 0.75, roughness: 0.22 });
        [0.22, 0.30, 0.38, 0.46, 0.54, 0.62, 0.70, 0.78].forEach((frac, idx) => {
          const a = frac * Math.PI, dropLen = 0.65 + (idx % 3) * 0.42;
          const pivot = new THREE.Group();
          pivot.position.set(Math.cos(a) * (archRadius - 0.06), archCenterY + Math.sin(a) * (archRadius - 0.06), archZ + 0.05);
          const str = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, dropLen, 6), new THREE.MeshBasicMaterial({ color: accentCol, transparent: true, opacity: 0.6 }));
          str.position.y = -dropLen / 2; pivot.add(str);
          const sm = new THREE.Mesh(starGeo, starMat); sm.position.y = -dropLen; pivot.add(sm);
          stageGroup.add(pivot);
          this.hangingStars.push({ pivot, starMesh: sm, phase: idx * 0.9 });
        });
      }

      if (this.config.features.showFoliage) {
        const leafCols = theme.leafColors || ['#1c633d', '#267d4d', '#359660'];
        [-1, 1].forEach((side) => {
          const cluster = new THREE.Group();
          cluster.position.set(side * 5.05, 1.35, archZ + 0.25);
          for (let i = 0; i < 9; i++) {
            const leaf = createJungleLeaf(1.45 + (i % 3) * 0.45, 0.42 + (i % 2) * 0.14, leafCols[i % leafCols.length]);
            leaf.rotation.z = side * (0.25 + i * 0.18); leaf.rotation.y = side * (0.4 + (i % 3) * 0.28);
            leaf.position.set(0, (i - 3) * 0.34, (i % 2) * 0.2);
            cluster.add(leaf);
            this.leaves.push({ mesh: leaf, baseZ: leaf.rotation.z, phase: i * 0.7 + side });
          }
          stageGroup.add(cluster);
        });
      }

      // Dynamic 3D Marquee Number/Symbol (0-99, ★, ♥)
      const marqueeGroup = new THREE.Group();
      marqueeGroup.position.set(-2.05, 2.38, -0.35);
      marqueeGroup.rotation.y = 0.20;
      const marqueeMat = new THREE.MeshStandardMaterial({
        color: accentCol, emissive: accentCol.clone().multiplyScalar(0.32), metalness: 0.74, roughness: 0.24
      });
      marqueeGroup.add(buildDynamicGlyphGroup(this.config.heroNumber || '2', 1.35, marqueeMat, true, bulbGeo, this.goldGlowTex, this.marqueeBulbs));
      if (this.config.features.showCrown) {
        this.crownGroup = this.createRoyalCrown(accentCol);
        this.crownGroup.position.set(0.0, 2.25, 0.04);
        marqueeGroup.add(this.crownGroup);
      }
      stageGroup.add(marqueeGroup);

      // Hero Centerpiece Portrait (Color-True!)
      const heroMem = this.config.heroPhoto || {
        id: 'hero', title: `${this.config.greeting} ${this.config.recipientName}`, caption: this.config.subtitle, aspect: 0.86, _monogram: true
      };
      const heroFrame = this.createFramedPhoto(heroMem, 3.05, 3.54, true, accentCol);
      heroFrame.position.set(1.68, 2.55, -0.25); heroFrame.rotation.y = -0.18;
      stageGroup.add(heroFrame);

      // Luxury Gifts
      const secHex = secCol.getHex(), accHex = accentCol.getHex();
      [
        { pos: [-3.45, 0.56, 1.35], size: [0.85, 0.72, 0.85], boxCol: 0xfff4dd, ribCol: accHex, ry: 0.35 },
        { pos: [-2.65, 0.56, 2.08], size: [0.58, 0.52, 0.58], boxCol: secHex, ribCol: 0xfff3c4, ry: -0.4 },
        { pos: [3.35, 0.56, 1.45],  size: [0.88, 0.76, 0.88], boxCol: 0xfff4dd, ribCol: accHex, ry: -0.32 },
        { pos: [2.58, 0.56, 2.22],  size: [0.56, 0.48, 0.56], boxCol: accHex, ribCol: 0xfff5d6, ry: 0.48 }
      ].forEach((g) => {
        const box = this.createGiftBox(g.size[0], g.size[1], g.size[2], g.boxCol, g.ribCol);
        box.position.set(g.pos[0], g.pos[1] + g.size[1] / 2, g.pos[2]); box.rotation.y = g.ry;
        stageGroup.add(box);
      });
    }

    createRoyalCrown(accentCol) {
      const grp = new THREE.Group();
      const goldMat = new THREE.MeshStandardMaterial({ color: accentCol, emissive: accentCol.clone().multiplyScalar(0.28), metalness: 0.86, roughness: 0.18 });
      grp.add(new THREE.Mesh(new THREE.CylinderGeometry(0.60, 0.52, 0.25, 32), goldMat));
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.048, 12, 32), goldMat);
      rim.rotation.x = Math.PI / 2; rim.position.y = -0.1; grp.add(rim);
      const jewels = [0x3082ff, 0xff4b6e, 0x35d68a];
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const peak = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.55, 4), goldMat);
        peak.position.set(Math.cos(a) * 0.48, 0.31, Math.sin(a) * 0.48); peak.rotation.z = -Math.cos(a) * 0.18; peak.rotation.x = Math.sin(a) * 0.18; grp.add(peak);
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 12), new THREE.MeshBasicMaterial({ color: 0xfff5cf }));
        tip.position.set(Math.cos(a) * 0.54, 0.60, Math.sin(a) * 0.54); grp.add(tip);
        const gem = new THREE.Mesh(new THREE.SphereGeometry(0.058, 10, 10), new THREE.MeshStandardMaterial({ color: jewels[i % 3], emissive: jewels[i % 3], emissiveIntensity: 0.6, roughness: 0.15 }));
        gem.position.set(Math.cos(a) * 0.57, 0, Math.sin(a) * 0.57); grp.add(gem);
      }
      return grp;
    }

    createGiftBox(w, h, d, boxCol, ribCol) {
      const grp = new THREE.Group();
      const boxMat = new THREE.MeshStandardMaterial({ color: boxCol, roughness: 0.38, metalness: 0.12 });
      const ribMat = new THREE.MeshStandardMaterial({ color: ribCol, roughness: 0.25, metalness: 0.65 });
      grp.add(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), boxMat));
      const lid = new THREE.Mesh(new THREE.BoxGeometry(w + 0.05, h * 0.18, d + 0.05), boxMat); lid.position.y = h * 0.45; grp.add(lid);
      grp.add(new THREE.Mesh(new THREE.BoxGeometry(w + 0.07, h + 0.04, d * 0.17), ribMat));
      grp.add(new THREE.Mesh(new THREE.BoxGeometry(w * 0.17, h + 0.04, d + 0.07), ribMat));
      const bowGeo = new THREE.TorusGeometry(w * 0.16, 0.035, 10, 20);
      [-1, 1].forEach((s) => { const l = new THREE.Mesh(bowGeo, ribMat); l.position.set(s * w * 0.14, h * 0.6, 0); l.rotation.y = s * 0.45; l.rotation.x = 0.5; grp.add(l); });
      return grp;
    }

    createFramedPhoto(memory, frameW, frameH, isHero, accentCol) {
      const grp = new THREE.Group();
      let tex;
      if (memory._monogram || !memory.src) {
        tex = createMonogramPortraitTexture(this.config);
      } else {
        tex = new THREE.TextureLoader().load(memory.src, (loaded) => {
          loaded.encoding = THREE.sRGBEncoding;
          loaded.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
          const imgA = memory.aspect || (loaded.image.width / Math.max(1, loaded.image.height));
          const boxA = frameW / frameH;
          if (imgA > boxA) { const rx = boxA / imgA; loaded.repeat.set(rx, 1); loaded.offset.set((1 - rx) * 0.5, 0); }
          else { const ry = imgA / boxA; loaded.repeat.set(1, ry); loaded.offset.set(0, (1 - ry) * 0.64); }
          loaded.needsUpdate = true;
        });
        tex.encoding = THREE.sRGBEncoding;
      }

      const goldMat = new THREE.MeshStandardMaterial({ color: accentCol, emissive: accentCol.clone().multiplyScalar(0.22), metalness: 0.82, roughness: 0.22 });
      const backMat = new THREE.MeshStandardMaterial({ color: this.config.colors.bgMid || '#0b1a3b', roughness: 0.65 });
      const border = isHero ? 0.16 : 0.12, depth = isHero ? 0.16 : 0.12;
      grp.add(new THREE.Mesh(new THREE.BoxGeometry(frameW + border * 2, frameH + border * 2, depth), [goldMat, goldMat, goldMat, goldMat, goldMat, backMat]));
      const inner = new THREE.Mesh(new THREE.PlaneGeometry(frameW + 0.08, frameH + 0.08), new THREE.MeshStandardMaterial({ color: 0xfff7e6, roughness: 0.72 }));
      inner.position.z = depth / 2 + 0.005; grp.add(inner);

      // toneMapped: false preserves 100% original untouched photo colors & contrast!
      const photoPlane = new THREE.Mesh(new THREE.PlaneGeometry(frameW, frameH), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
      photoPlane.position.z = depth / 2 + 0.012; photoPlane.userData = { type: 'photo', memory };
      grp.add(photoPlane);

      const halo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: this.goldGlowTex, color: accentCol, transparent: true, opacity: isHero ? 0.42 : 0.25, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      halo.scale.set(frameW * 1.85, frameH * 1.7, 1); halo.position.z = -0.15; grp.add(halo);

      if (!isHero) {
        const ch = (this.config.chapters && this.config.chapters[(memory.chapter || 2) - 1]) || {};
        const plaqueTex = createPlaqueTexture(memory.title, `✦ ${(ch.pill || 'MEMORY').toUpperCase()} ✦`, this.config.colors.accent, this.config.colors.bgDeep);
        const plaque = new THREE.Mesh(new THREE.PlaneGeometry(frameW + 0.18, 0.52), new THREE.MeshBasicMaterial({ map: plaqueTex, toneMapped: false }));
        plaque.position.set(0, -(frameH / 2 + border + 0.34), depth / 2 + 0.01);
        plaque.userData = { type: 'photo', memory }; grp.add(plaque);
      }

      this.interactiveFrames.push({ group: grp, hitMesh: photoPlane, memory, baseY: 0, phase: Math.random() * 6.28, isHero });
      return grp;
    }

    buildMemoryGalleries(theme, accentCol) {
      const photos = this.config.photos || [];
      const getDims = (m) => (m.aspect > 1.15 ? [2.35, 1.82] : [1.85, 2.35]);
      const placeArc = (list, origin, lookTarget, startA, endA, rad, baseH, chIdx) => {
        const items = list.length > 0 ? list : [{
          id: `ph-${chIdx}`, chapter: chIdx + 1,
          title: (this.config.chapters[chIdx] && this.config.chapters[chIdx].title) || 'Memories',
          caption: 'Upload photos in Studio', aspect: 0.86, _monogram: true
        }];
        items.forEach((mem, i) => {
          const frac = items.length === 1 ? 0.5 : i / (items.length - 1);
          const angle = startA + frac * (endA - startA);
          const [fw, fh] = getDims(mem);
          const frame = this.createFramedPhoto(mem, fw, fh, false, accentCol);
          const fy = baseH + (i % 2 === 0 ? 0.22 : -0.15);
          frame.position.set(origin.x + Math.cos(angle) * rad, fy, origin.z + Math.sin(angle) * rad);
          frame.lookAt(lookTarget.x, fy - 0.1, lookTarget.z);
          this.contentGroup.add(frame);
          this.interactiveFrames[this.interactiveFrames.length - 1].baseY = fy;
        });
      };

      placeArc(photos.filter((p) => Number(p.chapter) === 2), new THREE.Vector3(-21.2, 0, -2.0), new THREE.Vector3(-13.2, 0, -2.0), Math.PI * 0.68, Math.PI * 1.32, 7.4, 3.55, 1);
      placeArc(photos.filter((p) => Number(p.chapter) === 3), new THREE.Vector3(0, 0, -22.2), new THREE.Vector3(0, 0, -14.8), -Math.PI * 0.80, -Math.PI * 0.20, 8.4, 3.85, 2);
      placeArc(photos.filter((p) => Number(p.chapter) === 4), new THREE.Vector3(21.2, 0, -2.0), new THREE.Vector3(13.2, 0, -2.0), -Math.PI * 0.32, Math.PI * 0.32, 7.4, 3.55, 3);

      if (this.config.videos && this.config.videos.length > 0) {
        this.buildVideoPortalMedallion(0, 1.85, -26.8, accentCol);
      }
    }

    buildVideoPortalMedallion(x, y, z, accentCol) {
      const grp = new THREE.Group(); grp.position.set(x, y, z);
      const c = document.createElement('canvas'); c.width = 512; c.height = 170;
      const ctx = c.getContext('2d');
      ctx.fillStyle = this.config.colors.bgDeep || '#0a1838'; ctx.fillRect(0, 0, 512, 170);
      ctx.strokeStyle = this.config.colors.accent || '#f5c34b'; ctx.lineWidth = 8; ctx.strokeRect(6, 6, 500, 158);
      ctx.fillStyle = this.config.colors.accent || '#f5c34b'; ctx.beginPath(); ctx.arc(80, 85, 40, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0a1838'; ctx.beginPath(); ctx.moveTo(69, 64); ctx.lineTo(103, 85); ctx.lineTo(69, 106); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fff5cf'; ctx.font = 'bold 28px "Noto Serif Tamil", Georgia, serif';
      ctx.fillText(this.config.language === 'ta' ? 'சிறப்பு வீடியோக்கள்' : 'Watch Live Videos', 142, 76, 340);
      ctx.fillStyle = this.config.colors.accent || '#f5c34b'; ctx.font = 'bold 24px sans-serif';
      ctx.fillText(`${this.config.videos.length} Video Clip${this.config.videos.length > 1 ? 's' : ''} 🎬`, 142, 118, 340);
      const tex = new THREE.CanvasTexture(c); tex.encoding = THREE.sRGBEncoding;
      const board = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.12, 0.14), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
      board.userData = { type: 'video-portal' }; grp.add(board);
      this.contentGroup.add(grp); this.videoPortalMesh = board; this.videoPortalGroup = grp;
    }

    // =========================================================
    // 8 BESPOKE HANDCRAFTED 3D FUNCTION CENTERPIECES!
    // =========================================================
    buildBespokeCenterpiece(type, theme, accentCol, secCol) {
      const root = new THREE.Group();
      root.position.set(0.0, 0.56, 3.62);
      this.contentGroup.add(root);

      const goldMat = new THREE.MeshStandardMaterial({ color: accentCol, metalness: 0.85, roughness: 0.20 });
      const creamMat = new THREE.MeshStandardMaterial({ color: theme.cakeTier || '#fff8ea', roughness: 0.45 });

      // Elegant Golden Fluted Pedestal shared across centerpieces
      const pedFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.72, 0.18, 32), goldMat); pedFoot.position.y = 0.09; root.add(pedFoot);
      const pedStem = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 0.62, 24), goldMat); pedStem.position.y = 0.48; root.add(pedStem);
      const pedPlate = new THREE.Mesh(new THREE.CylinderGeometry(1.36, 1.22, 0.12, 48), goldMat); pedPlate.position.y = 0.84; root.add(pedPlate);

      this.centerTurntable = new THREE.Group();
      this.centerTurntable.position.y = 0.92;
      root.add(this.centerTurntable);

      const registerHit = (obj) => {
        obj.traverse((o) => { if (o.isMesh) { o.userData = { type: 'ritual' }; this.ritualHitTargets.push(o); } });
      };

      if (type === 'cake') {
        // 1. BIRTHDAY 2-TIER CAKE + DYNAMIC SCULPTED CANDLE
        const dripMat = new THREE.MeshStandardMaterial({ color: theme.cakeDrip || '#f9d16b', roughness: 0.28, metalness: 0.32 });
        const wrapTex = createCakeWrapTexture(theme.cakeStyle || 'safari', this.config.colors.accent, theme.cakeDrip);
        const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.04, 0.74, 48), [new THREE.MeshStandardMaterial({ map: wrapTex, roughness: 0.46 }), creamMat, creamMat]);
        tier1.position.y = 0.37; this.centerTurntable.add(tier1); registerHit(tier1);
        const pearlGeo = new THREE.SphereGeometry(0.065, 10, 10);
        for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2; const p = new THREE.Mesh(pearlGeo, goldMat); p.position.set(Math.cos(a) * 1.05, 0.06, Math.sin(a) * 1.05); this.centerTurntable.add(p); }
        const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.70, 0.58, 48), creamMat); tier2.position.y = 1.03; this.centerTurntable.add(tier2); registerHit(tier2);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.695, 0.695, 0.06, 48), dripMat); cap.position.y = 1.32; this.centerTurntable.add(cap);
        for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; const dh = 0.14 + (i % 3) * 0.08; const d = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, dh, 6, 8), dripMat); d.position.set(Math.cos(a) * 0.69, 1.28 - dh * 0.45, Math.sin(a) * 0.69); this.centerTurntable.add(d); }
        for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; const pf = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 10), creamMat); pf.position.set(Math.cos(a) * 0.58, 1.37, Math.sin(a) * 0.58); this.centerTurntable.add(pf); }

        const candleGlyph = buildDynamicGlyphGroup(this.config.heroNumber || '2', 0.30, goldMat, false);
        candleGlyph.position.set(0, 1.72, 0); this.centerTurntable.add(candleGlyph); registerHit(candleGlyph);
        const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.12, 8), new THREE.MeshBasicMaterial({ color: 0x261a10 }));
        wick.position.set(0, 2.13, 0); this.centerTurntable.add(wick);

        this.flameGroup = createFlameGroup(this.flameGlowTex, 1.15);
        this.flameGroup.position.set(0, 2.30, 0);
        this.candleLight = new THREE.PointLight(0xff9c2a, 3.0, 10.5, 1.5);
        this.candleLight.position.set(0, 0.14, 0.25); this.flameGroup.add(this.candleLight);
        this.centerTurntable.add(this.flameGroup);
      } else if (type === 'rings' || type === 'mandap') {
        // 2 & 3. WEDDING / ENGAGEMENT INTERLOCKING 3D DIAMOND RINGS ON VELVET CUSHION + LOTUS
        const velvetMat = new THREE.MeshStandardMaterial({ color: type === 'mandap' ? 0x8f1126 : 0x45124a, roughness: 0.72 });
        const cushion = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.34, 36), velvetMat);
        cushion.position.y = 0.17; this.centerTurntable.add(cushion); registerHit(cushion);
        const trim = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.05, 12, 48), goldMat); trim.rotation.x = Math.PI / 2; trim.position.y = 0.33; this.centerTurntable.add(trim);

        const platMat = new THREE.MeshStandardMaterial({ color: 0xfff5e4, metalness: 0.92, roughness: 0.12 });
        const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.095, 20, 48), goldMat);
        ring1.position.set(-0.28, 0.92, 0); ring1.rotation.set(0.2, 0.35, -0.25); this.centerTurntable.add(ring1); registerHit(ring1);

        const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.095, 20, 48), platMat);
        ring2.position.set(0.28, 0.92, 0.08); ring2.rotation.set(-0.2, -0.35, 0.25); this.centerTurntable.add(ring2); registerHit(ring2);

        // Sparkling multi-faceted 3D Diamond Solitaire perched on top!
        const diaMat = new THREE.MeshStandardMaterial({ color: 0xe6f7ff, emissive: 0x6ecbff, emissiveIntensity: 0.45, metalness: 0.95, roughness: 0.05 });
        const dia = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), diaMat);
        dia.position.set(0.0, 1.56, 0.04); this.centerTurntable.add(dia); registerHit(dia);

        const dGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.blueGlowTex, color: 0xffffff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
        dGlow.scale.set(1.2, 1.2, 1); dia.add(dGlow);

        // Ring of sculpted rosebuds around cushion
        const roseMat = new THREE.MeshStandardMaterial({ color: 0xe63960, roughness: 0.45 });
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2;
          const rose = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11, 0), roseMat);
          rose.position.set(Math.cos(a) * 0.96, 0.38, Math.sin(a) * 0.96); this.centerTurntable.add(rose);
        }
      } else if (type === 'cradle') {
        // 4. BABY SHOWER / NAMING / BAPTISM: 3D GOLDEN CRESCENT MOON & CLOUD CRADLE
        const cloudMat = new THREE.MeshStandardMaterial({ color: 0xf5fbff, roughness: 0.85 });
        [[-0.65, 0.24, 0.1, 0.38], [0, 0.32, 0.15, 0.48], [0.65, 0.24, 0.1, 0.38], [-0.32, 0.22, -0.22, 0.36], [0.35, 0.22, -0.22, 0.36]].forEach(([x, y, z, r]) => {
          const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 16), cloudMat);
          puff.position.set(x, y, z); this.centerTurntable.add(puff); registerHit(puff);
        });
        // Sculpted 3D Golden Crescent Moon
        const moonShape = new THREE.Shape();
        moonShape.absarc(0, 0, 0.88, -Math.PI * 0.35, Math.PI * 1.15, false);
        moonShape.absarc(0.34, 0.16, 0.68, Math.PI * 1.05, -Math.PI * 0.22, true);
        const moonGeo = new THREE.ExtrudeGeometry(moonShape, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.04, bevelSegments: 3 });
        moonGeo.center();
        const moon = new THREE.Mesh(moonGeo, goldMat);
        moon.position.set(-0.08, 1.24, 0); this.centerTurntable.add(moon); registerHit(moon);

        // Glowing miniature dangling star inside the crescent!
        const starGeo = new THREE.ExtrudeGeometry(createStarShape(0.24, 0.11), { depth: 0.06, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02 });
        starGeo.center();
        const hangStar = new THREE.Mesh(starGeo, new THREE.MeshStandardMaterial({ color: 0xfff3a8, emissive: 0xffbf38, emissiveIntensity: 0.7 }));
        hangStar.position.set(0.32, 1.32, 0.04); this.centerTurntable.add(hangStar); registerHit(hangStar);
      } else if (type === 'home') {
        // 5. HOUSEWARMING: 3D ILLUMINATED DREAM HOME + TRADITIONAL BRASS KUTHUVILAKKU LAMP!
        const wallMat = new THREE.MeshStandardMaterial({ color: 0xfff6e5, roughness: 0.5 });
        const roofMat = new THREE.MeshStandardMaterial({ color: 0xb83823, roughness: 0.55 });
        const winGlowMat = new THREE.MeshBasicMaterial({ color: 0xffd978 });
        const house = new THREE.Group(); house.position.set(-0.22, 0.0, -0.1);
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.82, 0.92), wallMat); body.position.y = 0.41; house.add(body);
        const roof = new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.62, 4), roofMat); roof.position.y = 1.12; roof.rotation.y = Math.PI / 4; house.add(roof);
        const door = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.48, 0.04), new THREE.MeshStandardMaterial({ color: 0x6e3b14, roughness: 0.5 })); door.position.set(0, 0.24, 0.46); house.add(door);
        [-0.36, 0.36].forEach((wx) => {
          const win = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, 0.04), winGlowMat);
          win.position.set(wx, 0.48, 0.46); house.add(win);
        });
        this.centerTurntable.add(house); registerHit(house);

        // Standing Brass Kuthuvilakku Lamp right beside the doorway!
        const lamp = this.createKuthuvilakkuLamp(goldMat, 0.95);
        lamp.position.set(0.76, 0.0, 0.32);
        this.centerTurntable.add(lamp); registerHit(lamp);
      } else if (type === 'diyas') {
        // 6. DIWALI / PONGAL / FESTIVALS: CENTRAL BRASS KUTHUVILAKKU + RING OF 10 CLAY DIYAS!
        const lamp = this.createKuthuvilakkuLamp(goldMat, 1.35);
        this.centerTurntable.add(lamp); registerHit(lamp);

        const clayMat = new THREE.MeshStandardMaterial({ color: 0xc95a28, roughness: 0.6 });
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * Math.PI * 2;
          const diya = new THREE.Group();
          diya.position.set(Math.cos(a) * 1.02, 0.06, Math.sin(a) * 1.02);
          const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.08, 0.09, 14), clayMat); diya.add(bowl);
          const fl = createFlameGroup(this.flameGlowTex, 0.46); fl.position.set(0, 0.14, 0); diya.add(fl);
          this.ritualFlames.push(fl);
          this.centerTurntable.add(diya); registerHit(diya);
        }
      } else if (type === 'tree') {
        // 7. CHRISTMAS & NEW YEAR: 4-TIER SCULPTED EMERALD PINE TREE + FAIRY BAUBLES + BETHLEHEM STAR!
        const pineMat = new THREE.MeshStandardMaterial({ color: 0x155e34, roughness: 0.55 });
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.20, 0.38, 12), new THREE.MeshStandardMaterial({ color: 0x5c3416 }));
        trunk.position.y = 0.19; this.centerTurntable.add(trunk);
        [[0.96, 0.72, 0.62], [0.76, 0.64, 1.06], [0.56, 0.56, 1.46], [0.36, 0.48, 1.82]].forEach(([r, h, y]) => {
          const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 24), pineMat);
          cone.position.y = y; this.centerTurntable.add(cone); registerHit(cone);
        });
        const baubleCols = [0xff4757, 0xffd24c, 0x45a3ff, 0xffffff];
        for (let i = 0; i < 26; i++) {
          const t = i / 26;
          const ang = t * Math.PI * 7;
          const rad = (1 - t * 0.75) * 0.86;
          const y = 0.45 + t * 1.55;
          const col = baubleCols[i % baubleCols.length];
          const b = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 10), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.45, metalness: 0.6, roughness: 0.2 }));
          b.position.set(Math.cos(ang) * rad, y, Math.sin(ang) * rad);
          this.centerTurntable.add(b); this.treeBaubles.push(b);
        }
        const topStar = new THREE.Mesh(new THREE.ExtrudeGeometry(createStarShape(0.28, 0.12), { depth: 0.06, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02 }).center(), goldMat);
        topStar.position.set(0, 2.24, 0); this.centerTurntable.add(topStar); registerHit(topStar);
        const sGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.goldGlowTex, color: 0xffe484, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
        sGlow.scale.set(1.4, 1.4, 1); topStar.add(sGlow);
      } else if (type === 'ribbon') {
        // 8. GRAND OPENING / GRADUATION: 3D RED VELVET INAUGURATION RIBBON + GOLDEN TROPHY!
        const redRibbonMat = new THREE.MeshStandardMaterial({ color: 0xd61f3c, roughness: 0.35, metalness: 0.18, side: THREE.DoubleSide });
        [-1.08, 1.08].forEach((px) => {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 1.15, 16), goldMat); post.position.set(px, 0.58, 0.42); this.centerTurntable.add(post);
          const orb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), goldMat); orb.position.set(px, 1.20, 0.42); this.centerTurntable.add(orb);
        });
        const leftRib = new THREE.Group(); leftRib.position.set(-1.05, 0.96, 0.42);
        const lMesh = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.18, 0.03), redRibbonMat); lMesh.position.x = 0.53; leftRib.add(lMesh);
        this.centerTurntable.add(leftRib); registerHit(leftRib);

        const rightRib = new THREE.Group(); rightRib.position.set(1.05, 0.96, 0.42);
        const rMesh = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.18, 0.03), redRibbonMat); rMesh.position.x = -0.53; rightRib.add(rMesh);
        this.centerTurntable.add(rightRib); registerHit(rightRib);
        this.ribbonHalves = { left: leftRib, right: rightRib, cutProgress: 0 };

        // Sculpted 3D Golden Trophy behind the ribbon!
        const trophy = new THREE.Group(); trophy.position.set(0, 0.02, -0.25);
        const tBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.40, 0.24, 24), new THREE.MeshStandardMaterial({ color: 0x161b2e, roughness: 0.4 })); tBase.position.y = 0.12; trophy.add(tBase);
        const tStem = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 0.48, 16), goldMat); tStem.position.y = 0.48; trophy.add(tStem);
        const tCup = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.20, 0.62, 24), goldMat); tCup.position.y = 1.0; trophy.add(tCup);
        this.centerTurntable.add(trophy); registerHit(trophy);
      }
    }

    createKuthuvilakkuLamp(goldMat, scale = 1.0) {
      const grp = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * scale, 0.34 * scale, 0.16 * scale, 24), goldMat); base.position.y = 0.08 * scale; grp.add(base);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06 * scale, 0.09 * scale, 0.95 * scale, 16), goldMat); stem.position.y = 0.60 * scale; grp.add(stem);
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.36 * scale, 0.16 * scale, 0.18 * scale, 24), goldMat); bowl.position.y = 1.12 * scale; grp.add(bowl);
      const finial = new THREE.Mesh(new THREE.ConeGeometry(0.10 * scale, 0.36 * scale, 16), goldMat); finial.position.y = 1.38 * scale; grp.add(finial);
      // 5 Auspicious Lamp Flames around the brass bowl!
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const fl = createFlameGroup(this.flameGlowTex, 0.58 * scale);
        fl.position.set(Math.cos(a) * 0.32 * scale, 1.28 * scale, Math.sin(a) * 0.32 * scale);
        grp.add(fl);
        this.ritualFlames.push(fl);
      }
      const lLight = new THREE.PointLight(0xffa432, 2.5, 9.5, 1.6);
      lLight.position.set(0, 1.38 * scale, 0.2); grp.add(lLight);
      return grp;
    }

    // =========================================================
    // 5 DYNAMIC 3D ATMOSPHERE PARTICLE SYSTEMS
    // =========================================================
    buildAtmosphereParticles(mode, theme, accentCol, secCol) {
      if (mode === 'balloons') {
        const pts = [];
        for (let i = 0; i <= 28; i++) {
          const t = i / 28, th = t * Math.PI, taper = 0.80 + 0.24 * Math.pow(t, 0.65);
          pts.push(new THREE.Vector2(Math.max(0.004, Math.sin(th) * 0.48 * taper), -Math.cos(th) * 0.56 - (1 - t) * 0.11));
        }
        const bGeo = new THREE.LatheGeometry(pts, 32); bGeo.computeVertexNormals();
        const kGeo = new THREE.ConeGeometry(0.055, 0.095, 12);
        const cols = [secCol.getHex(), accentCol.getHex(), 0xfcf6e8, ...(theme.balloons || []).map((h) => new THREE.Color(h).getHex())];
        [[-5.6, 3.8, 0.8], [-6.2, 5.4, -0.8], [-4.8, 5.6, 1.6], [5.6, 3.8, 0.8], [6.2, 5.4, -0.8], [4.8, 5.6, 1.6], [-3.9, 6.6, -2.2], [3.9, 6.6, -2.2], [-22.0, 6.2, 4.8], [-22.5, 6.4, -8.5], [-7.5, 6.6, -24.5], [7.5, 6.6, -24.5], [22.0, 6.2, 4.8], [22.5, 6.4, -8.5]].forEach((p, idx) => {
          const col = cols[idx % cols.length];
          const mat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.20, metalness: idx % 3 === 1 ? 0.72 : 0.14 });
          const grp = new THREE.Group();
          const body = new THREE.Mesh(bGeo, mat); body.userData = { type: 'balloon', balloonIndex: idx }; grp.add(body);
          const knot = new THREE.Mesh(kGeo, mat); knot.position.y = -0.68; grp.add(knot);
          const str = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.9, 6), new THREE.MeshBasicMaterial({ color: 0xffe8b0, transparent: true, opacity: 0.55 }));
          str.position.y = -1.64; grp.add(str);
          grp.position.set(p[0], p[1], p[2]); grp.scale.setScalar(0.88 + (idx % 3) * 0.12);
          this.contentGroup.add(grp);
          this.balloons.push({ group: grp, hitMesh: body, basePos: new THREE.Vector3(p[0], p[1], p[2]), color: col, phase: idx * 0.85, popped: false, respawnAt: 0 });
        });
      } else if (mode === 'petals') {
        const pGeo = new THREE.CircleGeometry(0.14, 7);
        const pCols = [0xff5c8a, 0xff9e2c, 0xfff0f5, 0xffd166, 0xe63956];
        for (let i = 0; i < 120; i++) {
          const m = new THREE.Mesh(pGeo, new THREE.MeshBasicMaterial({ color: pCols[i % pCols.length], side: THREE.DoubleSide }));
          m.position.set((Math.random() - 0.5) * 28, 1 + Math.random() * 9, (Math.random() - 0.5) * 28 - 4);
          m.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
          this.contentGroup.add(m);
          this.petals.push({ mesh: m, vy: -(0.32 + Math.random() * 0.45), sway: Math.random() * 6.28, rx: 1 + Math.random() * 2, ry: 1 + Math.random() * 2 });
        }
      } else if (mode === 'lanterns') {
        const lGeo = new THREE.CylinderGeometry(0.26, 0.18, 0.48, 12);
        const lMat = new THREE.MeshBasicMaterial({ color: 0xffb347, transparent: true, opacity: 0.92 });
        for (let i = 0; i < 24; i++) {
          const grp = new THREE.Group();
          grp.add(new THREE.Mesh(lGeo, lMat));
          const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.flameGlowTex, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false }));
          gl.scale.set(1.4, 1.6, 1); grp.add(gl);
          grp.position.set((Math.random() - 0.5) * 32, 1.5 + Math.random() * 9.5, (Math.random() - 0.5) * 30 - 6);
          this.contentGroup.add(grp);
          this.lanterns.push({ group: grp, vy: 0.22 + Math.random() * 0.25, phase: Math.random() * 6.28 });
        }
      } else if (mode === 'snow') {
        const cnt = 340, pos = new Float32Array(cnt * 3);
        for (let i = 0; i < cnt; i++) {
          pos[i * 3] = (Math.random() - 0.5) * 34; pos[i * 3 + 1] = 0.5 + Math.random() * 11; pos[i * 3 + 2] = (Math.random() - 0.5) * 34 - 5;
        }
        const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        this.snowflakes = new THREE.Points(geo, new THREE.PointsMaterial({
          size: 0.26, map: this.blueGlowTex, color: 0xffffff, transparent: true, opacity: 0.88, depthWrite: false, blending: THREE.AdditiveBlending
        }));
        this.contentGroup.add(this.snowflakes);
      }
    }

    // =========================================================
    // UNIFIED INTERACTIVE 3D RITUAL ENGINE (WORKS FOR ALL 8 FUNCTIONS!)
    // =========================================================
    triggerRitual() {
      const s3 = this.getScene3D();
      if (s3.centerpiece === 'cake') {
        return this.blowOutCandle();
      }
      this.ritualTriggered = true;
      if (s3.centerpiece === 'ribbon' && this.ribbonHalves) {
        this.ribbonHalves.cutProgress = 0.01;
      }
      if (s3.centerpiece === 'tree') {
        this.treeBaubles.forEach((b) => { b.material.emissiveIntensity = 1.6; });
      }
      if (s3.centerpiece === 'diyas' || s3.centerpiece === 'home') {
        this.ritualFlames.forEach((fl) => { fl.visible = true; fl.scale.setScalar(1.38); });
      }
      this.launchFireworkShow(9);
      this.spawnConfettiShower(220);
      return true;
    }

    resetRitual() {
      this.ritualTriggered = false;
      this.relightCandle();
      if (this.ribbonHalves) {
        this.ribbonHalves.cutProgress = 0;
        this.ribbonHalves.left.rotation.z = 0;
        this.ribbonHalves.right.rotation.z = 0;
      }
      this.treeBaubles.forEach((b) => { b.material.emissiveIntensity = 0.45; });
      this.ritualFlames.forEach((fl) => { fl.scale.setScalar(1.0); });
    }

    popBalloon(index) {
      const b = this.balloons[index];
      if (!b || b.popped) return;
      b.popped = true; b.group.visible = false; b.respawnAt = this.elapsed + 11;
      const wp = new THREE.Vector3(); b.group.getWorldPosition(wp);
      this.spawnFireworkBurst(wp, b.color, 44, 1.45, 4.5);
      if (this.callbacks.onBalloonPop) this.callbacks.onBalloonPop();
    }

    launchFireworkShow(burstCount = 8) {
      const pal = (this.activeTheme && this.activeTheme.confetti) || ['#ffd24c', '#459bff', '#fff3c4', '#ff6b8b'];
      for (let k = 0; k < burstCount; k++) {
        setTimeout(() => {
          const cx = (Math.random() - 0.5) * 9.5, cy = 3.6 + Math.random() * 2.8, cz = -2.2 + (Math.random() - 0.5) * 4.5;
          this.spawnFireworkBurst(new THREE.Vector3(cx, cy, cz), new THREE.Color(pal[Math.floor(Math.random() * pal.length)]).getHex(), 130, 2.5, 2.1);
          if (this.callbacks.onFireworkSound) this.callbacks.onFireworkSound();
        }, k * 300);
      }
    }

    spawnFireworkBurst(origin, colorHex, count = 130, life = 2.5, gravity = 2.1) {
      const positions = new Float32Array(count * 3), colors = new Float32Array(count * 3), velocities = [];
      const baseCol = new THREE.Color(colorHex), warmWhite = new THREE.Color(0xfff7dc);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = origin.x; positions[i * 3 + 1] = origin.y; positions[i * 3 + 2] = origin.z;
        const speed = 2.2 + Math.random() * 4.2, theta = Math.random() * Math.PI * 2, phi = Math.acos(2 * Math.random() - 1);
        velocities.push(new THREE.Vector3(speed * Math.sin(phi) * Math.cos(theta), speed * Math.cos(phi), speed * Math.sin(phi) * Math.sin(theta)));
        const c = i % 3 === 0 ? warmWhite : baseCol;
        colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.55, map: this.goldGlowTex, vertexColors: true, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false }));
      this.scene.add(pts);
      this.fireworkSystems.push({ points: pts, velocities, age: 0, life, gravity });
    }

    spawnConfettiShower(count = 200) {
      const pal = (this.activeTheme && this.activeTheme.confetti) || ['#ffd24c', '#2b76e8', '#fff4d1', '#ff6e89'];
      const geo = new THREE.PlaneGeometry(0.14, 0.24);
      for (let i = 0; i < count; i++) {
        const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: pal[i % pal.length], side: THREE.DoubleSide }));
        mesh.position.set((Math.random() - 0.5) * 11, 5.5 + Math.random() * 5.5, 1.5 + (Math.random() - 0.5) * 7.5);
        mesh.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
        this.scene.add(mesh);
        this.confettiPieces.push({ mesh, vy: -(0.9 + Math.random() * 1.4), vx: (Math.random() - 0.5) * 0.8, vz: (Math.random() - 0.5) * 0.8, rx: (Math.random() - 0.5) * 6, ry: (Math.random() - 0.5) * 6, age: 0, life: 6.5 + Math.random() * 2.5 });
      }
    }

    blowOutCandle() {
      if (!this.candleLit || !this.flameGroup) return false;
      this.candleLit = false; this.ritualTriggered = true;
      this.flameGroup.visible = false;
      const tipWorld = new THREE.Vector3(); this.flameGroup.getWorldPosition(tipWorld);
      for (let i = 0; i < 16; i++) {
        const puff = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.blueGlowTex, color: 0xdce7ff, transparent: true, opacity: 0.55, depthWrite: false }));
        puff.position.copy(tipWorld); puff.scale.set(0.20, 0.20, 1); this.scene.add(puff);
        this.smokePuffs.push({ sprite: puff, delay: i * 0.07, age: 0, vx: (Math.random() - 0.5) * 0.22, vy: 0.65 + Math.random() * 0.35 });
      }
      this.launchFireworkShow(9);
      this.spawnConfettiShower(220);
      return true;
    }

    relightCandle() {
      this.candleLit = true; this.ritualTriggered = false;
      if (this.flameGroup) this.flameGroup.visible = true;
    }

    openCard(autoPlay) { this.isCardOpen = true; this.isPlayingMovie = !!autoPlay; this.movieTime = 0; this.resetOrbit(); this.spawnConfettiShower(110); this.checkChapterChange(true); }
    closeCard() { this.isCardOpen = false; this.isPlayingMovie = false; }
    setPlaying(playing) { this.isPlayingMovie = playing; if (playing && this.movieTime >= this.getTotalDuration() - 0.3) this.movieTime = 0; }
    seekToTime(sec) { this.movieTime = Math.max(0, Math.min(this.getTotalDuration(), sec)); this.resetOrbit(); this.checkChapterChange(); }
    jumpToChapter(chapterIdx) { const ch = this.getChapters()[chapterIdx]; if (!ch) return; this.movieTime = ch.jumpTime; this.resetOrbit(); this.checkChapterChange(true); }
    resetOrbit() { this.targetOrbitYaw = 0; this.targetOrbitPitch = 0; this.targetOrbitZoom = 0; }

    checkChapterChange(force = false) {
      const chapters = this.getChapters(); let found = 0;
      for (let i = 0; i < chapters.length; i++) if (this.movieTime >= chapters[i].start) found = i;
      if (force || found !== this.currentChapter) {
        this.currentChapter = found;
        if (this.callbacks.onChapterChange) this.callbacks.onChapterChange(chapters[found]);
      }
    }

    sampleCameraTrack(t) {
      const u = Math.max(0, Math.min(1, t / Math.max(1, this.getTotalDuration())));
      let k0 = BASE_KEYFRAMES[0], k1 = BASE_KEYFRAMES[BASE_KEYFRAMES.length - 1];
      for (let i = 0; i < BASE_KEYFRAMES.length - 1; i++) {
        if (u >= BASE_KEYFRAMES[i].u && u <= BASE_KEYFRAMES[i + 1].u) { k0 = BASE_KEYFRAMES[i]; k1 = BASE_KEYFRAMES[i + 1]; break; }
      }
      const alpha = smoothstep((u - k0.u) / Math.max(0.0001, k1.u - k0.u));
      return {
        pos: new THREE.Vector3(THREE.MathUtils.lerp(k0.pos[0], k1.pos[0], alpha), THREE.MathUtils.lerp(k0.pos[1], k1.pos[1], alpha), THREE.MathUtils.lerp(k0.pos[2], k1.pos[2], alpha)),
        look: new THREE.Vector3(THREE.MathUtils.lerp(k0.look[0], k1.look[0], alpha), THREE.MathUtils.lerp(k0.look[1], k1.look[1], alpha), THREE.MathUtils.lerp(k0.look[2], k1.look[2], alpha))
      };
    }

    bindEvents() {
      const onDown = (e) => { if (!this.isCardOpen) return; this.isDragging = true; this.dragMoved = false; const pt = e.touches ? e.touches[0] : e; this.pointerDownPos = { x: pt.clientX, y: pt.clientY }; this.lastPointer = { x: pt.clientX, y: pt.clientY }; };
      const onMove = (e) => {
        if (!this.isDragging || !this.isCardOpen) return;
        const pt = e.touches ? e.touches[0] : e;
        const dx = pt.clientX - this.lastPointer.x, dy = pt.clientY - this.lastPointer.y;
        this.lastPointer = { x: pt.clientX, y: pt.clientY };
        if (Math.hypot(pt.clientX - this.pointerDownPos.x, pt.clientY - this.pointerDownPos.y) > 5) this.dragMoved = true;
        this.targetOrbitYaw -= dx * 0.0055;
        this.targetOrbitPitch = Math.max(-0.42, Math.min(0.55, this.targetOrbitPitch + dy * 0.0042));
      };
      const onUp = (e) => {
        if (!this.isCardOpen) return;
        const wasClick = this.isDragging && !this.dragMoved; this.isDragging = false;
        if (wasClick) { const pt = e.changedTouches ? e.changedTouches[0] : e; this.handleCanvasClick(pt.clientX, pt.clientY); }
      };
      this.canvas.addEventListener('mousedown', onDown); window.addEventListener('mousemove', onMove); window.addEventListener('mouseup', onUp);
      this.canvas.addEventListener('touchstart', onDown, { passive: true }); window.addEventListener('touchmove', onMove, { passive: true }); window.addEventListener('touchend', onUp);
      this.canvas.addEventListener('wheel', (e) => { if (!this.isCardOpen) return; this.targetOrbitZoom = Math.max(-3.0, Math.min(4.2, this.targetOrbitZoom + e.deltaY * 0.0035)); }, { passive: true });
    }

    handleCanvasClick(clientX, clientY) {
      const rect = this.canvas.getBoundingClientRect();
      this.raycaster.setFromCamera(new THREE.Vector2(((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1, -((clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1), this.camera);
      const bHits = this.raycaster.intersectObjects(this.balloons.filter((b) => !b.popped).map((b) => b.hitMesh), false);
      if (bHits.length > 0) { this.popBalloon(bHits[0].object.userData.balloonIndex); return; }
      const rHits = this.raycaster.intersectObjects(this.ritualHitTargets, false);
      if (rHits.length > 0) { if (this.callbacks.onCakeClick) this.callbacks.onCakeClick(); return; }
      if (this.videoPortalMesh && this.raycaster.intersectObject(this.videoPortalMesh, false).length > 0) { if (this.callbacks.onVideoPortalClick) this.callbacks.onVideoPortalClick(); return; }
      const fHits = this.raycaster.intersectObjects(this.interactiveFrames.map((f) => f.hitMesh), false);
      if (fHits.length > 0 && fHits[0].object.userData.memory && !fHits[0].object.userData.memory._monogram) { if (this.callbacks.onPhotoClick) this.callbacks.onPhotoClick(fHits[0].object.userData.memory); }
    }

    animate() {
      requestAnimationFrame(() => this.animate());
      const dt = Math.min(this.clock.getDelta(), 0.05);
      this.elapsed += dt;
      const totalDur = this.getTotalDuration();

      if (this.isCardOpen && this.isPlayingMovie) {
        this.movieTime += dt;
        if (this.movieTime >= totalDur) { this.movieTime = totalDur; this.isPlayingMovie = false; if (this.callbacks.onMovieEnd) this.callbacks.onMovieEnd(); }
        this.checkChapterChange();
        if (this.callbacks.onTimeUpdate) this.callbacks.onTimeUpdate(this.movieTime, totalDur);
      }

      let desiredPos, desiredLook;
      if (!this.isCardOpen) {
        const ang = this.elapsed * 0.14;
        desiredPos = new THREE.Vector3(Math.sin(ang) * 4.5, 4.3 + Math.sin(this.elapsed * 0.4) * 0.35, 13.8);
        desiredLook = new THREE.Vector3(0, 2.55, 0.0);
      } else {
        const track = this.sampleCameraTrack(this.movieTime);
        desiredLook = track.look;
        this.orbitYaw += (this.targetOrbitYaw - this.orbitYaw) * Math.min(1, dt * 6);
        this.orbitPitch += (this.targetOrbitPitch - this.orbitPitch) * Math.min(1, dt * 6);
        this.orbitZoom += (this.targetOrbitZoom - this.orbitZoom) * Math.min(1, dt * 6);
        const sph = new THREE.Spherical().setFromVector3(track.pos.clone().sub(desiredLook));
        sph.theta += this.orbitYaw;
        sph.phi = Math.max(0.35, Math.min(Math.PI * 0.48, sph.phi + this.orbitPitch));
        sph.radius = Math.max(3.2, Math.min(20.0, sph.radius + this.orbitZoom));
        desiredPos = desiredLook.clone().add(new THREE.Vector3().setFromSpherical(sph));
      }

      const lerp = Math.min(1, dt * 3.8);
      this.camCurrentPos.lerp(desiredPos, lerp); this.camCurrentLook.lerp(desiredLook, lerp);
      this.camera.position.copy(this.camCurrentPos); this.camera.lookAt(this.camCurrentLook);

      if (this.crownGroup) { this.crownGroup.rotation.y = this.elapsed * 0.65; this.crownGroup.position.y = 2.25 + Math.sin(this.elapsed * 2.1) * 0.08; }
      this.marqueeBulbs.forEach((b) => { const p = 0.62 + 0.38 * Math.sin(this.elapsed * 3.0 + b.phase); b.glow.material.opacity = 0.35 + p * 0.55; const s = 0.46 + p * 0.22; b.glow.scale.set(s, s, 1); });
      this.hangingStars.forEach((hs) => { hs.pivot.rotation.z = Math.sin(this.elapsed * 1.3 + hs.phase) * 0.09; hs.starMesh.rotation.y = this.elapsed * 0.8 + hs.phase; });
      this.leaves.forEach((lf) => { lf.mesh.rotation.z = lf.baseZ + Math.sin(this.elapsed * 1.1 + lf.phase) * 0.04; });
      this.interactiveFrames.forEach((f) => { if (!f.isHero) f.group.position.y = f.baseY + Math.sin(this.elapsed * 1.15 + f.phase) * 0.11; });
      if (this.videoPortalGroup) this.videoPortalGroup.position.y = 1.85 + Math.sin(this.elapsed * 1.6) * 0.09;

      if (this.centerTurntable) {
        const s3 = this.getScene3D();
        if (s3.centerpiece === 'ribbon') {
          this.centerTurntable.rotation.y = Math.sin(this.elapsed * 0.25) * 0.12;
        } else {
          this.centerTurntable.rotation.y = Math.sin(this.elapsed * 0.38) * 0.38;
        }
      }
      if (this.ribbonHalves && this.ribbonHalves.cutProgress > 0 && this.ribbonHalves.cutProgress < 1) {
        this.ribbonHalves.cutProgress = Math.min(1, this.ribbonHalves.cutProgress + dt * 1.8);
        const a = smoothstep(this.ribbonHalves.cutProgress) * 1.25;
        this.ribbonHalves.left.rotation.z = -a;
        this.ribbonHalves.right.rotation.z = a;
      }
      if (this.candleLit && this.flameGroup) {
        const flick = Math.sin(this.elapsed * 19.0) * 0.07 + Math.cos(this.elapsed * 31.0) * 0.05;
        this.flameGroup.scale.set(1 + flick * 0.5, 1 + flick, 1 + flick * 0.5);
        this.flameGroup.rotation.z = Math.sin(this.elapsed * 11.0) * 0.08;
        if (this.candleLight) this.candleLight.intensity = 2.8 + flick * 4.0;
      }
      this.ritualFlames.forEach((fl, i) => {
        const f = Math.sin(this.elapsed * 17 + i * 2) * 0.08;
        const base = this.ritualTriggered ? 1.32 : 1.0;
        fl.scale.set(base + f * 0.4, base + f, base + f * 0.4);
      });

      this.balloons.forEach((b) => {
        if (b.popped) { if (this.elapsed >= b.respawnAt) { b.popped = false; b.group.visible = true; b.group.position.y = 0.2; } return; }
        b.group.position.y += ((b.basePos.y + Math.sin(this.elapsed * 1.2 + b.phase) * 0.34) - b.group.position.y) * Math.min(1, dt * 2.5);
        b.group.position.x = b.basePos.x + Math.cos(this.elapsed * 0.8 + b.phase) * 0.16;
      });
      this.petals.forEach((pt) => {
        pt.mesh.position.y += pt.vy * dt;
        pt.mesh.position.x += Math.sin(this.elapsed * 1.6 + pt.sway) * 0.35 * dt;
        pt.mesh.rotation.x += pt.rx * dt; pt.mesh.rotation.y += pt.ry * dt;
        if (pt.mesh.position.y < 0.2) pt.mesh.position.y = 9.5 + Math.random() * 2;
      });
      this.lanterns.forEach((ln) => {
        ln.group.position.y += ln.vy * dt;
        ln.group.position.x += Math.sin(this.elapsed * 0.7 + ln.phase) * 0.25 * dt;
        if (ln.group.position.y > 12.5) ln.group.position.y = 0.8;
      });
      if (this.snowflakes) {
        const pos = this.snowflakes.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          let ny = pos.getY(i) - 0.9 * dt;
          if (ny < 0.2) ny = 11.5;
          pos.setXYZ(i, pos.getX(i) + Math.sin(this.elapsed + i) * 0.18 * dt, ny, pos.getZ(i));
        }
        pos.needsUpdate = true;
      }
      if (this.fireflies && this.fireflySeeds) {
        const pos = this.fireflies.geometry.attributes.position;
        for (let i = 0; i < this.fireflySeeds.length; i++) {
          const s = this.fireflySeeds[i];
          pos.setXYZ(i, s.bx + Math.sin(this.elapsed * s.sx + s.phase) * 0.9, s.by + Math.cos(this.elapsed * s.sy + s.phase) * 0.55, s.bz + Math.cos(this.elapsed * s.sx * 0.8 + s.phase) * 0.9);
        }
        pos.needsUpdate = true;
      }
      for (let i = this.fireworkSystems.length - 1; i >= 0; i--) {
        const fw = this.fireworkSystems[i]; fw.age += dt;
        if (fw.age >= fw.life) { this.scene.remove(fw.points); fw.points.geometry.dispose(); fw.points.material.dispose(); this.fireworkSystems.splice(i, 1); continue; }
        const pos = fw.points.geometry.attributes.position, drag = Math.pow(0.965, dt * 60);
        for (let j = 0; j < fw.velocities.length; j++) { const v = fw.velocities[j]; v.multiplyScalar(drag); v.y -= fw.gravity * dt; pos.setXYZ(j, pos.getX(j) + v.x * dt, pos.getY(j) + v.y * dt, pos.getZ(j) + v.z * dt); }
        pos.needsUpdate = true; fw.points.material.opacity = Math.max(0, 1 - Math.pow(fw.age / fw.life, 1.4));
      }
      for (let i = this.confettiPieces.length - 1; i >= 0; i--) {
        const cf = this.confettiPieces[i]; cf.age += dt;
        if (cf.age >= cf.life || cf.mesh.position.y < 0.05) { this.scene.remove(cf.mesh); cf.mesh.material.dispose(); this.confettiPieces.splice(i, 1); continue; }
        cf.mesh.position.x += (cf.vx + Math.sin(this.elapsed * 3 + i) * 0.35) * dt; cf.mesh.position.y += cf.vy * dt; cf.mesh.position.z += cf.vz * dt;
        cf.mesh.rotation.x += cf.rx * dt; cf.mesh.rotation.y += cf.ry * dt;
      }
      for (let i = this.smokePuffs.length - 1; i >= 0; i--) {
        const sp = this.smokePuffs[i]; sp.age += dt;
        if (sp.age < sp.delay) { sp.sprite.visible = false; continue; }
        sp.sprite.visible = true; const la = sp.age - sp.delay;
        if (la > 2.2) { this.scene.remove(sp.sprite); sp.sprite.material.dispose(); this.smokePuffs.splice(i, 1); continue; }
        sp.sprite.position.x += (sp.vx + Math.sin(la * 4) * 0.14) * dt; sp.sprite.position.y += sp.vy * dt;
        const sc = 0.20 + la * 0.35; sp.sprite.scale.set(sc, sc, 1); sp.sprite.material.opacity = Math.max(0, 0.5 * (1 - la / 2.2));
      }
      if (this.starField) this.starField.rotation.y = this.elapsed * 0.012;
      this.renderer.render(this.scene, this.camera);
    }
  }

  window.DynamicCardWorld3D = DynamicCardWorld3D;
})();
