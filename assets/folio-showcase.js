/**
 * UX Reflections® — Interactive 3D Folio Monograph Stage (Three.js r160)
 * 5 unique, large-format 3D hardcover project monographs arranged in a crisp
 * overlapping diagonal row — zero repetition, one iconic cover per live build:
 *   01 Brother's Kitchen · 02 RodiWala · 03 Aural Core · 04 Positivus · 05 Easy Loans
 *
 * Features:
 * - High-res 768×1122 CanvasTextures built directly from real live screenshots
 * - Exact Folio sub-stepped spring physics (K=70, C=12.5, 4 sub-steps, lean)
 * - Back-to-front intro wave + smooth hover lift + idle/touch virtual sweep
 * - Precise raycasting for hover tooltip + click-to-inspect case notes drawer
 * - Responsive aspect-aware camera framing across desktop, tablet, and phone
 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export const FOLIO_PROJECTS = [
  {
    key: 'brothers-kitchen',
    num: '01',
    title: "Brother's Kitchen",
    shortTitle: "Brother's Kitchen",
    displayTitle: "BROTHER'S\nKITCHEN",
    sector: 'Hospitality · Ordering',
    eyebrow: 'Hospitality · Ordering Web App',
    edition: 'ISSUE 01 · LIVE',
    domain: 'brothers-kitchen-site-vert.vercel.app',
    liveUrl: 'https://brothers-kitchen-site-vert.vercel.app/',
    caseHref: 'work/brothers-kitchen.html',
    image: 'assets/work/brothers-kitchen.jpg',
    desc: 'Bold late-night multicuisine restaurant website crafted for South Delhi — uniting moody food photography, a 6-style Momo Lab, live cart, and direct WhatsApp ordering.',
    tags: ['Editorial UI', 'WhatsApp Cart'],
    categories: ['all', 'commerce', 'websites'],
    jacket: 'dark',
    brandBg: '#141711',
    brandFg: '#f5f4ed',
    accent: '#b9e25a',
    spine: '#24291d',
    focusX: 0.5,
    focusY: 0.25
  },
  {
    key: 'rodiwala',
    num: '02',
    title: 'RodiWala',
    shortTitle: 'RodiWala',
    displayTitle: 'RODI\nWALA',
    sector: 'Construction · B2B',
    eyebrow: 'Construction · B2B Commerce',
    edition: 'ISSUE 02 · LIVE',
    domain: 'rodiwala.vercel.app',
    liveUrl: 'https://rodiwala.vercel.app/',
    caseHref: 'work/rodiwala.html',
    image: 'assets/work/rodiwala.jpg',
    desc: 'Direct-quote construction material platform built for India — pairing unmistakable industrial confidence with a zero-guesswork WhatsApp enquiry path.',
    tags: ['Lead Generation', 'WhatsApp Quote'],
    categories: ['all', 'commerce', 'websites'],
    jacket: 'forest',
    brandBg: '#093929',
    brandFg: '#f4f6ef',
    accent: '#b8d957',
    spine: '#0f4734',
    focusX: 0.5,
    focusY: 0.2
  },
  {
    key: 'aural-core',
    num: '03',
    title: 'Aural Core',
    shortTitle: 'Aural Core',
    displayTitle: 'AURAL\nCORE',
    sector: 'Hardware · Launch',
    eyebrow: 'Hardware · Product Launch',
    edition: 'ISSUE 03 · LIVE',
    domain: 'aural-core.vercel.app',
    liveUrl: 'https://aural-core.vercel.app/',
    caseHref: 'work/aural-core.html',
    image: 'assets/work/aural-core.jpg',
    desc: 'Restraint-first audio hardware launch experience uniting soft studio lighting, monumental serif-and-grotesque typography, and scroll-led product storytelling.',
    tags: ['Scroll Storytelling', 'Minimal UI'],
    categories: ['all', 'websites', 'fintech'],
    jacket: 'silver',
    brandBg: '#8e9094',
    brandFg: '#f8f8f9',
    accent: '#f6f6f7',
    spine: '#6d7076',
    focusX: 0.5,
    focusY: 0.4
  },
  {
    key: 'positivus-kadence',
    num: '04',
    title: 'Positivus',
    shortTitle: 'Positivus',
    displayTitle: 'POSITIVUS',
    sector: 'Marketing · Agency',
    eyebrow: 'Marketing · Agency Website',
    edition: 'ISSUE 04 · LIVE',
    domain: 'positivus-kadence.netlify.app',
    liveUrl: 'https://positivus-kadence.netlify.app/',
    caseHref: 'work/positivus-kadence.html',
    image: 'assets/work/positivus-kadence.jpg',
    desc: 'Sharp, high-contrast digital marketing agency site designed to turn visitors into booked consultations — pairing bold vector art with clear service hierarchy.',
    tags: ['Agency Site', 'Conversion Layout'],
    categories: ['all', 'websites'],
    jacket: 'light',
    brandBg: '#efeee9',
    brandFg: '#0a0a0d',
    accent: '#0a0a0d',
    spine: '#d7d6cf',
    focusX: 0.5,
    focusY: 0.25
  },
  {
    key: 'easy-loans',
    num: '05',
    title: 'Easy Loans',
    shortTitle: 'Easy Loans',
    displayTitle: 'EASY\nLOANS',
    sector: 'Fintech · Advisory',
    eyebrow: 'Fintech · Loan Advisory',
    edition: 'ISSUE 05 · LIVE',
    domain: 'your-loan-angel.lovable.app',
    liveUrl: 'https://your-loan-angel.lovable.app/',
    caseHref: 'work/easy-loans.html',
    image: 'assets/work/easy-loans.jpg',
    desc: 'Trust-first loan consultancy platform for Delhi NCR — uniting candid GPA property positioning, 460+ review proof, browser-only EMI & eligibility calculators, and direct WhatsApp screening.',
    tags: ['EMI Calculator', 'Trust Architecture'],
    categories: ['all', 'commerce', 'fintech', 'websites'],
    jacket: 'emerald',
    brandBg: '#0c221b',
    brandFg: '#f5f6ee',
    accent: '#dcf759',
    spine: '#123328',
    focusX: 0.5,
    focusY: 0.2
  }
];

function drawRoundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function drawCoverImage(ctx, img, dx, dy, dw, dh, focusX = 0.5, focusY = 0.25) {
  if (!img || !img.complete || !img.naturalWidth) {
    ctx.fillStyle = '#18181d';
    ctx.fillRect(dx, dy, dw, dh);
    return;
  }
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const ir = iw / ih;
  const dr = dw / dh;
  let sx = 0, sy = 0, sw = iw, sh = ih;
  if (ir > dr) {
    sw = ih * dr;
    sx = (iw - sw) * focusX;
  } else {
    sh = iw / dr;
    sy = (ih - sh) * focusY;
  }
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

function drawMonographCover(canvas, project, img) {
  const W = canvas.width;
  const H = canvas.height;
  const ctx = canvas.getContext('2d');
  const isLight = project.jacket === 'light';

  const monoFont = '"IBM Plex Mono", ui-monospace, monospace';
  const displayFont = '"Archivo", "Inter", -apple-system, sans-serif';
  const bodyFont = '"Inter", -apple-system, sans-serif';

  ctx.clearRect(0, 0, W, H);

  // Solid base coat
  ctx.fillStyle = project.brandBg;
  ctx.fillRect(0, 0, W, H);

  // Refined radial lighting sheen
  const sheen = ctx.createRadialGradient(W * 0.78, H * 0.08, 24, W * 0.78, H * 0.08, W * 1.15);
  if (isLight) {
    sheen.addColorStop(0, 'rgba(255,255,255,0.65)');
    sheen.addColorStop(1, 'rgba(0,0,0,0.03)');
  } else if (project.jacket === 'silver') {
    sheen.addColorStop(0, 'rgba(255,255,255,0.22)');
    sheen.addColorStop(1, 'rgba(20,20,24,0.28)');
  } else {
    sheen.addColorStop(0, 'rgba(255,255,255,0.11)');
    sheen.addColorStop(1, 'rgba(0,0,0,0.26)');
  }
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, W, H);

  const fg = project.brandFg;
  const muted = isLight ? 'rgba(10,10,13,0.56)' : 'rgba(246,246,247,0.64)';
  const rule = isLight ? 'rgba(10,10,13,0.18)' : 'rgba(255,255,255,0.18)';
  const pad = 48;

  // 1. Top catalog bar
  ctx.font = `500 18px ${monoFont}`;
  ctx.fillStyle = fg;
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  ctx.fillText(`UXR · NO. ${project.num}`, pad, 42);
  ctx.fillStyle = muted;
  ctx.textAlign = 'right';
  ctx.fillText(project.edition, W - pad, 42);

  ctx.fillStyle = rule;
  ctx.fillRect(pad, 78, W - pad * 2, 1.5);

  // 2. Monumental Swiss title & faint index numeral
  ctx.font = `600 198px ${displayFont}`;
  ctx.fillStyle = isLight ? 'rgba(10,10,13,0.065)' : 'rgba(255,255,255,0.07)';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'top';
  ctx.fillText(project.num, W - 36, 96);

  const lines = project.displayTitle.split('\n');
  const fz = lines.length > 1 ? 84 : 80;
  ctx.font = `600 ${fz}px ${displayFont}`;
  ctx.fillStyle = fg;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  lines.forEach((line, idx) => {
    ctx.fillText(line, pad, 114 + idx * (fz * 0.92));
  });

  const subY = 114 + lines.length * (fz * 0.92) + 22;
  ctx.font = `500 19px ${monoFont}`;
  ctx.fillStyle = muted;
  ctx.fillText(project.eyebrow.toUpperCase(), pad, subY);

  // 3. Large uncropped 16:10 real project screenshot plate
  const imgW = W - pad * 2;
  const imgH = Math.round(imgW * 0.65);
  const imgY = 432;

  // Soft plate elevation shadow behind screenshot
  ctx.save();
  ctx.shadowColor = isLight ? 'rgba(0,0,0,0.16)' : 'rgba(0,0,0,0.52)';
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 14;
  ctx.fillStyle = isLight ? '#0a0a0d' : '#060609';
  drawRoundedRect(ctx, pad, imgY, imgW, imgH, 16);
  ctx.fill();
  ctx.restore();

  ctx.save();
  drawRoundedRect(ctx, pad, imgY, imgW, imgH, 16);
  ctx.clip();
  drawCoverImage(ctx, img, pad, imgY, imgW, imgH, project.focusX, 0.0);
  ctx.restore();

  ctx.strokeStyle = isLight ? 'rgba(10,10,13,0.18)' : 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, pad, imgY, imgW, imgH, 16);
  ctx.stroke();

  // 4. Minimal Swiss metadata tags (clean, uncluttered, zero truncated prose)
  const tagsY = imgY + imgH + 46;
  ctx.font = `500 18px ${monoFont}`;
  let tagX = pad;
  project.tags.forEach((tag) => {
    const label = tag.toUpperCase();
    const tw = ctx.measureText(label).width;
    const pw = tw + 30;
    const ph = 42;
    ctx.strokeStyle = rule;
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, tagX, tagsY, pw, ph, 21);
    ctx.stroke();
    ctx.fillStyle = isLight ? 'rgba(10,10,13,0.82)' : 'rgba(246,246,247,0.86)';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillText(label, tagX + 15, tagsY + ph / 2 + 1);
    tagX += pw + 12;
  });

  // Subtle accent bar grounding the jacket
  ctx.fillStyle = isLight ? 'rgba(10,10,13,0.22)' : 'rgba(246,246,247,0.26)';
  ctx.fillRect(pad, tagsY + 68, 56, 3);

  // 5. Crisp footer bar
  ctx.fillStyle = rule;
  ctx.fillRect(pad, H - 94, W - pad * 2, 1.5);
  ctx.font = `500 17px ${monoFont}`;
  ctx.fillStyle = muted;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(project.domain.toUpperCase(), pad, H - 54);
  ctx.fillStyle = fg;
  ctx.textAlign = 'right';
  ctx.fillText('INSPECT ↗', W - pad, H - 54);

  // Subtle physical hardcover perimeter stroke
  ctx.strokeStyle = isLight ? 'rgba(0,0,0,0.09)' : 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, W - 3, H - 3);
}

function createPagesTexture(renderer, vertical = false) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e8e4db';
  ctx.fillRect(0, 0, 256, 256);

  let s = vertical ? 918273 : 192837;
  const rnd = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = 0; i < 256; i += 2) {
    const a = 0.05 + rnd() * 0.12;
    ctx.fillStyle = `rgba(54, 46, 38, ${a.toFixed(3)})`;
    if (vertical) ctx.fillRect(i, 0, 1, 256);
    else ctx.fillRect(0, i, 256, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return tex;
}

export function mountFolioShowcase(opts = {}) {
  const {
    container,
    canvas,
    rootPrefix = '',
    introImmediate = true,
    onHover = null,
    onSelect = null,
    onFirstReady = null
  } = opts;

  if (!container || !canvas) return null;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    container.dataset.webglFailed = '1';
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();

  // PMREM RoomEnvironment (r160 safe: use envMapIntensity per material)
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(26, 16 / 9, 0.1, 100);
  camera.position.set(1.75, 1.35, 9.8);
  camera.lookAt(0.0, -0.05, 0.0);

  // Studio lighting — crisp key, cool rim, subtle ambient
  const key = new THREE.DirectionalLight(0xfff5e8, 2.35);
  key.position.set(-4.5, 6.5, 7);
  scene.add(key);

  const rim = new THREE.DirectionalLight(0xc2d4ff, 1.15);
  rim.position.set(6.5, 3.5, -4);
  scene.add(rim);

  scene.add(new THREE.AmbientLight(0xffffff, 0.16));

  // 5 BIG hardcover monograph volumes — ZERO repetition
  const CARD_W = 1.56;
  const CARD_H = 2.28;
  const CARD_D = 0.24;
  const geo = new THREE.BoxGeometry(CARD_W, CARD_H, CARD_D);
  const pagesH = createPagesTexture(renderer, false);
  const pagesV = createPagesTexture(renderer, true);
  const foreEdgeMat = new THREE.MeshStandardMaterial({ map: pagesH, roughness: 0.9, envMapIntensity: 0.48 });
  const topBotMat = new THREE.MeshStandardMaterial({ map: pagesV, roughness: 0.9, envMapIntensity: 0.48 });

  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const COUNT = FOLIO_PROJECTS.length; // 5 unique cards
  const books = [];
  const rayMeshes = [];
  const coverEntries = [];
  const images = new Map();

  FOLIO_PROJECTS.forEach((project, i) => {
    const covCanvas = document.createElement('canvas');
    covCanvas.width = 768;
    covCanvas.height = 1122;
    drawMonographCover(covCanvas, project, null);

    const covTex = new THREE.CanvasTexture(covCanvas);
    covTex.colorSpace = THREE.SRGBColorSpace;
    covTex.anisotropy = maxAniso;
    coverEntries.push({ covCanvas, covTex, project });

    const spineBase = new THREE.Color(project.spine).multiplyScalar(0.72);
    const spineMat = new THREE.MeshPhysicalMaterial({
      color: spineBase,
      roughness: 0.55,
      clearcoat: 0.3,
      envMapIntensity: 0.55
    });
    const coverMat = new THREE.MeshPhysicalMaterial({
      map: covTex,
      roughness: 0.42,
      clearcoat: 0.55,
      clearcoatRoughness: 0.35,
      envMapIntensity: 0.55
    });
    const backMat = new THREE.MeshStandardMaterial({
      color: spineBase.clone(),
      roughness: 0.6,
      envMapIntensity: 0.45
    });

    const mesh = new THREE.Mesh(geo, [foreEdgeMat, spineMat, topBotMat, topBotMat, coverMat, backMat]);
    mesh.position.y = reduceMotion ? 0 : -3.4;
    mesh.userData.bookIndex = i;
    rayMeshes.push(mesh);

    // Solid diagonal staircase descending from upper-left (01) to lower-right (05)
    // Spacious overlap with clear 3D thickness and spine depth
    const offset = i - (COUNT - 1) / 2; // -2, -1, 0, +1, +2
    const group = new THREE.Group();
    group.position.set(offset * 1.42, -0.2 - offset * 0.15, offset * 0.42);
    group.rotation.y = 0.25;
    group.rotation.x = -0.02;
    group.add(mesh);
    scene.add(group);

    books.push({
      i,
      group,
      mesh,
      coverMat,
      project,
      spec: { ed: project.edition },
      y: reduceMotion ? 0 : -3.4,
      vy: 0,
      z: 0,
      vz: 0,
      tint: 1,
      matchesFilter: true,
      boostY: 0
    });
  });

  // Load real screenshots and paint immediately onto the 5 big jackets
  const redrawAll = () => {
    coverEntries.forEach((entry) => {
      drawMonographCover(entry.covCanvas, entry.project, images.get(entry.project.key));
      entry.covTex.needsUpdate = true;
    });
  };

  let loadedCount = 0;
  FOLIO_PROJECTS.forEach((proj) => {
    const img = new Image();
    img.decoding = 'async';
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      images.set(proj.key, img);
      const entry = coverEntries.find((e) => e.project.key === proj.key);
      if (entry) {
        drawMonographCover(entry.covCanvas, entry.project, img);
        entry.covTex.needsUpdate = true;
      }
      loadedCount += 1;
      if (loadedCount === COUNT) onFirstReady?.();
    };
    img.onerror = () => {
      loadedCount += 1;
      if (loadedCount === COUNT) onFirstReady?.();
    };
    img.src = `${rootPrefix}${proj.image}`;
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(redrawAll);
  }

  // Aspect-aware camera framing so ALL 5 big cards fit cleanly without clipping
  let cw = 1, ch = 1;
  function resize() {
    const rect = container.getBoundingClientRect();
    cw = Math.max(1, rect.width);
    ch = Math.max(1, rect.height);
    const aspect = cw / ch;
    camera.aspect = aspect;

    // Fit total diagonal cascade cleanly at every viewport aspect (zero top/bottom clipping)
    if (aspect < 0.78) {
      camera.fov = 40;
      camera.position.set(1.25, 1.05, 13.6);
      camera.lookAt(0.0, -0.15, 0.0);
    } else if (aspect < 1.15) {
      camera.fov = 34;
      camera.position.set(1.65, 1.08, 12.6);
      camera.lookAt(0.0, -0.18, 0.0);
    } else {
      camera.fov = 26;
      const dist = aspect < 1.55 ? 12.6 : aspect < 1.75 ? 12.0 : 11.4;
      camera.position.set(1.9, 1.12, dist);
      camera.lookAt(0.0, -0.2, 0.0);
    }
    camera.updateProjectionMatrix();
    renderer.setSize(cw, ch, false);
  }
  resize();
  const ro = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
  ro?.observe(container);
  window.addEventListener('resize', resize, { passive: true });

  // Pointer & Idle Sweep state
  const pointer = { x: 0, y: 0, active: false, lastMove: -10, downX: 0, downY: 0 };
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const tmpV = new THREE.Vector3();
  const projA = new THREE.Vector3();
  const projB = new THREE.Vector3();
  let hoveredIndex = -1;
  let activeFilter = 'all';
  let introStarted = Boolean(introImmediate);
  let introStartTime = introImmediate ? performance.now() * 0.001 : null;
  let inView = true;
  let tabVisible = !document.hidden;
  let raf = 0;
  let lastFrame = performance.now() * 0.001;
  let elapsed = 0;

  function setHover(idx) {
    if (idx === hoveredIndex) return;
    hoveredIndex = idx;
    if (idx >= 0) {
      const b = books[idx];
      container.style.cursor = 'pointer';
      onHover?.(b.project, b.spec, idx, { x: pointer.x, y: pointer.y });
    } else {
      container.style.cursor = '';
      onHover?.(null, null, -1, { x: pointer.x, y: pointer.y });
    }
  }

  function updateRaycast(localX, localY) {
    ndc.x = (localX / cw) * 2 - 1;
    ndc.y = -(localY / ch) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(rayMeshes, false);
    if (hits.length > 0) setHover(hits[0].object.userData.bookIndex);
    else setHover(-1);
  }

  const onPointerMove = (e) => {
    const rect = container.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height;
    pointer.lastMove = elapsed;
    if (pointer.active) {
      updateRaycast(pointer.x, pointer.y);
      if (hoveredIndex >= 0) {
        const b = books[hoveredIndex];
        onHover?.(b.project, b.spec, hoveredIndex, { x: pointer.x, y: pointer.y });
      }
    } else {
      setHover(-1);
    }
  };

  const onPointerLeave = () => {
    pointer.active = false;
    setHover(-1);
  };

  const onPointerDown = (e) => {
    pointer.downX = e.clientX;
    pointer.downY = e.clientY;
  };

  const onPointerUp = (e) => {
    const moved = Math.hypot(e.clientX - pointer.downX, e.clientY - pointer.downY);
    if (moved > 8) return;
    const rect = container.getBoundingClientRect();
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;
    if (lx < 0 || ly < 0 || lx > rect.width || ly > rect.height) return;
    ndc.x = (lx / cw) * 2 - 1;
    ndc.y = -(ly / ch) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(rayMeshes, false);
    if (hits.length > 0) {
      const idx = hits[0].object.userData.bookIndex;
      const b = books[idx];
      onSelect?.(b.project, b.spec, idx);
    }
  };

  const onBlur = () => {
    pointer.active = false;
    setHover(-1);
  };

  container.addEventListener('pointermove', onPointerMove, { passive: true });
  container.addEventListener('pointerleave', onPointerLeave, { passive: true });
  container.addEventListener('pointerdown', onPointerDown, { passive: true });
  container.addEventListener('pointerup', onPointerUp, { passive: true });
  window.addEventListener('blur', onBlur);

  const projectToContainer = (book, localY, out) => {
    out.set(0, localY, 0);
    book.group.localToWorld(out);
    out.project(camera);
    out.x = (out.x * 0.5 + 0.5) * cw;
    out.y = (-out.y * 0.5 + 0.5) * ch;
    return out;
  };

  function frame(nowMs) {
    raf = 0;
    if (!tabVisible) return;
    const now = nowMs * 0.001;
    const dt = Math.min(Math.max(0.001, now - lastFrame), 0.05);
    lastFrame = now;
    elapsed += dt;

    if (introStarted && introStartTime === null) introStartTime = elapsed;
    const tIntro = introStartTime !== null ? elapsed - introStartTime : -1;

    // Gentle virtual sweep along the 5 big cards on touch or after 4s idle
    const useVirtual = !reduceMotion && (coarsePointer || (!pointer.active && elapsed - pointer.lastMove > 4));
    let vx = pointer.x;
    let vy = pointer.y;
    let waveActive = pointer.active;

    if (useVirtual) {
      projectToContainer(books[0], 0.1, projA);
      projectToContainer(books[COUNT - 1], 0.1, projB);
      const u = (Math.sin(elapsed * 0.5) + 1) / 2;
      vx = projA.x + (projB.x - projA.x) * u;
      vy = projA.y + (projB.y - projA.y) * u;
      waveActive = true;
    }

    const s = Math.max(cw, ch) * 0.145;
    const sSq = Math.max(1, s * s);
    const K = 70;
    const C = 12.5;
    const SUB = 4;
    const h = dt / SUB;

    for (let idx = 0; idx < COUNT; idx++) {
      const b = books[idx];
      let targetY = b.matchesFilter ? b.boostY : -0.58;
      let targetZ = b.matchesFilter ? (b.boostY > 0.1 ? 0.35 : 0) : -0.15;

      if (!reduceMotion && (!introStarted || tIntro < 0.2 + idx * 0.09)) {
        targetY = -3.4;
        targetZ = 0;
      } else if (waveActive && !reduceMotion) {
        tmpV.set(0, 0.1, 0);
        b.mesh.localToWorld(tmpV);
        tmpV.project(camera);
        const sx = (tmpV.x * 0.5 + 0.5) * cw;
        const sy = (-tmpV.y * 0.5 + 0.5) * ch;
        const dx = sx - vx;
        const dy = (sy - vy) * 0.52;
        const inf = Math.exp(-(dx * dx + dy * dy) / sSq);
        const lift = (b.matchesFilter ? 0.72 : 0.22) * inf;
        targetY += lift;
        targetZ += lift * 0.42;
      }

      if (hoveredIndex === idx && !reduceMotion && b.matchesFilter) {
        targetY += 0.22;
        targetZ += 0.26;
      }

      if (reduceMotion) {
        b.y = targetY;
        b.z = targetZ;
        b.vy = 0;
        b.vz = 0;
      } else {
        for (let step = 0; step < SUB; step++) {
          b.vy += ((targetY - b.y) * K - b.vy * C) * h;
          b.y += b.vy * h;
          b.vz += ((targetZ - b.z) * K - b.vz * C) * h;
          b.z += b.vz * h;
        }
      }

      b.mesh.position.y = b.y;
      b.mesh.position.z = b.z;
      b.mesh.rotation.x = reduceMotion ? 0 : -b.vy * 0.012;

      const targetTint = b.matchesFilter ? 1 : 0.32;
      b.tint += (targetTint - b.tint) * Math.min(1, dt * 8);
      b.coverMat.color.setScalar(b.tint);
    }

    renderer.render(scene, camera);

    if (inView && tabVisible) {
      raf = requestAnimationFrame(frame);
    }
  }

  const startLoop = () => {
    if (!raf && tabVisible && inView) {
      lastFrame = performance.now() * 0.001;
      raf = requestAnimationFrame(frame);
    }
  };

  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          if (!introStarted) {
            introStarted = true;
            introStartTime = elapsed;
          }
          startLoop();
        } else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      }, { threshold: 0.08 })
    : null;
  io?.observe(container);

  const onVis = () => {
    tabVisible = !document.hidden;
    if (tabVisible && inView) startLoop();
    else if (!tabVisible && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
  document.addEventListener('visibilitychange', onVis);

  renderer.render(scene, camera);
  startLoop();

  return {
    setFilter(filterKey = 'all') {
      activeFilter = filterKey;
      const isSpecificProject = FOLIO_PROJECTS.some((p) => p.key === filterKey);
      books.forEach((b) => {
        if (filterKey === 'all') {
          b.matchesFilter = true;
          b.boostY = 0;
        } else if (isSpecificProject) {
          b.matchesFilter = b.project.key === filterKey;
          b.boostY = b.matchesFilter ? 0.56 : 0;
        } else {
          b.matchesFilter = b.project.categories.includes(filterKey);
          b.boostY = b.matchesFilter ? 0.18 : 0;
        }
      });
    },
    pulseProject(projectKey) {
      const target = books.find((b) => b.project.key === projectKey);
      if (target && !reduceMotion) {
        target.vy += 6.5;
        target.vz += 2.6;
      }
    },
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      ro?.disconnect();
      io?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('visibilitychange', onVis);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointerup', onPointerUp);
      geo.dispose();
      pagesH.dispose();
      pagesV.dispose();
      foreEdgeMat.dispose();
      topBotMat.dispose();
      coverEntries.forEach((t) => t.covTex.dispose());
      envTex.dispose();
      renderer.dispose();
    }
  };
}
