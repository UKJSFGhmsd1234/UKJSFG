/* UKJSFG — New Year 2027. Self-expiring seasonal layer, UK time (GMT). */
(() => {
  'use strict';
  const start = Date.UTC(2026, 11, 26);
  const midnight = Date.UTC(2027, 0, 1);
  const end = Date.UTC(2027, 0, 2);
  const now = Date.now();
  if (now < start || now >= end) return;
  const root = document.documentElement;
  const host = document.querySelector('.hero-actions') || document.querySelector('.masthead, .roster-masthead');
  if (!host) return;
  const style = document.createElement('style');
  style.textContent = "\nhtml.ukjsfg-newyear .nav{border-bottom-color:rgba(206,174,111,.42)}\nhtml.ukjsfg-newyear .brand-mark{border-color:#c6a96b;color:#e1c993}\nhtml.ukjsfg-newyear .hero{padding-top:100px}\n.ukjsfg-ny{width:max-content;max-width:100%;margin:18px 0 0;padding:12px 16px 13px;border-left:2px solid #d2b477;background:linear-gradient(110deg,rgba(10,13,14,.94),rgba(18,20,21,.80));box-shadow:0 6px 24px #0003;color:#e9d7b0;text-align:left}\n.ukjsfg-ny .ukjsfg-ny-title{display:block;font:800 clamp(20px,3vw,29px)/1.05 'Barlow Condensed',Arial,sans-serif;letter-spacing:1.35px;color:#e9d7b0}\n.ukjsfg-ny .ukjsfg-ny-count{display:flex;align-items:flex-start;gap:12px;margin-top:9px}\n.ukjsfg-ny .ukjsfg-ny-unit{display:grid;gap:3px;min-width:31px;text-align:center}\n.ukjsfg-ny .ukjsfg-ny-unit strong{font:700 23px/1 'Barlow Condensed',Arial,sans-serif;color:#f4ead7;font-variant-numeric:tabular-nums}\n.ukjsfg-ny .ukjsfg-ny-unit small{font:600 9px/1.2 Inter,Arial,sans-serif;color:#c7b68f;letter-spacing:.7px}\n.ukjsfg-ny .ukjsfg-ny-wish{display:block;font:600 11px/1.4 Inter,Arial,sans-serif;letter-spacing:.6px;color:#f4ead7;margin-top:7px}\n.ukjsfg-ny [hidden]{display:none!important}\nhtml.ukjsfg-newyear .hero .hero-actions{margin-top:18px}\nhtml.ukjsfg-newyear .masthead .ukjsfg-ny,html.ukjsfg-newyear .roster-masthead .ukjsfg-ny{margin-bottom:20px}\n.ukjsfg-ny-fireworks{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:40}\n.ukjsfg-ny-fireworks i{position:absolute;width:3px;height:3px;border-radius:50%;background:#e9ce8a;box-shadow:0 0 9px #f1dca2;opacity:0;animation:ukjsfg-ny-spark 1.9s var(--delay) ease-out forwards}\n@keyframes ukjsfg-ny-spark{0%{opacity:0;transform:translate(0,0) scale(.5)}12%{opacity:.86}65%{opacity:.65}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.2)}}\n@media(max-width:650px){html.ukjsfg-newyear .hero{padding-top:96px}.ukjsfg-ny{margin-top:13px;padding:10px 12px}.ukjsfg-ny .ukjsfg-ny-count{gap:10px}.ukjsfg-ny .ukjsfg-ny-title{font-size:22px;letter-spacing:1px}.ukjsfg-ny .ukjsfg-ny-unit strong{font-size:21px}}\n@media(prefers-reduced-motion:reduce){.ukjsfg-ny-fireworks{display:none!important}}\n";
  document.head.append(style);
  root.classList.add('ukjsfg-newyear');

  const banner = document.createElement('div');
  banner.className = 'ukjsfg-ny';
  banner.setAttribute('role', 'group');
  banner.setAttribute('aria-label', 'New Year 2027');
  const title = document.createElement('strong');
  title.className = 'ukjsfg-ny-title';
  title.textContent = '2027 — THE NEXT CHAPTER';
  banner.append(title);
  const count = document.createElement('div');
  count.className = 'ukjsfg-ny-count';
  count.setAttribute('role', 'timer');
  count.setAttribute('aria-label', 'Countdown to New Year in UK time');
  const digits = ['DAYS', 'HRS', 'MIN', 'SEC'].map(label => {
    const unit = document.createElement('span');
    unit.className = 'ukjsfg-ny-unit';
    const digit = document.createElement('strong');
    digit.textContent = '00';
    const small = document.createElement('small');
    small.textContent = label;
    unit.append(digit, small);
    count.append(unit);
    return digit;
  });
  const wish = document.createElement('span');
  wish.className = 'ukjsfg-ny-wish';
  wish.textContent = 'Happy New Year from UKJSFG';
  wish.hidden = true;
  banner.append(count, wish);
  if (host.classList.contains('hero-actions')) host.before(banner);
  else {
    const paragraph = host.querySelector('p');
    if (paragraph) paragraph.after(banner);
    else host.append(banner);
  }

  let timer;
  let effects;
  let animationTimer;
  let fireworksStarted = false;
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

  function stopFireworks() {
    clearTimeout(animationTimer);
    if (effects) effects.remove();
    effects = undefined;
  }
  function burst() {
    if (!effects) return;
    const x = 15 + Math.random() * 70;
    const y = 14 + Math.random() * 32;
    const particles = [];
    for (let i = 0; i < 18; i++) {
      const spark = document.createElement('i');
      const angle = i * Math.PI * 2 / 18;
      const distance = 44 + Math.random() * 48;
      spark.style.left = x + '%';
      spark.style.top = y + '%';
      spark.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
      spark.style.setProperty('--dy', Math.sin(angle) * distance + 12 + 'px');
      spark.style.setProperty('--delay', Math.random() * 0.12 + 's');
      effects.append(spark);
      particles.push(spark);
    }
    animationTimer = setTimeout(() => {
      particles.forEach(spark => spark.remove());
      if (Date.now() < midnight + 120000 && !document.hidden && !motionPreference.matches) burst();
      else stopFireworks();
    }, 2300);
  }
  function startFireworks() {
    if (fireworksStarted || motionPreference.matches || document.hidden) return;
    fireworksStarted = true;
    effects = document.createElement('div');
    effects.className = 'ukjsfg-ny-fireworks';
    effects.setAttribute('aria-hidden', 'true');
    document.body.append(effects);
    burst();
  }
  function cleanup() {
    clearTimeout(timer);
    stopFireworks();
    banner.remove();
    style.remove();
    root.classList.remove('ukjsfg-newyear');
    document.removeEventListener('visibilitychange', update);
    window.removeEventListener('pageshow', update);
  }
  function update() {
    clearTimeout(timer);
    const t = Date.now();
    if (t < start || t >= end) { cleanup(); return; }
    if (t < midnight) {
      const seconds = Math.ceil((midnight - t) / 1000);
      const values = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
      digits.forEach((digit, i) => { digit.textContent = String(values[i]).padStart(2, '0'); });
      count.hidden = false;
      wish.hidden = true;
      timer = setTimeout(update, Math.min(1000, midnight - t));
    } else {
      count.hidden = true;
      wish.hidden = false;
      if (t < midnight + 120000) {
        startFireworks();
        timer = setTimeout(update, Math.min(1000, midnight + 120000 - t));
      } else {
        stopFireworks();
        timer = setTimeout(update, Math.min(end - t, 2147483647));
      }
    }
  }
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pageshow', update);
  update();
})();
