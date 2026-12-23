/* ==========================================================================
   UX Reflections® — Dark Nocturne Atelier Interactions
   Liquid light-fold hero canvas, scroll-luminance manifesto, magnetic cursor,
   case-study inspection drawer, clarity splitter, live IST/world clocks.
   ========================================================================== */

(() => {
  'use strict';

  const CFG = window.UXR_CONFIG || {};
  const STUDIO_EMAIL = CFG.email || 'hello@uxreflections.studio';
  const ROOT = document.body.dataset.root || '';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  const lowPower = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) || window.innerWidth < 768;

  /* Lightweight conversion tracking hook (forwards to GA4 only when configured) */
  function track(eventName, params = {}) {
    window.dispatchEvent(new CustomEvent('uxr:track', { detail: { event: eventName, ...params } }));
    if (typeof window.gtag === 'function') {
      try { window.gtag('event', eventName, params); } catch {}
    }
  }
  if (CFG.gaMeasurementId && !document.querySelector('script[data-uxr-ga]')) {
    const ga = document.createElement('script');
    ga.async = true;
    ga.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(CFG.gaMeasurementId)}`;
    ga.dataset.uxrGa = '1';
    document.head.appendChild(ga);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', CFG.gaMeasurementId, { anonymize_ip: true });
  }

  /* Hydrate optional channels (WhatsApp & scheduling) only when configured */
  $$('[data-channel-whatsapp]').forEach((el) => {
    const num = String(CFG.whatsappNumber || '').replace(/[^\d]/g, '');
    if (!num) { el.hidden = true; return; }
    el.href = `https://wa.me/${num}?text=${encodeURIComponent('Hi UX Reflections — I would like to discuss a project.')}`;
    el.hidden = false;
  });
  $$('[data-channel-schedule]').forEach((el) => {
    const url = String(CFG.schedulingUrl || '').trim();
    if (!url) { el.hidden = true; return; }
    el.href = url;
    el.hidden = false;
  });

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const toastEl = $('#toast');
  let toastT = 0;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('is-on'), 2400);
  }

  /* ------------------------------------------------------------------------
     0. Cursor-Following Spotlight Hero Backdrop + Scroll Dim & Blur
        Smoothly lerps a soft radial mask (R=260px) across the reveal layer
        without canvas.toDataURL() stalls. Dims & blurs out behind sections
        when scrolled down from the hero so it never competes with content.
     ------------------------------------------------------------------------ */
  const heroSpotlight = $('#heroSpotlight');
  const heroSpotReveal = $('#heroSpotReveal');
  if (heroSpotlight) {
    const heroSection = $('#top');
    let heroH = heroSection ? heroSection.offsetHeight : window.innerHeight;
    let scrollProgress = 0;
    let scrollRaf = 0;
    let spotRaf = 0;
    let vis = !document.hidden;
    const mouse = { x: -999, y: -999 };
    const smooth = { x: -999, y: -999 };
    let hasPointer = false;

    const updateHeroMetrics = () => {
      heroH = Math.max(320, heroSection ? heroSection.offsetHeight : window.innerHeight);
    };

    const paintScroll = () => {
      scrollRaf = 0;
      const start = heroH * 0.08;
      const end = heroH * 0.9;
      scrollProgress = clamp((window.scrollY - start) / Math.max(1, end - start), 0, 1);
      heroSpotlight.style.setProperty('--bg-scroll', scrollProgress.toFixed(4));
      if (scrollProgress >= 0.99 && spotRaf) {
        cancelAnimationFrame(spotRaf);
        spotRaf = 0;
      } else if (hasPointer && scrollProgress < 0.99 && vis && !reduce && fine && !spotRaf) {
        spotRaf = requestAnimationFrame(stepSpotlight);
      }
    };

    const queueScroll = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(paintScroll);
    };

    const stepSpotlight = () => {
      spotRaf = 0;
      if (!vis || reduce || !fine || !heroSpotReveal || scrollProgress >= 0.99) return;
      smooth.x += (mouse.x - smooth.x) * 0.1;
      smooth.y += (mouse.y - smooth.y) * 0.1;
      heroSpotlight.style.setProperty('--spot-x', `${smooth.x.toFixed(1)}px`);
      heroSpotlight.style.setProperty('--spot-y', `${smooth.y.toFixed(1)}px`);
      if (Math.abs(mouse.x - smooth.x) > 0.25 || Math.abs(mouse.y - smooth.y) > 0.25) {
        spotRaf = requestAnimationFrame(stepSpotlight);
      }
    };

    updateHeroMetrics();
    paintScroll();
    window.addEventListener('resize', () => {
      updateHeroMetrics();
      queueScroll();
    }, { passive: true });
    window.addEventListener('scroll', queueScroll, { passive: true });

    if (heroSpotReveal && fine && !reduce) {
      window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        if (!hasPointer) {
          hasPointer = true;
          smooth.x = e.clientX;
          smooth.y = e.clientY;
          heroSpotlight.style.setProperty('--spot-x', `${smooth.x.toFixed(1)}px`);
          heroSpotlight.style.setProperty('--spot-y', `${smooth.y.toFixed(1)}px`);
        }
        if (vis && scrollProgress < 0.99 && !spotRaf) {
          spotRaf = requestAnimationFrame(stepSpotlight);
        }
      }, { passive: true });

      document.addEventListener('pointerleave', () => {
        mouse.x = -999;
        mouse.y = -999;
        smooth.x = -999;
        smooth.y = -999;
        hasPointer = false;
        heroSpotlight.style.setProperty('--spot-x', '-999px');
        heroSpotlight.style.setProperty('--spot-y', '-999px');
      });

      document.addEventListener('visibilitychange', () => {
        vis = !document.hidden;
        if (vis && hasPointer && scrollProgress < 0.99 && !spotRaf) {
          spotRaf = requestAnimationFrame(stepSpotlight);
        } else if (!vis && spotRaf) {
          cancelAnimationFrame(spotRaf);
          spotRaf = 0;
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     1. Interactive 3D Monochrome Frosted-Glass Ovals (Lightweight WebGL SDF)
        Zero external libraries (no 600KB Three.js payload), instant paint,
        capped DPR, early-out bounding sphere, pauses offscreen.
     ------------------------------------------------------------------------ */
  const heroCanvas = $('#heroCanvas');
  if (heroCanvas) {
    let w = 0, h = 0, dpr = 1;
    let mx = 0.5, my = 0.46, tx = 0.5, ty = 0.46;
    let dragX = 0, dragY = 0, tDragX = 0, tDragY = 0, isDragging = false, lastX = 0, lastY = 0;
    let scrollNorm = 0;
    let vis = true, raf = 0;

    function compile(gl, type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    }

    function createProgram(gl, fsSrc) {
      const vsSrc = `
        attribute vec2 aPos;
        void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
      `;
      const vs = compile(gl, gl.VERTEX_SHADER, vsSrc);
      const fs = compile(gl, gl.FRAGMENT_SHADER, fsSrc);
      if (!vs || !fs) return null;
      const prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        gl.deleteProgram(prog);
        return null;
      }
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'aPos');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      return prog;
    }

    const HERO_FS = `
      precision mediump float;
      uniform vec2 uRes;
      uniform float uTime;
      uniform vec2 uMouse;
      uniform vec2 uDrag;
      uniform float uScroll;

      mat2 rot2(float a) {
        float c = cos(a), s = sin(a);
        return mat2(c, -s, s, c);
      }

      float smin(float a, float b, float k) {
        float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
        return mix(b, a, h) - k * h * (1.0 - h);
      }

      // True 3D smooth organic frosted-glass ellipsoid
      float sdGlassOval(vec3 p, vec3 c, vec3 r, vec2 tilt, float t, float seed) {
        vec3 q = p - c;
        q.xz *= rot2(tilt.x);
        q.yz *= rot2(tilt.y);
        // Subtle organic 3D surface breathing
        float wave = 0.032 * sin(q.x * 2.8 + t * 0.55 + seed)
                   + 0.026 * cos(q.y * 2.5 - t * 0.42 + seed * 1.3)
                   + 0.020 * sin(q.z * 3.1 + t * 0.36);
        vec3 n = q / r;
        float k0 = length(n);
        float k1 = length(n / r);
        return k0 * (k0 - 1.0) / max(k1, 0.001) + wave;
      }

      float mapScene(vec3 p, float t, vec2 m, float sc) {
        // Gentle continuous 3D orbital rotation driven by pointer + drag + full-page scroll
        p.xz *= rot2((m.x - 0.5) * 0.52 + uDrag.x + sc * 0.85);
        p.yz *= rot2((m.y - 0.5) * 0.34 + uDrag.y + sin(sc * 3.14159) * 0.32);

        // 1. Large central floating frosted obsidian oval
        vec3 cMain = vec3(
          0.08 + sin(t * 0.24 + sc * 2.4) * 0.16,
          -0.18 + cos(t * 0.20) * 0.06 + sin(sc * 4.2) * 0.28,
          sin(sc * 2.6) * 0.25
        );
        float dMain = sdGlassOval(p, cMain, vec3(1.18, 0.92, 0.72), vec2(0.32 + t * 0.05 + sc * 0.6, -0.24 + sc * 0.3), t, 1.0);

        // 2. Upper sweeping oval fold gliding vertically through the scene on scroll
        vec3 cTop = vec3(
          -0.34 + cos(t * 0.21 + sc * 2.1) * 0.18,
          1.18 + sin(t * 0.18) * 0.05 - sc * 1.45,
          -0.42 + cos(sc * 3.1) * 0.22
        );
        float dTop = sdGlassOval(p, cTop, vec3(0.96, 0.80, 0.62), vec2(-0.42 - t * 0.04, 0.34 - sc * 0.5), t, 3.7);

        // 3. Distant right companion oval drifting smoothly upward on scroll
        vec3 cSide = vec3(
          1.82 - sin(sc * 3.4) * 0.32,
          0.26 + sin(t * 0.28) * 0.09 + cos(sc * 2.8) * 0.35,
          -1.10 + sin(sc * 2.2) * 0.28
        );
        float dSide = sdGlassOval(p, cSide, vec3(0.68, 0.86, 0.56), vec2(-0.22 + sc * 0.5, 0.48 + t * 0.06), t, 6.2);

        float d = smin(dMain, dTop, 0.36);
        d = smin(d, dSide, 0.18);
        return d;
      }

      vec3 calcNormal(vec3 p, float t, vec2 m, float sc) {
        // 4-tap tetrahedron normal (33% fewer SDF evaluations than 6-tap)
        const vec2 e = vec2(1.0, -1.0) * 0.008;
        return normalize(
          e.xyy * mapScene(p + e.xyy, t, m, sc) +
          e.yyx * mapScene(p + e.yyx, t, m, sc) +
          e.yxy * mapScene(p + e.yxy, t, m, sc) +
          e.xxx * mapScene(p + e.xxx, t, m, sc)
        );
      }

      void main() {
        vec2 uv = (gl_FragCoord.xy - 0.5 * uRes.xy) / max(uRes.y, 1.0);
        vec2 m = uMouse;
        float t = uTime;
        float sc = uScroll;

        vec3 ro = vec3(0.0, 0.0, 3.85);
        vec3 rd = normalize(vec3(uv, -1.45));

        // Fast bounding-sphere check for empty sky pixels (keeps GPU super light)
        float b = dot(ro, rd);
        float c = dot(ro, ro) - 9.8;
        float disc = b * b - c;

        // Deep obsidian canvas (#020203)
        vec3 bg = vec3(0.008, 0.008, 0.011);
        vec3 col = bg;

        if (disc > 0.0) {
          float depth = 0.35;
          float minDist = 10.0;
          bool hit = false;
          for (int i = 0; i < 20; i++) {
            vec3 p = ro + rd * depth;
            float d = mapScene(p, t, m, sc);
            minDist = min(minDist, d);
            if (d < 0.012) { hit = true; break; }
            if (depth > 6.6) break;
            depth += max(d * 1.04, 0.045);
          }

          // Orbiting monochrome studio key-light following pointer
          vec3 lightDir = normalize(vec3((m.x - 0.5) * 2.2 + 0.45, (m.y - 0.5) * 1.8 + 0.65, 1.0));
          vec3 fillDir  = normalize(vec3(-0.75, -0.55, 0.55));

          if (hit) {
            vec3 p = ro + rd * depth;
            vec3 n = calcNormal(p, t, m, sc);
            vec3 v = -rd;
            float ndv = max(dot(n, v), 0.0);

            // Luxury smoked-glass shading: dark graphite core + internal ash diffusion + crisp Fresnel stroke
            float fresnelThin = pow(1.0 - ndv, 4.6);
            float fresnelSoft = pow(1.0 - ndv, 1.9);
            float keyDiff = max(dot(n, lightDir), 0.0);
            float fillDiff = max(dot(n, fillDir), 0.0);
            vec3 hVec = normalize(lightDir + v);
            float spec = pow(max(dot(n, hVec), 0.0), 36.0);

            // Internal frosted diffusion (light shade of neutral gray only)
            float diffusion = (0.045 + 0.115 * keyDiff + 0.04 * fillDiff) * (0.45 + 0.55 * fresnelSoft);
            vec3 innerCol = vec3(0.76, 0.77, 0.80) * diffusion;

            // Razor-clean anti-aliased silver-white rim stroke modulated softly by key light
            float edgeAA = smoothstep(0.0, 0.075, ndv);
            float rimStrength = fresnelThin * edgeAA * (0.36 + 0.56 * pow(keyDiff + 0.25, 1.4));
            vec3 rimCol = vec3(0.95, 0.95, 0.97) * rimStrength;

            // Subtle smoked specular gleam
            vec3 specCol = vec3(0.92, 0.93, 0.95) * spec * 0.22;

            col = bg + mix(vec3(0.0), innerCol + rimCol + specCol, smoothstep(0.0, 0.03, ndv));
          } else {
            // Delicate neutral outer diffusion halo right along the glass stroke
            float halo = exp(-minDist * 5.8) * 0.068;
            float outerMist = exp(-minDist * 2.1) * 0.022;
            col += vec3(0.84, 0.85, 0.88) * (halo + outerMist);
          }
        }

        // Soft top-edge ambient vignette matching obsidian frame
        float vig = 1.0 - dot(uv * vec2(0.55, 0.72), uv * vec2(0.55, 0.72));
        col *= clamp(vig, 0.58, 1.0);

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    const gl = heroCanvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'default' })
      || heroCanvas.getContext('experimental-webgl', { alpha: false, antialias: false });
    let prog = gl ? createProgram(gl, HERO_FS) : null;
    let glLost = false;
    let uRes, uTime, uMouse, uDrag, uScroll;
    if (gl && prog) {
      gl.useProgram(prog);
      uRes = gl.getUniformLocation(prog, 'uRes');
      uTime = gl.getUniformLocation(prog, 'uTime');
      uMouse = gl.getUniformLocation(prog, 'uMouse');
      uDrag = gl.getUniformLocation(prog, 'uDrag');
      uScroll = gl.getUniformLocation(prog, 'uScroll');
      heroCanvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        glLost = true;
        prog = null;
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        drawFallback2D(0);
      });
    }

    function drawFallback2D(now) {
      const ctx = heroCanvas.getContext('2d');
      if (!ctx) return;
      const t = reduce ? 0 : now * 0.0004;
      ctx.fillStyle = '#020203';
      ctx.fillRect(0, 0, w, h);

      const drawOval = (cx, cy, rx, ry, rot) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        const fill = ctx.createRadialGradient(-rx * 0.25, -ry * 0.3, rx * 0.1, 0, 0, Math.max(rx, ry));
        fill.addColorStop(0, 'rgba(255,255,255,0.08)');
        fill.addColorStop(0.7, 'rgba(180,182,190,0.03)');
        fill.addColorStop(1, 'rgba(255,255,255,0.12)');
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.strokeStyle = 'rgba(245,245,247,0.34)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      };

      drawOval(w * 0.52 + Math.sin(t) * 14, h * 0.56, Math.min(w * 0.28, 360), Math.min(h * 0.3, 250), 0.18);
      drawOval(w * 0.42, h * 0.04, Math.min(w * 0.22, 280), Math.min(h * 0.24, 210), -0.3);
    }

    let maxScroll = 1;
    function updateMaxScroll() {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    }

    function resize() {
      const r = heroCanvas.getBoundingClientRect();
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      updateMaxScroll();
      // Balanced sub-Retina scale (capped 1280px desktop, 720px mobile/low-power) for crisp rims + fast INP
      const capWidth = lowPower ? 720 : 1280;
      const scale = prog && !glLost ? Math.min(1.0, capWidth / w) : Math.min(window.devicePixelRatio || 1, 1.5);
      dpr = Math.max(0.55, scale);
      heroCanvas.width = Math.max(1, Math.round(w * dpr));
      heroCanvas.height = Math.max(1, Math.round(h * dpr));
      if (gl && prog && !glLost) {
        gl.viewport(0, 0, heroCanvas.width, heroCanvas.height);
        draw(reduce ? 0 : performance.now());
      } else {
        const ctx = heroCanvas.getContext('2d');
        ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawFallback2D(reduce ? 0 : performance.now());
      }
    }

    function draw(now) {
      mx += (tx - mx) * 0.06;
      my += (ty - my) * 0.06;
      dragX += (tDragX - dragX) * 0.08;
      dragY += (tDragY - dragY) * 0.08;
      const targetScroll = clamp(window.scrollY / maxScroll, 0, 1);
      scrollNorm += (targetScroll - scrollNorm) * 0.075;

      if (gl && prog && !glLost) {
        gl.useProgram(prog);
        gl.uniform2f(uRes, heroCanvas.width, heroCanvas.height);
        gl.uniform1f(uTime, reduce ? 0 : now * 0.001);
        gl.uniform2f(uMouse, mx, 1.0 - my);
        gl.uniform2f(uDrag, dragX, dragY);
        gl.uniform1f(uScroll, scrollNorm);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else {
        drawFallback2D(now);
      }
    }

    function loop(now) {
      if (!vis || reduce || glLost) return;
      draw(now);
      raf = requestAnimationFrame(loop);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    if ('ResizeObserver' in window) {
      new ResizeObserver(updateMaxScroll).observe(document.documentElement);
    }
    const animateCanvas = !reduce && !(lowPower && window.innerWidth < 768);
    if (animateCanvas) {
      raf = requestAnimationFrame(loop);
      window.addEventListener('pointermove', (e) => {
        tx = e.clientX / Math.max(1, window.innerWidth);
        ty = e.clientY / Math.max(1, window.innerHeight);
        if (isDragging) {
          tDragX += (e.clientX - lastX) * 0.004;
          tDragY = clamp(tDragY + (e.clientY - lastY) * 0.003, -0.55, 0.55);
          lastX = e.clientX;
          lastY = e.clientY;
        }
      }, { passive: true });
      document.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button, a, input, select, textarea, dialog, .drawer, .compare-stage, [data-case-open], .nav, label')) return;
        isDragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
      });
      window.addEventListener('pointerup', () => { isDragging = false; });
      document.addEventListener('visibilitychange', () => {
        vis = !document.hidden;
        if (vis && !raf && !glLost) raf = requestAnimationFrame(loop);
        else if (!vis && raf) { cancelAnimationFrame(raf); raf = 0; }
      });
    } else if (!reduce) {
      // On narrow mobile screens, update canvas frame on scroll without continuous GPU drain
      let sRaf = 0;
      const queueFrame = () => {
        if (sRaf || glLost) return;
        sRaf = requestAnimationFrame(() => { sRaf = 0; draw(performance.now()); });
      };
      window.addEventListener('scroll', queueFrame, { passive: true });
    }
  }

  /* ------------------------------------------------------------------------
     2. Twinkling Star Canvas for Finale
     ------------------------------------------------------------------------ */
  const starCanvas = $('#starCanvas');
  if (starCanvas && starCanvas.getContext) {
    const ctx = starCanvas.getContext('2d');
    let stars = [], vis = false, raf = 0;
    function build() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = starCanvas.getBoundingClientRect();
      starCanvas.width = Math.max(1, Math.round(r.width * dpr));
      starCanvas.height = Math.max(1, Math.round(r.height * dpr));
      stars = [];
      let s = 202612;
      const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
      const count = Math.round((r.width * r.height) / 5400);
      for (let i = 0; i < count; i++) {
        stars.push({
          x: rnd() * starCanvas.width,
          y: rnd() * starCanvas.height * 0.9,
          r: (Math.pow(rnd(), 2.8) * 1.6 + 0.3) * dpr,
          a: 0.16 + rnd() * 0.72,
          p: rnd() * Math.PI * 2,
          sp: 0.0006 + rnd() * 0.0014,
          lime: rnd() > 0.9
        });
      }
      paint(0);
    }
    function paint(now) {
      ctx.clearRect(0, 0, starCanvas.width, starCanvas.height);
      stars.forEach((st) => {
        const tw = reduce ? 1 : 0.65 + 0.35 * Math.sin(now * st.sp + st.p);
        ctx.fillStyle = `rgba(244,244,248,${st.a * tw * (st.lime ? 0.95 : 0.72)})`;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    function loop(now) {
      if (!vis || reduce) return;
      paint(now);
      raf = requestAnimationFrame(loop);
    }
    build();
    window.addEventListener('resize', build, { passive: true });
    new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
      if (vis && !reduce && !raf) raf = requestAnimationFrame(loop);
      else if (!vis && raf) { cancelAnimationFrame(raf); raf = 0; }
    }).observe(starCanvas);
  }

  /* ------------------------------------------------------------------------
     3. Custom Studio Cursor Follower (on-demand rAF, zero scroll reflow)
     ------------------------------------------------------------------------ */
  const cursor = $('#studioCursor');
  const cursorLabel = $('#studioCursorLabel');
  if (cursor && fine && !reduce) {
    let cx = window.innerWidth / 2, cy = window.innerHeight / 2;
    let px = cx, py = cy;
    let active = false, cRaf = 0;
    const stepCursor = () => {
      cx += (px - cx) * 0.22;
      cy += (py - cy) * 0.22;
      cursor.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      if (Math.abs(px - cx) > 0.25 || Math.abs(py - cy) > 0.25) {
        cRaf = requestAnimationFrame(stepCursor);
      } else {
        cRaf = 0;
      }
    };
    const wakeCursor = () => { if (!cRaf) cRaf = requestAnimationFrame(stepCursor); };
    window.addEventListener('pointermove', (e) => {
      px = e.clientX; py = e.clientY;
      if (!active) { active = true; cursor.classList.add('is-visible'); }
      const target = e.target.closest('.drawer, dialog, .mobile-menu') ? null : e.target.closest('[data-cursor]');
      if (target) {
        cursor.classList.add('is-label');
        cursorLabel.textContent = target.dataset.cursor;
      } else {
        cursor.classList.remove('is-label');
      }
      wakeCursor();
    }, { passive: true });
    // Clear label immediately on scroll with zero forced layout / elementFromPoint reflow
    window.addEventListener('scroll', () => {
      if (cursor.classList.contains('is-label')) cursor.classList.remove('is-label');
    }, { passive: true });
    window.addEventListener('pointerleave', () => {
      cursor.classList.remove('is-visible', 'is-label');
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll-Luminance Manifesto Word Reveal (rAF-batched, diffed writes)
     ------------------------------------------------------------------------ */
  const manifesto = $('#manifestoText');
  if (manifesto) {
    const words = $$('.mw', manifesto);
    let mRaf = 0, lastLit = -1;
    const paintManifesto = () => {
      mRaf = 0;
      const r = manifesto.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -100 || r.top > vh + 100) return;
      const progress = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0, 1);
      const litCount = Math.round(progress * words.length);
      if (litCount === lastLit) return;
      lastLit = litCount;
      words.forEach((w, i) => w.classList.toggle('is-lit', i < litCount));
    };
    const queueManifesto = () => { if (!mRaf) mRaf = requestAnimationFrame(paintManifesto); };
    paintManifesto();
    window.addEventListener('scroll', queueManifesto, { passive: true });
    window.addEventListener('resize', queueManifesto, { passive: true });
  }

  /* ------------------------------------------------------------------------
     5. Nav Scroll State & Reveals (zero layout reads per scroll tick)
     ------------------------------------------------------------------------ */
  const nav = $('.nav');
  const navLinks = $$('.nav-links a[href^="#"]');
  const secs = navLinks.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  let lastScrolled = false;
  window.addEventListener('scroll', () => {
    const sc = window.scrollY > 48;
    if (sc !== lastScrolled) {
      lastScrolled = sc;
      nav?.classList.toggle('is-scrolled', sc);
    }
    if (window.scrollY < 260) {
      navLinks.forEach((a) => a.classList.remove('is-active'));
    }
  }, { passive: true });

  if ('IntersectionObserver' in window) {
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const id = `#${e.target.id}`;
        navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === id));
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    secs.forEach((s) => navObs.observe(s));

    const revObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        revObs.unobserve(e.target);
      });
    }, { threshold: 0.12 });
    $$('.reveal').forEach((el) => revObs.observe(el));

    // Clear active nav highlight when entering footer-adjacent sections not in nav
    const unnavObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        navLinks.forEach((a) => a.classList.remove('is-active'));
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    ['#faq', '#contact'].forEach((sel) => {
      const el = $(sel);
      if (el) unnavObs.observe(el);
    });
  } else {
    $$('.reveal').forEach((el) => el.classList.add('is-in'));
  }

  /* Fine-pointer specular light sheen across dark glass plates */
  if (fine && !reduce) {
    $$('[data-sheen]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(0)}px`);
        el.style.setProperty('--my', `${(e.clientY - r.top).toFixed(0)}px`);
      }, { passive: true });
    });
  }

  /* ------------------------------------------------------------------------
     6. Live Studio Clocks (IST nav + world strip)
     ------------------------------------------------------------------------ */
  const clocks = $$('[data-clock]');
  function tickClocks() {
    const now = new Date();
    clocks.forEach((el) => {
      try {
        el.textContent = new Intl.DateTimeFormat('en-GB', {
          timeZone: el.dataset.clock, hour: '2-digit', minute: '2-digit', hour12: false
        }).format(now);
      } catch {}
    });
  }
  tickClocks();
  setInterval(tickClocks, 20000);

  /* ------------------------------------------------------------------------
     7. Capabilities Accordion + Kinetic Stage
     ------------------------------------------------------------------------ */
  const capItems = $$('.cap-item');
  const capPreviews = $$('.cap-preview');
  const capLabel = $('#capStageLabel');
  const capNames = ['Landing pages', 'Company sites', 'UX audits'];
  function showCap(i) {
    capPreviews.forEach((p, n) => p.classList.toggle('is-on', n === i));
    if (capLabel) capLabel.textContent = capNames[i] || '';
  }
  capItems.forEach((item, i) => {
    const btn = $('.cap-toggle', item);
    btn?.addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');
      capItems.forEach((o, n) => {
        const active = !wasOpen && n === i;
        o.classList.toggle('is-open', active);
        $('.cap-toggle', o)?.setAttribute('aria-expanded', String(active));
      });
      showCap(i);
    });
    if (fine) btn?.addEventListener('pointerenter', () => showCap(i));
  });

  /* ------------------------------------------------------------------------
     8. Static Region-Locked Pricing (India -> INR, Europe -> EUR, Else -> USD)
        Verified purely inside the browser via time zone + locale fallback.
     ------------------------------------------------------------------------ */
  const EURO_EXTRA_TZ = new Set([
    'Atlantic/Azores', 'Atlantic/Canary', 'Atlantic/Faroe',
    'Atlantic/Madeira', 'Atlantic/Reykjavik'
  ]);
  const EURO_REGIONS = new Set([
    'AD', 'AL', 'AT', 'BA', 'BE', 'BG', 'BY', 'CH', 'CY', 'CZ', 'DE', 'DK',
    'EE', 'ES', 'FI', 'FR', 'GB', 'GI', 'GR', 'HR', 'HU', 'IE', 'IS', 'IT',
    'LI', 'LT', 'LU', 'LV', 'MC', 'MD', 'ME', 'MK', 'MT', 'NL', 'NO', 'PL',
    'PT', 'RO', 'RS', 'SE', 'SI', 'SK', 'SM', 'UA', 'VA', 'XK'
  ]);

  function resolveRegionPricing(timeZone, locales) {
    const tz = String(timeZone || '').trim();
    if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta') {
      return { code: 'INR', key: 'priceInr', label: 'India · INR (₹)' };
    }
    if (tz.startsWith('Europe/') || EURO_EXTRA_TZ.has(tz)) {
      return { code: 'EUR', key: 'priceEur', label: 'Europe · EUR (€)' };
    }
    // Fall back to locale region only if time zone is absent or generic UTC/GMT
    if (!tz || tz === 'UTC' || tz === 'Etc/UTC' || tz === 'GMT') {
      const list = Array.isArray(locales) ? locales : [locales];
      for (const raw of list) {
        const match = String(raw || '').toUpperCase().match(/[-_]([A-Z]{2})(?:[-_]|$)/);
        const region = match ? match[1] : '';
        if (region === 'IN') return { code: 'INR', key: 'priceInr', label: 'India · INR (₹)' };
        if (EURO_REGIONS.has(region)) return { code: 'EUR', key: 'priceEur', label: 'Europe · EUR (€)' };
      }
    }
    return { code: 'USD', key: 'priceUsd', label: 'International · USD ($)' };
  }

  let detectedTz = '';
  try {
    detectedTz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {}
  const detectedRegion = resolveRegionPricing(
    detectedTz,
    navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]
  );
  const activeCurrency = detectedRegion.code;
  const regionLabelEl = $('#regionLabel');
  if (regionLabelEl) regionLabelEl.textContent = detectedRegion.label;
  $$('[data-price-usd]').forEach((el) => {
    el.textContent = el.dataset[detectedRegion.key] || el.dataset.priceUsd;
  });

  /* ------------------------------------------------------------------------
     9. Before / After Optical Clarity Splitter
     ------------------------------------------------------------------------ */
  const stage = $('#compare-stage');
  const handle = $('#compare-handle');
  const quickBtns = $$('[data-split-preset]');
  let splitPct = 50;
  function applySplit(pct, animate = false) {
    splitPct = clamp(pct, 4, 96);
    if (!stage || !handle) return;
    const after = $('.compare-after', stage);
    if (after) after.style.transition = animate ? 'clip-path 360ms cubic-bezier(.16,1,.3,1)' : 'none';
    handle.style.transition = animate ? 'left 360ms cubic-bezier(.16,1,.3,1)' : 'none';
    stage.style.setProperty('--split', `${splitPct}%`);
    handle.setAttribute('aria-valuenow', String(Math.round(splitPct)));
    quickBtns.forEach((b) => b.classList.toggle('is-active', Math.abs(Number(b.dataset.splitPreset) - splitPct) <= 4));
  }
  if (stage && handle) {
    applySplit(50, false);
    let drag = false;
    const pctAt = (x) => ((x - stage.getBoundingClientRect().left) / stage.getBoundingClientRect().width) * 100;
    const down = (e) => { drag = true; applySplit(pctAt(e.touches ? e.touches[0].clientX : e.clientX), false); };
    const move = (e) => { if (drag) applySplit(pctAt(e.touches ? e.touches[0].clientX : e.clientX), false); };
    const up = () => { drag = false; };
    handle.addEventListener('mousedown', down);
    handle.addEventListener('touchstart', down, { passive: true });
    stage.addEventListener('mousedown', (e) => { if (!e.target.closest('button')) down(e); });
    window.addEventListener('mousemove', move);
    window.addEventListener('touchmove', move, { passive: true });
    window.addEventListener('mouseup', up);
    window.addEventListener('touchend', up);
    handle.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); applySplit(splitPct - 6, false); }
      if (e.key === 'ArrowRight') { e.preventDefault(); applySplit(splitPct + 6, false); }
    });
    quickBtns.forEach((b) => b.addEventListener('click', () => applySplit(Number(b.dataset.splitPreset), true)));
  }

  /* ------------------------------------------------------------------------
     10. FAQ Accordion
     ------------------------------------------------------------------------ */
  $$('.faq-item').forEach((item) => {
    const btn = $('button', item);
    btn?.addEventListener('click', () => {
      const open = item.classList.contains('is-open');
      $$('.faq-item').forEach((o) => {
        o.classList.remove('is-open');
        $('button', o)?.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------------------------
     11. Live Work Showcase Filter & Case-Study Drawer
     ------------------------------------------------------------------------ */
  const CASE_STUDIES = {
    'brothers-kitchen': {
      meta: 'Hospitality · Ordering Web App · Live Production',
      title: "Brother's Kitchen",
      href: `${ROOT}work/brothers-kitchen.html`,
      liveUrl: 'https://brothers-kitchen-site-vert.vercel.app/',
      domain: 'brothers-kitchen-site-vert.vercel.app',
      image: `${ROOT}assets/work/brothers-kitchen.jpg`,
      role: 'Art Direction & Front-End Build',
      sector: 'Hospitality / Food Ordering',
      focus: 'Editorial menu & WhatsApp cart',
      summaryLine: 'Late-night multicuisine ordering experience for Chhatarpur, South Delhi.',
      challenge: 'Most local restaurant websites feel generic or push diners straight into high-commission aggregators. Brother’s Kitchen needed a distinct, appetizing home that turns browsing into direct orders.',
      approach: 'Paired deep charcoal warmth and high-contrast editorial typography with vibrant food photography, a dedicated Momo Lab, and a live bag flow handing straight off to WhatsApp.',
      outcome: 'A fast, unmistakable dining showcase open till 1 AM with clear pricing, instant call/WhatsApp actions, and zero ordering friction.',
      highlights: [
        '6-style Momo Lab, tandoor, thalis & combos catalog',
        'Live persistent bag with ₹0→checkout WhatsApp handoff',
        'High-contrast late-night editorial art direction'
      ],
      steps: [
        { n: '01', title: 'Appetite-first hero', desc: 'Moody studio food plating beside bold LIVE, LOVE, EAT display type and live 1 AM status.', tag: 'Impact' },
        { n: '02', title: 'Direct navigation', desc: 'One-click access to Full Menu, Momo Lab, Thalis & Combos, Location, and live Bag total.', tag: 'Clarity' },
        { n: '03', title: 'Commission-free ordering', desc: 'Sticky WhatsApp Direct ordering CTA removes aggregator friction on mobile and desktop.', tag: 'Conversion' },
        { n: '04', title: 'Fast responsive build', desc: 'Lightweight static front-end deployed on Vercel for instant menu loading.', tag: 'Performance' }
      ]
    },
    rodiwala: {
      meta: 'Construction · B2B Commerce · Live Production',
      title: 'RodiWala',
      href: `${ROOT}work/rodiwala.html`,
      liveUrl: 'https://rodiwala.vercel.app/',
      domain: 'rodiwala.vercel.app',
      image: `${ROOT}assets/work/rodiwala.jpg`,
      role: 'Brand Positioning & Lead-Gen Web Build',
      sector: 'Construction Materials / B2B',
      focus: 'Zero-friction direct quote flow',
      summaryLine: 'India-wide construction material supplier with direct WhatsApp quote routing.',
      challenge: 'B2B material buyers don’t want bloated e-commerce carts or ambiguous pricing — they want fast availability, delivered rates, and a human answer for their site location.',
      approach: 'Built an industrial forest-green & cream visual identity anchored by direct Hinglish copy (“Construction material chahiye? Rodiwala se mangwao.”) and clear Get Quote / Call Now actions.',
      outcome: 'A credible, high-trust supplier website structured around one direct conversation instead of checkout guesswork.',
      highlights: [
        'Hinglish-friendly hero copy built for real Indian buyers',
        '5 core materials with direct WhatsApp & phone quoting',
        'High-contrast forest green & lime industrial palette'
      ],
      steps: [
        { n: '01', title: 'Immediate buyer clarity', desc: 'Plain-language headline speaks directly to contractors and builders in seconds.', tag: 'Voice' },
        { n: '02', title: 'Trust stats strip', desc: 'India-wide enquiries, 5 core materials, 1 direct conversation, 0 checkout guesswork.', tag: 'Proof' },
        { n: '03', title: 'Dual primary actions', desc: 'Get Quote (WhatsApp) and Call Now sit front-and-center above the fold.', tag: 'Conversion' },
        { n: '04', title: 'Industrial art direction', desc: 'Deep forest gradient over authentic concrete mixer imagery establishes reliability.', tag: 'Brand' }
      ]
    },
    'aural-core': {
      meta: 'Hardware · Product Launch · Live Production',
      title: 'Aural Core',
      href: `${ROOT}work/aural-core.html`,
      liveUrl: 'https://aural-core.vercel.app/',
      domain: 'aural-core.vercel.app',
      image: `${ROOT}assets/work/aural-core.jpg`,
      role: 'Creative Direction & Motion Showcase',
      sector: 'Consumer Audio Hardware',
      focus: 'Minimalist scroll-led launch page',
      summaryLine: 'Studio-lit wireless audio launch experience crafted around pure visual restraint.',
      challenge: 'Hardware launches often bury the product beneath loud badges and spec walls. Aural Core explores the opposite: let light, proportion, and typography carry the entire story.',
      approach: 'Framed floating earbuds against a soft monochrome studio sweep with monumental mixed sans/italic-serif wordmark typography and uncluttered scroll cues.',
      outcome: 'A calm, flagship-grade product showcase that elevates perceived hardware craft from the very first frame.',
      highlights: [
        'Monumental grotesque + italic serif pairing',
        'Soft monochrome studio lighting & depth shadow',
        'Clean scroll-driven narrative into engineering & pre-order'
      ],
      steps: [
        { n: '01', title: 'Hero restraint', desc: 'Zero clutter above the fold — just product silhouette, mark, and scroll invitation.', tag: 'Minimalism' },
        { n: '02', title: 'Editorial contrast', desc: 'Bold sans paired with refined italic serif gives the hardware immediate character.', tag: 'Typography' },
        { n: '03', title: 'Progressive narrative', desc: 'Features, Engineering, and Pre-order reveal smoothly as visitors scroll.', tag: 'Pacing' },
        { n: '04', title: 'Studio atmosphere', desc: 'Carefully balanced gray tonal gradients spotlight the product form.', tag: 'Craft' }
      ]
    },
    'positivus-kadence': {
      meta: 'Marketing · Agency Website · Live Production',
      title: 'Positivus',
      href: `${ROOT}work/positivus-kadence.html`,
      liveUrl: 'https://positivus-kadence.netlify.app/',
      domain: 'positivus-kadence.netlify.app',
      image: `${ROOT}assets/work/positivus-kadence.jpg`,
      role: 'UI Implementation & Conversion Architecture',
      sector: 'Digital Marketing Agency',
      focus: 'Service clarity & consultation flow',
      summaryLine: 'Crisp high-contrast agency site turning SEO, PPC, and content enquiries into booked calls.',
      challenge: 'Agency websites frequently blend together with dark gradients and vague slogans. Positivus needed sharp clarity, approachable energy, and a clear path to request a quote.',
      approach: 'Used bright white canvas contrast, deep ink typography, signature lime accents, bespoke geometric vector illustration, and immediate social proof partner logos.',
      outcome: 'A confident, scannable marketing presence where services, credibility, and consultation booking are effortless to spot.',
      highlights: [
        'Crisp geometric megaphone & social-proof hero layout',
        'Dedicated consultation & quote request paths',
        'Clean partner logo band reinforcing immediate trust'
      ],
      steps: [
        { n: '01', title: 'Instant value prop', desc: 'Clear headline and concise service list explain the agency within five seconds.', tag: 'Clarity' },
        { n: '02', title: 'Signature illustration', desc: 'Custom geometric megaphone illustration anchors the brand identity cleanly.', tag: 'Visual' },
        { n: '03', title: 'Consultation-first CTA', desc: 'Primary Book a consultation button and top-right Request a quote stay prominent.', tag: 'Leads' },
        { n: '04', title: 'Partner strip', desc: 'Monochrome client/partner mark row grounds the opening viewport with authority.', tag: 'Trust' }
      ]
    },
    'easy-loans': {
      meta: 'Fintech · Loan Advisory · Live Production',
      title: 'Easy Loans',
      href: `${ROOT}work/easy-loans.html`,
      liveUrl: 'https://your-loan-angel.lovable.app/',
      domain: 'your-loan-angel.lovable.app',
      image: `${ROOT}assets/work/easy-loans.jpg`,
      role: 'UX Strategy, UI & Web Build',
      sector: 'Fintech / Loan Consultancy',
      focus: 'Document-first trust & EMI calculators',
      summaryLine: 'Delhi NCR loan consultancy platform with EMI & FOIR calculators and direct WhatsApp screening.',
      challenge: 'Most loan websites feel like aggressive lead-reselling funnels with vague claims. Borrowers with GPA property papers or past bank rejections needed transparent guidance and immediate human trust.',
      approach: 'Paired deep forest charcoal and warm editorial photography with crisp electric-lime actions, 460+ Google review proof, a 5-step document roadmap, and privacy-first browser-only EMI & FOIR calculators.',
      outcome: 'A grounded advisory presence covering 8 loan products across 13 Delhi NCR micro-markets — guiding visitors straight into informed WhatsApp, phone, or Rohini office consultations.',
      highlights: [
        '8 structured loan pathways including GPA Property & Low CIBIL',
        'Browser-only EMI & FOIR eligibility calculators with WhatsApp handoff',
        '13 Delhi NCR colony micro-markets paired with Rohini office trust cues'
      ],
      steps: [
        { n: '01', title: 'Candid hero positioning', desc: '“The loan file your bank kept saying no to.” speaks directly to declined and GPA property borrowers.', tag: 'Clarity' },
        { n: '02', title: 'Above-the-fold proof strip', desc: '17+ years, 20+ banking partners, 5.0★ from 460+ Google reviews, and 6-day office availability build instant trust.', tag: 'Proof' },
        { n: '03', title: 'Zero-storage calculators', desc: 'Interactive EMI and FOIR eligibility sliders run purely in-browser and pre-fill a WhatsApp enquiry summary.', tag: 'Utility' },
        { n: '04', title: 'Process & checklist clarity', desc: '5-step underwriting flow paired with a 6-document checklist removes anxiety before first contact.', tag: 'Conversion' }
      ]
    }
  };

  // Showcase filter chips
  const filterChips = $$('.showcase-chip');
  const showcaseCards = $$('#showcaseGrid .showcase-plate, #showcaseGrid .showcase-card');
  const showcaseCount = $('#showcaseCount');
  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const f = chip.dataset.filter || 'all';
      filterChips.forEach((c) => c.classList.toggle('is-active', c === chip));
      let shown = 0;
      showcaseCards.forEach((card) => {
        const cats = (card.dataset.category || '').split(/\s+/);
        const match = f === 'all' || cats.includes(f);
        card.classList.toggle('is-hidden', !match);
        if (match) shown += 1;
      });
      if (showcaseCount) {
        showcaseCount.textContent = `Showing ${shown} live ${shown === 1 ? 'production' : 'productions'}`;
      }
    });
  });

  const backdrop = $('#drawer-backdrop');
  const drawer = $('#case-drawer');
  const dBody = $('#case-drawer-body');
  const dMeta = $('#case-drawer-meta');
  const dFullLink = $('#case-drawer-full');
  const dLiveLink = $('#case-drawer-live');
  let lastEl = null;

  function closeDrawer() {
    backdrop?.classList.remove('is-open');
    drawer?.classList.remove('is-open');
    drawer?.setAttribute('aria-hidden', 'true');
    if (drawer) drawer.inert = true;
    document.body.classList.remove('is-locked');
    lastEl?.focus();
  }
  function openDrawer(key, el) {
    const s = CASE_STUDIES[key];
    if (!s || !drawer || !dBody) return;
    lastEl = el || document.activeElement;
    track('case_open', { case_id: key });
    if (dMeta) dMeta.textContent = s.meta;
    if (dFullLink) dFullLink.href = s.href;
    if (dLiveLink) dLiveLink.href = s.liveUrl;
    const render = (tab) => {
      dBody.innerHTML = `
        <h3 class="drawer-title" id="case-drawer-title">${s.title}</h3>
        <div class="drawer-tabs" role="tablist">
          <button class="drawer-tab" type="button" role="tab" data-tab="overview" aria-selected="${tab === 'overview'}">Overview &amp; Live View</button>
          <button class="drawer-tab" type="button" role="tab" data-tab="flow" aria-selected="${tab === 'flow'}">Design Breakdown</button>
        </div>
        ${tab === 'flow'
          ? `<div class="artifact-frame"><div class="artifact-caption">Key structural &amp; UX decisions powering ${s.title}.</div><div class="flow-diagram">${s.steps.map((st) => `<div class="flow-stage"><span class="flow-stage-num">${st.n}</span><div><strong>${st.title}</strong><span>${st.desc}</span></div><span class="flow-tag">${st.tag}</span></div>`).join('')}</div></div>`
          : `<div class="drawer-shot-frame"><img src="${s.image}" alt="${s.title} live website screenshot" width="1440" height="900"></div><dl class="case-facts"><div class="case-fact"><dt>Role</dt><dd>${s.role}</dd></div><div class="case-fact"><dt>Sector</dt><dd>${s.sector}</dd></div><div class="case-fact"><dt>Live URL</dt><dd><a class="plate-link" href="${s.liveUrl}" target="_blank" rel="noopener noreferrer">${s.domain} ↗</a></dd></div></dl><div class="case-narrative"><div><h4>The brief</h4><p>${s.challenge}</p></div><div><h4>The craft</h4><p>${s.approach}</p></div><div><h4>Key highlights</h4><ul class="drawer-highlight-list">${s.highlights.map((h) => `<li>${h}</li>`).join('')}</ul></div></div>`}
        <p class="honesty-note" style="margin-top:4px;">Captured directly from the live production URL. Click “Visit live site” below to explore it interactively.</p>`;
      $$('[data-tab]', dBody).forEach((b) => b.addEventListener('click', () => render(b.dataset.tab)));
    };
    render('overview');
    cursor?.classList.remove('is-label');
    drawer.inert = false;
    backdrop?.classList.add('is-open');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    $('.drawer-close', drawer)?.focus();
  }
  if (drawer) drawer.inert = true;
  window.UXR_CASE_STUDIES = CASE_STUDIES;
  window.UXR_OPEN_CASE = openDrawer;
  $$('[data-case-trigger]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openDrawer(btn.dataset.caseTrigger, btn);
    });
  });
  $$('[data-case-open]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (e.target.closest('a[href], button')) return;
      openDrawer(el.dataset.caseOpen, el);
    });
    el.addEventListener('keydown', (e) => {
      if (e.target.closest('a[href], button')) return;
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDrawer(el.dataset.caseOpen, el); }
    });
  });
  $$('[data-drawer-close]').forEach((b) => b.addEventListener('click', closeDrawer));
  backdrop?.addEventListener('click', closeDrawer);

  /* ------------------------------------------------------------------------
     12. Mobile Menu, Contact Dialog & Qualified Enquiry Forms
     ------------------------------------------------------------------------ */
  const mm = $('#mobileMenu');
  const menuBtn = $('#menuBtn');
  function openMenu() {
    if (!mm) return;
    mm.inert = false;
    mm.classList.add('is-open');
    mm.setAttribute('aria-hidden', 'false');
    menuBtn?.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    $('#menuClose')?.focus();
  }
  function closeMenu(returnFocus = false) {
    if (!mm) return;
    mm.classList.remove('is-open');
    mm.setAttribute('aria-hidden', 'true');
    mm.inert = true;
    menuBtn?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    if (returnFocus) menuBtn?.focus();
  }
  if (mm) mm.inert = true;
  menuBtn?.addEventListener('click', openMenu);
  $('#menuClose')?.addEventListener('click', () => closeMenu(true));
  $$('#mobileMenu .mm-links a, #mobileMenu [data-open-contact]').forEach((el) => el.addEventListener('click', () => closeMenu(false)));

  const dialog = $('#contactDialog');
  const planSelect = $('#cf-plan');
  $$('[data-open-contact]').forEach((el) => el.addEventListener('click', (e) => {
    if (!dialog) return;
    e.preventDefault();
    closeMenu(false);
    closeDrawer();
    const p = el.getAttribute('data-plan') || '';
    if (p && planSelect) {
      const opt = Array.from(planSelect.options).find((o) => o.value.toLowerCase().includes(p.toLowerCase()));
      if (opt) planSelect.value = opt.value;
    }
    track('cta_click', { label: el.textContent.trim().slice(0, 40), scope: p || 'general' });
    dialog.showModal ? dialog.showModal() : dialog.setAttribute('open', '');
    document.body.classList.add('is-locked');
  }));
  $('#contactClose')?.addEventListener('click', () => { dialog?.close?.(); document.body.classList.remove('is-locked'); });
  dialog?.addEventListener('click', (e) => { if (e.target === dialog) { dialog.close(); document.body.classList.remove('is-locked'); } });
  dialog?.addEventListener('close', () => document.body.classList.remove('is-locked'));

  // Populate budget options matched to detected region currency
  const BUDGET_OPTIONS = {
    INR: ['₹10,000–25,000', '₹25,000–60,000', '₹60,000–1,50,000', '₹1,50,000+', 'Still exploring'],
    EUR: ['€250–500', '€900–2,000', '€2,000–5,000', '€5,000+', 'Still exploring'],
    USD: ['$250–500', '$1,000–2,500', '$2,500–6,000', '$6,000+', 'Still exploring']
  };
  $$('[data-budget-select]').forEach((sel) => {
    const opts = BUDGET_OPTIONS[activeCurrency] || BUDGET_OPTIONS.USD;
    sel.innerHTML = `<option value="">Select indicative range</option>${opts.map((v) => `<option value="${v}">${v}</option>`).join('')}`;
  });

  function buildBriefFrom(formEl) {
    const fd = new FormData(formEl);
    const plan = String(fd.get('plan') || 'General enquiry');
    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const company = String(fd.get('company') || '').trim();
    const budget = String(fd.get('budget') || '').trim();
    const timeline = String(fd.get('timeline') || '').trim();
    const message = String(fd.get('message') || '').trim();
    return {
      payload: { name, email, company, plan, budget, timeline, currency: activeCurrency, message, page: window.location.href },
      subject: `Project enquiry — ${plan}`,
      body: [
        'Hi UX Reflections,',
        '',
        `Service / scope: ${plan}`,
        `Region currency: ${activeCurrency}`,
        name ? `Name: ${name}` : null,
        email ? `Reply email: ${email}` : null,
        company ? `Company / URL: ${company}` : null,
        budget ? `Budget range: ${budget}` : null,
        timeline ? `Target timeline: ${timeline}` : null,
        '',
        message || 'Happy to discuss goals on a short discovery call.'
      ].filter((x) => x !== null).join('\n')
    };
  }

  function validateField(input) {
    const wrap = input.closest('.field');
    if (!wrap) return true;
    const val = String(input.value || '').trim();
    let ok = true;
    if (input.required && !val) ok = false;
    if (ok && input.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) ok = false;
    wrap.classList.toggle('is-invalid', !ok);
    input.setAttribute('aria-invalid', String(!ok));
    return ok;
  }

  $$('form[data-enquiry-form], #contactForm').forEach((formEl) => {
    const statusEl = $('[data-form-status]', formEl);
    const copyBtn = $('[data-copy-brief]', formEl) || $('#copyBriefBtn');
    const submitBtn = $('button[type="submit"]', formEl);
    const originalBtnLabel = submitBtn ? submitBtn.textContent : '';

    const showStatus = (text) => {
      if (!statusEl) return;
      statusEl.textContent = text;
      statusEl.classList.add('is-visible');
    };

    $$('input[required], input[type="email"], textarea[required]', formEl).forEach((inp) => {
      inp.addEventListener('blur', () => validateField(inp));
      inp.addEventListener('input', () => { if (inp.closest('.field')?.classList.contains('is-invalid')) validateField(inp); });
    });

    copyBtn?.addEventListener('click', async () => {
      const { subject, body } = buildBriefFrom(formEl);
      try {
        await navigator.clipboard.writeText(`To: ${STUDIO_EMAIL}\nSubject: ${subject}\n\n${body}`);
        showToast('Brief copied');
        showStatus('Enquiry brief copied. Paste it into your email client and send to ' + STUDIO_EMAIL + '.');
        track('brief_copied', { scope: subject });
      } catch {
        showToast(STUDIO_EMAIL);
      }
    });

    formEl.addEventListener('submit', async (e) => {
      e.preventDefault();
      // Honeypot check
      const hp = $('input[name="website"]', formEl);
      if (hp && hp.value.trim()) {
        showStatus('Thank you — your note has been received.');
        return;
      }

      const requiredInputs = $$('input[required], input[type="email"], textarea[required]', formEl);
      const valid = requiredInputs.every((inp) => validateField(inp));
      if (!valid) {
        const firstInvalid = requiredInputs.find((inp) => inp.getAttribute('aria-invalid') === 'true');
        firstInvalid?.focus();
        showStatus('Please check the highlighted fields before sending your brief.');
        return;
      }

      const { payload, subject, body } = buildBriefFrom(formEl);
      const endpoint = String(CFG.formEndpoint || formEl.dataset.endpoint || '').trim();

      if (endpoint) {
        try {
          if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Sending…'; }
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ ...payload, _subject: subject, website: '' })
          });
          if (!res.ok) throw new Error('Request failed');
          formEl.reset();
          showStatus('Brief sent. Thank you — UX Reflections will reply directly within 1–2 working days.');
          showToast('Enquiry sent');
          track('enquiry_submit', { method: 'api', scope: payload.plan });
        } catch {
          showStatus(`Online submission could not reach the server. Use "Open email draft" or copy the brief to send directly to ${STUDIO_EMAIL}.`);
          window.location.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
          track('enquiry_fallback_mailto', { scope: payload.plan });
        } finally {
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = originalBtnLabel; }
        }
      } else {
        window.location.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        showStatus(`Opening your email client with a pre-filled brief for ${STUDIO_EMAIL}. Prefer not to use mailto? Click "Copy brief" to paste anywhere.`);
        showToast('Opening email draft');
        track('enquiry_submit', { method: 'mailto', scope: payload.plan });
      }
    });
  });

  $$('[data-copy-email]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(STUDIO_EMAIL); showToast('Email copied'); track('email_copied'); } catch { showToast(STUDIO_EMAIL); }
  }));

  /* ------------------------------------------------------------------------
     13. Interactive UX Audit Checklist (on /insights/ux-audit-checklist.html)
     ------------------------------------------------------------------------ */
  const checklistRoot = $('[data-ux-checklist]');
  if (checklistRoot) {
    const STORAGE_KEY = 'uxr_audit_checklist_v1';
    const boxes = $$('input[type="checkbox"]', checklistRoot);
    const countEl = $('[data-checklist-count]', checklistRoot);
    const resetBtn = $('[data-checklist-reset]', checklistRoot);
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {}; } catch {}

    const syncChecklist = () => {
      let done = 0;
      const state = {};
      boxes.forEach((box) => {
        const checked = Boolean(box.checked);
        state[box.id] = checked;
        if (checked) done += 1;
        box.closest('.checklist-item')?.classList.toggle('is-checked', checked);
      });
      if (countEl) countEl.textContent = `${done} of ${boxes.length} checked`;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
    };

    boxes.forEach((box) => {
      if (saved[box.id]) box.checked = true;
      box.addEventListener('change', syncChecklist);
    });
    resetBtn?.addEventListener('click', () => {
      boxes.forEach((box) => { box.checked = false; });
      syncChecklist();
    });
    syncChecklist();
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (mm?.classList.contains('is-open')) closeMenu(true);
      if (drawer?.classList.contains('is-open')) closeDrawer();
    }
  });
})();
