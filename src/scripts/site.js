// Client behaviour for the portfolio page. Ported from the design board "M".
const T = {
  day: { fg: '#111312', accent: '#0f8a4f' },
  night: { fg: '#e8ece9', accent: '#4ade80' }
};
const CASE_COUNT = 3;

class App {
  constructor(root) {
    this.root0 = root;
    let seen = false, rm = false;
    try { seen = sessionStorage.getItem('azziz-intro2') === '1'; } catch (e) {}
    try { rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    this.state = { theme: null, q: 0, bugOn: false, fixed: [], now: Date.now(), still: false, toast: '', menu: false, cs: -1, intro: !seen && !rm, introHold: !seen && !rm, introSkip: false, sound: false };
    this.render();
    root.addEventListener('click', (e) => this.onAct(e));
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (this.state.cs >= 0) this.closeCase();
      else if (this.state.menu) this.setState({ menu: false });
    });
    this.componentDidMount();
  }
  setState(p, cb) {
    Object.assign(this.state, p);
    this.render();
    if (this.dotsRefresh) this.dotsRefresh();
    if (cb) cb();
  }
  onAct(e) {
    const el = e.target && e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el || !this.root0.contains(el)) return;
    const a = el.getAttribute('data-act'), s = this.state;
    if (a === 'toggleTheme') this.switchTheme(this.mode === 'day' ? 'night' : 'day');
    else if (a === 'toggleBug') this.setState({ bugOn: !s.bugOn, fixed: [] });
    else if (a === 'skipIntro') { if (s.introSkip) return; if (this.introT) clearTimeout(this.introT); this.setState({ introSkip: true, introHold: false }); this.introT = setTimeout(() => this.setState({ intro: false }), 700); }
    else if (a === 'toggleSound') this.toggleSound();
    else if (a === 'toggleStill') this.setState({ still: !s.still });
    else if (/^open\d$/.test(a)) this.openCase(+a.slice(4), e);
    else if (a === 'closeCase') this.closeCase();
    else if (a === 'nextCase') { const n = (s.cs + 1) % CASE_COUNT; this.setState({ cs: n }, () => { const cv = document.querySelector('.cover:not([hidden])'); if (cv) cv.scrollTop = 0; }); }
    else if (a === 'toggleMenu') this.setState({ menu: !s.menu });
    else if (a === 'closeMenu') this.setState({ menu: false });
    else if (a === 'copyEmail') {
      const email = 'azzizghofur@gmail.com';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(email).then(() => this.showToast('Email copied'), () => this.showToast(email));
        else this.showToast(email);
      } catch (err) { this.showToast(email); }
    }
    else if (/^fix\d$/.test(a)) { const i = +a.slice(3); if (s.fixed.indexOf(i) === -1) this.setState({ fixed: s.fixed.concat([i]) }); }
    else if (a === 'pick') this.setState({ q: +el.getAttribute('data-q') });
  }
  render() {
    const s = this.state, root = this.root0;
    let hh = '00', mm = '00', hour = 12;
    try {
      const t = new Date(s.now).toLocaleTimeString('en-GB', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit' });
      hh = t.slice(0, 2); mm = t.slice(3, 5); hour = parseInt(hh, 10);
    } catch (e) {}
    const mode = s.theme || (hour >= 6 && hour < 18 ? 'day' : 'night');
    this.mode = mode;
    root.setAttribute('data-theme', mode);
    root.querySelectorAll('[data-hh]').forEach((e) => { e.textContent = hh; });
    root.querySelectorAll('[data-mm]').forEach((e) => { e.textContent = mm; });
    root.querySelectorAll('[data-other]').forEach((e) => { e.textContent = mode === 'day' ? 'night' : 'day'; });
    const dots = root.querySelector('.dots');
    if (dots) { dots.setAttribute('data-c', T[mode].fg); dots.setAttribute('data-a', T[mode].accent); }
    const fixed = s.fixed;
    const c = { introOn: s.intro, bugOn: s.bugOn, allFound: fixed.length === 3, moving: !s.still, still: s.still, hasToast: s.toast !== '' };
    for (let i = 0; i < 3; i++) { const bug = s.bugOn && fixed.indexOf(i) === -1; c['b' + i] = bug; c['n' + i] = !bug; c['q' + i] = s.q === i; }
    root.querySelectorAll('[data-if]').forEach((el) => {
      const k = el.getAttribute('data-if'); const neg = k.charAt(0) === '!'; const v = !!c[neg ? k.slice(1) : k];
      const show = neg ? !v : v;
      if (el.hidden === show) el.hidden = !show;
    });
    root.querySelectorAll('[data-found]').forEach((e) => { e.textContent = String(fixed.length); });
    root.style.setProperty('--bug-bg', s.bugOn ? '#e5542b' : 'transparent');
    root.style.setProperty('--bug-fg', s.bugOn ? '#160b06' : 'var(--t-fg)');
    root.classList.toggle('still', s.still);
    root.classList.toggle('intro-on', !!s.introHold);
    root.classList.toggle('locked', s.menu || s.cs >= 0);
    root.classList.toggle('case-on', s.cs >= 0);
    const intro = root.querySelector('.intro'); if (intro) intro.classList.toggle('skip', !!s.introSkip);
    const fm = root.querySelector('.fmenu'); if (fm) fm.classList.toggle('open', s.menu);
    root.querySelectorAll('.menubtn').forEach((b) => b.setAttribute('aria-expanded', s.menu ? 'true' : 'false'));
    root.querySelectorAll('[data-menulabel]').forEach((e) => { e.textContent = s.menu ? 'Close' : 'Menu'; });
    root.querySelectorAll('.sndbtn').forEach((b) => {
      b.classList.toggle('on', s.sound); b.setAttribute('aria-pressed', s.sound ? 'true' : 'false');
      const l = s.sound ? 'Turn ambient sound off' : 'Turn ambient sound on'; b.setAttribute('aria-label', l); b.setAttribute('title', l);
    });
    root.querySelectorAll('[data-cover]').forEach((cv) => { const on = +cv.getAttribute('data-cover') === s.cs; if (cv.hidden === on) cv.hidden = !on; });
    const t = root.querySelector('.toast'); if (t) t.textContent = s.toast;
  }
  componentDidMount() {
    this.timer = setInterval(() => this.setState({ now: Date.now() }), 15000);
    if (this.state.intro) {
      try { sessionStorage.setItem('azziz-intro2', '1'); } catch (e) {}
      this.introT = setTimeout(() => this.setState({ intro: false, introHold: false }), 2600);
    }
    const root = this.root0;
    if (!root || !window.matchMedia) return;
    const fine = matchMedia('(pointer: fine)').matches;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const calm = () => reduce || this.state.still;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=/<>';
    const dot = root.querySelector('.cur-dot'), ring = root.querySelector('.cur-ring'), lab = root.querySelector('.cur-lab');
    let mx = -200, my = -200, rx = -200, ry = -200;
    const clear = (sel, keep) => root.querySelectorAll(sel + '.on').forEach((el) => { if (el !== keep) { el.style.transform = ''; el.classList.remove('on'); } });
    this.onMove = (e) => {
      mx = e.clientX; my = e.clientY;
      if (dot) dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)';
      const el = e.target && e.target.closest ? e.target : null;
      if (!el) return;
      const sp = el.closest('.spot');
      if (sp) { const r = sp.getBoundingClientRect(); sp.style.setProperty('--mx', (mx - r.left) + 'px'); sp.style.setProperty('--my', (my - r.top) + 'px'); }
      const stg = this.stage || (this.stage = root.querySelector('.stage'));
      if (stg && !calm() && fine) { const r = stg.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) { stg.style.setProperty('--px', ((mx - (r.left + r.width / 2)) / innerWidth).toFixed(3)); stg.style.setProperty('--py', ((my - (r.top + r.height / 2)) / innerHeight).toFixed(3)); } }
      if (calm()) { clear('.mag'); clear('.tilt'); clear('.holo'); return; }
      const m = el.closest('.mag'); clear('.mag', m);
      if (m) { const r = m.getBoundingClientRect(); m.style.transform = 'translate(' + ((mx - r.left - r.width / 2) * 0.28) + 'px,' + ((my - r.top - r.height / 2) * 0.4) + 'px)'; m.classList.add('on'); }
      const ho = el.closest('.holo'); clear('.holo', ho);
      if (ho) { const r = ho.getBoundingClientRect(); const px = (mx - r.left) / r.width - 0.5, py = (my - r.top) / r.height - 0.5;
        ho.style.transform = 'perspective(800px) rotateY(' + (px * 18).toFixed(2) + 'deg) rotateX(' + (-py * 18).toFixed(2) + 'deg) scale(1.04)';
        ho.style.setProperty('--fx', (50 + px * 70).toFixed(1) + '%'); ho.style.setProperty('--fy', (50 + py * 70).toFixed(1) + '%');
        ho.style.setProperty('--gx', ((px + 0.5) * 100).toFixed(1) + '%'); ho.style.setProperty('--gy', ((py + 0.5) * 100).toFixed(1) + '%');
        ho.classList.add('on'); }
      const tl = el.closest('.tilt'); clear('.tilt', tl);
      if (tl) { const r = tl.getBoundingClientRect(); const px = (mx - r.left) / r.width - 0.5, py = (my - r.top) / r.height - 0.5; tl.style.setProperty('--gx', ((px + 0.5) * 100) + '%'); tl.style.setProperty('--gy', ((py + 0.5) * 100) + '%'); tl.style.transform = 'perspective(900px) rotateY(' + (px * 9) + 'deg) rotateX(' + (-py * 9) + 'deg)'; tl.classList.add('on'); }
    };
    this.onOver = (e) => {
      const el = e.target && e.target.closest ? e.target : null;
      if (!el) return;
      const c = el.closest('[data-cursor]');
      if (ring) { if (c) { ring.classList.add('big'); ring.style.backgroundColor = getComputedStyle(root).color; if (lab) lab.textContent = c.getAttribute('data-cursor'); } else { ring.classList.remove('big'); ring.style.backgroundColor = 'transparent'; if (lab) lab.textContent = ''; } }
      const s = el.closest('[data-scramble]');
      if (!s || s._busy || calm()) return;
      const node = s.firstChild;
      if (!node || node.nodeType !== 3) return;
      const final = node.nodeValue; let f = 0; s._busy = true;
      const id = setInterval(() => {
        f++;
        node.nodeValue = final.split('').map((ch, i) => (ch === ' ' || i < f / 2) ? ch : chars[Math.floor(Math.random() * chars.length)]).join('');
        if (f / 2 >= final.length) { clearInterval(id); node.nodeValue = final; s._busy = false; }
      }, 28);
    };
    this.onLeave = () => { mx = my = rx = ry = -200; if (this.stage) { this.stage.style.setProperty('--px', 0); this.stage.style.setProperty('--py', 0); } clear('.mag'); clear('.tilt'); clear('.holo'); };
    root.addEventListener('pointermove', this.onMove);
    root.addEventListener('pointerover', this.onOver);
    root.addEventListener('pointerleave', this.onLeave);
    if (fine && !reduce) {
      root.classList.add('has-cursor');
      const loop = () => { rx += (mx - rx) * 0.2; ry += (my - ry) * 0.2; if (ring) ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)'; this.raf = requestAnimationFrame(loop); };
      loop();
    }
    const bg = root.querySelector('.bgshift'), ring2 = root.querySelector('.clickring');
    const TINT = ['rgba(47,69,255,0.16)', 'rgba(15,122,74,0.16)', 'rgba(255,207,46,0.20)'];
    let ticking = false;
    const onScroll = () => {
      ticking = false;
      const cards = Array.prototype.slice.call(root.querySelectorAll('.stk'));
      const work = root.querySelector('#work');
      let active = -1;
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const stickTop = 24 + i * 20;
        if (r.top <= stickTop + 4) active = i;
        const nx = cards[i + 1];
        if (!nx || calm()) { c.style.transform = ''; c.style.filter = ''; return; }
        const p = Math.max(0, Math.min(1, 1 - (nx.getBoundingClientRect().top - stickTop) / r.height));
        c.style.transform = p > 0 ? 'scale(' + (1 - 0.06 * p).toFixed(4) + ')' : '';
        c.style.filter = p > 0 ? 'brightness(' + (1 - 0.35 * p).toFixed(3) + ')' : '';
      });
      const secs = ['top', 'now', 'work', 'competitions', 'ask', 'exp', 'certs', 'contact'];
      let cur = 'top';
      secs.forEach((id) => { const el = root.querySelector('#' + id); if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) cur = id; });
      if (cur !== this.curSec) { this.curSec = cur; root.querySelectorAll('.rail a').forEach((a) => a.setAttribute('data-on', a.getAttribute('data-sec') === cur ? '1' : '0')); }
      if (bg && work) {
        const w = work.getBoundingClientRect(); const mid = window.innerHeight * 0.5;
        const inWork = w.top < mid && w.bottom > mid && active >= 0;
        if (inWork) { bg.style.backgroundColor = TINT[active] || TINT[0]; bg.style.opacity = '1'; } else { bg.style.opacity = '0'; }
      }
    };
    this.onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
    window.addEventListener('scroll', this.onScroll, { passive: true });
    onScroll();
    this.onDown = (e) => {
      this.lastXY = [e.clientX, e.clientY];
      if (!ring2 || calm()) return;
      const t = e.target && e.target.closest ? e.target.closest('a, button') : null;
      if (!t) return;
      ring2.style.setProperty('--p', 'translate(' + e.clientX + 'px,' + e.clientY + 'px)');
      ring2.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
      ring2.classList.remove('go'); void ring2.offsetWidth; ring2.classList.add('go');
    };
    root.addEventListener('pointerdown', this.onDown);
    let lastBlip = 0;
    this.onSndOver = (e) => { if (!this.state.sound || !e.target || !e.target.closest) return; const t = e.target.closest('a, button'); if (!t || t === this.lastHover) return; this.lastHover = t; const n = performance.now(); if (n - lastBlip < 70) return; lastBlip = n; this.blip(1320, 0.018, 0.05); };
    this.onSndDown = (e) => { if (!this.state.sound || !e.target || !e.target.closest || !e.target.closest('a, button')) return; this.blip(660, 0.03, 0.09); };
    root.addEventListener('pointerover', this.onSndOver);
    const stg = root.querySelector('.stage');
    if (stg) {
      let tx = 0, ty = 0, etx = 0, ety = 0, hx = 0, hy = 0, bx = 0, lean = 0, inStage = false, last = -1e9, ex = 0, ey = 0, sacX = 0, sacY = 0, nextSac = 0, nextSmile = 0, nextGest = 0;
      let smv = 0, smVel = 0;
      this.smileT = 0; this.smileHold = false; this.blinkAt = -1e9; this.blink2At = -1e9; this.winkAt = -1e9; this.tiltAt = -1e9; this.nodAt = 0; this.nodAmp = 1;
      const frames = (sel) => { const el = stg.querySelector(sel); return el ? Array.from(el.children) : []; };
      const smF = frames('.smile'), gzL = frames('.gzL'), gzR = frames('.gzR'), blL = frames('.bL'), blR = frames('.bR');
      const setOp = (list, fn) => { for (let i = 0; i < list.length; i++) { const v = fn(i); const o = list[i]; if (Math.abs((o._o || 0) - v) > 0.004) { o._o = v; o.style.opacity = v.toFixed(3); } } };
      const cum = (list, v) => setOp(list, (i) => Math.max(0, Math.min(1, v * list.length - i)));
      const pair = (list, v) => { const p = Math.max(0, Math.min(list.length - 1, v)); const i0 = Math.floor(p); const fr = p - i0; setOp(list, (i) => (i === i0 ? 1 : i === i0 + 1 ? fr : 0)); };
      const blinkCurve = (p, close, hold, open) => { if (p < 0) return 0; if (p < close) { const x = p / close; return x * x; } if (p < close + hold) return 1; if (p < close + hold + open) { const x = 1 - (p - close - hold) / open; return x * x * x; } return 0; };
      this.onHead = (e) => {
        const r = stg.getBoundingClientRect();
        tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (innerWidth * 0.45)));
        ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height * 0.3)) / (innerHeight * 0.6)));
        last = performance.now();
        const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        const friendly = e.target && e.target.closest && e.target.closest('a[href^="mailto"], .st-hi');
        etx = tx; ety = ty;
        inStage = inside;
        if (inside) { tx *= 0.22; ty *= 0.22; etx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width * 0.45))); ety = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height * 0.28)) / (r.height * 0.5))); }
        this.smileT = (inside || friendly || this.smileHold) ? 1 : 0;
        if (inside && e.pointerType !== 'touch') this.lensAt(stg, e.clientX, e.clientY, true);
        else if (stg.dataset.lens === '1' && !this.lensHold) stg.dataset.lens = '0';
      };
      this.lensAt = (st, x, y, on) => {
        const r = st.getBoundingClientRect();
        st.style.setProperty('--rx', (x - r.left) + 'px'); st.style.setProperty('--ry', (y - r.top) + 'px');
        st.querySelectorAll('.lyr').forEach((l) => { const b = l.getBoundingClientRect(); l.style.setProperty('--lx', ((x - b.left) / b.width * l.offsetWidth) + 'px'); l.style.setProperty('--ly', ((y - b.top) / b.height * l.offsetHeight) + 'px'); });
        st.dataset.lens = on ? '1' : '0';
      };
      this.onTapLens = (e) => {
        const n = performance.now(); this.winkAt = n; this.nodAt = n; this.nodAmp = 1;
        this.smileHold = true; this.smileT = 1; clearTimeout(this.smT); this.smT = setTimeout(() => { this.smileHold = false; if (e.pointerType === 'touch') this.smileT = 0; }, 1600);
        if (e.pointerType !== 'touch') return;
        this.lensHold = true; this.lensAt(stg, e.clientX, e.clientY, true);
        clearTimeout(this.lensT); this.lensT = setTimeout(() => { this.lensHold = false; stg.dataset.lens = '0'; }, 2200);
      };
      root.addEventListener('pointermove', this.onHead);
      stg.addEventListener('pointerdown', this.onTapLens);
      if (window.IntersectionObserver) { this.stIO = new IntersectionObserver((en) => { this.stVis = en[0].isIntersecting; }, { rootMargin: '120px' }); this.stIO.observe(stg); }
      const motion = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
      let prevT = 0;
      const tick = () => {
        const t = performance.now();
        const dt = prevT ? Math.min(60, Math.max(1, t - prevT)) : 16; prevT = t;
        const live = !this.state.still && motion && this.stVis !== false;
        if (!live && !this.frozen) { this.frozen = true; smv = 0; smVel = 0; cum(smF, 0); cum(blL, 0); cum(blR, 0); pair(gzL, 6); pair(gzR, 6); }
        if (live) {
          this.frozen = false;
          const idle = t - last > 2600;
          // head: slow follow plus a little living micro-motion
          const micro = Math.sin(t / 1700) * 0.035 + Math.sin(t / 2900 + 1) * 0.03;
          const gx = (idle ? Math.sin(t / 2600) * 0.36 + Math.sin(t / 1100) * 0.04 : tx) + micro;
          const gy = (idle ? Math.sin(t / 3900) * 0.22 : ty) + Math.sin(t / 2100) * 0.025;
          const k = 1 - Math.exp(-dt / 320); hx += (gx - hx) * k; hy += (gy - hy) * k;
          // eyes: quick saccades, then hold
          let gex, gey, tau = 85;
          if (idle) {
            if (t > nextSac) { const r0 = Math.random(); if (r0 < 0.45) { sacX = 0; sacY = 0; } else { sacX = (Math.random() * 2 - 1) * 0.45; sacY = (Math.random() * 2 - 1) * 0.25; } nextSac = t + 1500 + Math.random() * 2600; }
            gex = sacX; gey = sacY; tau = 38;
            if (t > nextSmile) { if (nextSmile) { this.smileHold = true; this.smileT = 1; clearTimeout(this.smT); this.smT = setTimeout(() => { this.smileHold = false; this.smileT = 0; }, 1900); } nextSmile = t + 7000 + Math.random() * 6000; }
            if (t > nextGest) { if (nextGest) { if (Math.random() < 0.55) this.tiltAt = t; else { this.nodAt = t; this.nodAmp = 0.45; } } nextGest = t + 8500 + Math.random() * 6000; }
          } else { const cap = inStage ? 0.9 : 0.7; gex = Math.max(-cap, Math.min(cap, etx * (inStage ? 1.4 : 1.05))); gey = Math.max(-cap * 0.8, Math.min(cap * 0.8, ety * 1.1)); }
          const ke = 1 - Math.exp(-dt / tau); ex += (gex - ex) * ke; ey += (gey - ey) * ke;
          // body
          const kb = 1 - Math.exp(-dt / 520); bx += (hx * 0.7 - bx) * kb;
          const kl = 1 - Math.exp(-dt / 360); lean += ((inStage ? 1 : 0) - lean) * kl;
          const sway = Math.sin(t / 3300) * 0.9 + Math.sin(t / 1270) * 0.12;
          const np = (t - this.nodAt) / 560; const nod = this.nodAt && np >= 0 && np < 1 ? Math.sin(np * Math.PI) * (1 - np * 0.3) * this.nodAmp : 0;
          const tp = (t - this.tiltAt) / 1500; const tilt = tp >= 0 && tp < 1 ? Math.sin(tp * Math.PI) * (Math.sin(tp * Math.PI) > 0 ? 1 : 0) : 0;
          const st = stg.style;
          st.setProperty('--hx', hx.toFixed(4)); st.setProperty('--hy', hy.toFixed(4)); st.setProperty('--bx', bx.toFixed(4)); st.setProperty('--lean', lean.toFixed(4));
          st.setProperty('--sway', sway.toFixed(4)); st.setProperty('--nod', nod.toFixed(4)); st.setProperty('--tilt', tilt.toFixed(4)); st.setProperty('--ex', ex.toFixed(3)); st.setProperty('--ey', ey.toFixed(3));
          // smile: critically damped spring, eases in and out
          const w = 8.5, dts = dt / 1000; smVel += (w * w * (this.smileT - smv) - 2 * w * smVel) * dts; smv += smVel * dts; smv = Math.max(0, Math.min(1, smv));
          cum(smF, smv);
          // gaze: blend between neighbouring frames
          const gv = (ex + 1) / 2 * (gzL.length - 1); pair(gzL, gv); pair(gzR, gv);
          // blink: fast close, slower open; wink on the right eye
          const b1 = blinkCurve(t - this.blinkAt, 70, 35, 150), b2 = blinkCurve(t - this.blink2At, 60, 25, 130);
          const bl = Math.max(b1, b2), wk = blinkCurve(t - this.winkAt, 95, 280, 190);
          cum(blL, bl); cum(blR, Math.max(bl, wk));
        }
        this.headRaf = requestAnimationFrame(tick);
      };
      if (motion) this.headRaf = requestAnimationFrame(tick);
      const blink = () => {
        if (!this.state.still && motion) { const n = performance.now(); this.blinkAt = n; if (Math.random() < 0.2) this.blink2At = n + 300; }
        this.blinkT = setTimeout(blink, 2800 + Math.random() * 3600);
      };
      this.blinkT = setTimeout(blink, 3200);
      this.stg = stg;
    }
    root.addEventListener('pointerdown', this.onSndDown);
    if (window.chrome && CSS.supports && CSS.supports('backdrop-filter', 'url(#lg)')) root.classList.add('lg-ok');
    // velocity ribbons
    const tracks = Array.prototype.slice.call(root.querySelectorAll('.rib-track'));
    const ribs = root.querySelector('.ribbons');
    let lastY = window.scrollY, lastT = performance.now(), vel = 0, off = [0, 0], skew = 0, ribOn = false, rraf = 0;
    const ribLoop = (now) => {
      rraf = 0;
      const dt = Math.min(64, now - lastT); lastT = now;
      const y = window.scrollY; const v = (y - lastY) / Math.max(dt, 1); lastY = y;
      vel += (v - vel) * 0.18;
      const stop = calm();
      const dirSign = vel < -0.02 ? -1 : 1;
      skew += ((stop ? 0 : Math.max(-9, Math.min(9, vel * 6))) - skew) * 0.15;
      tracks.forEach((tr, i) => {
        const half = tr.scrollWidth / 2 || 1; const d = +tr.getAttribute('data-dir') || 1;
        const speed = stop ? 0 : (0.045 + Math.min(1.6, Math.abs(vel)) * 0.9) * dirSign;
        off[i] = ((off[i] + d * speed * dt) % half + half) % half;
        tr.style.transform = stop ? '' : 'translate3d(' + (-off[i]).toFixed(1) + 'px,0,0) skewX(' + (-skew * d).toFixed(2) + 'deg)';
      });
      if (ribOn) rraf = requestAnimationFrame(ribLoop);
    };
    if (ribs && 'IntersectionObserver' in window && !reduce) {
      this.ribIO = new IntersectionObserver((es) => { ribOn = es[0].isIntersecting; if (ribOn && !rraf) { lastT = performance.now(); lastY = window.scrollY; rraf = requestAnimationFrame(ribLoop); } });
      this.ribIO.observe(ribs);
    }
    // hero dot grid
    const cv = root.querySelector('.dots');
    if (cv && cv.getContext && !reduce) {
      const ctx = cv.getContext('2d'); let W = 0, H = 0, dpr = 1, pts = [], mx = -9999, my = -9999, draw = 0, alive = true;
      const hexA = (h, a) => { const n = parseInt(h.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; };
      const size = () => {
        const r = cv.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1);
        W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
        pts = []; const gap = W < 640 ? 30 : 26;
        for (let y = gap / 2; y < H; y += gap) for (let x = gap / 2; x < W; x += gap) pts.push({ x: x, y: y, s: 0 });
        render();
      };
      const render = () => {
        draw = 0; if (!alive) return;
        const fg = cv.getAttribute('data-c') || '#111312', ac = cv.getAttribute('data-a') || '#0f8a4f';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
        const r = cv.getBoundingClientRect(); const lx = mx - r.left, ly = my - r.top; let moving = false;
        const base = hexA(fg, 0.16);
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i]; const dx = p.x - lx, dy = p.y - ly; const d = Math.sqrt(dx * dx + dy * dy);
          const target = calm() ? 0 : Math.max(0, 1 - d / 150);
          p.s += (target - p.s) * 0.16; if (Math.abs(target - p.s) > 0.01) moving = true;
          const e = p.s; const push = e * 10; const nx = d > 0.1 ? dx / d : 0, ny = d > 0.1 ? dy / d : 0;
          ctx.fillStyle = e > 0.05 ? hexA(ac, 0.25 + e * 0.75) : base;
          ctx.beginPath(); ctx.arc(p.x + nx * push, p.y + ny * push, 1.1 + e * 2.4, 0, 6.2832); ctx.fill();
        }
        if (moving) draw = requestAnimationFrame(render);
      };
      this.onDotMove = (e) => { mx = e.clientX; my = e.clientY; if (!draw) draw = requestAnimationFrame(render); };
      this.onDotResize = () => size();
      if (fine) window.addEventListener('pointermove', this.onDotMove, { passive: true });
      window.addEventListener('resize', this.onDotResize);
      this.dotsOff = () => { alive = false; };
      setTimeout(size, 50);
      this.dotsRefresh = () => { if (!draw) draw = requestAnimationFrame(render); };
    }
    const vh = root.querySelector('.vh'); const vls = vh ? Array.prototype.slice.call(vh.querySelectorAll('.vl')) : [];
    const measure = () => {
      if (!vh) return;
      vls.forEach((l) => { l.style.width = ''; });
      const ws = vls.map((l) => l.getBoundingClientRect().width);
      vls.forEach((l, i) => { l.style.width = ws[i] + 'px'; });
    };
    if (fine && !reduce && vls.length) {
      (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(measure, 900));
      this.onResize = () => measure();
      window.addEventListener('resize', this.onResize);
      let vraf = 0, px = -9999, py = -9999;
      const paint = () => {
        vraf = 0;
        const hr = vh.getBoundingClientRect();
        if (calm() || hr.bottom < 0 || py < hr.top - 260 || py > hr.bottom + 260) { vls.forEach((l) => { l.style.fontVariationSettings = ''; l.style.transform = ''; }); return; }
        vls.forEach((l) => {
          const r = l.getBoundingClientRect(); const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
          const f = Math.max(0, 1 - d / 240); const e = f * f * (3 - 2 * f);
          l.style.fontVariationSettings = e > 0.01 ? "'wght' " + Math.round(700 - 480 * e) : '';
          l.style.transform = e > 0.01 ? 'translateY(' + (0.03 * e).toFixed(3) + 'em)' : '';
        });
      };
      this.onVMove = (ev) => { px = ev.clientX; py = ev.clientY; if (!vraf) vraf = requestAnimationFrame(paint); };
      this.onVLeave = () => { px = py = -9999; if (!vraf) vraf = requestAnimationFrame(paint); };
      root.addEventListener('pointermove', this.onVMove);
      root.addEventListener('pointerleave', this.onVLeave);
    }
    this.root = root;
  }
  vt(update, before, after) {
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduce || this.state.still) { update(() => {}); return; }
    const root = document.querySelector('.max-root');
    if (before) before();
    if (root) root.classList.add('vt-on');
    try {
      const t = document.startViewTransition(() => new Promise((res) => update(() => { if (after) after(); res(); })));
      t.finished.finally(() => { if (root) root.classList.remove('vt-on'); document.querySelectorAll('[data-vtn]').forEach((el) => { el.style.viewTransitionName = ''; el.removeAttribute('data-vtn'); }); });
    } catch (e) { update(() => {}); }
  }
  nameCard(i, on) {
    const c = document.querySelector('.sc[data-case="' + i + '"]'); if (!c) return;
    const ti = c.querySelector('.ctitle');
    c.style.viewTransitionName = on ? 'case-bg' : ''; if (ti) ti.style.viewTransitionName = on ? 'case-title' : '';
    if (on) { c.setAttribute('data-vtn', '1'); if (ti) ti.setAttribute('data-vtn', '1'); }
  }
  nameCover(on) {
    const bg = document.querySelector('.cover:not([hidden]) .cover-bg'), ti = document.querySelector('.cover:not([hidden]) .ctitle-big');
    if (bg) { bg.style.viewTransitionName = on ? 'case-bg' : ''; if (on) bg.setAttribute('data-vtn', '1'); }
    if (ti) { ti.style.viewTransitionName = on ? 'case-title' : ''; if (on) ti.setAttribute('data-vtn', '1'); }
  }
  openCase(i, e) {
    if (e && e.preventDefault) e.preventDefault();
    this.lastCaseCard = i;
    this.vt((done) => { this.nameCard(i, false); this.setState({ cs: i }, () => { this.nameCover(true); const cv = document.querySelector('.cover:not([hidden])'); if (cv) { cv.scrollTop = 0; const b = cv.querySelector('.cclose'); if (b) b.focus({ preventScroll: true }); } done(); }); }, () => this.nameCard(i, true));
  }
  closeCase() {
    const i = this.state.cs;
    this.vt((done) => { this.nameCover(false); this.setState({ cs: -1 }, () => { this.nameCard(i, true); done(); }); }, () => this.nameCover(true), () => {});
    setTimeout(() => { const c = document.querySelector('.sc[data-case="' + i + '"]'); if (c) c.focus({ preventScroll: true }); }, 700);
  }
  switchTheme(next) {
    const apply = () => new Promise((res) => this.setState({ theme: next }, res));
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduce || this.state.still) { this.setState({ theme: next }); return; }
    const p = this.lastXY || [window.innerWidth / 2, window.innerHeight / 2];
    const de = document.documentElement;
    de.style.setProperty('--vx', p[0] + 'px'); de.style.setProperty('--vy', p[1] + 'px');
    de.style.setProperty('--vr', Math.hypot(Math.max(p[0], window.innerWidth - p[0]), Math.max(p[1], window.innerHeight - p[1])) + 'px');
    try { document.startViewTransition(apply); } catch (e) { this.setState({ theme: next }); }
  }
  audio() {
    if (this.ac) return this.ac;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    const ac = new AC(); this.ac = ac;
    const master = ac.createGain(); master.gain.value = 0; this.master = master;
    const comp = ac.createDynamicsCompressor(); master.connect(comp); comp.connect(ac.destination);
    const delay = ac.createDelay(1.5); delay.delayTime.value = 0.42; const fb = ac.createGain(); fb.gain.value = 0.32; const wet = ac.createGain(); wet.gain.value = 0.35;
    delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(master); this.fx = delay;
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1100; lp.Q.value = 0.3; lp.connect(master); lp.connect(delay); this.bus = lp;
    return ac;
  }
  note(freq, start, dur, vol, type) {
    const ac = this.ac; const o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'sine'; o2.type = 'triangle'; o.frequency.value = freq; o2.frequency.value = freq * 1.003;
    g.gain.setValueAtTime(0.0001, start); g.gain.linearRampToValueAtTime(vol, start + dur * 0.35); g.gain.linearRampToValueAtTime(0.0001, start + dur);
    o.connect(g); o2.connect(g); g.connect(this.bus); o.start(start); o2.start(start); o.stop(start + dur + 0.1); o2.stop(start + dur + 0.1);
  }
  chord() {
    if (!this.ac || !this.state.sound) return;
    const C = [[220, 261.63, 329.63, 392], [174.61, 220, 261.63, 329.63], [130.81, 196, 246.94, 329.63], [196, 246.94, 293.66, 369.99]];
    const ch = C[this.ci = ((this.ci || 0) + 1) % C.length]; const t = this.ac.currentTime + 0.05;
    ch.forEach((f, i) => this.note(f, t + i * 0.12, 9.5, 0.045, 'sine'));
    const pent = [659.25, 783.99, 880, 987.77, 1174.66];
    for (let k = 0; k < 3; k++) { if (Math.random() < 0.7) this.note(pent[Math.floor(Math.random() * pent.length)], t + 1.5 + k * 2.4 + Math.random(), 2.2, 0.018, 'sine'); }
  }
  blip(freq, vol, dur) {
    const ac = this.ac; if (!ac || ac.state !== 'running') return;
    const o = ac.createOscillator(), g = ac.createGain(); const t = ac.currentTime;
    o.type = 'sine'; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(freq * 0.7, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.02);
  }
  toggleSound() {
    const on = !this.state.sound; const ac = this.audio(); if (!ac) { this.showToast('Sound is not supported here'); return; }
    this.setState({ sound: on });
    const now = ac.currentTime;
    if (on) {
      ac.resume().then(() => { this.master.gain.cancelScheduledValues(now); this.master.gain.setValueAtTime(this.master.gain.value, ac.currentTime); this.master.gain.linearRampToValueAtTime(0.9, ac.currentTime + 1.5); this.chord(); });
      if (this.padT) clearInterval(this.padT); this.padT = setInterval(() => this.chord(), 8000);
    } else {
      this.master.gain.cancelScheduledValues(now); this.master.gain.setValueAtTime(this.master.gain.value, now); this.master.gain.linearRampToValueAtTime(0.0001, now + 0.6);
      if (this.padT) { clearInterval(this.padT); this.padT = null; }
      setTimeout(() => { if (!this.state.sound && this.ac) this.ac.suspend(); }, 700);
    }
  }
  showToast(msg) {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.setState({ toast: '' }, () => this.setState({ toast: msg }));
    this.toastTimer = setTimeout(() => this.setState({ toast: '' }), 2300);
  }
}

const root = document.querySelector('.max-root');
if (root) new App(root);
