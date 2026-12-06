/* VendorShield pitch — navigation, scaling, and per-slide visuals. */
(() => {
  const STATIC = /[?&]static\b/.test(location.search);
  if (STATIC) document.documentElement.classList.add('static');
  const stage = document.getElementById('stage');
  const slides = [...stage.querySelectorAll('.slide')];
  const bar = document.getElementById('bar');
  const cur = document.getElementById('cur');
  const N = slides.length;
  const pad = n => String(n).padStart(2, '0');
  document.getElementById('tot').textContent = pad(N);

  /* ---------- fit the 1920×1080 stage to any screen (letterboxed 16:9) ---------- */
  const fit = () => {
    const s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.transform = `scale(${s})`;
  };
  window.addEventListener('resize', fit);
  fit();

  /* ---------- slide 2: waffle of 100 squares, 85 lit ---------- */
  const waffle = document.getElementById('waffle');
  waffle.innerHTML = Array.from({ length: 100 }, (_, k) =>
    `<i class="${k < 85 ? 'on' : ''}" style="--k:${k}"></i>`).join('');

  /* ---------- slide 7: accounting firm → 20 PME clients ---------- */
  const net = document.getElementById('net');
  const svg = document.getElementById('netSvg');
  const cx = 550, cy = 390, rx = 480, ry = 310, COUNT = 20;
  let lines = '', nodes = '';
  for (let i = 0; i < COUNT; i++) {
    const a = -Math.PI / 2 + (i / COUNT) * Math.PI * 2;
    const x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
    const d = (0.5 + i * 0.06).toFixed(2);
    const path = `M${cx} ${cy} L${x.toFixed(1)} ${y.toFixed(1)}`;
    lines += `<path class="ln" style="--d:${d}s" d="${path}"/>`;
    if (i % 4 === 1) {
      lines += `<circle r="4" class="flowdot"><animateMotion dur="${(2.4 + (i % 3) * 0.4).toFixed(1)}s" begin="${(1.8 + i * 0.1).toFixed(1)}s" repeatCount="indefinite" path="${path}"/></circle>`;
    }
    nodes += `<div class="sme" style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;--d:${(+d + 0.3).toFixed(2)}s">PME ${pad(i + 1)}</div>`;
  }
  svg.innerHTML = lines;
  net.insertAdjacentHTML('beforeend', nodes);

  /* ---------- slide 4: risk score count-up ---------- */
  const score = document.getElementById('score');
  let raf = 0;
  const countUp = () => {
    cancelAnimationFrame(raf);
    if (STATIC) { score.textContent = '92'; return; }
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t0 = performance.now() + (reduce ? 0 : 600), dur = reduce ? 1 : 1600;
    const tick = now => {
      const p = Math.min(1, Math.max(0, (now - t0) / dur));
      score.textContent = Math.round(92 * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    score.textContent = '0';
    raf = requestAnimationFrame(tick);
  };

  /* ---------- navigation ---------- */
  /* slide 3: the €48,000 payment moves one checkpoint per click instead of looping.
     Steps: 0 start, 1-3 the three checkpoints, 4 the fraudulent account. */
  const s3 = stage.querySelector('.s3');
  const track = s3.querySelector('.track');
  const gates = [...s3.querySelectorAll('.gate')];
  const ticks = [...track.querySelectorAll('.tick')];
  const STEPS = 4;
  let step = 0;
  const setStep = k => {
    step = k;
    track.dataset.step = k;
    gates.forEach((g, j) => g.classList.toggle('here', j === k - 1));
    ticks.forEach((t, j) => t.classList.toggle('hit', j < k));
  };

  let i = -1;
  const go = n => {
    n = Math.max(0, Math.min(N - 1, n));
    if (n === i) return;
    // entering slide 3 forwards starts the payment at the beginning; coming back from slide 4 shows it arrived
    if (slides[n] === s3) setStep(STATIC || n < i ? STEPS : 0);
    slides.forEach((s, k) => {
      s.classList.toggle('active', k === n);
      s.setAttribute('aria-hidden', k === n ? 'false' : 'true');
    });
    i = n;
    stage.dataset.i = n;
    bar.style.width = `${((n + 1) / N) * 100}%`;
    cur.textContent = pad(n + 1);
    if (slides[n].classList.contains('s4')) countUp();
    // restart SMIL animations (pulses) so they appear in sync with the slide
    slides[n].querySelectorAll('svg').forEach(s => s.setCurrentTime && s.setCurrentTime(0));
    if (location.hash !== `#slide-${n + 1}`) history.replaceState(null, '', `#slide-${n + 1}`);
  };
  const next = () => {
    if (slides[i] === s3 && step < STEPS) return setStep(step + 1);
    go(i + 1);
  };
  const prev = () => {
    if (slides[i] === s3 && step > 0) return setStep(step - 1);
    go(i - 1);
  };

  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    // a focused control button handles its own Enter/Space: don't advance twice
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('button')) return;
    switch (e.key) {
      case 'ArrowRight': case 'ArrowDown': case 'PageDown': case ' ': case 'Enter':
        e.preventDefault(); next(); break;
      case 'ArrowLeft': case 'ArrowUp': case 'PageUp': case 'Backspace':
        e.preventDefault(); prev(); break;
      case 'Home': e.preventDefault(); go(0); break;
      case 'End': e.preventDefault(); go(N - 1); break;
      case 'f': case 'F': toggleFs(); break;
      default:
        if (/^[1-9]$/.test(e.key)) go(+e.key - 1);
    }
  });

  /* fullscreen */
  const toggleFs = () => {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen?.().catch(() => {});
    } catch (_) { /* fullscreen refused: ignore */ }
  };
  // blur after a mouse click so the buttons can hide again and Space doesn't re-press them
  const onClick = (id, fn) => document.getElementById(id).addEventListener('click', e => {
    fn();
    if (e.detail) e.currentTarget.blur();
  });
  onClick('fs', toggleFs);
  onClick('prev', prev);
  onClick('next', next);

  /* touch swipe */
  let tx = null;
  document.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', e => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
    tx = null;
  });

  /* prevent any accidental scroll */
  document.addEventListener('wheel', e => e.preventDefault(), { passive: false });

  const fromHash = () => {
    const m = /^#slide-(\d+)$/.exec(location.hash);
    return m ? +m[1] - 1 : 0;
  };
  window.addEventListener('hashchange', () => go(fromHash()));
  go(fromHash());
})();
