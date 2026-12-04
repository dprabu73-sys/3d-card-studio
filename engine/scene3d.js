/* =========================================================
   3D Card Studio — 100% Dynamic JSON-Driven Three.js Engine
   Supports ANY occasion theme, ANY 1-2 digit marquee number
   (0-99, ★, ♥), dynamic custom colors, dynamic feature toggles,
   dynamic photo & video galleries, live hot-reload in Studio,
   and 9:16 / 16:9 viewport sizing for video export!
   ========================================================= */
(function () {
  // Normalized camera keyframes (t in 0..1, scaled by config.movieDuration!)
  const BASE_KEYFRAMES = [
    // Chapter 1 (0.00 - 0.20): Grand Stage
    { u: 0.00, pos: [0.0, 4.4, 13.6],    look: [0.0, 2.55, 0.0] },
    { u: 0.07, pos: [-2.6, 3.9, 12.2],   look: [0.0, 2.55, 0.0] },
    { u: 0.15, pos: [2.6, 3.9, 12.2],    look: [0.0, 2.55, 0.0] },
    { u: 0.19, pos: [-3.5, 4.0, 10.2],   look: [-7.0, 2.8, -1.0] },

    // Chapter 2 (0.20 - 0.41): Left Sanctuary
    { u: 0.22, pos: [-14.2, 3.35, 3.0],  look: [-27.2, 2.95, 1.2] },
    { u: 0.29, pos: [-13.2, 3.35, -2.0], look: [-27.8, 2.95, -2.0] },
    { u: 0.39, pos: [-14.2, 3.35, -6.5], look: [-27.2, 2.95, -4.8] },

    // Chapter 3 (0.41 - 0.63): Back Sanctuary
    { u: 0.44, pos: [-4.2, 3.45, -16.0], look: [-2.5, 2.95, -29.2] },
    { u: 0.52, pos: [0.0, 3.45, -14.8],  look: [0.0, 2.90, -29.2] },
    { u: 0.60, pos: [4.2, 3.45, -16.0],  look: [2.5, 2.95, -29.2] },

    // Chapter 4 (0.63 - 0.83): Right Sanctuary
    { u: 0.65, pos: [14.2, 3.35, -6.5],  look: [27.2, 2.95, -4.8] },
    { u: 0.73, pos: [13.2, 3.35, -2.0],  look: [27.8, 2.95, -2.0] },
    { u: 0.81, pos: [14.2, 3.35, 3.0],   look: [27.2, 2.95, 1.2] },

    // Chapter 5 (0.83 - 1.00): Cake & Wish Finale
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

  // Clean 2D stroke paths for digits 0-9 (x in -0.7..0.7, y in -1.1..1.1)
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

  function smoothstep(x) {
    const t = Math.max(0, Math.min(1, x));
    return t * t * (3 - 2 * t);
  }

  function createGlowTexture(innerColor, midColor, outerColor, size = 128) {
    const c = document.createElement('canvas');
    c.width = size; c.height = size;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, innerColor);
    g.addColorStop(0.36, midColor);
    g.addColorStop(1, outerColor);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createWoodStageTexture(accentHex) {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(256, 256, 20, 256, 256, 256);
    grad.addColorStop(0, '#c78a47');
    grad.addColorStop(0.65, '#9d6229');
    grad.addColorStop(1, '#6f4116');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = 'rgba(58, 28, 6, 0.24)';
    ctx.lineWidth = 2;
    for (let y = 0; y < 512; y += 36) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
    }
    ctx.strokeStyle = accentHex || '#f5c34b';
    ctx.globalAlpha = 0.6;
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(256, 256, 224, 0, Math.PI * 2); ctx.stroke();
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createCakeWrapTexture(style, accentHex, dripHex) {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 360;
    const ctx = c.getContext('2d');
    const bg = ctx.createLinearGradient(0, 0, 0, 360);
    if (style === 'berry') {
      bg.addColorStop(0, '#fff7fa'); bg.addColorStop(1, '#f8dce6');
    } else {
      bg.addColorStop(0, '#fffcf2'); bg.addColorStop(1, '#f0deb9');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 360);

    // Top swags
    ctx.strokeStyle = accentHex || '#e8b339';
    ctx.lineWidth = 5;
    for (let x = 0; x < 1024; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, 42);
      ctx.quadraticCurveTo(x + 64, 96, x + 128, 42);
      ctx.stroke();
      ctx.fillStyle = accentHex || '#f5c34b';
      ctx.beginPath(); ctx.arc(x + 64, 72, 7, 0, Math.PI * 2); ctx.fill();
    }

    if (style === 'safari') {
      for (let x = 20; x < 1024; x += 68) {
        ctx.save(); ctx.translate(x, 345);
        ctx.fillStyle = '#2b7d4f'; ctx.beginPath(); ctx.ellipse(-18, -45, 18, 52, -0.45, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#3ca168'; ctx.beginPath(); ctx.ellipse(18, -38, 16, 46, 0.42, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1e5c3a'; ctx.beginPath(); ctx.ellipse(0, -58, 13, 44, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      for (let i = 0; i < 4; i++) {
        const cx = 128 + i * 256;
        ctx.fillStyle = 'rgba(245,195,75,0.16)'; ctx.beginPath(); ctx.arc(cx, 195, 58, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#df9e26'; ctx.lineWidth = 3.5; ctx.stroke();
        ctx.fillStyle = '#c87316';
        for (let a = 0; a < 10; a++) {
          const ang = (a / 10) * Math.PI * 2;
          ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * 30, 192 + Math.sin(ang) * 30, 13, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#f8c963'; ctx.beginPath(); ctx.arc(cx, 192, 26, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#2d1a08'; ctx.beginPath(); ctx.arc(cx - 9, 188, 3.5, 0, Math.PI * 2); ctx.arc(cx + 9, 188, 3.5, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      // Elegant rose/gold diamond quilting & celebratory medallions
      ctx.strokeStyle = 'rgba(210, 160, 70, 0.28)';
      ctx.lineWidth = 2;
      for (let x = -360; x < 1400; x += 64) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 360, 360); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + 360, 0); ctx.lineTo(x, 360); ctx.stroke();
      }
      for (let i = 0; i < 4; i++) {
        const cx = 128 + i * 256;
        ctx.fillStyle = dripHex || '#f5c34b';
        ctx.globalAlpha = 0.25;
        ctx.beginPath(); ctx.arc(cx, 200, 48, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = accentHex || '#f5c34b';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = accentHex || '#d99a1e';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(style === 'berry' ? '❀' : '✦', cx, 215);
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.wrapS = THREE.RepeatWrapping;
    return tex;
  }

  function createPlaqueTexture(title, tag, accentHex, bgMidHex) {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 112;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bgMidHex || '#08142e';
    ctx.fillRect(0, 0, 512, 112);
    ctx.strokeStyle = accentHex || '#f0bc46';
    ctx.lineWidth = 6;
    ctx.strokeRect(5, 5, 502, 102);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff5d6';
    ctx.font = 'bold 33px Georgia, serif';
    ctx.fillText(title || 'Precious Memory', 256, 54, 470);
    ctx.fillStyle = accentHex || '#f0bc46';
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText(tag || '✦ TAP TO OPEN MEMORY ✦', 256, 88, 470);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // Fallback stylish monogram portrait when user hasn't uploaded a hero image yet!
  function createMonogramPortraitTexture(config) {
    const c = document.createElement('canvas');
    c.width = 640; c.height = 740;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 640, 740);
    g.addColorStop(0, config.colors.bgMid || '#142c5c');
    g.addColorStop(1, config.colors.bgDeep || '#060d1f');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 640, 740);

    ctx.strokeStyle = config.colors.accent || '#f5c34b';
    ctx.lineWidth = 10;
    ctx.strokeRect(24, 24, 592, 692);
    ctx.lineWidth = 2;
    ctx.strokeRect(42, 42, 556, 656);

    ctx.textAlign = 'center';
    ctx.fillStyle = config.colors.accentBright || '#fff4c4';
    ctx.font = 'italic 46px Georgia, serif';
    ctx.fillText(config.greeting || 'Happy Birthday', 320, 225, 520);

    ctx.fillStyle = config.colors.accent || '#f5c34b';
    ctx.font = 'bold 62px Georgia, serif';
    ctx.fillText(config.recipientName || 'Special Day', 320, 340, 520);

    ctx.font = 'bold 110px Georgia, serif';
    ctx.fillText(config.heroNumber || '★', 320, 495);

    ctx.fillStyle = 'rgba(255,248,230,0.8)';
    ctx.font = '24px sans-serif';
    ctx.fillText(config.subtitle || 'Upload your hero portrait in Studio!', 320, 610, 520);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createStarShape(outerR, innerR) {
    const shape = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) shape.moveTo(px, py); else shape.lineTo(px, py);
    }
    shape.closePath();
    return shape;
  }

  function createHeartShape(scale = 1) {
    const s = new THREE.Shape();
    const k = scale;
    s.moveTo(0, -0.95 * k);
    s.bezierCurveTo(1.2 * k, -0.15 * k, 1.15 * k, 1.05 * k, 0, 0.45 * k);
    s.bezierCurveTo(-1.15 * k, 1.05 * k, -1.2 * k, -0.15 * k, 0, -0.95 * k);
    return s;
  }

  function createJungleLeaf(length, width, colorHex) {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.quadraticCurveTo(width, length * 0.42, 0, length);
    shape.quadraticCurveTo(-width, length * 0.42, 0, 0);
    const geom = new THREE.ShapeGeometry(shape, 10);
    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const t = pos.getY(i) / length;
      pos.setZ(i, -Math.sin(t * Math.PI * 0.85) * length * 0.22);
    }
    geom.computeVertexNormals();
    return new THREE.Mesh(geom, new THREE.MeshStandardMaterial({
      color: colorHex, roughness: 0.48, metalness: 0.08, side: THREE.DoubleSide
    }));
  }

  // Dynamic 3D Marquee Glyph Builder for ANY 1-2 digit number (0-99), ★, or ♥!
  function buildDynamicGlyphGroup(rawStr, scale, metalMat, addBulbs, bulbGeo, glowTex, bulbCollector) {
    const text = String(rawStr || '2').trim().slice(0, 2) || '2';
    const root = new THREE.Group();
    const chars = Array.from(text);
    const isDouble = chars.length === 2;
    const charScale = isDouble ? scale * 0.72 : scale;
    const spacing = isDouble ? charScale * 1.48 : 0;

    chars.forEach((ch, ci) => {
      const charGroup = new THREE.Group();
      const offsetX = isDouble ? (ci === 0 ? -spacing / 2 : spacing / 2) : 0;
      charGroup.position.x = offsetX;

      if (ch === '★' || ch === '*') {
        const geo = new THREE.ExtrudeGeometry(createStarShape(1.12 * charScale, 0.50 * charScale), {
          depth: 0.30 * charScale, bevelEnabled: true, bevelThickness: 0.05 * charScale, bevelSize: 0.05 * charScale, bevelSegments: 3
        });
        geo.center();
        charGroup.add(new THREE.Mesh(geo, metalMat));
        if (addBulbs) {
          for (let k = 0; k < 5; k++) {
            const a = (k * 2 * Math.PI) / 5 - Math.PI / 2;
            addBulbDot(charGroup, Math.cos(a) * 0.78 * charScale, Math.sin(a) * 0.78 * charScale, 0.21 * charScale, bulbGeo, glowTex, bulbCollector, k);
          }
          addBulbDot(charGroup, 0, 0, 0.22 * charScale, bulbGeo, glowTex, bulbCollector, 6);
        }
      } else if (ch === '♥' || ch === '❤') {
        const geo = new THREE.ExtrudeGeometry(createHeartShape(1.05 * charScale), {
          depth: 0.30 * charScale, bevelEnabled: true, bevelThickness: 0.05 * charScale, bevelSize: 0.05 * charScale, bevelSegments: 3
        });
        geo.center();
        charGroup.add(new THREE.Mesh(geo, metalMat));
        if (addBulbs) {
          const pts = [[0, -0.7], [0.55, -0.15], [0.65, 0.42], [0.28, 0.65], [0, 0.32], [-0.28, 0.65], [-0.65, 0.42], [-0.55, -0.15]];
          pts.forEach(([px, py], k) => addBulbDot(charGroup, px * charScale, py * charScale, 0.21 * charScale, bulbGeo, glowTex, bulbCollector, k));
        }
      } else {
        const strokes = DIGIT_STROKES[ch] || DIGIT_STROKES['2'];
        const tubeR = 0.21 * charScale;
        const capGeo = new THREE.SphereGeometry(tubeR, 12, 12);
        strokes.forEach((pts2d, sIdx) => {
          const vecs = pts2d.map(([px, py]) => new THREE.Vector3(px * charScale, py * charScale, 0));
          const curve = new THREE.CatmullRomCurve3(vecs, false, 'centripetal', 0.45);
          const tubeGeo = new THREE.TubeGeometry(curve, 36, tubeR, 14, false);
          charGroup.add(new THREE.Mesh(tubeGeo, metalMat));

          // Rounded end-caps
          const startCap = new THREE.Mesh(capGeo, metalMat);
          startCap.position.copy(vecs[0]);
          charGroup.add(startCap);
          const endCap = new THREE.Mesh(capGeo, metalMat);
          endCap.position.copy(vecs[vecs.length - 1]);
          charGroup.add(endCap);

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

  function addBulbDot(parent, x, y, z, bulbGeo, glowTex, collector, phaseIdx) {
    const b = new THREE.Mesh(bulbGeo, new THREE.MeshBasicMaterial({ color: 0xfff8dc }));
    b.position.set(x, y, z);
    parent.add(b);
    const gl = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xffcb57,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    }));
    gl.scale.set(0.54, 0.54, 1);
    b.add(gl);
    if (collector) collector.push({ mesh: b, glow: gl, phase: phaseIdx * 0.45 + 3.0 });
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

      this.isDragging = false;
      this.dragMoved = false;
      this.pointerDownPos = { x: 0, y: 0 };
      this.raycaster = new THREE.Raycaster();

      this.fireworkSystems = [];
      this.confettiPieces = [];
      this.smokePuffs = [];
      this.candleLit = true;

      this.initRenderer();
      this.contentGroup = new THREE.Group();
      this.scene.add(this.contentGroup);

      this.rebuild(config);
      this.bindEvents();
      this.animate();
    }

    getTotalDuration() {
      return Number(this.config.movieDuration) || 75;
    }

    getChapters() {
      const dur = this.getTotalDuration();
      const raw = this.config.chapters || [];
      return CHAPTER_BOUNDS.map((b, idx) => {
        const src = raw[idx] || {};
        const defaultHints = [
          this.config.features.showBalloons ? '🎈 Tap any floating balloon to pop it • Drag anywhere to orbit in 3D' : '✨ Drag anywhere to orbit in 3D',
          '🖼️ Click any glowing golden frame to inspect the full memory photo',
          (this.config.videos && this.config.videos.length) ? '🎬 Click the Cinema Medallion below to watch live video clips!' : '🖼️ Click any photo frame to inspect • Drag to admire',
          '🖼️ Click any photo frame to inspect • Drag to admire from any angle',
          ''
        ];
        return {
          index: idx,
          start: b.startU * dur,
          end: b.endU * dur,
          jumpTime: b.jumpU * dur,
          pill: src.pill || `Ch ${idx + 1}`,
          kicker: src.kicker || `CHAPTER ${idx + 1}`,
          title: src.title || '',
          text: src.text || '',
          hint: defaultHints[idx]
        };
      });
    }

    initRenderer() {
      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(48, Math.max(0.3, this.width / Math.max(1, this.height)), 0.1, 150);
      this.camera.position.copy(this.camCurrentPos);

      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        alpha: false,
        preserveDrawingBuffer: true
      });
      this.renderer.setSize(this.width, this.height, false);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.outputEncoding = THREE.sRGBEncoding;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.12;

      this.goldGlowTex = createGlowTexture('rgba(255,250,220,1)', 'rgba(255,204,88,0.52)', 'rgba(255,170,30,0)');
      this.blueGlowTex = createGlowTexture('rgba(220,240,255,1)', 'rgba(70,145,255,0.45)', 'rgba(20,70,200,0)');
      this.flameGlowTex = createGlowTexture('rgba(255,255,220,1)', 'rgba(255,140,20,0.82)', 'rgba(255,60,0,0)');

      this.hemiLight = new THREE.HemisphereLight(0x6e9be0, 0x261a0e, 0.72);
      this.scene.add(this.hemiLight);
      this.keyLight = new THREE.DirectionalLight(0xffe1a6, 1.32);
      this.keyLight.position.set(7, 13, 10);
      this.scene.add(this.keyLight);
      this.rimLight = new THREE.DirectionalLight(0x4b94ff, 0.68);
      this.rimLight.position.set(-10, 9, -12);
      this.scene.add(this.rimLight);

      this.stageWarmLight = new THREE.PointLight(0xffbe55, 2.2, 22, 1.6);
      this.stageWarmLight.position.set(0, 4.4, 2.2);
      this.scene.add(this.stageWarmLight);

      [[-18, 5.5, -2], [0, 5.5, -21], [18, 5.5, -2]].forEach(([x, y, z]) => {
        const pl = new THREE.PointLight(0xffd27d, 1.8, 28, 1.4);
        pl.position.set(x, y, z);
        this.scene.add(pl);
      });
    }

    resize(w, h) {
      if (!w || !h) return;
      this.width = w;
      this.height = h;
      this.camera.aspect = w / h;
      // Slightly widen FOV on tall 9:16 mobile/WhatsApp portrait so the stage & galleries frame generously!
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
      this.marqueeBulbs = [];
      this.hangingStars = [];
      this.leaves = [];
      this.cakeHitTargets = [];
      this.videoPortalMesh = null;
      this.videoPortalGroup = null;
      this.crownGroup = null;
      this.cakeTurntable = null;
      this.flameGroup = null;
      this.candleLight = null;
      this.starField = null;
      this.fireflies = null;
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

      this.scene.background = bgDeepCol;
      this.scene.fog = new THREE.FogExp2(bgDeepCol.getHex(), 0.021);
      this.rimLight.color.copy(secCol);
      this.stageWarmLight.color.copy(accentCol);

      this.buildAtmosphere(bgDeepCol, accentCol, secCol);
      this.buildGrandStage(theme, accentCol);
      this.buildMemoryGalleries(theme, accentCol);
      if (newConfig.features.showCake) {
        this.buildBirthdayCake(theme, accentCol);
      }
      if (newConfig.features.showBalloons) {
        this.buildFloatingBalloons(theme, accentCol, secCol);
      }

      this.candleLit = true;
      this.checkChapterChange(true);
    }

    buildAtmosphere(bgDeepCol, accentCol, secCol) {
      const floorCol = bgDeepCol.clone().multiplyScalar(0.85);
      const floor = new THREE.Mesh(
        new THREE.CircleGeometry(75, 64),
        new THREE.MeshStandardMaterial({ color: floorCol, roughness: 0.68, metalness: 0.16 })
      );
      floor.rotation.x = -Math.PI / 2;
      this.contentGroup.add(floor);

      [[0, 0.5, 17, 0.25], [-22, -2, 16, 0.16], [0, -25, 18, 0.18], [22, -2, 16, 0.16]].forEach(([px, pz, sz, op]) => {
        const pool = new THREE.Mesh(
          new THREE.PlaneGeometry(sz, sz),
          new THREE.MeshBasicMaterial({
            map: this.goldGlowTex, color: accentCol, transparent: true, opacity: op,
            depthWrite: false, blending: THREE.AdditiveBlending
          })
        );
        pool.rotation.x = -Math.PI / 2;
        pool.position.set(px, 0.02, pz);
        this.contentGroup.add(pool);
      });

      const starCount = 1400;
      const starPos = new Float32Array(starCount * 3);
      const starCols = new Float32Array(starCount * 3);
      const pal = [new THREE.Color(0xfff4d2), accentCol, secCol, new THREE.Color(0xffffff)];
      for (let i = 0; i < starCount; i++) {
        const radius = 34 + Math.random() * 52;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI * 0.48;
        starPos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        starPos[i * 3 + 1] = 2.0 + radius * Math.cos(phi);
        starPos[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) - 8;
        const c = pal[i % pal.length];
        starCols[i * 3] = c.r; starCols[i * 3 + 1] = c.g; starCols[i * 3 + 2] = c.b;
      }
      const sGeo = new THREE.BufferGeometry();
      sGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
      sGeo.setAttribute('color', new THREE.BufferAttribute(starCols, 3));
      this.starField = new THREE.Points(sGeo, new THREE.PointsMaterial({
        size: 0.56, map: this.goldGlowTex, vertexColors: true, transparent: true, opacity: 0.88,
        depthWrite: false, blending: THREE.AdditiveBlending
      }));
      this.contentGroup.add(this.starField);

      const ffCount = 170;
      this.fireflySeeds = [];
      const ffPos = new Float32Array(ffCount * 3);
      for (let i = 0; i < ffCount; i++) {
        const bx = (Math.random() - 0.5) * 60;
        const by = 0.8 + Math.random() * 8.0;
        const bz = (Math.random() - 0.5) * 44 - 10;
        this.fireflySeeds.push({ bx, by, bz, sx: 0.35 + Math.random() * 0.6, sy: 0.45 + Math.random() * 0.7, phase: Math.random() * 6.28 });
        ffPos[i * 3] = bx; ffPos[i * 3 + 1] = by; ffPos[i * 3 + 2] = bz;
      }
      const fGeo = new THREE.BufferGeometry();
      fGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3));
      this.fireflies = new THREE.Points(fGeo, new THREE.PointsMaterial({
        size: 0.38, map: this.goldGlowTex, color: accentCol, transparent: true, opacity: 0.9,
        depthWrite: false, blending: THREE.AdditiveBlending
      }));
      this.contentGroup.add(this.fireflies);
    }

    buildGrandStage(theme, accentCol) {
      const stageGroup = new THREE.Group();
      this.contentGroup.add(stageGroup);

      const woodTex = createWoodStageTexture(this.config.colors.accent);
      const stageMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.42, metalness: 0.16 });
      const goldTrimMat = new THREE.MeshStandardMaterial({ color: accentCol, roughness: 0.24, metalness: 0.82 });

      const podiumBase = new THREE.Mesh(new THREE.CylinderGeometry(4.75, 4.98, 0.56, 64), stageMat);
      podiumBase.position.y = 0.28;
      stageGroup.add(podiumBase);

      const topRing = new THREE.Mesh(new THREE.TorusGeometry(4.76, 0.065, 16, 72), goldTrimMat);
      topRing.rotation.x = Math.PI / 2; topRing.position.y = 0.56;
      stageGroup.add(topRing);

      const bulbGeo = new THREE.SphereGeometry(0.085, 12, 12);
      for (let i = 0; i < 30; i++) {
        const ang = (i / 30) * Math.PI * 2;
        const bulb = new THREE.Mesh(bulbGeo, new THREE.MeshBasicMaterial({ color: 0xfff0be }));
        bulb.position.set(Math.cos(ang) * 4.88, 0.30, Math.sin(ang) * 4.88);
        stageGroup.add(bulb);
        const glow = new THREE.Sprite(new THREE.SpriteMaterial({
          map: this.goldGlowTex, color: accentCol, transparent: true, opacity: 0.65,
          blending: THREE.AdditiveBlending, depthWrite: false
        }));
        glow.scale.set(0.52, 0.52, 1);
        bulb.add(glow);
        this.marqueeBulbs.push({ mesh: bulb, glow, phase: i * 0.45 });
      }

      // Fairy-Light Archway
      const archRadius = 5.5, archCenterY = 0.7, archZ = -1.95;
      const archMesh = new THREE.Mesh(new THREE.TorusGeometry(archRadius, 0.14, 16, 64, Math.PI), goldTrimMat);
      archMesh.position.set(0, archCenterY, archZ);
      stageGroup.add(archMesh);

      for (let i = 1; i < 33; i++) {
        const a = (i / 33) * Math.PI;
        const bulb = new THREE.Mesh(bulbGeo, new THREE.MeshBasicMaterial({ color: 0xfff5d4 }));
        bulb.position.set(Math.cos(a) * archRadius, archCenterY + Math.sin(a) * archRadius, archZ + 0.13);
        stageGroup.add(bulb);
        const glow = new THREE.Sprite(new THREE.SpriteMaterial({
          map: this.goldGlowTex, color: accentCol, transparent: true, opacity: 0.72,
          blending: THREE.AdditiveBlending, depthWrite: false
        }));
        glow.scale.set(0.62, 0.62, 1);
        bulb.add(glow);
        this.marqueeBulbs.push({ mesh: bulb, glow, phase: i * 0.32 + 2.0 });
      }

      // Dangling golden stars
      const starGeo = new THREE.ExtrudeGeometry(createStarShape(0.24, 0.11), {
        depth: 0.06, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2
      });
      starGeo.center();
      const starMat = new THREE.MeshStandardMaterial({
        color: accentCol, emissive: accentCol.clone().multiplyScalar(0.45), metalness: 0.75, roughness: 0.22
      });
      [0.22, 0.30, 0.38, 0.46, 0.54, 0.62, 0.70, 0.78].forEach((frac, idx) => {
        const a = frac * Math.PI;
        const dropLen = 0.65 + (idx % 3) * 0.42;
        const pivot = new THREE.Group();
        pivot.position.set(Math.cos(a) * (archRadius - 0.06), archCenterY + Math.sin(a) * (archRadius - 0.06), archZ + 0.05);
        const str = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, dropLen, 6), new THREE.MeshBasicMaterial({ color: accentCol, transparent: true, opacity: 0.6 }));
        str.position.y = -dropLen / 2;
        pivot.add(str);
        const sm = new THREE.Mesh(starGeo, starMat);
        sm.position.y = -dropLen;
        pivot.add(sm);
        stageGroup.add(pivot);
        this.hangingStars.push({ pivot, starMesh: sm, phase: idx * 0.9 });
      });

      // Optional Botanical Foliage
      if (this.config.features.showFoliage) {
        const leafCols = theme.leafColors || ['#1c633d', '#267d4d', '#359660'];
        [-1, 1].forEach((side) => {
          const cluster = new THREE.Group();
          cluster.position.set(side * 5.05, 1.35, archZ + 0.25);
          for (let i = 0; i < 9; i++) {
            const leaf = createJungleLeaf(1.45 + (i % 3) * 0.45, 0.42 + (i % 2) * 0.14, leafCols[i % leafCols.length]);
            leaf.rotation.z = side * (0.25 + i * 0.18);
            leaf.rotation.y = side * (0.4 + (i % 3) * 0.28);
            leaf.position.set(0, (i - 3) * 0.34, (i % 2) * 0.2);
            cluster.add(leaf);
            this.leaves.push({ mesh: leaf, baseZ: leaf.rotation.z, phase: i * 0.7 + side });
          }
          stageGroup.add(cluster);
        });
      }

      // Dynamic 3D Marquee Number/Symbol (0-99, ★, ♥)!
      const marqueeGroup = new THREE.Group();
      marqueeGroup.position.set(-2.05, 2.38, -0.35);
      marqueeGroup.rotation.y = 0.20;

      const marqueeMat = new THREE.MeshStandardMaterial({
        color: accentCol, emissive: accentCol.clone().multiplyScalar(0.32), metalness: 0.74, roughness: 0.24
      });
      const glyphObj = buildDynamicGlyphGroup(
        this.config.heroNumber || '2', 1.35, marqueeMat, true, bulbGeo, this.goldGlowTex, this.marqueeBulbs
      );
      marqueeGroup.add(glyphObj);

      if (this.config.features.showCrown) {
        this.crownGroup = this.createRoyalCrown(accentCol);
        this.crownGroup.position.set(0.0, 2.25, 0.04);
        marqueeGroup.add(this.crownGroup);
      }
      stageGroup.add(marqueeGroup);

      // Hero Centerpiece Portrait (or dynamic monogram emblem if none uploaded yet)
      const heroMem = this.config.heroPhoto || {
        id: 'hero',
        title: `${this.config.greeting} ${this.config.recipientName}`,
        caption: this.config.subtitle,
        aspect: 0.86,
        _monogram: true
      };
      const heroFrame = this.createFramedPhoto(heroMem, 3.05, 3.54, true, accentCol);
      heroFrame.position.set(1.68, 2.55, -0.25);
      heroFrame.rotation.y = -0.18;
      stageGroup.add(heroFrame);

      // Gift boxes
      const secHex = new THREE.Color(this.config.colors.secondary || theme.secondary).getHex();
      const accHex = accentCol.getHex();
      [
        { pos: [-3.45, 0.56, 1.35], size: [0.85, 0.72, 0.85], boxCol: 0xfff4dd, ribCol: accHex, ry: 0.35 },
        { pos: [-2.65, 0.56, 2.08], size: [0.58, 0.52, 0.58], boxCol: secHex, ribCol: 0xfff3c4, ry: -0.4 },
        { pos: [3.35, 0.56, 1.45],  size: [0.88, 0.76, 0.88], boxCol: 0xfff4dd, ribCol: accHex, ry: -0.32 },
        { pos: [2.58, 0.56, 2.22],  size: [0.56, 0.48, 0.56], boxCol: accHex, ribCol: 0xfff5d6, ry: 0.48 }
      ].forEach((g) => {
        const box = this.createGiftBox(g.size[0], g.size[1], g.size[2], g.boxCol, g.ribCol);
        box.position.set(g.pos[0], g.pos[1] + g.size[1] / 2, g.pos[2]);
        box.rotation.y = g.ry;
        stageGroup.add(box);
      });
    }

    createRoyalCrown(accentCol) {
      const grp = new THREE.Group();
      const goldMat = new THREE.MeshStandardMaterial({
        color: accentCol, emissive: accentCol.clone().multiplyScalar(0.28), metalness: 0.86, roughness: 0.18
      });
      grp.add(new THREE.Mesh(new THREE.CylinderGeometry(0.60, 0.52, 0.25, 32), goldMat));
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.048, 12, 32), goldMat);
      rim.rotation.x = Math.PI / 2; rim.position.y = -0.1;
      grp.add(rim);
      const jewels = [0x3082ff, 0xff4b6e, 0x35d68a];
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const peak = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.55, 4), goldMat);
        peak.position.set(Math.cos(a) * 0.48, 0.31, Math.sin(a) * 0.48);
        peak.rotation.z = -Math.cos(a) * 0.18; peak.rotation.x = Math.sin(a) * 0.18;
        grp.add(peak);
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 12), new THREE.MeshBasicMaterial({ color: 0xfff5cf }));
        tip.position.set(Math.cos(a) * 0.54, 0.60, Math.sin(a) * 0.54);
        grp.add(tip);
        const gem = new THREE.Mesh(new THREE.SphereGeometry(0.058, 10, 10), new THREE.MeshStandardMaterial({
          color: jewels[i % 3], emissive: jewels[i % 3], emissiveIntensity: 0.6, roughness: 0.15
        }));
        gem.position.set(Math.cos(a) * 0.57, 0.0, Math.sin(a) * 0.57);
        grp.add(gem);
      }
      return grp;
    }

    createGiftBox(w, h, d, boxCol, ribCol) {
      const grp = new THREE.Group();
      const boxMat = new THREE.MeshStandardMaterial({ color: boxCol, roughness: 0.38, metalness: 0.12 });
      const ribMat = new THREE.MeshStandardMaterial({ color: ribCol, roughness: 0.25, metalness: 0.65 });
      grp.add(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), boxMat));
      const lid = new THREE.Mesh(new THREE.BoxGeometry(w + 0.05, h * 0.18, d + 0.05), boxMat);
      lid.position.y = h * 0.45; grp.add(lid);
      grp.add(new THREE.Mesh(new THREE.BoxGeometry(w + 0.07, h + 0.04, d * 0.17), ribMat));
      grp.add(new THREE.Mesh(new THREE.BoxGeometry(w * 0.17, h + 0.04, d + 0.07), ribMat));
      const bowLoopGeo = new THREE.TorusGeometry(w * 0.16, 0.035, 10, 20);
      [-1, 1].forEach((s) => {
        const loop = new THREE.Mesh(bowLoopGeo, ribMat);
        loop.position.set(s * w * 0.14, h * 0.60, 0);
        loop.rotation.y = s * 0.45; loop.rotation.x = 0.5;
        grp.add(loop);
      });
      return grp;
    }

    createFramedPhoto(memory, frameW, frameH, isHero, accentCol) {
      const grp = new THREE.Group();
      let tex;
      if (memory._monogram || !memory.src) {
        tex = createMonogramPortraitTexture(this.config);
      } else {
        const loader = new THREE.TextureLoader();
        tex = loader.load(memory.src, (loaded) => {
          loaded.encoding = THREE.sRGBEncoding;
          const imgAspect = memory.aspect || (loaded.image.width / Math.max(1, loaded.image.height));
          const boxAspect = frameW / frameH;
          if (imgAspect > boxAspect) {
            const rx = boxAspect / imgAspect;
            loaded.repeat.set(rx, 1);
            loaded.offset.set((1 - rx) * 0.5, 0);
          } else {
            const ry = imgAspect / boxAspect;
            loaded.repeat.set(1, ry);
            loaded.offset.set(0, (1 - ry) * 0.64);
          }
          loaded.needsUpdate = true;
        });
        tex.encoding = THREE.sRGBEncoding;
      }

      const goldMat = new THREE.MeshStandardMaterial({
        color: accentCol, emissive: accentCol.clone().multiplyScalar(0.22), metalness: 0.82, roughness: 0.22
      });
      const backMat = new THREE.MeshStandardMaterial({ color: this.config.colors.bgMid || '#0b1a3b', roughness: 0.65 });
      const border = isHero ? 0.16 : 0.12;
      const depth = isHero ? 0.16 : 0.12;

      grp.add(new THREE.Mesh(
        new THREE.BoxGeometry(frameW + border * 2, frameH + border * 2, depth),
        [goldMat, goldMat, goldMat, goldMat, goldMat, backMat]
      ));
      const innerMat = new THREE.Mesh(new THREE.PlaneGeometry(frameW + 0.08, frameH + 0.08), new THREE.MeshStandardMaterial({ color: 0xfff7e6, roughness: 0.72 }));
      innerMat.position.z = depth / 2 + 0.005;
      grp.add(innerMat);

      const photoPlane = new THREE.Mesh(new THREE.PlaneGeometry(frameW, frameH), new THREE.MeshBasicMaterial({ map: tex }));
      photoPlane.position.z = depth / 2 + 0.012;
      photoPlane.userData = { type: 'photo', memory };
      grp.add(photoPlane);

      const halo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: this.goldGlowTex, color: accentCol, transparent: true, opacity: isHero ? 0.42 : 0.25,
        blending: THREE.AdditiveBlending, depthWrite: false
      }));
      halo.scale.set(frameW * 1.85, frameH * 1.7, 1);
      halo.position.z = -0.15;
      grp.add(halo);

      if (!isHero) {
        const ch = (this.config.chapters && this.config.chapters[(memory.chapter || 2) - 1]) || {};
        const tag = `✦ ${(ch.pill || 'MEMORY').toUpperCase()} ✦`;
        const plaqueTex = createPlaqueTexture(memory.title, tag, this.config.colors.accent, this.config.colors.bgDeep);
        const plaque = new THREE.Mesh(new THREE.PlaneGeometry(frameW + 0.18, 0.52), new THREE.MeshBasicMaterial({ map: plaqueTex }));
        plaque.position.set(0, -(frameH / 2 + border + 0.34), depth / 2 + 0.01);
        plaque.userData = { type: 'photo', memory };
        grp.add(plaque);
      }

      this.interactiveFrames.push({ group: grp, hitMesh: photoPlane, memory, baseY: 0, phase: Math.random() * 6.28, isHero });
      return grp;
    }

    buildMemoryGalleries(theme, accentCol) {
      const photos = this.config.photos || [];
      const ch2 = photos.filter((p) => Number(p.chapter) === 2);
      const ch3 = photos.filter((p) => Number(p.chapter) === 3);
      const ch4 = photos.filter((p) => Number(p.chapter) === 4);

      const getDims = (m) => (m.aspect > 1.15 ? [2.35, 1.82] : [1.85, 2.35]);

      const placeArc = (list, origin, lookTarget, startA, endA, rad, baseH, fallbackChIdx) => {
        const items = list.length > 0 ? list : [{
          id: `placeholder-${fallbackChIdx}`,
          chapter: fallbackChIdx + 1,
          title: (this.config.chapters[fallbackChIdx] && this.config.chapters[fallbackChIdx].title) || 'Add Photos in Studio',
          caption: 'Upload photos for this chapter to fill this 3D gallery!',
          aspect: 0.86,
          _monogram: true
        }];
        items.forEach((mem, i) => {
          const frac = items.length === 1 ? 0.5 : i / (items.length - 1);
          const angle = startA + frac * (endA - startA);
          const [fw, fh] = getDims(mem);
          const frame = this.createFramedPhoto(mem, fw, fh, false, accentCol);
          const fx = origin.x + Math.cos(angle) * rad;
          const fz = origin.z + Math.sin(angle) * rad;
          const fy = baseH + (i % 2 === 0 ? 0.22 : -0.15);
          frame.position.set(fx, fy, fz);
          frame.lookAt(lookTarget.x, fy - 0.1, lookTarget.z);
          this.contentGroup.add(frame);
          this.interactiveFrames[this.interactiveFrames.length - 1].baseY = fy;
        });
      };

      // Left Sanctuary (Ch 2)
      placeArc(ch2, new THREE.Vector3(-21.2, 0, -2.0), new THREE.Vector3(-13.2, 0, -2.0), Math.PI * 0.68, Math.PI * 1.32, 7.4, 3.55, 1);
      // Back Sanctuary (Ch 3)
      placeArc(ch3, new THREE.Vector3(0, 0, -22.2), new THREE.Vector3(0, 0, -14.8), -Math.PI * 0.80, -Math.PI * 0.20, 8.4, 3.85, 2);
      // Right Sanctuary (Ch 4)
      placeArc(ch4, new THREE.Vector3(21.2, 0, -2.0), new THREE.Vector3(13.2, 0, -2.0), -Math.PI * 0.32, Math.PI * 0.32, 7.4, 3.55, 3);

      // Show glowing Live Videos Medallion in Chapter 3 if videos exist!
      if (this.config.videos && this.config.videos.length > 0) {
        this.buildVideoPortalMedallion(0, 1.85, -26.8, accentCol);
      }
    }

    buildVideoPortalMedallion(x, y, z, accentCol) {
      const grp = new THREE.Group();
      grp.position.set(x, y, z);
      const c = document.createElement('canvas');
      c.width = 512; c.height = 170;
      const ctx = c.getContext('2d');
      const grd = ctx.createLinearGradient(0, 0, 512, 170);
      grd.addColorStop(0, this.config.colors.bgMid || '#183873');
      grd.addColorStop(1, this.config.colors.bgDeep || '#0a1838');
      ctx.fillStyle = grd; ctx.fillRect(0, 0, 512, 170);
      ctx.strokeStyle = this.config.colors.accent || '#f5c34b';
      ctx.lineWidth = 8; ctx.strokeRect(6, 6, 500, 158);
      ctx.fillStyle = this.config.colors.accent || '#f5c34b';
      ctx.beginPath(); ctx.arc(80, 85, 40, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0a1838';
      ctx.beginPath(); ctx.moveTo(69, 64); ctx.lineTo(103, 85); ctx.lineTo(69, 106); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fff5cf'; ctx.font = 'bold 30px Georgia, serif';
      ctx.fillText(`Watch ${this.config.recipientName.split(' ')[0]}’s`, 142, 76, 340);
      ctx.fillStyle = this.config.colors.accent || '#f5c34b'; ctx.font = 'bold 26px sans-serif';
      const n = this.config.videos.length;
      ctx.fillText(`${n} Live Video Clip${n > 1 ? 's' : ''} 🎬`, 142, 118, 340);

      const tex = new THREE.CanvasTexture(c); tex.encoding = THREE.sRGBEncoding;
      const board = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.12, 0.14), new THREE.MeshBasicMaterial({ map: tex }));
      board.userData = { type: 'video-portal' };
      grp.add(board);
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: this.goldGlowTex, color: accentCol, transparent: true, opacity: 0.45,
        blending: THREE.AdditiveBlending, depthWrite: false
      }));
      glow.scale.set(4.8, 2.3, 1); glow.position.z = -0.1;
      grp.add(glow);
      this.contentGroup.add(grp);
      this.videoPortalMesh = board;
      this.videoPortalGroup = grp;
    }

    buildBirthdayCake(theme, accentCol) {
      const cakeRoot = new THREE.Group();
      cakeRoot.position.set(0.0, 0.56, 3.62);
      this.contentGroup.add(cakeRoot);

      const goldMat = new THREE.MeshStandardMaterial({ color: accentCol, metalness: 0.85, roughness: 0.2 });
      const creamMat = new THREE.MeshStandardMaterial({ color: theme.cakeTier || '#fff8ea', roughness: 0.45, metalness: 0.04 });
      const dripMat = new THREE.MeshStandardMaterial({ color: theme.cakeDrip || '#f9d16b', roughness: 0.28, metalness: 0.32 });

      const pedFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.72, 0.18, 32), goldMat);
      pedFoot.position.y = 0.09; cakeRoot.add(pedFoot);
      const pedStem = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 0.62, 24), goldMat);
      pedStem.position.y = 0.48; cakeRoot.add(pedStem);
      const pedPlate = new THREE.Mesh(new THREE.CylinderGeometry(1.32, 1.18, 0.12, 48), goldMat);
      pedPlate.position.y = 0.84; cakeRoot.add(pedPlate);
      const cakeBoard = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.18, 0.06, 48), creamMat);
      cakeBoard.position.y = 0.93; cakeRoot.add(cakeBoard);

      this.cakeTurntable = new THREE.Group();
      this.cakeTurntable.position.y = 0.96;
      cakeRoot.add(this.cakeTurntable);

      const wrapTex = createCakeWrapTexture(theme.cakeStyle || 'safari', this.config.colors.accent, theme.cakeDrip);
      const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.04, 0.74, 48), [
        new THREE.MeshStandardMaterial({ map: wrapTex, roughness: 0.46 }), creamMat, creamMat
      ]);
      tier1.position.y = 0.37; tier1.userData = { type: 'cake' };
      this.cakeTurntable.add(tier1); this.cakeHitTargets.push(tier1);

      const pearlGeo = new THREE.SphereGeometry(0.065, 10, 10);
      for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2;
        const p = new THREE.Mesh(pearlGeo, goldMat);
        p.position.set(Math.cos(a) * 1.05, 0.06, Math.sin(a) * 1.05);
        this.cakeTurntable.add(p);
      }

      const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.70, 0.58, 48), creamMat);
      tier2.position.y = 1.03; tier2.userData = { type: 'cake' };
      this.cakeTurntable.add(tier2); this.cakeHitTargets.push(tier2);

      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.695, 0.695, 0.06, 48), dripMat);
      cap.position.y = 1.32; this.cakeTurntable.add(cap);
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        const dripH = 0.14 + (i % 3) * 0.08;
        const drip = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, dripH, 6, 8), dripMat);
        drip.position.set(Math.cos(a) * 0.69, 1.28 - dripH * 0.45, Math.sin(a) * 0.69);
        this.cakeTurntable.add(drip);
      }
      const puffGeo = new THREE.SphereGeometry(0.075, 10, 10);
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const puff = new THREE.Mesh(puffGeo, creamMat);
        puff.scale.set(1, 0.85, 1);
        puff.position.set(Math.cos(a) * 0.58, 1.37, Math.sin(a) * 0.58);
        this.cakeTurntable.add(puff);
      }

      // Dynamic Front Medallion (Safari Lion for safari style, Golden Heart/Star for other themes!)
      if (theme.cakeStyle === 'safari') {
        const lionGrp = new THREE.Group();
        lionGrp.position.set(0, 1.02, 0.71);
        const maneMat = new THREE.MeshStandardMaterial({ color: 0xc97316, roughness: 0.55 });
        const faceMat = new THREE.MeshStandardMaterial({ color: 0xf9cc65, roughness: 0.45 });
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * Math.PI * 2;
          const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), maneMat);
          tuft.position.set(Math.cos(a) * 0.16, Math.sin(a) * 0.16, -0.02);
          lionGrp.add(tuft);
        }
        const lf = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), faceMat);
        lf.scale.set(1, 1, 0.48); lionGrp.add(lf);
        [-0.045, 0.045].forEach((ex) => {
          const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), new THREE.MeshBasicMaterial({ color: 0x221205 }));
          eye.position.set(ex, 0.025, 0.062); lionGrp.add(eye);
        });
        this.cakeTurntable.add(lionGrp);
      } else {
        const emblemGeo = new THREE.ExtrudeGeometry(
          theme.cakeStyle === 'berry' ? createHeartShape(0.20) : createStarShape(0.20, 0.09),
          { depth: 0.05, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2 }
        );
        emblemGeo.center();
        const emblem = new THREE.Mesh(emblemGeo, goldMat);
        emblem.position.set(0, 1.02, 0.72);
        this.cakeTurntable.add(emblem);
      }

      // Dynamic 3D Candle sculpted from config.heroNumber!
      const candleMat = new THREE.MeshStandardMaterial({
        color: accentCol, emissive: accentCol.clone().multiplyScalar(0.32), metalness: 0.65, roughness: 0.25
      });
      const candleGlyph = buildDynamicGlyphGroup(this.config.heroNumber || '2', 0.30, candleMat, false, null, null, null);
      candleGlyph.position.set(0, 1.72, 0);
      candleGlyph.traverse((obj) => {
        if (obj.isMesh) { obj.userData = { type: 'cake' }; this.cakeHitTargets.push(obj); }
      });
      this.cakeTurntable.add(candleGlyph);

      const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.12, 8), new THREE.MeshBasicMaterial({ color: 0x261a10 }));
      wick.position.set(0, 2.13, 0);
      this.cakeTurntable.add(wick);

      // Fiery animated 3D flame
      this.flameGroup = new THREE.Group();
      this.flameGroup.position.set(0, 2.30, 0);
      const outer = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 16), new THREE.MeshBasicMaterial({ color: 0xff6200, transparent: true, opacity: 0.85 }));
      outer.scale.set(0.76, 1.95, 0.76); this.flameGroup.add(outer);
      const mid = new THREE.Mesh(new THREE.SphereGeometry(0.082, 14, 14), new THREE.MeshBasicMaterial({ color: 0xffc824 }));
      mid.scale.set(0.7, 1.65, 0.7); mid.position.y = -0.025; this.flameGroup.add(mid);
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 12), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      core.scale.set(0.65, 1.35, 0.65); core.position.y = -0.055; this.flameGroup.add(core);
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: this.flameGlowTex, transparent: true, opacity: 0.96, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      halo.scale.set(1.75, 1.95, 1); halo.position.y = 0.03; this.flameGroup.add(halo);
      this.candleLight = new THREE.PointLight(0xff9c2a, 3.0, 10.5, 1.5);
      this.candleLight.position.set(0, 0.14, 0.25);
      this.flameGroup.add(this.candleLight);
      this.cakeTurntable.add(this.flameGroup);
    }

    buildFloatingBalloons(theme, accentCol, secCol) {
      const pts = [];
      for (let i = 0; i <= 28; i++) {
        const t = i / 28, theta = t * Math.PI;
        const taper = 0.80 + 0.24 * Math.pow(t, 0.65);
        pts.push(new THREE.Vector2(Math.max(0.004, Math.sin(theta) * 0.48 * taper), -Math.cos(theta) * 0.56 - (1 - t) * 0.11));
      }
      const balloonGeo = new THREE.LatheGeometry(pts, 32);
      balloonGeo.computeVertexNormals();
      const knotGeo = new THREE.ConeGeometry(0.055, 0.095, 12);

      const colors = [
        secCol.getHex(),
        accentCol.getHex(),
        0xfcf6e8,
        ...(theme.balloons || []).map((hex) => new THREE.Color(hex).getHex())
      ];

      const placements = [
        [-5.6, 3.8, 0.8], [-6.2, 5.4, -0.8], [-4.8, 5.6, 1.6],
        [5.6, 3.8, 0.8],  [6.2, 5.4, -0.8],  [4.8, 5.6, 1.6],
        [-3.9, 6.6, -2.2], [3.9, 6.6, -2.2],
        [-22.0, 6.2, 4.8], [-22.5, 6.4, -8.5],
        [-7.5, 6.6, -24.5], [7.5, 6.6, -24.5],
        [22.0, 6.2, 4.8], [22.5, 6.4, -8.5]
      ];

      placements.forEach((p, idx) => {
        const col = colors[idx % colors.length];
        const mat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.20, metalness: idx % 3 === 1 ? 0.72 : 0.14 });
        const grp = new THREE.Group();
        const body = new THREE.Mesh(balloonGeo, mat);
        body.userData = { type: 'balloon', balloonIndex: idx };
        grp.add(body);
        const knot = new THREE.Mesh(knotGeo, mat);
        knot.position.y = -0.68; grp.add(knot);
        const str = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.9, 6), new THREE.MeshBasicMaterial({ color: 0xffe8b0, transparent: true, opacity: 0.55 }));
        str.position.y = -1.64; grp.add(str);
        grp.position.set(p[0], p[1], p[2]);
        grp.scale.setScalar(0.88 + (idx % 3) * 0.12);
        this.contentGroup.add(grp);
        this.balloons.push({ group: grp, hitMesh: body, basePos: new THREE.Vector3(p[0], p[1], p[2]), color: col, phase: idx * 0.85, popped: false, respawnAt: 0 });
      });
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
          const cx = (Math.random() - 0.5) * 9.5;
          const cy = 3.6 + Math.random() * 2.8;
          const cz = -2.2 + (Math.random() - 0.5) * 4.5;
          const col = new THREE.Color(pal[Math.floor(Math.random() * pal.length)]).getHex();
          this.spawnFireworkBurst(new THREE.Vector3(cx, cy, cz), col, 130, 2.5, 2.1);
          if (this.callbacks.onFireworkSound) this.callbacks.onFireworkSound();
        }, k * 300);
      }
    }

    spawnFireworkBurst(origin, colorHex, count = 130, life = 2.5, gravity = 2.1) {
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const velocities = [];
      const baseCol = new THREE.Color(colorHex);
      const warmWhite = new THREE.Color(0xfff7dc);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = origin.x; positions[i * 3 + 1] = origin.y; positions[i * 3 + 2] = origin.z;
        const speed = 2.2 + Math.random() * 4.2;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        velocities.push(new THREE.Vector3(speed * Math.sin(phi) * Math.cos(theta), speed * Math.cos(phi), speed * Math.sin(phi) * Math.sin(theta)));
        const c = i % 3 === 0 ? warmWhite : baseCol;
        colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      const pts = new THREE.Points(geo, new THREE.PointsMaterial({
        size: 0.55, map: this.goldGlowTex, vertexColors: true, transparent: true, opacity: 1,
        blending: THREE.AdditiveBlending, depthWrite: false
      }));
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
        this.confettiPieces.push({
          mesh, vy: -(0.9 + Math.random() * 1.4), vx: (Math.random() - 0.5) * 0.8, vz: (Math.random() - 0.5) * 0.8,
          rx: (Math.random() - 0.5) * 6, ry: (Math.random() - 0.5) * 6, age: 0, life: 6.5 + Math.random() * 2.5
        });
      }
    }

    blowOutCandle() {
      if (!this.candleLit || !this.flameGroup) return false;
      this.candleLit = false;
      this.flameGroup.visible = false;
      const tipWorld = new THREE.Vector3();
      this.flameGroup.getWorldPosition(tipWorld);
      for (let i = 0; i < 16; i++) {
        const puff = new THREE.Sprite(new THREE.SpriteMaterial({
          map: this.blueGlowTex, color: 0xdce7ff, transparent: true, opacity: 0.55, depthWrite: false
        }));
        puff.position.copy(tipWorld); puff.scale.set(0.20, 0.20, 1);
        this.scene.add(puff);
        this.smokePuffs.push({ sprite: puff, delay: i * 0.07, age: 0, vx: (Math.random() - 0.5) * 0.22, vy: 0.65 + Math.random() * 0.35 });
      }
      this.launchFireworkShow(9);
      this.spawnConfettiShower(220);
      return true;
    }

    relightCandle() {
      this.candleLit = true;
      if (this.flameGroup) this.flameGroup.visible = true;
    }

    openCard(autoPlay) {
      this.isCardOpen = true;
      this.isPlayingMovie = !!autoPlay;
      this.movieTime = 0;
      this.resetOrbit();
      this.spawnConfettiShower(110);
      this.checkChapterChange(true);
    }

    closeCard() { this.isCardOpen = false; this.isPlayingMovie = false; }

    setPlaying(playing) {
      this.isPlayingMovie = playing;
      if (playing && this.movieTime >= this.getTotalDuration() - 0.3) this.movieTime = 0;
    }

    seekToTime(sec) {
      this.movieTime = Math.max(0, Math.min(this.getTotalDuration(), sec));
      this.resetOrbit();
      this.checkChapterChange();
    }

    jumpToChapter(chapterIdx) {
      const ch = this.getChapters()[chapterIdx];
      if (!ch) return;
      this.movieTime = ch.jumpTime;
      this.resetOrbit();
      this.checkChapterChange(true);
    }

    resetOrbit() { this.targetOrbitYaw = 0; this.targetOrbitPitch = 0; this.targetOrbitZoom = 0; }

    checkChapterChange(force = false) {
      const chapters = this.getChapters();
      let found = 0;
      for (let i = 0; i < chapters.length; i++) {
        if (this.movieTime >= chapters[i].start) found = i;
      }
      if (force || found !== this.currentChapter) {
        this.currentChapter = found;
        if (this.callbacks.onChapterChange) this.callbacks.onChapterChange(chapters[found]);
      }
    }

    sampleCameraTrack(t) {
      const u = Math.max(0, Math.min(1, t / Math.max(1, this.getTotalDuration())));
      let k0 = BASE_KEYFRAMES[0], k1 = BASE_KEYFRAMES[BASE_KEYFRAMES.length - 1];
      for (let i = 0; i < BASE_KEYFRAMES.length - 1; i++) {
        if (u >= BASE_KEYFRAMES[i].u && u <= BASE_KEYFRAMES[i + 1].u) {
          k0 = BASE_KEYFRAMES[i]; k1 = BASE_KEYFRAMES[i + 1]; break;
        }
      }
      const alpha = smoothstep((u - k0.u) / Math.max(0.0001, k1.u - k0.u));
      return {
        pos: new THREE.Vector3(
          THREE.MathUtils.lerp(k0.pos[0], k1.pos[0], alpha),
          THREE.MathUtils.lerp(k0.pos[1], k1.pos[1], alpha),
          THREE.MathUtils.lerp(k0.pos[2], k1.pos[2], alpha)
        ),
        look: new THREE.Vector3(
          THREE.MathUtils.lerp(k0.look[0], k1.look[0], alpha),
          THREE.MathUtils.lerp(k0.look[1], k1.look[1], alpha),
          THREE.MathUtils.lerp(k0.look[2], k1.look[2], alpha)
        )
      };
    }

    bindEvents() {
      const onDown = (e) => {
        if (!this.isCardOpen) return;
        this.isDragging = true; this.dragMoved = false;
        const pt = e.touches ? e.touches[0] : e;
        this.pointerDownPos = { x: pt.clientX, y: pt.clientY };
        this.lastPointer = { x: pt.clientX, y: pt.clientY };
      };
      const onMove = (e) => {
        if (!this.isDragging || !this.isCardOpen) return;
        const pt = e.touches ? e.touches[0] : e;
        const dx = pt.clientX - this.lastPointer.x;
        const dy = pt.clientY - this.lastPointer.y;
        this.lastPointer = { x: pt.clientX, y: pt.clientY };
        if (Math.hypot(pt.clientX - this.pointerDownPos.x, pt.clientY - this.pointerDownPos.y) > 5) this.dragMoved = true;
        this.targetOrbitYaw -= dx * 0.0055;
        this.targetOrbitPitch = Math.max(-0.42, Math.min(0.55, this.targetOrbitPitch + dy * 0.0042));
      };
      const onUp = (e) => {
        if (!this.isCardOpen) return;
        const wasClick = this.isDragging && !this.dragMoved;
        this.isDragging = false;
        if (wasClick) {
          const pt = e.changedTouches ? e.changedTouches[0] : e;
          this.handleCanvasClick(pt.clientX, pt.clientY);
        }
      };

      this.canvas.addEventListener('mousedown', onDown);
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
      this.canvas.addEventListener('touchstart', onDown, { passive: true });
      window.addEventListener('touchmove', onMove, { passive: true });
      window.addEventListener('touchend', onUp);
      this.canvas.addEventListener('wheel', (e) => {
        if (!this.isCardOpen) return;
        this.targetOrbitZoom = Math.max(-3.0, Math.min(4.2, this.targetOrbitZoom + e.deltaY * 0.0035));
      }, { passive: true });
    }

    handleCanvasClick(clientX, clientY) {
      const rect = this.canvas.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1,
        -((clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1
      );
      this.raycaster.setFromCamera(ndc, this.camera);

      const bMeshes = this.balloons.filter((b) => !b.popped).map((b) => b.hitMesh);
      const bHits = this.raycaster.intersectObjects(bMeshes, false);
      if (bHits.length > 0) { this.popBalloon(bHits[0].object.userData.balloonIndex); return; }

      const cHits = this.raycaster.intersectObjects(this.cakeHitTargets, false);
      if (cHits.length > 0) { if (this.callbacks.onCakeClick) this.callbacks.onCakeClick(); return; }

      if (this.videoPortalMesh) {
        const vHits = this.raycaster.intersectObject(this.videoPortalMesh, false);
        if (vHits.length > 0) { if (this.callbacks.onVideoPortalClick) this.callbacks.onVideoPortalClick(); return; }
      }

      const fHits = this.raycaster.intersectObjects(this.interactiveFrames.map((f) => f.hitMesh), false);
      if (fHits.length > 0 && fHits[0].object.userData.memory && !fHits[0].object.userData.memory._monogram) {
        if (this.callbacks.onPhotoClick) this.callbacks.onPhotoClick(fHits[0].object.userData.memory);
      }
    }

    animate() {
      requestAnimationFrame(() => this.animate());
      const dt = Math.min(this.clock.getDelta(), 0.05);
      this.elapsed += dt;
      const totalDur = this.getTotalDuration();

      if (this.isCardOpen && this.isPlayingMovie) {
        this.movieTime += dt;
        if (this.movieTime >= totalDur) {
          this.movieTime = totalDur;
          this.isPlayingMovie = false;
          if (this.callbacks.onMovieEnd) this.callbacks.onMovieEnd();
        }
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
        const offset = track.pos.clone().sub(desiredLook);
        const sph = new THREE.Spherical().setFromVector3(offset);
        sph.theta += this.orbitYaw;
        sph.phi = Math.max(0.35, Math.min(Math.PI * 0.48, sph.phi + this.orbitPitch));
        sph.radius = Math.max(3.2, Math.min(20.0, sph.radius + this.orbitZoom));
        desiredPos = desiredLook.clone().add(new THREE.Vector3().setFromSpherical(sph));
      }

      const lerp = Math.min(1, dt * 3.8);
      this.camCurrentPos.lerp(desiredPos, lerp);
      this.camCurrentLook.lerp(desiredLook, lerp);
      this.camera.position.copy(this.camCurrentPos);
      this.camera.lookAt(this.camCurrentLook);

      if (this.crownGroup) {
        this.crownGroup.rotation.y = this.elapsed * 0.65;
        this.crownGroup.position.y = 2.25 + Math.sin(this.elapsed * 2.1) * 0.08;
      }
      this.marqueeBulbs.forEach((b) => {
        const pulse = 0.62 + 0.38 * Math.sin(this.elapsed * 3.0 + b.phase);
        b.glow.material.opacity = 0.35 + pulse * 0.55;
        const s = 0.46 + pulse * 0.22; b.glow.scale.set(s, s, 1);
      });
      this.hangingStars.forEach((hs) => {
        hs.pivot.rotation.z = Math.sin(this.elapsed * 1.3 + hs.phase) * 0.09;
        hs.starMesh.rotation.y = this.elapsed * 0.8 + hs.phase;
      });
      this.leaves.forEach((lf) => { lf.mesh.rotation.z = lf.baseZ + Math.sin(this.elapsed * 1.1 + lf.phase) * 0.04; });
      this.interactiveFrames.forEach((f) => { if (!f.isHero) f.group.position.y = f.baseY + Math.sin(this.elapsed * 1.15 + f.phase) * 0.11; });
      if (this.videoPortalGroup) this.videoPortalGroup.position.y = 1.85 + Math.sin(this.elapsed * 1.6) * 0.09;
      if (this.cakeTurntable) this.cakeTurntable.rotation.y = Math.sin(this.elapsed * 0.38) * 0.36;
      if (this.candleLit && this.flameGroup) {
        const flick = Math.sin(this.elapsed * 19.0) * 0.07 + Math.cos(this.elapsed * 31.0) * 0.05;
        this.flameGroup.scale.set(1 + flick * 0.5, 1 + flick, 1 + flick * 0.5);
        this.flameGroup.rotation.z = Math.sin(this.elapsed * 11.0) * 0.08;
        if (this.candleLight) this.candleLight.intensity = 2.8 + flick * 4.0;
      }
      this.balloons.forEach((b) => {
        if (b.popped) {
          if (this.elapsed >= b.respawnAt) { b.popped = false; b.group.visible = true; b.group.position.y = 0.2; }
          return;
        }
        const ty = b.basePos.y + Math.sin(this.elapsed * 1.2 + b.phase) * 0.34;
        b.group.position.y += (ty - b.group.position.y) * Math.min(1, dt * 2.5);
        b.group.position.x = b.basePos.x + Math.cos(this.elapsed * 0.8 + b.phase) * 0.16;
        b.group.rotation.z = Math.sin(this.elapsed * 1.0 + b.phase) * 0.08;
      });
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
        if (fw.age >= fw.life) {
          this.scene.remove(fw.points); fw.points.geometry.dispose(); fw.points.material.dispose();
          this.fireworkSystems.splice(i, 1); continue;
        }
        const pos = fw.points.geometry.attributes.position;
        const drag = Math.pow(0.965, dt * 60);
        for (let j = 0; j < fw.velocities.length; j++) {
          const v = fw.velocities[j]; v.multiplyScalar(drag); v.y -= fw.gravity * dt;
          pos.setXYZ(j, pos.getX(j) + v.x * dt, pos.getY(j) + v.y * dt, pos.getZ(j) + v.z * dt);
        }
        pos.needsUpdate = true;
        fw.points.material.opacity = Math.max(0, 1 - Math.pow(fw.age / fw.life, 1.4));
      }
      for (let i = this.confettiPieces.length - 1; i >= 0; i--) {
        const cf = this.confettiPieces[i]; cf.age += dt;
        if (cf.age >= cf.life || cf.mesh.position.y < 0.05) {
          this.scene.remove(cf.mesh); cf.mesh.material.dispose();
          this.confettiPieces.splice(i, 1); continue;
        }
        cf.mesh.position.x += (cf.vx + Math.sin(this.elapsed * 3 + i) * 0.35) * dt;
        cf.mesh.position.y += cf.vy * dt; cf.mesh.position.z += cf.vz * dt;
        cf.mesh.rotation.x += cf.rx * dt; cf.mesh.rotation.y += cf.ry * dt;
      }
      for (let i = this.smokePuffs.length - 1; i >= 0; i--) {
        const sp = this.smokePuffs[i]; sp.age += dt;
        if (sp.age < sp.delay) { sp.sprite.visible = false; continue; }
        sp.sprite.visible = true;
        const la = sp.age - sp.delay;
        if (la > 2.2) {
          this.scene.remove(sp.sprite); sp.sprite.material.dispose();
          this.smokePuffs.splice(i, 1); continue;
        }
        sp.sprite.position.x += (sp.vx + Math.sin(la * 4) * 0.14) * dt;
        sp.sprite.position.y += sp.vy * dt;
        const sc = 0.20 + la * 0.35; sp.sprite.scale.set(sc, sc, 1);
        sp.sprite.material.opacity = Math.max(0, 0.5 * (1 - la / 2.2));
      }
      if (this.starField) this.starField.rotation.y = this.elapsed * 0.012;

      this.renderer.render(this.scene, this.camera);
    }
  }

  window.DynamicCardWorld3D = DynamicCardWorld3D;
})();
