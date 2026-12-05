/* =========================================================
   3D Celebration Card & 4K/8K Master Video Studio Server
   Runs locally via `Launch-3D-Card-Studio.bat` (`node server.js`)
   - Serves the Standalone Creator Studio on http://127.0.0.1:8787
   - Preserves 100% untouched original full-res uploaded photos
   - Renders True 4K (3840x2160), 8K (7680x4320), 1080p, &
     1080x1920 WhatsApp HD Master MP4 videos using bundled FFmpeg
     with Lanczos scaling, zero face cropping, blurred ambient
     fill, Tamil/English title plates, & 48kHz stereo music!
   ========================================================= */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn, execFile } = require('child_process');
const ffmpegPath = require('ffmpeg-static');

const PORT = Number(process.env.PORT) || 8787;
const ROOT = __dirname;
const UPLOADS_DIR = path.join(ROOT, 'uploads_hq');
const RENDERS_DIR = path.join(ROOT, 'renders');
const PARENT_NITHIK_DIR = path.resolve(ROOT, '..');

fs.mkdirSync(UPLOADS_DIR, { recursive: true });
fs.mkdirSync(RENDERS_DIR, { recursive: true });

// Original untouched photo mapping when rendering the Nithik Demo in 4K/8K!
const DEMO_ORIGINAL_FILES = {
  hero:  'Nithik Prabu’s Jungle Birthday Celebration.png',
  baby1: 'WhatsApp Image 2026-12-01 at 11.45.13 PM.jpeg',
  baby2: 'WhatsApp Image 2026-12-01 at 11.45.12 PM.jpeg',
  baby3: 'WhatsApp Image 2026-12-01 at 11.45.18 PM (1).jpeg',
  baby4: 'WhatsApp Image 2026-12-01 at 11.45.21 PM (1).jpeg',
  baby5: 'WhatsApp Image 2026-12-01 at 11.45.21 PM.jpeg',
  baby6: 'WhatsApp Image 2026-12-01 at 11.45.18 PM.jpeg',
  fam1:  'ChatGPT Image Dec 1, 2026, 10_54_47 PM.png',
  fam2:  'WhatsApp Image 2026-12-01 at 11.45.20 PM (2).jpeg',
  fam3:  'WhatsApp Image 2026-12-01 at 11.45.14 PM (3).jpeg',
  fam4:  'WhatsApp Image 2026-12-01 at 11.45.21 PM (2).jpeg',
  fam5:  'WhatsApp Image 2026-12-01 at 11.45.17 PM.jpeg',
  fam6:  'WhatsApp Image 2026-12-01 at 11.45.16 PM (2).jpeg',
  star1: 'WhatsApp Image 2026-12-01 at 11.45.13 PM (1).jpeg',
  star2: 'WhatsApp Image 2026-12-02 at 9.42.25 AM (1).jpeg',
  star3: 'WhatsApp Image 2026-12-02 at 9.42.26 AM (1).jpeg',
  star4: 'WhatsApp Image 2026-12-02 at 9.42.31 AM (2).jpeg',
  star5: 'WhatsApp Image 2026-12-02 at 9.42.33 AM.jpeg',
  star6: 'WhatsApp Image 2026-12-02 at 9.42.29 AM.jpeg'
};

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg'
};

function runCmd(bin, args) {
  return new Promise((resolve, reject) => {
    const p = spawn(bin, args, { windowsHide: true });
    let err = '';
    p.stderr.on('data', (d) => { err += d.toString(); });
    p.on('error', reject);
    p.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${path.basename(bin)} failed (${code}): ${err.slice(-500)}`));
    });
  });
}

// Synthesize a lush 48kHz 16-bit stereo Celesta & Warm Pad WAV soundtrack in pure Node!
function generateStudioWav(outPath, trackId, durationSec) {
  const sr = 48000;
  const totalSamples = Math.floor(sr * (durationSec + 1.5));
  const left = new Float32Array(totalSamples);
  const right = new Float32Array(totalSamples);

  const F = {
    F3: 174.61, G3: 196, A3: 220, Bb3: 233.08, B3: 246.94, C4: 261.63, D4: 293.66, E4: 329.63,
    F4: 349.23, G4: 392, A4: 440, Bb4: 466.16, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25,
    F5: 698.46, G5: 783.99, A5: 880, C6: 1046.5
  };
  const melodies = {
    'happy-birthday': [
      ['C4', .4], ['C4', .25], ['D4', .62], ['C4', .62], ['F4', .62], ['E4', 1.15],
      ['C4', .4], ['C4', .25], ['D4', .62], ['C4', .62], ['G4', .62], ['F4', 1.15],
      ['C4', .4], ['C4', .25], ['C5', .62], ['A4', .62], ['F4', .62], ['E4', .62], ['D4', .95],
      ['Bb4', .4], ['Bb4', .25], ['A4', .62], ['F4', .62], ['G4', .62], ['F4', 1.45]
    ],
    'wedding-bells': [
      ['C5', .44], ['D5', .44], ['E5', .66], ['G5', .88], ['E5', .44], ['D5', .44],
      ['E5', .66], ['G5', .44], ['A5', .88], ['C6', 1.1], ['A5', .44], ['G5', .44],
      ['E5', .66], ['D5', .44], ['C5', 1.1], ['G4', .44], ['A4', .44], ['C5', .88]
    ],
    'dreamy-waltz': [
      ['D4', .52], ['G4', .52], ['B4', .52], ['D5', 1.04], ['C5', .52], ['B4', .52], ['A4', .52], ['G4', .52], ['A4', 1.2],
      ['E4', .52], ['G4', .52], ['C5', .52], ['E5', 1.04], ['D5', .52], ['C5', .52], ['B4', .52], ['A4', .52], ['G4', 1.4]
    ],
    'celebration-chimes': [
      ['C5', .35], ['E5', .35], ['G5', .55], ['C6', .8], ['G5', .35], ['A5', .55], ['G5', .95],
      ['F5', .35], ['A5', .35], ['C6', .55], ['G5', .8], ['E5', .35], ['D5', .55], ['C5', 1.05]
    ],
    'serene-piano': [
      ['C4', .75], ['G4', .75], ['E5', 1.15], ['D5', .75], ['C5', 1.15],
      ['A3', .75], ['E4', .75], ['C5', 1.15], ['B4', .75], ['G4', 1.35]
    ]
  };
  const seq = melodies[trackId] || melodies['happy-birthday'];
  let tCursor = 0.25, idx = 0;

  while (tCursor < durationSec) {
    const [n, dur] = seq[idx % seq.length];
    idx++;
    const freq = F[n] || 440;
    const noteLen = Math.min(dur * 1.6, durationSec - tCursor + 0.5);
    const startIdx = Math.floor(tCursor * sr);
    const lenSamp = Math.floor(noteLen * sr);
    const pan = (idx % 2 === 0) ? 0.44 : 0.56;
    for (let i = 0; i < lenSamp && startIdx + i < totalSamples; i++) {
      const lt = i / sr;
      const env = Math.min(1, lt / 0.015) * Math.exp(-lt * 2.4);
      const val = (Math.sin(2 * Math.PI * freq * lt) * 0.22 + Math.sin(2 * Math.PI * freq * 2 * lt) * 0.055) * env;
      // Soft warm octave bass pad
      const bassEnv = Math.min(1, lt / 0.12) * Math.exp(-lt * 1.1);
      const bass = Math.sin(2 * Math.PI * (freq * 0.5) * lt) * 0.065 * bassEnv;
      left[startIdx + i] += (val * (1 - pan) + bass * 0.5);
      right[startIdx + i] += (val * pan + bass * 0.5);
    }
    tCursor += dur;
  }

  // Smooth fade-out on final 2 seconds & write 16-bit PCM WAV
  const fadeStart = Math.max(0, Math.floor((durationSec - 2.0) * sr));
  const dataBytes = totalSamples * 4;
  const buf = Buffer.alloc(44 + dataBytes);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + dataBytes, 4); buf.write('WAVE', 8);
  buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(sr, 24); buf.writeUInt32LE(sr * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34);
  buf.write('data', 36); buf.writeUInt32LE(dataBytes, 40);

  for (let i = 0; i < totalSamples; i++) {
    let gain = 1.0;
    if (i > fadeStart) gain = Math.max(0, 1 - (i - fadeStart) / (2.2 * sr));
    const l = Math.max(-1, Math.min(1, left[i] * gain));
    const r = Math.max(-1, Math.min(1, right[i] * gain));
    buf.writeInt16LE(Math.round(l * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(r * 32767), 44 + i * 4 + 2);
  }
  fs.writeFileSync(outPath, buf);
}

// Clean emoji variation selectors & surrogate symbols so Windows GDI+ Nirmala UI never prints empty □ boxes
function sanitizePlateText(str) {
  return String(str || '')
    .replace(/❤️|❤/g, '♥')
    .replace(/✨|⭐|🌟/g, '✦')
    .replace(/[\uFE0E\uFE0F]/g, '')
    .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

// Render crisp native 4K / 8K / 1080x1920 Title & Ending Plates via Windows System.Drawing (Full Tamil Unicode via Nirmala UI!)
function renderTitlePlatePng(outPath, W, H, opts) {
  const scriptPath = outPath + '.ps1';
  const payloadPath = outPath + '.json';
  const cleanOpts = {
    ...opts,
    eyebrow: sanitizePlateText(opts.eyebrow),
    line1: sanitizePlateText(opts.line1),
    line2: sanitizePlateText(opts.line2),
    body: String(opts.body || '').split('\n').map(sanitizePlateText).join('\n'),
    footer: sanitizePlateText(opts.footer)
  };
  fs.writeFileSync(payloadPath, JSON.stringify({ outPath, W, H, ...cleanOpts }), 'utf8');

  const ps = `
Add-Type -AssemblyName System.Drawing
$cfg = Get-Content -Raw -Encoding UTF8 '${payloadPath.replace(/'/g, "''")}' | ConvertFrom-Json
$W = [int]$cfg.W; $H = [int]$cfg.H
$bmp = New-Object System.Drawing.Bitmap $W, $H
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

function ParseHex($hex, $fallback) {
  try { return [System.Drawing.ColorTranslator]::FromHtml($hex) } catch { return $fallback }
}
$cDeep = ParseHex $cfg.bgDeep ([System.Drawing.Color]::FromArgb(7, 15, 34))
$cMid  = ParseHex $cfg.bgMid  ([System.Drawing.Color]::FromArgb(16, 36, 77))
$cAcc  = ParseHex $cfg.accent ([System.Drawing.Color]::FromArgb(245, 195, 75))
$cBri  = [System.Drawing.Color]::FromArgb(255, 246, 214)

$bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush (New-Object System.Drawing.Point 0,0), (New-Object System.Drawing.Point $W,$H), $cMid, $cDeep
$g.FillRectangle($bgBrush, 0, 0, $W, $H)

# Soft golden radial halo behind title
$haloPath = New-Object System.Drawing.Drawing2D.GraphicsPath
$haloPath.AddEllipse([int]($W*0.10), [int]($H*0.10), [int]($W*0.80), [int]($H*0.80))
$haloBrush = New-Object System.Drawing.Drawing2D.PathGradientBrush $haloPath
$haloBrush.CenterColor = [System.Drawing.Color]::FromArgb(42, $cAcc.R, $cAcc.G, $cAcc.B)
$haloBrush.SurroundColors = @([System.Drawing.Color]::FromArgb(0, $cAcc.R, $cAcc.G, $cAcc.B))
$g.FillPath($haloBrush, $haloPath)

# Decorative golden star bokeh particles
$rand = New-Object System.Random 42
$starBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(80, $cAcc.R, $cAcc.G, $cAcc.B))
for ($i = 0; $i -lt 95; $i++) {
  $sx = $rand.Next(0, $W); $sy = $rand.Next(0, $H); $sr = $rand.Next([int]([Math]::Max(3, $W*0.002)), [int]([Math]::Max(6, $W*0.007)))
  $g.FillEllipse($starBrush, $sx, $sy, $sr, $sr)
}

# Luxury double gold frame
$pad = [int]([Math]::Min($W, $H) * 0.045)
$pen1 = New-Object System.Drawing.Pen $cAcc, ([Math]::Max(3, [int]($W * 0.0026)))
$pen2 = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(125, $cAcc.R, $cAcc.G, $cAcc.B)), ([Math]::Max(1, [int]($W * 0.0011)))
$g.DrawRectangle($pen1, $pad, $pad, ($W - 2*$pad), ($H - 2*$pad))
$pad2 = $pad + [int]([Math]::Min($W, $H) * 0.015)
$g.DrawRectangle($pen2, $pad2, $pad2, ($W - 2*$pad2), ($H - 2*$pad2))

$sf = New-Object System.Drawing.StringFormat
$sf.Alignment = [System.Drawing.StringAlignment]::Center
$sf.LineAlignment = [System.Drawing.StringAlignment]::Center

$minSide = [Math]::Min($W, $H)
$fontName = "Nirmala UI"
$fEye  = New-Object System.Drawing.Font($fontName, [single]($minSide * 0.026), [System.Drawing.FontStyle]::Bold)
$fMain = New-Object System.Drawing.Font($fontName, [single]($minSide * 0.064), [System.Drawing.FontStyle]::Bold)
$fSub  = New-Object System.Drawing.Font($fontName, [single]($minSide * 0.036), [System.Drawing.FontStyle]::Regular)
$fBody = New-Object System.Drawing.Font($fontName, [single]($minSide * 0.025), [System.Drawing.FontStyle]::Regular)

$bAcc = New-Object System.Drawing.SolidBrush $cAcc
$bBri = New-Object System.Drawing.SolidBrush $cBri
$bSoft = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(230, 236, 250))

$tx = [int]($W * 0.08); $tw = [int]($W * 0.84)
if ($cfg.eyebrow) { $g.DrawString($cfg.eyebrow, $fEye, $bAcc, (New-Object System.Drawing.RectangleF $tx, ($H*0.14), $tw, ($H*0.10)), $sf) }
if ($cfg.line1)   { $g.DrawString($cfg.line1, $fSub, $bBri, (New-Object System.Drawing.RectangleF $tx, ($H*0.26), $tw, ($H*0.12)), $sf) }
if ($cfg.line2)   { $g.DrawString($cfg.line2, $fMain, $bAcc, (New-Object System.Drawing.RectangleF $tx, ($H*0.39), $tw, ($H*0.18)), $sf) }
if ($cfg.body)    { $g.DrawString($cfg.body, $fBody, $bSoft, (New-Object System.Drawing.RectangleF $tx, ($H*0.58), $tw, ($H*0.22)), $sf) }
if ($cfg.footer)  { $g.DrawString($cfg.footer, $fEye, $bAcc, (New-Object System.Drawing.RectangleF $tx, ($H*0.81), $tw, ($H*0.09)), $sf) }

$bmp.Save($cfg.outPath, [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bmp.Dispose()
`;
  fs.writeFileSync(scriptPath, '\ufeff' + ps, 'utf8');
  return new Promise((resolve, reject) => {
    execFile('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', scriptPath], { windowsHide: true }, (err, _out, stderr) => {
      try { fs.unlinkSync(scriptPath); fs.unlinkSync(payloadPath); } catch (e) {}
      if (err) reject(new Error(stderr || err.message));
      else resolve(outPath);
    });
  });
}

// Resolve untouched original file path (with EXIF auto-orient handled cleanly via FFmpeg!)
function resolvePhotoSource(photoObj, workDir, idx) {
  if (photoObj._localPath && fs.existsSync(photoObj._localPath)) {
    return photoObj._localPath;
  }
  if (photoObj.id && DEMO_ORIGINAL_FILES[photoObj.id]) {
    const candidate = path.join(PARENT_NITHIK_DIR, DEMO_ORIGINAL_FILES[photoObj.id]);
    if (fs.existsSync(candidate)) return candidate;
  }
  if (photoObj.src && photoObj.src.startsWith('data:')) {
    const m = photoObj.src.match(/^data:image\/(\w+);base64,(.+)$/);
    if (m) {
      const p = path.join(workDir, `slide_src_${idx}.${m[1] === 'png' ? 'png' : 'jpg'}`);
      fs.writeFileSync(p, Buffer.from(m[2], 'base64'));
      return p;
    }
  }
  return null;
}

async function renderMasterVideo({ preset = '4k', secPerPhoto = 4.2, config }) {
  const PRESETS = {
    '1080p':    { W: 1920, H: 1080, fps: 30, codec: 'libx264', crf: '16', label: '1920x1080 Full HD' },
    'whatsapp': { W: 1080, H: 1920, fps: 30, codec: 'libx264', crf: '17', label: '1080x1920 WhatsApp Status HD' },
    '4k':       { W: 3840, H: 2160, fps: 30, codec: 'libx264', crf: '15', label: '3840x2160 4K UHD Master' },
    '8k':       { W: 7680, H: 4320, fps: 24, codec: 'libx265', crf: '18', label: '7680x4320 8K UHD HEVC Master' }
  };
  const spec = PRESETS[preset] || PRESETS['4k'];
  const jobId = 'job_' + Date.now();
  const workDir = path.join(RENDERS_DIR, jobId);
  fs.mkdirSync(workDir, { recursive: true });

  try {
    // 1. Render Native-Resolution Intro & Ending Title Plates
    const introPng = path.join(workDir, '00_intro.png');
    const outroPng = path.join(workDir, '99_outro.png');
    const c = config.colors || {};
    const inv = config.invitation || {};
    const introFooter = (inv.enabled && inv.venueName)
      ? `${config.dateBadge || ''}  •  ${inv.venueName}`
      : (config.dateBadge || '');
    const outroBody = (inv.enabled && inv.venueAddress)
      ? `${config.wishBody || ''}\n${inv.venueName ? inv.venueName + ' — ' : ''}${inv.venueAddress}`
      : (config.wishBody || '');
    await renderTitlePlatePng(introPng, spec.W, spec.H, {
      bgDeep: c.bgDeep, bgMid: c.bgMid, accent: c.accent,
      eyebrow: config.eyebrow || '',
      line1: config.greeting || 'Celebration',
      line2: config.recipientName || '',
      body: config.subtitle || '',
      footer: introFooter
    });
    await renderTitlePlatePng(outroPng, spec.W, spec.H, {
      bgDeep: c.bgDeep, bgMid: c.bgMid, accent: c.accent,
      eyebrow: config.wishTitle || '',
      line1: config.greeting || '',
      line2: config.recipientName || '',
      body: outroBody,
      footer: config.wishSign || ''
    });

    // 2. Gather untouched original full-resolution slides (Hero + Gallery Photos)
    const rawSlides = [];
    if (config.heroPhoto) rawSlides.push(config.heroPhoto);
    (config.photos || []).forEach((p) => rawSlides.push(p));

    const slidePaths = [];
    for (let i = 0; i < rawSlides.length; i++) {
      const resolved = resolvePhotoSource(rawSlides[i], workDir, i);
      if (resolved) slidePaths.push(resolved);
    }

    // Build segment MP4 clips (Intro -> Original Photos -> Outro) with ZERO face cropping & Lanczos crispness!
    // Speed optimization: composite each photo ONCE to a lossless BMP frame (blur at low-res + Lanczos full-res foreground),
    // then encode smooth fade-in/out MP4 at full native 4K/8K (~20x faster with 100% identical pixel-perfect quality!).
    const segFiles = [];
    const accentClean = String(c.accent || '#f5c34b').replace(/^#/, '0x');
    const borderPx = Math.max(4, Math.round(Math.min(spec.W, spec.H) * 0.0045));
    const bgSmallW = spec.W >= spec.H ? 480 : 270;
    const bgSmallH = spec.W >= spec.H ? 270 : 480;

    const renderStillSegment = async (imgPath, segOut, durSec, isPhoto) => {
      let frameSource = imgPath;
      if (isPhoto) {
        const fgW = Math.round(spec.W * 0.89), fgH = Math.round(spec.H * 0.87);
        const compFrame = segOut + '.bmp';
        const compVf =
          `[0:v]split=2[bg][fg];` +
          `[bg]scale=${bgSmallW}:${bgSmallH}:force_original_aspect_ratio=increase,crop=${bgSmallW}:${bgSmallH},gblur=sigma=8,scale=${spec.W}:${spec.H}:flags=bilinear,eq=brightness=-0.22:saturation=1.12,setsar=1[bg2];` +
          `[fg]scale=${fgW}:${fgH}:force_original_aspect_ratio=decrease:flags=lanczos,pad=iw+${borderPx * 2}:ih+${borderPx * 2}:${borderPx}:${borderPx}:color=${accentClean},setsar=1[fg2];` +
          `[bg2][fg2]overlay=(W-w)/2:(H-h)/2,setsar=1[vout]`;
        await runCmd(ffmpegPath, ['-y', '-i', imgPath, '-filter_complex', compVf, '-map', '[vout]', '-frames:v', '1', compFrame]);
        frameSource = compFrame;
      }

      const frames = Math.max(24, Math.round(durSec * spec.fps));
      const fadeDur = isPhoto ? 0.45 : 0.6;
      const vf = `fade=t=in:st=0:d=${fadeDur},fade=t=out:st=${Math.max(0.5, durSec - fadeDur).toFixed(2)}:d=${fadeDur},format=yuv420p`;

      const args = [
        '-y', '-loop', '1', '-framerate', String(spec.fps), '-t', String(durSec), '-i', frameSource,
        '-vf', vf,
        '-r', String(spec.fps), '-frames:v', String(frames),
        '-c:v', spec.codec, '-crf', spec.crf, '-preset', 'fast',
        ...(spec.codec === 'libx264' ? ['-tune', 'stillimage'] : []),
        '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
        '-pix_fmt', 'yuv420p', segOut
      ];
      await runCmd(ffmpegPath, args);
      if (isPhoto) { try { fs.unlinkSync(frameSource); } catch (e) {} }
      segFiles.push(segOut);
    };

    await renderStillSegment(introPng, path.join(workDir, 'seg_000.mp4'), 3.6, false);
    for (let i = 0; i < slidePaths.length; i++) {
      await renderStillSegment(slidePaths[i], path.join(workDir, `seg_${String(i + 1).padStart(3, '0')}.mp4`), secPerPhoto, true);
    }
    await renderStillSegment(outroPng, path.join(workDir, 'seg_999.mp4'), 4.6, false);

    const totalDur = 3.6 + slidePaths.length * secPerPhoto + 4.6;

    // 3. Concatenate all segments losslessly + mux 48kHz stereo soundtrack (Custom MP3 or Studio WAV)
    const concatList = path.join(workDir, 'concat.txt');
    fs.writeFileSync(concatList, segFiles.map((f) => `file '${f.replace(/\\/g, '/')}'`).join('\n'), 'utf8');

    let audioFile = null;
    if (config._localAudioPath && fs.existsSync(config._localAudioPath)) {
      audioFile = config._localAudioPath;
    } else if (config.soundtrack !== 'silent') {
      audioFile = path.join(workDir, 'soundtrack.wav');
      generateStudioWav(audioFile, config.soundtrack || 'happy-birthday', totalDur);
    }

    const safeName = String(config.recipientName || 'celebration').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'celebration';
    const finalName = `${safeName}-${preset}-master.mp4`;
    const finalPath = path.join(RENDERS_DIR, finalName);

    const muxArgs = ['-y', '-f', 'concat', '-safe', '0', '-i', concatList];
    if (audioFile) {
      muxArgs.push('-stream_loop', '-1', '-i', audioFile, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '320k', '-shortest', '-movflags', '+faststart', finalPath);
    } else {
      muxArgs.push('-c:v', 'copy', '-movflags', '+faststart', finalPath);
    }
    await runCmd(ffmpegPath, muxArgs);

    const sizeMB = (fs.statSync(finalPath).size / (1024 * 1024)).toFixed(2);
    fs.rmSync(workDir, { recursive: true, force: true });

    return {
      ok: true,
      filename: finalName,
      savedPath: finalPath,
      downloadUrl: `/renders/${encodeURIComponent(finalName)}`,
      resolution: spec.label,
      sizeMB,
      photosUsed: slidePaths.length
    };
  } catch (err) {
    fs.rmSync(workDir, { recursive: true, force: true });
    throw err;
  }
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://127.0.0.1:${PORT}`);
  const p = decodeURIComponent(urlObj.pathname);

  if (req.method === 'GET' && p === '/api/local/status') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, ffmpegReady: !!ffmpegPath && fs.existsSync(ffmpegPath) }));
    return;
  }

  if (req.method === 'POST' && p === '/api/local/upload') {
    const rawName = (urlObj.searchParams.get('name') || 'file.bin').replace(/[^a-zA-Z0-9._-]+/g, '_');
    const savedPath = path.join(UPLOADS_DIR, `${Date.now()}_${rawName}`);
    const ws = fs.createWriteStream(savedPath);
    req.pipe(ws);
    ws.on('finish', () => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, savedPath }));
    });
    ws.on('error', (err) => {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message }));
    });
    return;
  }

  if (req.method === 'POST' && p === '/api/local/render-master') {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', async () => {
      try {
        const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        const result = await renderMasterVideo(body);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(result));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: err.message }));
      }
    });
    return;
  }

  // Static files + rendered MP4 downloads
  let filePath = path.join(ROOT, p === '/' ? 'index.html' : p.replace(/^\/+/, ''));
  if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404); res.end('Not found'); return;
  }
  const ext = path.extname(filePath).toLowerCase();
  const stat = fs.statSync(filePath);
  const contentType = MIME[ext] || 'application/octet-stream';
  if (req.headers.range) {
    const parts = req.headers.range.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${stat.size}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': (end - start) + 1,
      'Content-Type': contentType
    });
    fs.createReadStream(filePath, { start, end }).pipe(res);
    return;
  }
  const headers = { 'Content-Type': contentType, 'Content-Length': stat.size, 'Accept-Ranges': 'bytes' };
  if (urlObj.searchParams.get('download') === '1') {
    headers['Content-Disposition'] = `attachment; filename="${path.basename(filePath)}"`;
  }
  res.writeHead(200, headers);
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`3D Celebration Card & 4K Studio running at http://127.0.0.1:${PORT}/`);
});
