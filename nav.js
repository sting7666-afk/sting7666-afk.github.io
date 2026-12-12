// Shared slide-out menu for oddarchivequiz.com. Include on any page with:
// <script src="/nav.js" defer></script>
(() => {
  if (document.querySelector('.oa-nav-btn')) return;
  const LINKS = [
    ['Play today’s Daily', '/play.html', true],
    ['🏆 Leaderboard', '/leaderboard.html'],
    ['📬 Daily by email', '/#signup'],
    ['Home', '/'],
    ['Articles', '/articles/'],
    ['Quiz archive', '/archive/'],
    ['Stories', '/stories.html'],
    ['About', '/about.html'],
    ['Buy us a coffee ☕', 'https://ko-fi.com/theoddarchivequiz'],
    ['Contact', '/contact.html'],
    ['Privacy', '/privacy.html'],
  ];
  const SOCIAL = [
    ['YouTube', 'https://www.youtube.com/@OddArchiveQuiz'],
    ['Instagram', 'https://www.instagram.com/theoddarchivequiz/'],
    ['TikTok', 'https://www.tiktok.com/@theoddarchiveeeeee'],
    ['Facebook', 'https://www.facebook.com/1537551032781265'],
  ];
  const css = `
.oa-nav-btn{position:fixed;top:12px;right:12px;z-index:9998;width:46px;height:46px;border-radius:50%;border:1.5px solid #e0c286;background:rgba(21,25,23,.88);cursor:pointer;display:grid;place-items:center;padding:0;box-shadow:0 2px 10px rgba(0,0,0,.4)}
.oa-nav-btn span,.oa-nav-btn span:before,.oa-nav-btn span:after{display:block;width:20px;height:2px;background:#e0c286;border-radius:2px;position:relative;transition:transform .25s,background .25s}
.oa-nav-btn span:before,.oa-nav-btn span:after{content:"";position:absolute;left:0}
.oa-nav-btn span:before{top:-6px}.oa-nav-btn span:after{top:6px}
.oa-open .oa-nav-btn span{background:transparent}
.oa-open .oa-nav-btn span:before{transform:translateY(6px) rotate(45deg)}
.oa-open .oa-nav-btn span:after{transform:translateY(-6px) rotate(-45deg)}
.oa-nav-back{position:fixed;inset:0;z-index:9996;background:rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:opacity .25s}
.oa-open .oa-nav-back{opacity:1;pointer-events:auto}
.oa-nav{position:fixed;top:0;right:0;bottom:0;z-index:9997;width:min(300px,84vw);background:#151917;border-left:1px solid #3a3326;box-shadow:-8px 0 30px rgba(0,0,0,.5);transform:translateX(100%);transition:transform .28s ease;overflow-y:auto;padding:76px 22px 28px;font:16px/1.4 system-ui,-apple-system,Segoe UI,sans-serif;box-sizing:border-box}
.oa-open .oa-nav{transform:none}
.oa-nav h2{font:700 13px system-ui,sans-serif;letter-spacing:.14em;color:#c9bfa8;margin:0 0 10px;text-transform:uppercase}
.oa-nav a{display:block;color:#f6efdf;text-decoration:none;padding:12px 12px;border-radius:10px;margin:2px 0}
.oa-nav a:hover,.oa-nav a:focus-visible{background:#232b27;outline:none}
.oa-nav a[aria-current="page"]{color:#e0c286;background:#1d2421}
.oa-nav a.oa-cta{background:#e0c286;color:#151917;font-weight:700;text-align:center;margin:0 0 14px}
.oa-nav a.oa-cta:hover{background:#ecd29c}
.oa-nav .oa-soc{margin-top:22px;padding-top:16px;border-top:1px solid #2c3531}
.oa-nav .oa-soc a{padding:8px 12px;color:#c9bfa8;font-size:15px}
.oa-nav .oa-brand{position:absolute;top:24px;left:22px;font:700 13px Georgia,serif;letter-spacing:.12em;color:#e0c286}
header .seal{visibility:hidden}
main>h1:first-child,main>h1:first-of-type,.top{padding-right:58px}
@media (prefers-reduced-motion:reduce){.oa-nav,.oa-nav-back,.oa-nav-btn span,.oa-nav-btn span:before,.oa-nav-btn span:after{transition:none}}`;
  const style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);

  const here = location.pathname.replace(/index\.html$/, '') || '/';
  const qs = location.search; // keep tracking tags like ?src=tt when going into the game
  const btn = document.createElement('button');
  btn.className = 'oa-nav-btn'; btn.type = 'button';
  btn.setAttribute('aria-label', 'Open menu'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'oa-nav');
  btn.innerHTML = '<span></span>';
  const back = document.createElement('div'); back.className = 'oa-nav-back';
  const nav = document.createElement('nav'); nav.className = 'oa-nav'; nav.id = 'oa-nav'; nav.setAttribute('aria-label', 'Site menu'); nav.setAttribute('aria-hidden', 'true');
  const a = (t, h, cls, ext) => `<a href="${h}"${cls ? ` class="${cls}"` : ''}${ext ? ' target="_blank" rel="noopener"' : ''}${!ext && h === here ? ' aria-current="page"' : ''}>${t}</a>`;
  nav.innerHTML = '<div class="oa-brand">THE ODD ARCHIVE</div>' +
    LINKS.map(([t, h, cta]) => a(t, cta ? h + qs : h, cta ? 'oa-cta' : '')).join('') +
    '<div class="oa-soc"><h2>Follow</h2>' + SOCIAL.map(([t, h]) => a(t, h, '', true)).join('') + '</div>';
  nav.querySelectorAll('a').forEach(l => l.tabIndex = -1);
  document.body.append(back, nav, btn);

  const set = open => {
    document.documentElement.classList.toggle('oa-open', open);
    btn.setAttribute('aria-expanded', String(open)); btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.setAttribute('aria-hidden', String(!open));
    nav.querySelectorAll('a').forEach(l => l.tabIndex = open ? 0 : -1);
    if (open) nav.querySelector('a').focus({ preventScroll: true });
  };
  btn.addEventListener('click', () => set(!document.documentElement.classList.contains('oa-open')));
  back.addEventListener('click', () => set(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.documentElement.classList.contains('oa-open')) { set(false); btn.focus(); } });
  // Any page can control the menu, e.g. window.oaNav.hide(true) to hide the button.
  window.oaNav = { open: () => set(true), close: () => set(false), hide: h => { btn.style.display = h ? 'none' : ''; if (h) set(false); } };
})();

// ---- Game page extras (website only; the Android app never shows tip links) ----
(() => {
  const KOFI = 'https://ko-fi.com/theoddarchivequiz';
  if (!/(^|\.)oddarchivequiz\.com$/.test(location.hostname) || window.AndroidApp) return;
  const game = document.getElementById('game'); if (!game) return;
  const st = document.createElement('style');
  st.textContent = `.oa-kofi{display:flex;align-items:center;gap:12px;background:#1d2421;border:1.5px solid #e0c286;border-radius:14px;padding:14px 16px;margin:16px 0;text-decoration:none;color:#f6efdf;font:15px/1.35 system-ui,sans-serif}
.oa-kofi b{display:block;color:#e0c286;font-size:16px}.oa-kofi .cup{font-size:28px}.oa-kofi .go{margin-left:auto;background:#e0c286;color:#151917;font-weight:700;border-radius:10px;padding:9px 12px;white-space:nowrap}
.oa-kofi.mini{padding:10px 14px;font-size:14px}.oa-kofi.mini .cup{font-size:20px}`;
  document.head.appendChild(st);
  const card = (mini) => { const a = document.createElement('a'); a.className = 'oa-kofi' + (mini ? ' mini' : ''); a.href = KOFI; a.target = '_blank'; a.rel = 'noopener';
    a.innerHTML = mini ? '<span class="cup">☕</span><span>Enjoying the quiz? Help keep it free.</span><span class="go">Tip</span>'
      : '<span class="cup">☕</span><span><b>Liked today’s quiz?</b>It’s free and independent. A coffee keeps new questions coming.</span><span class="go">Buy a coffee</span>';
    return a; };
  const decorate = () => {
    if (game.querySelector('.oa-kofi')) return;
    const res = game.querySelector('#again');            // results screen
    if (res) { const old = game.querySelector('.tipjar'); if (old) old.remove(); const stack = res.closest('.stack'); (stack || res).after(card(false)); return; }
    const daily = game.querySelector('.panel.daily');      // game home screen
    if (daily) daily.after(card(true));
  };
  new MutationObserver(decorate).observe(game, { childList: true }); decorate();
  const lb = document.createElement('script'); lb.src = '/lb.js'; lb.defer = true; document.head.appendChild(lb);   // leaderboard card
  // /play.html?go=daily (from the homepage button) drops straight into today's quiz.
  if (new URLSearchParams(location.search).get('go') === 'daily') { const b = document.getElementById('daily'); if (b) b.click(); }
})();
