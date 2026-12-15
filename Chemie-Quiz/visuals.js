// Interaktive Animationen & visuelle Erklärungen für alle 3 Kapitel des Chemie-Fragenkatalogs
(function () {
  let activeLoops = [];
  function stopAll() {
    activeLoops.forEach(id => cancelAnimationFrame(id));
    activeLoops = [];
  }
  function loop(fn) {
    let alive = true;
    const idObj = { id: 0 };
    function tick(ts) {
      if (!alive) return;
      if (fn(ts) === false) { alive = false; return; }
      idObj.id = requestAnimationFrame(tick);
      activeLoops.push(idObj.id);
    }
    idObj.id = requestAnimationFrame(tick);
    activeLoops.push(idObj.id);
    return () => { alive = false; cancelAnimationFrame(idObj.id); };
  }

  function setupCanvas(cv, w = 680, h = 300) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = w * dpr;
    cv.height = h * dpr;
    cv.style.width = '100%';
    cv.style.maxWidth = w + 'px';
    cv.style.aspectRatio = `${w} / ${h}`;
    const ctx = cv.getContext('2d');
    ctx.scale(dpr, dpr);
    return { ctx, w, h };
  }

  // Mapping von Fragen-IDs (fragen.json) -> Animations-ID
  const ANIM_FOR_Q = {
    k1: 'k-greenhouse', k3: 'k-greenhouse',
    k2: 'k-austria', k7: 'k-austria',
    k4: 'k-keeling',
    k5: 'k-ozone',
    k6: 'k-gulf',
    t1: 't-micelle',
    t2: 't-wash',
    t3: 't-types', t4: 't-types',
    t5: 't-soap', t6: 't-soap',
    t7: 't-detergent', t8: 't-detergent',
    h1: 'h-sr', h2: 'h-sr', h3: 'h-sr',
    h4: 'h-structs', h5: 'h-structs', h6: 'h-structs', h7: 'h-structs', h8: 'h-structs', h9: 'h-structs',
    h10: 'h-poly', h11: 'h-poly', h12: 'h-poly'
  };

  // =========================================================================
  // 1. KLIMA: TREIBHAUSEFFEKT (k1, k3)
  // =========================================================================
  function initGreenhouse(box) {
    box.innerHTML = `
      <div class="anim-ctrl">
        <button class="pill" data-mode="0">Ohne Gase (−18 °C)</button>
        <button class="pill on" data-mode="1">Natürlich (+15 °C)</button>
        <button class="pill" data-mode="2">Anthropogen (+16,5 °C ↑)</button>
      </div>
      <canvas class="anim-cv"></canvas>
      <div class="anim-cap" id="gh-cap"></div>`;
    const { ctx, w, h } = setupCanvas(box.querySelector('canvas'), 680, 290);
    const cap = box.querySelector('#gh-cap');
    let mode = 1;
    const caps = [
      '<b>Ohne Treibhausgase (−18 °C):</b> Kurzwelliges Sonnenlicht (gelb) erwärmt die Erde, aber fast alle langwellige Infrarotstrahlung (rot) entweicht direkt ins All.',
      '<b>Natürlicher Treibhauseffekt (+15 °C):</b> Wasserdampf (H₂O), CO₂ und Methan (CH₄) nehmen einen Teil der Infrarotstrahlung auf und strahlen sie in alle Richtungen zurück → lebensnotwendig!',
      '<b>Anthropogener Treibhauseffekt:</b> Durch Kohle, Öl, Gas, Viehzucht, Dünger & Abholzung sind viel mehr Treibhausgase in der Atmosphäre → noch mehr Infrarot wird zurückgestrahlt → Erde heizt sich auf!'
    ];
    cap.innerHTML = caps[mode];

    box.querySelectorAll('.pill').forEach(b => b.onclick = () => {
      mode = +b.dataset.mode;
      box.querySelectorAll('.pill').forEach(x => x.classList.toggle('on', x === b));
      cap.innerHTML = caps[mode];
      buildGases();
    });

    const gases = [];
    const formulas = ['CO₂', 'H₂O', 'CH₄', 'N₂O', 'CO₂', 'CH₄', 'H₂O', 'SF₆', 'FCKW', 'CO₂', 'CH₄', 'H₂O', 'CO₂', 'N₂O'];
    function buildGases() {
      gases.length = 0;
      const n = mode === 0 ? 0 : mode === 1 ? 6 : 14;
      for (let i = 0; i < n; i++) {
        gases.push({
          x: 60 + (i * 97) % (w - 120),
          y: 78 + ((i * 53) % 75),
          vx: (i % 2 ? 1 : -1) * (0.25 + (i % 3) * 0.12),
          label: formulas[i % formulas.length],
          glow: 0
        });
      }
    }
    buildGases();

    const rays = [];
    for (let i = 0; i < 12; i++) {
      rays.push({ x: 70 + i * 50, y: (i * 41) % 210, dir: 1, type: 'sun', speed: 1.5 + (i % 3) * 0.25 });
    }

    loop(ts => {
      // Sky gradient
      const grd = ctx.createLinearGradient(0, 0, 0, h);
      grd.addColorStop(0, '#070b18');
      grd.addColorStop(0.32, '#102447');
      grd.addColorStop(0.76, mode === 2 ? '#45241f' : '#1b4978');
      grd.addColorStop(1, '#1b4978');
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, w, h);

      // Atmosphere band
      ctx.fillStyle = mode === 0 ? 'rgba(130,190,255,0.06)' : mode === 1 ? 'rgba(130,190,255,0.16)' : 'rgba(255,140,80,0.22)';
      ctx.fillRect(0, 62, w, 102);
      ctx.strokeStyle = 'rgba(255,255,255,0.18)';
      ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(0, 62); ctx.lineTo(w, 62); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.font = '600 12px Archivo, sans-serif';
      ctx.fillText('Weltraum', 12, 22);
      ctx.fillText('Atmosphäre (Treibhausgase)', 12, 80);

      // Sun
      ctx.fillStyle = '#ffd43b';
      ctx.beginPath(); ctx.arc(w - 52, 34, 22, 0, Math.PI * 2); ctx.fill();

      // Earth surface
      const earthCol = mode === 0 ? '#5c8aa8' : mode === 1 ? '#2f9e44' : '#d9480f';
      ctx.fillStyle = earthCol;
      ctx.fillRect(0, h - 52, w, 52);
      ctx.fillStyle = '#fff';
      ctx.font = '800 15px Archivo, sans-serif';
      const tempTxt = mode === 0 ? 'Erdoberfläche: ca. −18 °C (Eiszeit)' : mode === 1 ? 'Erdoberfläche: ca. +15 °C (lebensfreundlich)' : 'Erdoberfläche: +16,5 °C & steigend (Klimawandel)';
      ctx.fillText(tempTxt, 16, h - 21);

      // Move & draw rays
      rays.forEach(r => {
        if (r.type === 'sun') {
          r.y += r.speed * 1.4;
          if (r.y >= h - 56) {
            r.type = 'ir';
            r.dir = -1;
            r.y = h - 58;
          }
        } else {
          r.y += r.dir * r.speed * 1.1;
          // Check collision with gas molecule when going UP
          if (r.dir === -1 && r.y > 65 && r.y < 160) {
            for (const g of gases) {
              if (Math.hypot(r.x - g.x, r.y - g.y) < 20) {
                g.glow = 1;
                // Re-radiate downward ~65% of time
                if (Math.random() < (mode === 2 ? 0.78 : 0.6)) {
                  r.dir = 1;
                  r.y = g.y + 18;
                }
                break;
              }
            }
          }
          if (r.y < -15) {
            r.type = 'sun'; r.dir = 1; r.y = -10; r.x = 50 + Math.random() * (w - 100);
          } else if (r.y > h - 54 && r.dir === 1) {
            r.dir = -1; r.y = h - 58; // absorbed & re-emitted again
          }
        }
        // Draw wave segment
        ctx.strokeStyle = r.type === 'sun' ? '#ffd43b' : (r.dir === 1 ? '#ff6b6b' : '#ff922b');
        ctx.lineWidth = r.type === 'sun' ? 2.2 : 2.8;
        ctx.beginPath();
        const len = 26, freq = r.type === 'sun' ? 0.55 : 0.24, amp = r.type === 'sun' ? 4 : 6;
        for (let dy = 0; dy <= len; dy += 2) {
          const py = r.y - r.dir * dy;
          const px = r.x + Math.sin((dy + ts * 0.04) * freq) * amp;
          if (dy === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        // Arrowhead
        ctx.fillStyle = ctx.strokeStyle;
        ctx.beginPath();
        ctx.moveTo(r.x, r.y + r.dir * 5);
        ctx.lineTo(r.x - 4.5, r.y - r.dir * 3);
        ctx.lineTo(r.x + 4.5, r.y - r.dir * 3);
        ctx.fill();
      });

      // Draw gas molecules
      gases.forEach(g => {
        g.x += g.vx;
        if (g.x < 35 || g.x > w - 35) g.vx *= -1;
        if (g.glow > 0) g.glow = Math.max(0, g.glow - 0.03);
        ctx.beginPath();
        ctx.arc(g.x, g.y, 17, 0, Math.PI * 2);
        ctx.fillStyle = g.glow > 0 ? `rgba(255,107,107,${0.4 + g.glow * 0.55})` : 'rgba(255,255,255,0.16)';
        ctx.fill();
        ctx.strokeStyle = g.glow > 0 ? '#ff8787' : 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = '#fff';
        ctx.font = '700 11px Archivo, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(g.label, g.x, g.y + 4);
        ctx.textAlign = 'left';
      });

      // Legend
      ctx.font = '600 11px Archivo, sans-serif';
      ctx.fillStyle = '#ffd43b'; ctx.fillText('● Kurzwellig (Sonne)', w - 285, 22);
      ctx.fillStyle = '#ff6b6b'; ctx.fillText('● Langwellig (Infrarot)', w - 150, 22);
    });
  }

  // =========================================================================
  // 2. KLIMA: KEELING-KURVE (k4)
  // =========================================================================
  function initKeeling(box) {
    box.innerHTML = `
      <div class="anim-ctrl">
        <label class="slider-lbl">Jahr: <b id="kl-yr">2026</b> (<span id="kl-ppm">432</span> ppm)</label>
        <input type="range" id="kl-sl" min="1850" max="2026" value="2026">
        <button class="pill" id="kl-play">▶ Zeitraffer abspielen</button>
      </div>
      <canvas class="anim-cv"></canvas>
      <div class="anim-cap">
        <b>Merke die 4 Eckwerte:</b> Vorindustriell <b>280 ppm</b> → 1900: <b>295 ppm</b> → 1958 (Mauna Loa Start): <b>313 ppm</b> → Frühling 2026: <b>432 ppm</b> (153 %). Die <b>Zacken</b> entstehen durch die Pflanzen der Nordhalbkugel (Sommer = CO₂ runter, Winter = rauf).
      </div>`;
    const { ctx, w, h } = setupCanvas(box.querySelector('canvas'), 680, 270);
    const sl = box.querySelector('#kl-sl');
    const yrEl = box.querySelector('#kl-yr');
    const ppmEl = box.querySelector('#kl-ppm');
    const playBtn = box.querySelector('#kl-play');
    let curYear = 2026, playing = false;

    function co2At(yr) {
      if (yr <= 1900) return 280 + (yr - 1850) / 50 * 15;
      if (yr <= 1958) return 295 + (yr - 1900) / 58 * 18;
      // Exponential-ish 313 -> 432 from 1958 to 2026
      const t = (yr - 1958) / (2026 - 1958);
      const base = 313 + 119 * Math.pow(t, 1.38);
      const season = Math.sin((yr - Math.floor(yr)) * Math.PI * 2) * 3.4;
      return base + season;
    }

    sl.oninput = () => { playing = false; playBtn.textContent = '▶ Zeitraffer abspielen'; curYear = +sl.value; };
    playBtn.onclick = () => {
      if (!playing) { curYear = 1850; playing = true; playBtn.textContent = '⏸ Pause'; }
      else { playing = false; playBtn.textContent = '▶ Zeitraffer abspielen'; }
    };

    const pad = { l: 54, r: 24, t: 24, b: 36 };
    const xOf = yr => pad.l + (yr - 1850) / (2026 - 1850) * (w - pad.l - pad.r);
    const yOf = ppm => h - pad.b - (ppm - 260) / (450 - 260) * (h - pad.t - pad.b);

    loop(() => {
      if (playing) {
        curYear += 0.65;
        if (curYear >= 2026) { curYear = 2026; playing = false; playBtn.textContent = '▶ Nochmal abspielen'; }
        sl.value = Math.round(curYear);
      }
      const val = Math.round(co2At(curYear));
      yrEl.textContent = Math.round(curYear);
      ppmEl.textContent = val;

      ctx.fillStyle = '#111622';
      ctx.fillRect(0, 0, w, h);

      // Grid lines
      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.font = '600 11px Archivo, sans-serif';
      [280, 320, 360, 400, 440].forEach(p => {
        const y = yOf(p);
        ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
        ctx.fillText(p + ' ppm', 6, y + 4);
      });
      [1850, 1900, 1958, 2000, 2026].forEach(y => {
        const x = xOf(y);
        ctx.beginPath(); ctx.moveTo(x, pad.t); ctx.lineTo(x, h - pad.b); ctx.stroke();
        ctx.fillText(String(y), x - 14, h - 14);
      });

      // Highlight Mauna Loa region
      ctx.fillStyle = 'rgba(217,72,15,0.12)';
      ctx.fillRect(xOf(1958), pad.t, xOf(2026) - xOf(1958), h - pad.t - pad.b);
      ctx.fillStyle = '#ffa94d';
      ctx.fillText('Mauna Loa Messung (ab 1958)', xOf(1960), pad.t + 16);

      // Draw curve up to curYear
      ctx.strokeStyle = '#ff6b35';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let yr = 1850; yr <= curYear; yr += 0.25) {
        const x = xOf(yr), y = yOf(co2At(yr));
        if (yr === 1850) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Milestones
      const ms = [[1850, 280, '280'], [1900, 295, '295'], [1958, 313, '313'], [2026, 432, '432 ppm']];
      ms.forEach(([my, mp, lbl]) => {
        if (curYear >= my) {
          const x = xOf(my), y = yOf(mp);
          ctx.fillStyle = '#fff';
          ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ffd43b';
          ctx.font = '700 12px Archivo, sans-serif';
          ctx.fillText(lbl, my === 2026 ? x - 52 : x - 8, y - 10);
        }
      });

      // Rate badge
      const rate = curYear < 1958 ? '~0,3 ppm/Jahr' : curYear < 2005 ? 'ca. 0,9–1,5 ppm/Jahr' : 'ca. 2,5 ppm/Jahr (Turbo!)';
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.fillRect(pad.l + 10, pad.t + 10, 200, 44);
      ctx.fillStyle = '#fff';
      ctx.font = '700 12px Archivo, sans-serif';
      ctx.fillText('Anstiegstempo:', pad.l + 20, pad.t + 28);
      ctx.fillStyle = '#ff8787';
      ctx.fillText(rate, pad.l + 20, pad.t + 45);
    });
  }

  // =========================================================================
  // 3. KLIMA: OZONLOCH & CHLOR-KATALYSATOR (k5)
  // =========================================================================
  function initOzone(box) {
    box.innerHTML = `
      <div class="anim-ctrl">
        <button class="pill on" id="oz-step">Zyklus läuft automatisch</button>
        <span class="badge">Zerstörte O₃-Moleküle durch <b>1 Cl-Atom</b>: <b id="oz-cnt">0</b> (bis zu 100.000!)</span>
      </div>
      <canvas class="anim-cv"></canvas>
      <div class="anim-cap">
        <b>Merksatz (Pac-Man-Effekt):</b> UV spaltet FCKW (CCl₂F₂) → <b>Cl•</b> wird frei. Schritt 1: <code>Cl + O₃ → ClO + O₂</code>. Schritt 2: <code>ClO + O → Cl + O₂</code>. Das Chlor wird <b>nicht verbraucht</b> (Katalysator) und greift sofort das nächste Ozon an!
      </div>`;
    const { ctx, w, h } = setupCanvas(box.querySelector('canvas'), 680, 275);
    const cntEl = box.querySelector('#oz-cnt');
    let destroyed = 0, t = 0;

    function drawAtom(x, y, r, col, txt) {
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = col; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = '800 12px Archivo, sans-serif';
      ctx.textAlign = 'center'; ctx.fillText(txt, x, y + 4); ctx.textAlign = 'left';
    }
    function drawO3(x, y) {
      ctx.strokeStyle = '#74c0fc'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x - 16, y + 8); ctx.lineTo(x, y - 6); ctx.lineTo(x + 16, y + 8); ctx.stroke();
      drawAtom(x, y - 6, 11, '#339af0', 'O');
      drawAtom(x - 16, y + 8, 11, '#339af0', 'O');
      drawAtom(x + 16, y + 8, 11, '#339af0', 'O');
    }
    function drawO2(x, y) {
      ctx.strokeStyle = '#a5d8ff'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x - 12, y); ctx.lineTo(x + 12, y); ctx.stroke();
      drawAtom(x - 12, y, 11, '#228be6', 'O');
      drawAtom(x + 12, y, 11, '#228be6', 'O');
    }

    loop(() => {
      t += 0.014;
      const phase = t % 4; // 0-1: UV splits FCKW (first time) or Cl approaches O3; 1-2: Cl + O3 -> ClO + O2; 2-3: ClO approaches O; 3-4: ClO + O -> Cl + O2
      if (Math.floor(t / 4) > destroyed) {
        destroyed = Math.floor(t / 4);
        cntEl.textContent = destroyed;
      }

      ctx.fillStyle = '#0d1526';
      ctx.fillRect(0, 0, w, h);

      // Stratosphere label
      ctx.fillStyle = 'rgba(116,192,252,0.12)';
      ctx.fillRect(0, 35, w, h - 70);
      ctx.fillStyle = '#74c0fc';
      ctx.font = '700 12px Archivo, sans-serif';
      ctx.fillText('Stratosphäre (15–35 km) · Ozonschicht', 14, 24);

      // Reaction formula banner
      const stepTxt = phase < 1 ? '1. UV-Strahlung spaltet FCKW → freies Cl• Radikal wandert zum O₃'
        : phase < 2 ? '2. Cl + O₃ → ClO + O₂  (Ozon wird zerstört!)'
        : phase < 3 ? '3. ClO trifft auf ein einzelnes Sauerstoffatom (O)'
        : '4. ClO + O → Cl• + O₂  (Cl• ist wieder frei = Katalysator!)';
      ctx.fillStyle = 'rgba(255,255,255,0.1)';
      ctx.fillRect(14, h - 34, w - 28, 24);
      ctx.fillStyle = '#ffd43b';
      ctx.font = '700 13px Archivo, sans-serif';
      ctx.fillText(stepTxt, 24, h - 18);

      // FCKW on left
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.font = '600 11px Archivo, sans-serif';
      ctx.fillText('FCKW (CCl₂F₂)', 26, 62);
      drawAtom(68, 102, 13, '#495057', 'C');
      drawAtom(42, 86, 10, '#fcc419', 'F');
      drawAtom(94, 86, 10, '#fcc419', 'F');
      drawAtom(42, 122, 11, '#40c057', 'Cl');

      // UV bolt
      ctx.strokeStyle = '#cc5de8'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(118, 42); ctx.lineTo(100, 74); ctx.lineTo(114, 74); ctx.lineTo(94, 105); ctx.stroke();
      ctx.fillStyle = '#e599f7'; ctx.fillText('UV', 122, 56);

      // Animated catalytic cycle in center-right
      const cx = 370, cy = 145;
      if (phase < 1) {
        const p = phase;
        const clX = 160 + p * 165;
        drawAtom(clX, cy, 16, '#40c057', 'Cl•');
        drawO3(370, cy);
        drawAtom(540, cy, 11, '#339af0', 'O');
      } else if (phase < 2) {
        const p = phase - 1;
        // ClO moving right, O2 floating up-right
        drawAtom(350 + p * 75, cy, 16, '#40c057', 'Cl');
        drawAtom(374 + p * 75, cy, 11, '#339af0', 'O');
        drawO2(390 + p * 80, cy - 25 - p * 50);
        drawAtom(540, cy, 11, '#339af0', 'O');
      } else if (phase < 3) {
        const p = phase - 2;
        const x = 425 + p * 90;
        drawAtom(x, cy, 16, '#40c057', 'Cl');
        drawAtom(x + 24, cy, 11, '#339af0', 'O');
        drawAtom(540, cy, 11, '#339af0', 'O');
        // Next O3 waiting
        ctx.globalAlpha = 0.4 + p * 0.6;
        drawO3(370, cy);
        ctx.globalAlpha = 1;
      } else {
        const p = phase - 3;
        // O2 leaves right, Cl• loops back to left to attack next O3!
        drawO2(545 + p * 65, cy - p * 40);
        const angle = p * Math.PI;
        const clX = 340 + Math.cos(angle) * 180;
        const clY = cy + Math.sin(angle) * 60;
        drawAtom(clX, clY, 16, '#40c057', 'Cl•');
        drawO3(370, cy);
      }
    });
  }

  // =========================================================================
  // 4. KLIMA: GOLFSTROM / AMOC (k6)
  // =========================================================================
  function initGulf(box) {
    box.innerHTML = `
      <div class="anim-ctrl">
        <label class="slider-lbl">Klimawandel (Grönland-Schmelzwasser & Erwärmung): <b id="gf-pct">0 %</b></label>
        <input type="range" id="gf-sl" min="0" max="100" value="15">
      </div>
      <canvas class="anim-cv"></canvas>
      <div class="anim-cap" id="gf-cap"></div>`;
    const { ctx, w, h } = setupCanvas(box.querySelector('canvas'), 680, 275);
    const sl = box.querySelector('#gf-sl');
    const pctEl = box.querySelector('#gf-pct');
    const cap = box.querySelector('#gf-cap');

    const drops = Array.from({ length: 22 }, (_, i) => ({ u: i / 22 }));

    function updateCap(v) {
      pctEl.textContent = v + ' %';
      if (v < 35) cap.innerHTML = '<b>Starke Pumpe (Normalzustand):</b> Warmes Wasser aus dem Golf von Mexiko strömt nach Europa. Im Nordatlantik kühlt es ab, ist <b>salzreich & schwer</b>, sinkt ab und zieht warmes Wasser nach (thermohaline Zirkulation).';
      else if (v < 75) cap.innerHTML = '<b>Pumpe wird schwächer:</b> Grönlandeis schmilzt + mehr Regen → <b>weniger Salz</b>, und Oberflächenwasser ist <b>wärmer</b> → Wasser wird leichter und sinkt schlechter ab!';
      else cap.innerHTML = '<b>Drohender Kipppunkt!</b> Zu wenig Dichte zum Absinken → Strömung stockt. Folgen: kältere Winter & mehr Stürme in Europa, höherer Meeresspiegel an der US-Ostküste.';
    }
    updateCap(+sl.value);
    sl.oninput = () => updateCap(+sl.value);

    loop(() => {
      const melt = +sl.value / 100;
      const speed = Math.max(0.0005, 0.0042 * (1 - melt * 0.82));

      ctx.fillStyle = '#0c1b2e';
      ctx.fillRect(0, 0, w, h);

      // Ocean depth gradient
      const og = ctx.createLinearGradient(0, 70, 0, h);
      og.addColorStop(0, '#194a7a');
      og.addColorStop(1, '#071324');
      ctx.fillStyle = og;
      ctx.fillRect(0, 75, w, h - 75);

      // Landmarks
      ctx.fillStyle = '#2b8a3e';
      ctx.fillRect(10, 52, 130, 26); // Golf von Mexiko / Tropen
      ctx.fillStyle = '#fff'; ctx.font = '700 12px Archivo, sans-serif';
      ctx.fillText('Golf von Mexiko', 24, 70);

      // Greenland ice (shrinks with melt)
      const iceW = 110 * (1 - melt * 0.45);
      ctx.fillStyle = '#e7f5ff';
      ctx.fillRect(w - 165, 36, iceW, 42);
      ctx.fillStyle = '#1864ab';
      ctx.fillText('Grönland / Nordatlantik', w - 180, 26);

      // Meltwater drips
      if (melt > 0.15) {
        ctx.fillStyle = '#a5d8ff';
        ctx.font = '700 11px Archivo, sans-serif';
        ctx.fillText('💧 Süßwasser (weniger Salz)', w - 210, 96);
      }

      // Europe label
      ctx.fillStyle = '#ffd43b';
      ctx.font = '700 13px Archivo, sans-serif';
      ctx.fillText('→ Europa (milder, eisfreie Häfen)', 255, 62);

      // Circulation path: top right -> sink -> bottom left -> rise
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.roundRect(80, 115, w - 190, 115, 45);
      ctx.stroke();

      // Labels for top/bottom currents
      ctx.fillStyle = '#ff8787'; ctx.font = '700 12px Archivo, sans-serif';
      ctx.fillText('Warmes Oberflächenwasser (Golfstrom → Nordatlantikstrom)', 155, 102);
      ctx.fillStyle = '#74c0fc';
      ctx.fillText('Kaltes, salzreiches Tiefenwasser fließt zurück', 200, 254);

      // Move & draw water parcels
      const rx = 80, ry = 115, rw = w - 190, rh = 115;
      const perim = 2 * (rw + rh);
      drops.forEach(d => {
        d.u = (d.u + speed) % 1;
        const dist = d.u * perim;
        let x, y, warm;
        if (dist < rw) { x = rx + dist; y = ry; warm = 1 - dist / rw * 0.3; }
        else if (dist < rw + rh) { x = rx + rw; y = ry + (dist - rw); warm = 0.7 - (dist - rw) / rh * 0.7; }
        else if (dist < 2 * rw + rh) { x = rx + rw - (dist - rw - rh); y = ry + rh; warm = 0; }
        else { x = rx; y = ry + rh - (dist - 2 * rw - rh); warm = (dist - 2 * rw - rh) / rh; }

        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        const r = Math.round(60 + warm * 195);
        const b = Math.round(240 - warm * 170);
        ctx.fillStyle = `rgb(${r},110,${b})`;
        ctx.fill();
      });

      // Sinking force indicator
      ctx.fillStyle = melt > 0.65 ? '#ff6b6b' : '#69db7c';
      ctx.font = '800 12px Archivo, sans-serif';
      ctx.fillText(melt > 0.65 ? '↓ Sinkt kaum ab!' : '⬇ Kalt + salzig = schwer', w - 162, 178);
    });
  }

  // =========================================================================
  // 5. KLIMA: ÖSTERREICH & MASSNAHMEN (k2, k7)
  // =========================================================================
  function initAustria(box) {
    const stops = [
      ['⛰️ Berg', 'Gletscherschmelze & Permafrost taut → mehr Muren, Steinschlag, Felsstürze'],
      ['🌾 Feld', 'Mehr Dürren (v. a. im Osten) → Ernteausfälle, gleichzeitig mehr Starkregen'],
      ['🌲 Wald', 'Fichtenwälder leiden unter Hitze/Trockenheit → Borkenkäfer breitet sich aus'],
      ['⛷️ Piste', 'Weniger Schnee, kürzere Winter → Skigebiete in tieferen Lagen unrentabel'],
      ['🥵 Mensch', 'Mehr Hitzetage & Tropennächte → Hitzestress für Ältere, neue Arten (Tigermücke)'],
      ['⚡ Kraftwerk', 'Gletscher fallen als Wasserspeicher weg → Wasserkraft hat im Sommer weniger Wasser']
    ];
    const measures = [
      ['E', 'Energie', 'Erneuerbare (Wasser, Wind, PV), sparen & effizienter nutzen'],
      ['V', 'Verkehr', 'Öffis & Bahn (Klimaticket), Rad, E-Mobilität, weniger fliegen'],
      ['G', 'Gebäude', 'Wärmedämmung, Wärmepumpen & Fernwärme statt Öl/Gas'],
      ['E', 'Ernährung', 'Weniger Fleisch, regional & saisonal, weniger wegwerfen & Dünger'],
      ['N', 'Natur', 'CO₂-Speicher: aufforsten, Wälder erhalten, Moore wiedervernässen'],
      ['P', 'Politik', 'CO₂-Preis, Emissionshandel, Pariser Abkommen (< 2 °C / 1,5 °C), Ö klimaneutral 2040'],
      ['K', 'Kreislauf', 'Reparieren, wiederverwenden, recyceln (+ Anpassung: Hochwasserschutz, Stadtgrün)']
    ];
    box.innerHTML = `
      <div class="stat-strip">
        <div class="stat-box"><b>+3,1 °C</b><span>in Österreich seit 1900 (>2× global!)</span></div>
        <div class="stat-box"><b>+0,5 °C</b><span>pro Jahrzehnt seit den 1980ern</span></div>
        <div class="stat-box"><b>2040</b><span>Österreich-Ziel: Klimaneutralität</span></div>
      </div>
      <h4 class="sub-h">Reise durch Österreich (Folgen anklicken):</h4>
      <div class="journey">
        ${stops.map((s, i) => `<button class="j-btn ${i === 0 ? 'on' : ''}" data-i="${i}">${s[0]}</button>`).join('')}
      </div>
      <div class="anim-cap" id="at-detail">${stops[0][1]}</div>
      <h4 class="sub-h">7 Maßnahmen-Eselsbrücke: „<b>E</b>va <b>v</b>erkauft <b>g</b>ern <b>E</b>rdbeeren <b>n</b>ach <b>P</b>aris und <b>K</b>öln“</h4>
      <div class="m-grid">
        ${measures.map(([l, t, d]) => `<div class="m-card"><span class="m-let">${l}</span><div><b>${t}</b><small>${d}</small></div></div>`).join('')}
      </div>`;
    const det = box.querySelector('#at-detail');
    box.querySelectorAll('.j-btn').forEach(b => b.onclick = () => {
      box.querySelectorAll('.j-btn').forEach(x => x.classList.toggle('on', x === b));
      det.textContent = stops[+b.dataset.i][1];
    });
  }

  // =========================================================================
  // 6. TENSIDE: AUFBAU, MICELLE & TYNDALLEFFEKT (t1)
  // =========================================================================
  function initMicelle(box) {
    box.innerHTML = `
      <div class="anim-ctrl">
        <label class="slider-lbl">Tensid-Konzentration: <b id="mc-lvl">Hoch (Micellen)</b></label>
        <input type="range" id="mc-sl" min="0" max="2" step="1" value="2">
        <button class="pill" id="mc-laser">🔦 Laserstrahl (Tyndalleffekt)</button>
      </div>
      <canvas class="anim-cv"></canvas>
      <div class="anim-cap">
        <b>Streichholz-Prinzip:</b> Blauer <b>Kopf = hydrophil</b> (polar, liebt Wasser), gelber <b>Schwanz = hydrophob/lipophil</b> (10–20 C-Atome, hasst Wasser). An der Luft-Grenze senken sie die Oberflächenspannung; im Wasser bilden sie <b>Kugel-/Stabmicellen</b> → streuen Licht (<b>Tyndalleffekt</b> → Trübung/Opazität).
      </div>`;
    const { ctx, w, h } = setupCanvas(box.querySelector('canvas'), 680, 290);
    const sl = box.querySelector('#mc-sl');
    const lvlEl = box.querySelector('#mc-lvl');
    const laserBtn = box.querySelector('#mc-laser');
    let laser = true;
    laserBtn.classList.add('on');
    laserBtn.onclick = () => { laser = !laser; laserBtn.classList.toggle('on', laser); };

    const labels = ['Kein Tensid (reines Wasser)', 'Wenig Tensid (Grenzfläche)', 'Viel Tensid (Micellen!)'];
    sl.oninput = () => { lvlEl.textContent = labels[+sl.value]; };

    function drawSurfactant(x, y, angle, scale = 1) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      // Hydrophobic tail (zigzag)
      ctx.strokeStyle = '#ffd43b';
      ctx.lineWidth = 2.4 * scale;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-4 * scale, -6 * scale);
      ctx.lineTo(4 * scale, -12 * scale);
      ctx.lineTo(-4 * scale, -18 * scale);
      ctx.lineTo(2 * scale, -23 * scale);
      ctx.stroke();
      // Hydrophilic head
      ctx.beginPath();
      ctx.arc(0, 4 * scale, 6 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#339af0';
      ctx.fill();
      ctx.strokeStyle = '#a5d8ff';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    }

    const micelles = [
      { x: 185, y: 185, r: 34, rot: 0, sp: 0.008 },
      { x: 355, y: 205, r: 34, rot: 1.2, sp: -0.007 },
      { x: 515, y: 175, r: 34, rot: 2.4, sp: 0.009 }
    ];

    loop(ts => {
      const lvl = +sl.value;
      // Air
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, w, 92);
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.font = '600 12px Archivo, sans-serif';
      ctx.fillText('Luft', 14, 24);

      // Water
      const wg = ctx.createLinearGradient(0, 92, 0, h);
      wg.addColorStop(0, lvl === 2 ? '#1c4f7a' : '#123e68');
      wg.addColorStop(1, '#09223d');
      ctx.fillStyle = wg;
      ctx.fillRect(0, 92, w, h - 92);
      ctx.fillStyle = '#a5d8ff';
      ctx.fillText(lvl === 0 ? 'Wasser (hohe Oberflächenspannung)' : 'Wasser (Oberflächenspannung stark herabgesetzt!)', 14, h - 12);

      // Surface wave
      ctx.strokeStyle = '#74c0fc';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 10) {
        const y = 92 + Math.sin(x * 0.03 + ts * 0.003) * (lvl === 0 ? 1.5 : 3.5);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Surface surfactants
      if (lvl >= 1) {
        const step = lvl === 1 ? 48 : 30;
        for (let x = 40; x < w - 30; x += step) {
          const y = 92 + Math.sin(x * 0.03 + ts * 0.003) * 3.5;
          drawSurfactant(x, y, Math.sin(x + ts * 0.002) * 0.08, 0.9);
        }
      }

      // Laser beam (Tyndall effect)
      if (laser) {
        const ly = 185;
        ctx.save();
        ctx.strokeStyle = lvl === 2 ? 'rgba(255, 70, 70, 0.85)' : 'rgba(255, 70, 70, 0.22)';
        ctx.lineWidth = lvl === 2 ? 10 : 3;
        ctx.beginPath(); ctx.moveTo(0, ly); ctx.lineTo(w, ly); ctx.stroke();
        ctx.strokeStyle = '#ff8787';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, ly); ctx.lineTo(w, ly); ctx.stroke();
        if (lvl === 2) {
          // Scattered light rays around micelles
          micelles.forEach(m => {
            for (let a = 0; a < 8; a++) {
              const ang = a * Math.PI / 4 + ts * 0.001;
              ctx.strokeStyle = 'rgba(255,135,135,0.45)';
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.moveTo(m.x, m.y);
              ctx.lineTo(m.x + Math.cos(ang) * 58, m.y + Math.sin(ang) * 58);
              ctx.stroke();
            }
          });
          ctx.fillStyle = '#ffa8a8';
          ctx.font = '700 12px Archivo, sans-serif';
          ctx.fillText('Tyndalleffekt: Licht wird an Micellen gestreut (sichtbarer Strahl!)', 160, 265);
        } else {
          ctx.fillStyle = 'rgba(255,168,168,0.75)';
          ctx.font = '600 12px Archivo, sans-serif';
          ctx.fillText('Keine Micellen → Lichtstrahl geht fast unsichtbar durch', 180, 265);
        }
        ctx.restore();
      }

      // Micelles in bulk water
      if (lvl === 2) {
        micelles.forEach(m => {
          m.rot += m.sp;
          const n = 12;
          for (let i = 0; i < n; i++) {
            const ang = m.rot + (i / n) * Math.PI * 2;
            const hx = m.x + Math.cos(ang) * m.r;
            const hy = m.y + Math.sin(ang) * m.r;
            // Tail points INWARD toward center
            drawSurfactant(hx, hy, ang - Math.PI / 2, 0.88);
          }
        });
      }

      // Legend box
      ctx.fillStyle = 'rgba(15,23,42,0.85)';
      ctx.fillRect(w - 230, 8, 220, 44);
      ctx.fillStyle = '#339af0'; ctx.fillText('● Hydrophiler Kopf (polar)', w - 220, 26);
      ctx.fillStyle = '#ffd43b'; ctx.fillText('⚡ Hydrophober Schwanz (unpolar)', w - 220, 44);
    });
  }

  // =========================================================================
  // 7. TENSIDE: WASCHVORGANG IN 5 SCHRITTEN & SCHAUM (t2)
  // =========================================================================
  function initWash(box) {
    const steps = [
      ['1. Oberflächenspannung senken', 'Tenside lagern sich an der Wasser-Luft-Grenze an → das Wasser wird „weicher“ und kriecht überall hinein.'],
      ['2. Benetzung des Gewebes', 'Die Waschlauge dringt tief in die Textilfasern ein und umschließt den unlöslichen Fettschmutz.'],
      ['3. Ablösen des Schmutzes', 'Die hydrophoben (fettliebenden) Schwänze bohren sich in den Fettfleck und heben ihn von der Faser ab.'],
      ['4. Emulgieren & Dispergieren', 'Der Schmutz wird in winzige Tröpfchen zerteilt und komplett von Tensid-Micellen umschlossen (kann nicht zurück auf die Faser!).'],
      ['5. Ausspülen der Waschlauge', 'Die wasserliebenden Köpfe außen sorgen dafür, dass die Schmutz-Micellen einfach mit dem Wasser weggespült werden.']
    ];
    box.innerHTML = `
      <div class="anim-ctrl">
        ${steps.map((s, i) => `<button class="pill ${i === 0 ? 'on' : ''}" data-s="${i}">Schritt ${i + 1}</button>`).join('')}
      </div>
      <canvas class="anim-cv"></canvas>
      <div class="anim-cap" id="ws-cap"><b>${steps[0][0]}:</b> ${steps[0][1]}</div>`;
    const { ctx, w, h } = setupCanvas(box.querySelector('canvas'), 680, 265);
    const cap = box.querySelector('#ws-cap');
    let step = 0, prog = 0;

    box.querySelectorAll('.pill').forEach(b => b.onclick = () => {
      step = +b.dataset.s; prog = 0;
      box.querySelectorAll('.pill').forEach(x => x.classList.toggle('on', x === b));
      cap.innerHTML = `<b>${steps[step][0]}:</b> ${steps[step][1]}`;
    });

    function drawSurf(x, y, ang) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
      ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-3, -6); ctx.lineTo(3, -12); ctx.lineTo(-3, -18); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 4, 5.5, 0, Math.PI * 2); ctx.fillStyle = '#339af0'; ctx.fill();
      ctx.restore();
    }

    loop(ts => {
      prog = Math.min(1, prog + 0.02);
      ctx.fillStyle = '#0f2944';
      ctx.fillRect(0, 0, w, h);

      // Fabric fiber at bottom
      ctx.fillStyle = '#ced4da';
      ctx.fillRect(0, h - 46, w, 46);
      ctx.fillStyle = '#495057';
      ctx.font = '700 13px Archivo, sans-serif';
      ctx.fillText('Textilfaser (Gewebe)', 16, h - 18);

      // Left area: Wash process; Right box: Schaumlamelle inset
      const fx = 230;
      if (step === 0) {
        // Fat blob flat on fiber, surfactants at top
        ctx.fillStyle = '#e67700';
        ctx.beginPath(); ctx.ellipse(fx, h - 46, 70, 24, 0, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.fillText('Fettfleck', fx - 28, h - 52);
        for (let i = 0; i < 8; i++) drawSurf(60 + i * 50, 38 + Math.sin(ts * 0.004 + i) * 3, 0);
        ctx.fillStyle = '#a5d8ff'; ctx.fillText('Oberflächenspannung sinkt', 130, 72);
      } else if (step === 1) {
        ctx.fillStyle = '#e67700';
        ctx.beginPath(); ctx.ellipse(fx, h - 46, 68, 25, 0, Math.PI, 0); ctx.fill();
        for (let i = 0; i < 8; i++) {
          const x = 135 + i * 28;
          const y = 60 + prog * 110 + Math.sin(ts * 0.005 + i) * 4;
          drawSurf(x, y, Math.PI);
        }
        ctx.fillStyle = '#a5d8ff'; ctx.fillText('Waschlauge benetzt Gewebe & Fleck', 110, 42);
      } else if (step === 2) {
        const lift = prog * 34;
        ctx.fillStyle = '#e67700';
        ctx.beginPath(); ctx.ellipse(fx, h - 52 - lift, 56 - prog * 10, 26 + prog * 6, 0, 0, Math.PI * 2); ctx.fill();
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * Math.PI * 2;
          const sx = fx + Math.cos(a) * (62 - prog * 6);
          const sy = (h - 52 - lift) + Math.sin(a) * (36 + prog * 2);
          drawSurf(sx, sy, a - Math.PI / 2);
        }
        ctx.fillStyle = '#fff'; ctx.fillText('Schwänze heben Fett ab!', fx - 72, 42);
      } else if (step === 3) {
        const centers = [[165, 130], [275, 110], [225, 175]];
        centers.forEach(([cx, cy], idx) => {
          const drift = Math.sin(ts * 0.003 + idx) * 6;
          ctx.fillStyle = '#e67700';
          ctx.beginPath(); ctx.arc(cx, cy + drift, 18, 0, Math.PI * 2); ctx.fill();
          for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + ts * 0.001;
            drawSurf(cx + Math.cos(a) * 32, cy + drift + Math.sin(a) * 32, a - Math.PI / 2);
          }
        });
        ctx.fillStyle = '#ffd43b'; ctx.fillText('Emulgiert in Micellen (fein verteilt)', 100, 32);
      } else {
        const shift = ((ts * 0.08) % 340);
        const centers = [[80 + shift, 125], [160 + shift, 165]];
        centers.forEach(([cx, cy]) => {
          if (cx > 430) return;
          ctx.fillStyle = '#e67700';
          ctx.beginPath(); ctx.arc(cx, cy, 16, 0, Math.PI * 2); ctx.fill();
          for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            drawSurf(cx + Math.cos(a) * 29, cy + Math.sin(a) * 29, a - Math.PI / 2);
          }
        });
        ctx.fillStyle = '#69db7c'; ctx.fillText('→ Ausgespült! Faser ist sauber ✓', 110, 36);
      }

      // Inset: Schaumlamelle (right side)
      ctx.fillStyle = '#091524';
      ctx.fillRect(455, 12, 212, 198);
      ctx.strokeStyle = 'rgba(255,255,255,0.2)';
      ctx.strokeRect(455, 12, 212, 198);
      ctx.fillStyle = '#fff'; ctx.font = '700 12px Archivo, sans-serif';
      ctx.fillText('Schaumblase (Lamelle)', 470, 32);
      // Water film in middle
      ctx.fillStyle = 'rgba(51,154,240,0.45)';
      ctx.fillRect(470, 95, 182, 34);
      ctx.fillStyle = '#a5d8ff'; ctx.font = '600 11px Archivo, sans-serif';
      ctx.fillText('Luft (außen)', 528, 54);
      ctx.fillText('Dünne Wasserhaut', 514, 116);
      ctx.fillText('Luft (innen)', 530, 182);
      for (let x = 488; x <= 634; x += 28) {
        drawSurf(x, 95, 0);        // tails into top air
        drawSurf(x, 129, Math.PI); // tails into bottom air
      }
    });
  }

  // =========================================================================
  // 8. TENSIDE: 4 ARTEN + TPS vs LAS (t3, t4)
  // =========================================================================
  function initTypes(box) {
    box.innerHTML = `
      <div class="t4-grid">
        <div class="t4-card" style="--tc:#1864ab">
          <div class="t4-chg">−</div>
          <h4>Anionisch (negativ)</h4>
          <p>Seifen (R–COO⁻), <b>LAS</b> (R–SO₃⁻, wirtschaftlich wichtigste!), <b>FAS</b> (R–O–SO₃⁻, z. B. Natriumlaurylsulfat).</p>
          <span class="t4-use">Vollwaschmittel</span>
        </div>
        <div class="t4-card" style="--tc:#d9480f">
          <div class="t4-chg">+</div>
          <h4>Kationisch (positiv)</h4>
          <p>Quartäre Ammoniumverbindungen.</p>
          <span class="t4-use">Weichspüler · Autowaschanlage (Trocknungshilfe)</span>
        </div>
        <div class="t4-card" style="--tc:#7048e8">
          <div class="t4-chg">+/−</div>
          <h4>Amphoter (beide)</h4>
          <p><b>Betaine</b> (Carboxy + quart. Ammonium), Phosphatidylcholin.</p>
          <span class="t4-use">Bessere Hautverträglichkeit</span>
        </div>
        <div class="t4-card" style="--tc:#2b8a3e">
          <div class="t4-chg">0</div>
          <h4>Nichtionisch (ungeladen)</h4>
          <p>Polyalkylenglycolether, Fettalkohole, Polyoxyethylene.</p>
          <span class="t4-use">Körperpflege · Vollwaschmittel</span>
        </div>
      </div>
      <h4 class="sub-h">Umweltproblem der 1960er: TPS (verzweigt) vs. LAS (linear)</h4>
      <div class="anim-ctrl">
        <button class="pill on" data-m="tps">TPS (stark verzweigt → Schaumberge!)</button>
        <button class="pill" data-m="las">LAS (linear → biologisch abbaubar ✓)</button>
      </div>
      <canvas class="anim-cv"></canvas>`;
    const { ctx, w, h } = setupCanvas(box.querySelector('canvas'), 680, 175);
    let mode = 'tps', t = 0;
    box.querySelectorAll('.pill').forEach(b => b.onclick = () => {
      mode = b.dataset.m; t = 0;
      box.querySelectorAll('.pill').forEach(x => x.classList.toggle('on', x === b));
    });

    loop(() => {
      t += 0.02;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, w, h);

      // Draw molecule backbone
      ctx.strokeStyle = mode === 'tps' ? '#ff6b6b' : '#51cf66';
      ctx.lineWidth = 4;
      const maxX = mode === 'las' ? Math.max(90, 520 - ((t * 45) % 440)) : 520;
      ctx.beginPath();
      for (let x = 90; x <= maxX; x += 24) {
        const y = 85 + ((x / 24) % 2 ? -10 : 10);
        if (x === 90) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        if (mode === 'tps' && x > 120 && x < 480) {
          // Branched side chains!
          ctx.moveTo(x, y); ctx.lineTo(x - 10, y - 26);
          ctx.moveTo(x, y); ctx.lineTo(x + 12, y + 26);
          ctx.moveTo(x, y);
        }
      }
      ctx.stroke();

      // Head group
      ctx.beginPath(); ctx.arc(72, 85, 18, 0, Math.PI * 2);
      ctx.fillStyle = '#339af0'; ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = '700 11px Archivo, sans-serif';
      ctx.fillText('SO₃⁻', 58, 89);

      // Bacterium trying to eat from right
      const bx = mode === 'las' ? maxX + 24 : 550 + Math.sin(t * 6) * 8;
      ctx.fillStyle = '#ffd43b';
      ctx.beginPath();
      const mouth = Math.abs(Math.sin(t * 8)) * 0.45;
      ctx.arc(bx, 85, 22, Math.PI + mouth, Math.PI * 3 - mouth);
      ctx.lineTo(bx, 85);
      ctx.fill();
      ctx.fillStyle = '#14171c'; ctx.font = '700 10px Archivo, sans-serif';
      ctx.fillText('Bakterie', bx - 18, 122);

      // Status text
      ctx.fillStyle = mode === 'tps' ? '#ffa8a8' : '#8ce99a';
      ctx.font = '700 13px Archivo, sans-serif';
      ctx.fillText(mode === 'tps'
        ? 'TPS (Tetrapropylenbenzensulfonat): Verzweigungen blockieren Bakterien → Schaumberge in Flüssen!'
        : 'LAS (Lineare Alkylbenzensulfonate): Glatte Kette wird leicht abgebaut → Problem gelöst!', 20, 155);
    });
  }

  // =========================================================================
  // 9. TENSIDE: VERSEIFUNG, KERN-/SCHMIERSEIFE & KALKSEIFE (t5, t6)
  // =========================================================================
  function initSoap(box) {
    box.innerHTML = `
      <div class="anim-ctrl">
        <button class="pill on" data-k="na">Mit NaOH → Kernseife (fest)</button>
        <button class="pill" data-k="k">Mit KOH → Schmierseife (weich)</button>
        <button class="pill" data-k="hard">Hartes Wasser (Ca²⁺ → Kalkseife!)</button>
      </div>
      <canvas class="anim-cv"></canvas>
      <div class="anim-cap" id="sp-cap"></div>`;
    const { ctx, w, h } = setupCanvas(box.querySelector('canvas'), 680, 230);
    const cap = box.querySelector('#sp-cap');
    let mode = 'na', t = 0;

    const caps = {
      na: '<b>Verseifung mit Natronlauge (NaOH):</b> <code>Fett (Triglycerid) + 3 NaOH → Glycerin + 3 R–COO⁻ Na⁺</code> (<b>Kernseife</b> = Natriumsalze der Fettsäuren).',
      k: '<b>Verseifung mit Kalilauge (KOH):</b> <code>Fett (Triglycerid) + 3 KOH → Glycerin + 3 R–COO⁻ K⁺</code> (<b>Schmierseife</b> = Kaliumsalze der Fettsäuren).',
      hard: '<b>Nachteil klassischer Seife in hartem Wasser:</b> Ca²⁺- und Mg²⁺-Ionen verdrängen Na⁺ und bilden unlösliche <b>Kalkseifen</b> → <b>Grauschleier</b> auf der Wäsche! (Weitere Nachteile: stark alkalisch, im Sauren freie Fettsäuren, schäumt stark.)'
    };
    cap.innerHTML = caps[mode];
    box.querySelectorAll('.pill').forEach(b => b.onclick = () => {
      mode = b.dataset.k; t = 0;
      box.querySelectorAll('.pill').forEach(x => x.classList.toggle('on', x === b));
      cap.innerHTML = caps[mode];
    });

    loop(() => {
      t = Math.min(1, t + 0.012);
      ctx.fillStyle = '#111827';
      ctx.fillRect(0, 0, w, h);

      if (mode !== 'hard') {
        const ion = mode === 'na' ? 'Na⁺' : 'K⁺';
        const lye = mode === 'na' ? '3 NaOH' : '3 KOH';
        const col = mode === 'na' ? '#339af0' : '#ae3ec9';
        // Left: Triglycerid
        ctx.fillStyle = '#495057'; ctx.fillRect(36, 48, 34, 128);
        ctx.fillStyle = '#fff'; ctx.font = '700 11px Archivo, sans-serif';
        ctx.fillText('Gly-', 42, 108); ctx.fillText('cerin', 40, 122);
        for (let i = 0; i < 3; i++) {
          const y = 66 + i * 46;
          ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(70, y); ctx.lineTo(145, y); ctx.stroke();
          ctx.fillStyle = '#ffd43b'; ctx.fillText('R–COO', 86, y - 8);
        }
        ctx.fillStyle = '#fff'; ctx.font = '800 18px Archivo, sans-serif';
        ctx.fillText('+', 165, 118);
        ctx.fillStyle = col; ctx.fillRect(190, 88, 86, 46);
        ctx.fillStyle = '#fff'; ctx.font = '700 15px Archivo, sans-serif';
        ctx.fillText(lye, 206, 117);
        ctx.fillText('→', 292, 118);

        // Right: Products animating into place
        const shift = (1 - t) * 40;
        ctx.fillStyle = '#2b8a3e'; ctx.fillRect(330 - shift, 48, 66, 128);
        ctx.fillStyle = '#fff'; ctx.font = '700 12px Archivo, sans-serif';
        ctx.fillText('Glycerin', 338 - shift, 116);
        ctx.fillText('+', 412, 118);

        for (let i = 0; i < 3; i++) {
          const y = 66 + i * 46;
          ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(445 + shift, y); ctx.lineTo(545 + shift, y); ctx.stroke();
          ctx.beginPath(); ctx.arc(556 + shift, y, 13, 0, Math.PI * 2);
          ctx.fillStyle = col; ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = '700 11px Archivo, sans-serif';
          ctx.fillText(ion, 547 + shift, y + 4);
          ctx.fillStyle = '#ffd43b';
          ctx.fillText('R–COO⁻', 462 + shift, y - 8);
        }
        ctx.fillStyle = '#a5d8ff'; ctx.font = '700 13px Archivo, sans-serif';
        ctx.fillText(mode === 'na' ? '3× Kernseife (fest)' : '3× Schmierseife (weich/flüssig)', 445, 206);
      } else {
        // Hard water precipitation animation
        const fall = t * 58;
        ctx.fillStyle = '#868e96';
        ctx.font = '700 13px Archivo, sans-serif';
        ctx.fillText('2 Seifen-Anionen (R–COO⁻) + Ca²⁺ (hartes Wasser) → unlösliche Kalkseife ↓', 65, 32);

        // Two soap chains bound to Ca2+ sinking down
        const cy = 95 + fall;
        ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(190, cy); ctx.lineTo(310, cy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(370, cy); ctx.lineTo(490, cy); ctx.stroke();
        ctx.beginPath(); ctx.arc(340, cy, 22, 0, Math.PI * 2);
        ctx.fillStyle = '#e03131'; ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = '800 13px Archivo, sans-serif';
        ctx.fillText('Ca²⁺', 325, cy + 5);

        // Gray deposit at bottom
        ctx.fillStyle = `rgba(173,181,189,${0.2 + t * 0.55})`;
        ctx.fillRect(0, h - 42, w, 42);
        ctx.fillStyle = '#fff'; ctx.font = '700 13px Archivo, sans-serif';
        ctx.fillText('Grauschleier / Kalkseifen-Ablagerung auf der Wäsche!', 175, h - 16);
      }
    });
  }

  // =========================================================================
  // 10. TENSIDE: VOLLWASCHMITTEL-BAUKASTEN (t7, t8)
  // =========================================================================
  function initDetergent(box) {
    const parts = [
      { id: 'zeo', name: 'Zeolith A (Sasil)', role: 'Wasserenthärter: tauscht 2 Na⁺ gegen Ca²⁺/Mg²⁺ aus → verhindert Kalkseife.', eq: '[Zeolith · 2 Na⁺] + Ca²⁺ → [Zeolith · Ca²⁺] + 2 Na⁺' },
      { id: 'soda', name: 'Soda (Na₂CO₃)', role: 'Waschalkali: erhöht den pH-Wert → Textilfaser quillt auf → Schmutz löst sich leichter.', eq: 'pH ↑ → Faser quillt auf' },
      { id: 'bleach', name: 'Natriumperborat + TAED', role: 'Bleichmittel (ab 60 °C → H₂O₂) + Bleichaktivator TAED (wirkt schon bei niedrigen Temperaturen → Peroxyessigsäure zerstört Rotwein/Obst oxidativ).', eq: 'TAED + 2 H₂O₂ → Diacetylethylendiamin + 2 Peroxyessigsäure' },
      { id: 'enz', name: 'Enzyme (4 Stück)', role: 'Spalten Schmutz schon kalt: Proteasen (Eiweiß), Amylasen (Kohlenhydrate), Lipasen (Fette), Cellulasen (Farbauffrischung).', eq: 'P-A-L-C: Protein · Amylase · Lipid · Cellulose' },
      { id: 'opt', name: 'Optische Aufheller', role: 'Fluoreszenzfarbstoffe: absorbieren unsichtbares UV-Licht und strahlen sichtbares bläuliches Licht aus → gegen Vergilbung („strahlend weiß“).', eq: 'UV rein → sichtbares Weiß-Blau raus' }
    ];
    box.innerHTML = `
      <div class="anim-ctrl">
        ${parts.map((p, i) => `<button class="pill ${i === 0 ? 'on' : ''}" data-i="${i}">${p.name}</button>`).join('')}
      </div>
      <canvas class="anim-cv"></canvas>
      <div class="anim-cap" id="dt-cap"></div>`;
    const { ctx, w, h } = setupCanvas(box.querySelector('canvas'), 680, 215);
    const cap = box.querySelector('#dt-cap');
    let cur = 0, t = 0;
    function setCur(i) {
      cur = i; t = 0;
      box.querySelectorAll('.pill').forEach((x, idx) => x.classList.toggle('on', idx === i));
      cap.innerHTML = `<b>${parts[i].name}:</b> ${parts[i].role}<br><code>${parts[i].eq}</code>`;
    }
    setCur(0);
    box.querySelectorAll('.pill').forEach(b => b.onclick = () => setCur(+b.dataset.i));

    loop(ts => {
      t = (t + 0.015) % 1;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, w, h);

      if (cur === 0) {
        // Zeolith ion exchange
        ctx.strokeStyle = '#74c0fc'; ctx.lineWidth = 3;
        ctx.strokeRect(250, 48, 180, 115);
        ctx.fillStyle = 'rgba(116,192,252,0.14)'; ctx.fillRect(250, 48, 180, 115);
        ctx.fillStyle = '#fff'; ctx.font = '700 13px Archivo, sans-serif';
        ctx.fillText('Zeolith-A-Gitter', 286, 36);

        // Ca2+ moving IN from left, 2 Na+ moving OUT to right
        const caX = 90 + t * 250;
        ctx.beginPath(); ctx.arc(caX, 106, 20, 0, Math.PI * 2);
        ctx.fillStyle = '#e03131'; ctx.fill();
        ctx.fillStyle = '#fff'; ctx.fillText('Ca²⁺', caX - 15, 111);

        const naX = 340 + t * 220;
        [82, 130].forEach(ny => {
          ctx.beginPath(); ctx.arc(naX, ny, 14, 0, Math.PI * 2);
          ctx.fillStyle = '#339af0'; ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = '700 11px Archivo, sans-serif';
          ctx.fillText('Na⁺', naX - 10, ny + 4);
        });
        ctx.fillStyle = '#8ce99a'; ctx.font = '700 12px Archivo, sans-serif';
        ctx.fillText('Ca²⁺ wird gefangen → Wasser ist weich!', 215, 195);
      } else if (cur === 1) {
        // Soda: fiber swelling
        const swell = 18 + Math.sin(t * Math.PI) * 24;
        ctx.fillStyle = '#adb5bd';
        ctx.fillRect(80, 115 - swell, 520, swell * 2);
        ctx.fillStyle = '#14171c'; ctx.font = '700 14px Archivo, sans-serif';
        ctx.fillText('Textilfaser quillt durch Soda (Na₂CO₃, pH ↑) auf', 175, 120);
        // Dirt popping off
        const pop = Math.sin(t * Math.PI) * 55;
        ctx.fillStyle = '#e67700';
        ctx.beginPath(); ctx.arc(340, 95 - pop, 14, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffd43b'; ctx.font = '700 12px Archivo, sans-serif';
        ctx.fillText('Schmutz löst sich leichter!', 265, 28);
      } else if (cur === 2) {
        // Bleach + TAED fading stain
        const alpha = Math.max(0.08, 1 - t * 1.15);
        ctx.fillStyle = `rgba(166, 30, 77, ${alpha})`;
        ctx.beginPath(); ctx.arc(470, 108, 46, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = '700 12px Archivo, sans-serif';
        ctx.fillText('Rotwein / Obst', 428, 174);

        // Peroxyessigsäure attacking
        const px = 120 + t * 300;
        ctx.fillStyle = '#20c997';
        ctx.fillRect(px - 72, 86, 144, 42);
        ctx.fillStyle = '#0f172a'; ctx.font = '800 12px Archivo, sans-serif';
        ctx.fillText('Peroxyessigsäure', px - 58, 111);
        ctx.fillStyle = '#a5d8ff'; ctx.fillText('TAED + 2 H₂O₂ (schon bei 30–40 °C aktiv!)', 30, 32);
      } else if (cur === 3) {
        // 4 Enzymes
        const enz = [
          ['Proteasen', 'Eiweiß', '#ff6b6b'],
          ['Amylasen', 'Kohlenhydrate', '#ffd43b'],
          ['Lipasen', 'Fette', '#51cf66'],
          ['Cellulasen', 'Faser-Knötchen', '#74c0fc']
        ];
        enz.forEach(([n, target, col], i) => {
          const x = 35 + i * 160;
          const cut = Math.sin(ts * 0.006 + i) * 6;
          ctx.fillStyle = 'rgba(255,255,255,0.08)';
          ctx.fillRect(x, 38, 144, 140);
          ctx.fillStyle = col; ctx.font = '800 14px Archivo, sans-serif';
          ctx.fillText(n, x + 14, 66);
          ctx.fillStyle = '#fff'; ctx.font = '600 12px Archivo, sans-serif';
          ctx.fillText('✂️ spalten:', x + 14, 102 + cut * 0.4);
          ctx.fillStyle = col; ctx.font = '700 13px Archivo, sans-serif';
          ctx.fillText(target, x + 14, 130);
        });
      } else {
        // Optical brightener: UV in -> visible blue-white out
        ctx.fillStyle = '#e9ecef';
        ctx.fillRect(260, 140, 160, 50);
        ctx.fillStyle = '#14171c'; ctx.font = '700 13px Archivo, sans-serif';
        ctx.fillText('Weiße Wäsche', 292, 170);

        // UV ray coming in
        ctx.strokeStyle = '#ae3ec9'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(110, 26); ctx.lineTo(315, 140); ctx.stroke();
        ctx.fillStyle = '#da77f2'; ctx.font = '700 13px Archivo, sans-serif';
        ctx.fillText('Unsichtbares UV-Licht rein', 65, 22);

        // Glowing blue-white ray going out
        const glow = 0.6 + Math.sin(ts * 0.008) * 0.35;
        ctx.strokeStyle = `rgba(165,216,255,${glow})`; ctx.lineWidth = 9;
        ctx.beginPath(); ctx.moveTo(355, 140); ctx.lineTo(560, 26); ctx.stroke();
        ctx.fillStyle = '#a5d8ff';
        ctx.fillText('Sichtbares Weiß-Blau raus ✨', 440, 22);
      }
    });
  }

  // =========================================================================
  // 11. HALOGEN-KW: RADIKALISCHE SUBSTITUTION (h1, h2, h3)
  // =========================================================================
  function initSR(box) {
    const phases = [
      ['1. Startreaktion (Homolyse)', 'UV-Licht spaltet ein Chlormolekül (Cl₂) symmetrisch in zwei sehr reaktive Chlor-Radikale (2 Cl•).'],
      ['2. Kettenwachstum (a)', 'Ein Cl• schnappt sich ein H-Atom vom Methan (CH₄) → es entstehen HCl und ein Methyl-Radikal (•CH₃).'],
      ['3. Kettenwachstum (b)', 'Das Methyl-Radikal (•CH₃) greift das nächste Cl₂ an → Chlormethan (CH₃Cl) + ein neues Cl• entsteht!']
    ];
    box.innerHTML = `
      <div class="stat-strip">
        <div class="stat-box"><b>F · Cl · Br · I</b><span>Die 4 Halogene</span></div>
        <div class="stat-box"><b>S<sub>R</sub></b><span>Radikalische Substitution</span></div>
        <div class="stat-box"><b>1987</b><span>Protokoll von Montreal</span></div>
      </div>
      <div class="anim-ctrl">
        ${phases.map((p, i) => `<button class="pill ${i === 0 ? 'on' : ''}" data-i="${i}">${p[0]}</button>`).join('')}
      </div>
      <canvas class="anim-cv"></canvas>
      <div class="anim-cap" id="sr-cap"><b>${phases[0][0]}:</b> ${phases[0][1]}</div>`;
    const { ctx, w, h } = setupCanvas(box.querySelector('canvas'), 680, 195);
    const cap = box.querySelector('#sr-cap');
    let ph = 0, t = 0;
    box.querySelectorAll('.pill').forEach(b => b.onclick = () => {
      ph = +b.dataset.i; t = 0;
      box.querySelectorAll('.pill').forEach(x => x.classList.toggle('on', x === b));
      cap.innerHTML = `<b>${phases[ph][0]}:</b> ${phases[ph][1]}`;
    });

    function ball(x, y, r, col, txt) {
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = col; ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = '800 13px Archivo, sans-serif';
      ctx.textAlign = 'center'; ctx.fillText(txt, x, y + 5); ctx.textAlign = 'left';
    }

    loop(() => {
      t = Math.min(1, t + 0.015);
      ctx.fillStyle = '#111622';
      ctx.fillRect(0, 0, w, h);

      if (ph === 0) {
        const sep = t * 85;
        ctx.strokeStyle = '#cc5de8'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(340, 14); ctx.lineTo(328, 48); ctx.lineTo(348, 48); ctx.lineTo(336, 82); ctx.stroke();
        ctx.fillStyle = '#e599f7'; ctx.font = '700 12px Archivo, sans-serif'; ctx.fillText('UV-Licht', 356, 36);
        ball(318 - sep, 110, 22, '#40c057', t > 0.3 ? 'Cl•' : 'Cl');
        ball(362 + sep, 110, 22, '#40c057', t > 0.3 ? 'Cl•' : 'Cl');
        ctx.fillStyle = '#fff'; ctx.font = '700 14px Archivo, sans-serif';
        ctx.fillText('Cl₂  —(UV)→  2 Cl•', 278, 172);
      } else if (ph === 1) {
        // Cl• grabs H from CH4
        const hx = 290 - t * 90;
        ball(165, 105, 22, '#40c057', 'Cl');
        ball(hx, 105, 14, '#adb5bd', 'H');
        ball(340 + t * 50, 105, 26, '#495057', t > 0.5 ? '•CH₃' : 'CH₃');
        ctx.fillStyle = '#fff'; ctx.font = '700 14px Archivo, sans-serif';
        ctx.fillText('Cl• + CH₄  →  HCl + •CH₃', 250, 172);
      } else {
        // •CH3 grabs Cl from Cl2
        const clx = 390 - t * 115;
        ball(230, 105, 26, '#495057', 'CH₃');
        ball(clx, 105, 22, '#40c057', 'Cl');
        ball(435 + t * 65, 105, 22, '#40c057', t > 0.5 ? 'Cl•' : 'Cl');
        ctx.fillStyle = '#69db7c'; ctx.font = '700 14px Archivo, sans-serif';
        ctx.fillText('•CH₃ + Cl₂  →  CH₃Cl (Halogen-KW!) + Cl•', 195, 172);
      }
    });
  }

  // =========================================================================
  // 12. HALOGEN-KW: STRUKTURFORMEL-EXPLORER (h4–h9)
  // =========================================================================
  function initStructs(box) {
    const mols = [
      {
        name: 'Tetrachlorethen („Per“) vs. Trichlorethen („Tri“)',
        tag: 'Lösungsmittel (h6)',
        note: '<b>Per</b> = 4 Cl an C=C → Metallindustrie & Textilreinigung (Pflegesymbol „P“). <b>Tri</b> = 3 Cl + 1 H → früher Fleckenputzmittel, heute verboten (giftig).',
        svg: `<svg viewBox="0 0 560 150" class="mol-svg">
          <g transform="translate(20,10)">
            <line x1="85" y1="62" x2="145" y2="62" stroke="currentColor" stroke-width="3"/><line x1="85" y1="70" x2="145" y2="70" stroke="currentColor" stroke-width="3"/>
            <line x1="85" y1="66" x2="50" y2="34" stroke="currentColor" stroke-width="2.5"/><line x1="85" y1="66" x2="50" y2="98" stroke="currentColor" stroke-width="2.5"/>
            <line x1="145" y1="66" x2="180" y2="34" stroke="currentColor" stroke-width="2.5"/><line x1="145" y1="66" x2="180" y2="98" stroke="currentColor" stroke-width="2.5"/>
            <text x="78" y="72" class="at">C</text><text x="142" y="72" class="at">C</text>
            <text x="28" y="34" class="cl">Cl</text><text x="28" y="108" class="cl">Cl</text>
            <text x="184" y="34" class="cl">Cl</text><text x="184" y="108" class="cl">Cl</text>
            <text x="45" y="135" class="lb">Tetrachlorethen (Per)</text>
          </g>
          <g transform="translate(300,10)">
            <line x1="85" y1="62" x2="145" y2="62" stroke="currentColor" stroke-width="3"/><line x1="85" y1="70" x2="145" y2="70" stroke="currentColor" stroke-width="3"/>
            <line x1="85" y1="66" x2="50" y2="34" stroke="currentColor" stroke-width="2.5"/><line x1="85" y1="66" x2="50" y2="98" stroke="currentColor" stroke-width="2.5"/>
            <line x1="145" y1="66" x2="180" y2="34" stroke="currentColor" stroke-width="2.5"/><line x1="145" y1="66" x2="180" y2="98" stroke="currentColor" stroke-width="2.5"/>
            <text x="78" y="72" class="at">C</text><text x="142" y="72" class="at">C</text>
            <text x="28" y="34" class="cl">Cl</text><text x="28" y="108" class="cl">Cl</text>
            <text x="184" y="34" class="cl">Cl</text><text x="184" y="108" class="h">H</text>
            <text x="50" y="135" class="lb">Trichlorethen (Tri)</text>
          </g></svg>`
      },
      {
        name: 'Flurane: Isofluran, Sevofluran, Desfluran',
        tag: 'Narkosemittel (h5)',
        note: 'Fluor- und chlorhalogenierte <b>Ether (–O–)</b>. Vorteile: leicht verdampfbar (flüchtig), unbrennbar, geringe Nebenwirkungen (Ersatz für leberschädigendes Chloroform CHCl₃).',
        svg: `<svg viewBox="0 0 560 130" class="mol-svg">
          <g transform="translate(15,15)"><text x="10" y="55" class="fl">F₃C–CHCl–<tspan class="ox">O</tspan>–CHF₂</text><text x="45" y="95" class="lb">Isofluran</text></g>
          <g transform="translate(200,15)"><text x="0" y="55" class="fl">(CF₃)₂CH–<tspan class="ox">O</tspan>–CH₂F</text><text x="45" y="95" class="lb">Sevofluran</text></g>
          <g transform="translate(395,15)"><text x="0" y="55" class="fl">F₃C–CHF–<tspan class="ox">O</tspan>–CHF₂</text><text x="40" y="95" class="lb">Desfluran</text></g>
        </svg>`
      },
      {
        name: 'DDT (Dichlordiphenyltrichlorethan)',
        tag: 'Pestizid (h7)',
        note: 'Name zerlegt: <b>Di-chlor</b> (2× Cl an Ringen) + <b>di-phenyl</b> (2 Benzolringe) + <b>tri-chlor-ethan</b> (C–CCl₃). Verboten ab 1970er: reichert sich im Fett an, dünne Eierschalen bei Greifvögeln, Krebsverdacht.',
        svg: `<svg viewBox="0 0 560 155" class="mol-svg">
          <polygon points="150,95 178,78 206,95 206,125 178,142 150,125" fill="none" stroke="currentColor" stroke-width="2.5"/>
          <circle cx="178" cy="110" r="14" fill="none" stroke="currentColor" stroke-width="1.5"/>
          <polygon points="354,95 382,78 410,95 410,125 382,142 354,125" fill="none" stroke="currentColor" stroke-width="2.5"/>
          <circle cx="382" cy="110" r="14" fill="none" stroke="currentColor" stroke-width="1.5"/>
          <line x1="206" y1="95" x2="280" y2="75" stroke="currentColor" stroke-width="2.5"/>
          <line x1="354" y1="95" x2="280" y2="75" stroke="currentColor" stroke-width="2.5"/>
          <line x1="280" y1="75" x2="280" y2="38" stroke="currentColor" stroke-width="2.5"/>
          <line x1="150" y1="125" x2="125" y2="135" stroke="currentColor" stroke-width="2.5"/>
          <line x1="410" y1="125" x2="435" y2="135" stroke="currentColor" stroke-width="2.5"/>
          <text x="102" y="142" class="cl">Cl</text><text x="440" y="142" class="cl">Cl</text>
          <text x="262" y="30" class="cl">CCl₃</text><text x="268" y="96" class="at">CH</text>
          <text x="210" y="150" class="lb">2× Phenyl + 2× Cl + CCl₃</text>
        </svg>`
      },
      {
        name: 'TCDD-Dioxin („Sevesogift“) & Lindan',
        tag: 'Chlorierte Schadstoffe (h8)',
        note: '<b>TCDD:</b> 2,3,7,8-Tetrachlordibenzodioxin (Nebenprodukt bei Herbiziden wie Agent Orange). <b>Lindan:</b> γ-Hexachlorcyclohexan (6× Cl am Ring, früher Holzschutz).',
        svg: `<svg viewBox="0 0 560 145" class="mol-svg">
          <g transform="translate(20,15)">
            <polygon points="40,45 68,28 96,45 96,75 68,92 40,75" fill="none" stroke="currentColor" stroke-width="2.3"/>
            <polygon points="156,45 184,28 212,45 212,75 184,92 156,75" fill="none" stroke="currentColor" stroke-width="2.3"/>
            <line x1="96" y1="45" x2="126" y2="36" stroke="currentColor" stroke-width="2.3"/><line x1="126" y1="36" x2="156" y2="45" stroke="currentColor" stroke-width="2.3"/>
            <line x1="96" y1="75" x2="126" y2="84" stroke="currentColor" stroke-width="2.3"/><line x1="126" y1="84" x2="156" y2="75" stroke="currentColor" stroke-width="2.3"/>
            <text x="120" y="36" class="ox">O</text><text x="120" y="96" class="ox">O</text>
            <text x="12" y="45" class="cl">Cl</text><text x="12" y="82" class="cl">Cl</text>
            <text x="218" y="45" class="cl">Cl</text><text x="218" y="82" class="cl">Cl</text>
            <text x="58" y="122" class="lb">TCDD-Dioxin (4× Cl)</text>
          </g>
          <g transform="translate(340,15)">
            <polygon points="60,40 92,22 124,40 124,76 92,94 60,76" fill="none" stroke="currentColor" stroke-width="2.5"/>
            <text x="86" y="16" class="cl">Cl</text><text x="86" y="112" class="cl">Cl</text>
            <text x="34" y="40" class="cl">Cl</text><text x="34" y="84" class="cl">Cl</text>
            <text x="130" y="40" class="cl">Cl</text><text x="130" y="84" class="cl">Cl</text>
            <text x="42" y="125" class="lb">Lindan (6× Cl am Ring)</text>
          </g></svg>`
      },
      {
        name: 'Freone (FCKW): Freon-11, Freon-12, Freon-113',
        tag: 'FCKW / CFK (h9)',
        note: 'Bei <b>CFK</b> sind <i>alle</i> H-Atome durch F und Cl ersetzt. Früher Treibgas & Kältemittel → heute ersetzt durch Propan, Butan, Pentan, NH₃ oder CO₂.',
        svg: `<svg viewBox="0 0 560 130" class="mol-svg">
          <g transform="translate(30,10)"><text x="20" y="58" class="at">C<tspan class="cl">Cl₃</tspan><tspan class="fl">F</tspan></text><text x="10" y="96" class="lb">Freon-11</text></g>
          <g transform="translate(210,10)"><text x="20" y="58" class="at">C<tspan class="cl">Cl₂</tspan><tspan class="fl">F₂</tspan></text><text x="10" y="96" class="lb">Freon-12</text></g>
          <g transform="translate(390,10)"><text x="10" y="58" class="at">C₂<tspan class="cl">Cl₃</tspan><tspan class="fl">F₃</tspan></text><text x="10" y="96" class="lb">Freon-113</text></g>
        </svg>`
      }
    ];
    box.innerHTML = `
      <div class="anim-ctrl">
        ${mols.map((m, i) => `<button class="pill ${i === 0 ? 'on' : ''}" data-i="${i}">${m.tag}</button>`).join('')}
      </div>
      <div class="struct-stage" id="st-stage"></div>
      <div class="anim-cap" id="st-cap"></div>`;
    const st = box.querySelector('#st-stage');
    const cap = box.querySelector('#st-cap');
    function show(i) {
      box.querySelectorAll('.pill').forEach((x, idx) => x.classList.toggle('on', idx === i));
      st.innerHTML = `<h4 class="mol-title">${mols[i].name}</h4>${mols[i].svg}`;
      cap.innerHTML = mols[i].note;
    }
    show(0);
    box.querySelectorAll('.pill').forEach(b => b.onclick = () => show(+b.dataset.i));
  }

  // =========================================================================
  // 13. HALOGEN-KW: PVC, WEICHMACHER & PTFE / GORE-TEX (h10, h11, h12)
  // =========================================================================
  function initPoly(box) {
    box.innerHTML = `
      <div class="anim-ctrl">
        <button class="pill on" data-m="pvc">Polymerisation: PVC</button>
        <button class="pill" data-m="ptfe">Polymerisation: PTFE (Teflon)</button>
        <button class="pill" data-m="weich">Weichmacher (Phthalate)</button>
        <button class="pill" data-m="gore">Gore-Tex Membran</button>
      </div>
      <canvas class="anim-cv"></canvas>
      <div class="anim-cap" id="py-cap"></div>`;
    const { ctx, w, h } = setupCanvas(box.querySelector('canvas'), 680, 240);
    const cap = box.querySelector('#py-cap');
    let mode = 'pvc', t = 0;

    const caps = {
      pvc: '<b>PVC-Polymerisation:</b> <code>n CH₂=CHCl (Vinylchlorid) → –[CH₂–CHCl]ₙ– (Polyvinylchlorid)</code>. Bei zu niedriger Verbrennungstemperatur entstehen <b>ätzendes HCl</b> und <b>hochgiftige Dioxine</b> → Hochtemperatur-Spezialanlagen!',
      ptfe: '<b>PTFE (Teflon)-Polymerisation:</b> <code>n CF₂=CF₂ (Tetrafluorethen) → –[CF₂–CF₂]ₙ–</code> (mit Radikalbildner). 3 Top-Eigenschaften: <b>chemikalienbeständig</b>, extrem <b>geringe Reibung</b>, extrem <b>niedrige Oberflächenspannung</b>.',
      weich: '<b>Weichmacher (Phthalate, PCB):</b> Sind <b>nicht kovalent</b> im PVC gebunden (nur polare Wechselwirkung) → können ausdampfen („Neuwagengeruch“)! Risiken: hormonstörend, entwicklungs-/reproduktionshemmend, weniger Spermien.',
      gore: '<b>Gore-Tex (expandierte PTFE-Membran):</b> Mikroporöse Membran! <b>Große Regentropfen</b> prallen außen ab (wasserundurchlässig), während <b>winzige Wasserdampf-Moleküle</b> (Schweiß) von innen entweichen können (dampfdiffusionsoffen)!'
    };
    cap.innerHTML = caps[mode];
    box.querySelectorAll('.pill').forEach(b => b.onclick = () => {
      mode = b.dataset.m; t = 0;
      box.querySelectorAll('.pill').forEach(x => x.classList.toggle('on', x === b));
      cap.innerHTML = caps[mode];
    });

    const drops = Array.from({ length: 7 }, (_, i) => ({ x: 95 + i * 82, y: 18 + (i * 29) % 50, vy: 1.4 }));
    const vapors = Array.from({ length: 14 }, (_, i) => ({ x: 70 + i * 44, y: 225 - (i * 17) % 60 }));

    loop(ts => {
      t = (t + 0.008) % 1;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, w, h);

      if (mode === 'pvc' || mode === 'ptfe') {
        const isPvc = mode === 'pvc';
        const join = Math.min(1, t * 1.4);
        const gap = 148 - join * 46;
        const startX = 115 + join * 55;
        ctx.fillStyle = '#a5d8ff'; ctx.font = '700 13px Archivo, sans-serif';
        ctx.fillText(join < 0.7 ? 'Monomere (mit C=C Doppelbindung) nähern sich …' : 'Doppelbindung klappt auf → Polymerkette –[C–C]ₙ– !', 24, 28);

        for (let i = 0; i < 4; i++) {
          const x = startX + i * gap;
          // Link between monomers when joined
          if (i > 0 && join > 0.65) {
            ctx.strokeStyle = '#69db7c'; ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.moveTo(x - gap + 48, 120); ctx.lineTo(x, 120); ctx.stroke();
          }
          // C-C bond (double -> single)
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(x, 120); ctx.lineTo(x + 48, 120); ctx.stroke();
          if (join < 0.65) {
            ctx.beginPath(); ctx.moveTo(x, 112); ctx.lineTo(x + 48, 112); ctx.stroke();
          }
          // C atoms
          ctx.fillStyle = '#495057';
          ctx.beginPath(); ctx.arc(x, 120, 14, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(x + 48, 120, 14, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = '800 12px Archivo, sans-serif';
          ctx.fillText('C', x - 4, 124); ctx.fillText('C', x + 44, 124);

          // Substituents
          const subs = isPvc ? [['H', '#adb5bd'], ['H', '#adb5bd'], ['H', '#adb5bd'], ['Cl', '#40c057']]
            : [['F', '#fcc419'], ['F', '#fcc419'], ['F', '#fcc419'], ['F', '#fcc419']];
          const pos = [[x, 76], [x, 164], [x + 48, 76], [x + 48, 164]];
          pos.forEach(([px, py], idx) => {
            ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(px, py < 120 ? 106 : 134); ctx.lineTo(px, py); ctx.stroke();
            ctx.fillStyle = subs[idx][1]; ctx.font = '800 13px Archivo, sans-serif';
            ctx.fillText(subs[idx][0], px - 6, py + (py < 120 ? -6 : 16));
          });
        }
      } else if (mode === 'weich') {
        // Two PVC chains with phthalates drifting out
        [75, 165].forEach(y => {
          ctx.strokeStyle = '#adb5bd'; ctx.lineWidth = 8;
          ctx.beginPath(); ctx.moveTo(40, y); ctx.lineTo(w - 40, y); ctx.stroke();
          ctx.fillStyle = '#14171c'; ctx.font = '700 11px Archivo, sans-serif';
          ctx.fillText('PVC-Polymerkette (kovalent gebunden)', 235, y + 4);
        });
        // Phthalate molecules floating out
        for (let i = 0; i < 6; i++) {
          const x = 110 + i * 92;
          const drift = ((t + i * 0.17) % 1) * 115;
          ctx.fillStyle = '#ff6b6b';
          ctx.beginPath(); ctx.roundRect(x - 24, 108 - drift, 48, 22, 6); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = '700 10px Archivo, sans-serif';
          ctx.fillText('Phthalat', x - 20, 123 - drift);
        }
        ctx.fillStyle = '#ffa8a8'; ctx.font = '700 12px Archivo, sans-serif';
        ctx.fillText('↑ Weichmacher dampfen aus („Neuwagengeruch“) – nicht kovalent gebunden!', 110, 22);
      } else {
        // Gore-Tex membrane
        ctx.fillStyle = '#ced4da';
        for (let x = 0; x < w; x += 48) {
          ctx.fillRect(x, 108, 34, 22); // micropores (14px wide)
        }
        ctx.fillStyle = '#fff'; ctx.font = '700 12px Archivo, sans-serif';
        ctx.fillText('Außen: Regen (große Tropfen prallen ab)', 16, 22);
        ctx.fillText('Innen: Schweiß als Wasserdampf (winzig → passt durch Mikroporen!)', 16, h - 12);

        // Rain drops bouncing off top
        drops.forEach(d => {
          d.y += d.vy;
          if (d.y > 90) d.vy = -1.6;
          if (d.y < 32) d.vy = 1.6;
          ctx.fillStyle = '#339af0';
          ctx.beginPath(); ctx.arc(d.x, d.y, 16, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = '700 9px Archivo, sans-serif';
          ctx.fillText('H₂O', d.x - 10, d.y + 3);
        });

        // Vapor molecules passing through pores
        vapors.forEach((v, i) => {
          v.y -= 1.1;
          if (v.y < 24) v.y = 215;
          const poreX = Math.round(v.x / 48) * 48 - 7;
          const drawX = (v.y > 96 && v.y < 140) ? poreX : v.x;
          ctx.fillStyle = '#96f2d7';
          ctx.beginPath(); ctx.arc(drawX, v.y, 4.5, 0, Math.PI * 2); ctx.fill();
        });
      }
    });
  }

  const MODULES = [
    { id: 'k-greenhouse', c: 'k', title: 'Treibhauseffekt-Simulator', sub: 'Kurzwellig rein, Infrarot zurück · −18 °C vs. +15 °C vs. Klimawandel', qs: 'Fragen k1, k3', init: initGreenhouse },
    { id: 'k-keeling', c: 'k', title: 'Keeling-Kurve (CO₂-Entwicklung)', sub: '280 → 295 → 313 → 432 ppm · Jahreszeiten-Zacken', qs: 'Frage k4', init: initKeeling },
    { id: 'k-ozone', c: 'k', title: 'Ozonloch & Chlor-Katalysator', sub: 'UV spaltet FCKW · 1 Cl zerstört bis zu 100.000 O₃', qs: 'Frage k5', init: initOzone },
    { id: 'k-gulf', c: 'k', title: 'Golfstrom & Thermohaline Pumpe', sub: 'Warum Schmelzwasser & Wärme die AMOC bremsen', qs: 'Frage k6', init: initGulf },
    { id: 'k-austria', c: 'k', title: 'Österreich (+3,1 °C) & 7 Klimaschutz-Maßnahmen', sub: 'Reise durch Österreich & Eselsbrücke', qs: 'Fragen k2, k7', init: initAustria },
    { id: 't-micelle', c: 't', title: 'Tensid-Aufbau, Micellen & Tyndalleffekt', sub: 'Kopf/Schwanz, Oberflächenspannung & Laserstrahl', qs: 'Frage t1', init: initMicelle },
    { id: 't-wash', c: 't', title: 'Waschvorgang in 5 Schritten & Schaumlamelle', sub: 'Von der Benetzung bis zum Ausspülen', qs: 'Frage t2', init: initWash },
    { id: 't-types', c: 't', title: 'Die 4 Tensidarten & TPS vs. LAS', sub: 'Ladungen, Einsatzgebiete & Schaumberge-Lösung', qs: 'Fragen t3, t4', init: initTypes },
    { id: 't-soap', c: 't', title: 'Verseifung, Kern-/Schmierseife & Kalkseife', sub: 'NaOH vs. KOH & hartes Wasser (Grauschleier)', qs: 'Fragen t5, t6', init: initSoap },
    { id: 't-detergent', c: 't', title: 'Vollwaschmittel-Baukasten', sub: 'Zeolith A, Soda, Natriumperborat + TAED, Enzyme, Aufheller', qs: 'Fragen t7, t8', init: initDetergent },
    { id: 'h-sr', c: 'h', title: 'Halogen-KW & Radikalische Substitution (S_R)', sub: 'F, Cl, Br, I · Start & Kettenwachstum · Montreal 1987', qs: 'Fragen h1–h3', init: initSR },
    { id: 'h-structs', c: 'h', title: 'Strukturformel-Explorer', sub: 'Per/Tri, Flurane, DDT, Dioxin, Lindan & Freone', qs: 'Fragen h4–h9', init: initStructs },
    { id: 'h-poly', c: 'h', title: 'PVC, Weichmacher & PTFE (Gore-Tex)', sub: 'Polymerisation, ausdampfende Phthalate & Mikroporen', qs: 'Fragen h10–h12', init: initPoly }
  ];

  function renderExplain(container, chFilter, CH, focusId) {
    stopAll();
    const items = MODULES.filter(m => chFilter === 'all' || m.c === chFilter);
    container.innerHTML = items.map(m => {
      const ch = CH[m.c] || { f: '', c: 'var(--t)' };
      return `<article class="anim-card" id="anim-${m.id}">
        <div class="anim-hd" style="--c:${ch.c}">
          <small>${ch.f} · ${m.qs}</small>
          <h3>${m.title}</h3>
          <p>${m.sub}</p>
        </div>
        <div class="anim-bd" data-mod="${m.id}"></div>
      </article>`;
    }).join('');
    items.forEach(m => {
      const bd = container.querySelector(`[data-mod="${m.id}"]`);
      if (bd) m.init(bd);
    });
    if (focusId) {
      const target = container.querySelector('#anim-' + focusId);
      if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
    }
  }

  window.ChemieVisuals = { renderExplain, stopAll, ANIM_FOR_Q };
})();
