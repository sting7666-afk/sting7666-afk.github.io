// Leaderboard UI for the web game (loaded by nav.js on play.html only; never in the Android app).
(() => {
  const API = 'https://api.oddarchivequiz.com';
  const game = document.getElementById('game'); if (!game || window.AndroidApp) return;
  const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
    del: k => { try { localStorage.removeItem(k); } catch (e) {} } };
  const GKEY = 'odd-archive-v2';
  const state = () => { try { return JSON.parse(ls.get(GKEY)) || {}; } catch (e) { return {}; } };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const flag = cc => /^[A-Z]{2}$/.test(cc || '') ? String.fromCodePoint(...[...cc].map(c => 127397 + c.charCodeAt(0))) : '🏳️';
  const headers = () => { const h = {'Content-Type': 'application/json'}; const t = ls.get('oa-lb-token'), a = ls.get('oa-admin'); if (t) h['X-OA-Token'] = t; if (a) h['X-OA-Admin'] = a; return h; };
  const api = async (path, body) => { const r = await fetch(API + path, {method: body ? 'POST' : 'GET', headers: headers(), body: body ? JSON.stringify(body) : undefined});
    const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || r.status); if (j.token) ls.set('oa-lb-token', j.token); return j; };
  const admin = !!ls.get('oa-admin');

  const st = document.createElement('style');
  st.textContent = `.oa-lb{background:#1d2421;border:1px solid #3a3326;border-radius:14px;padding:16px;margin:16px 0;font:15px/1.4 system-ui,sans-serif;color:#f6efdf}
.oa-lb h3{margin:0 0 2px;font:700 13px system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#e0c286}
.oa-lb .who{color:#c9bfa8;margin:0 0 10px}.oa-lb .big{font:700 20px/1.3 system-ui,sans-serif;margin:4px 0 10px}
.oa-lb .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 12px}.oa-lb .stats div{background:#151917;border-radius:10px;padding:8px;text-align:center}
.oa-lb .stats b{display:block;font-size:18px;color:#e0c286}.oa-lb .stats span{font-size:12px;color:#c9bfa8}
.oa-lb ol{list-style:none;margin:0 0 12px;padding:0}.oa-lb li{display:flex;gap:8px;padding:6px 4px;border-bottom:1px solid #2c3531}
.oa-lb li .r{width:1.6em;color:#c9bfa8}.oa-lb li .n{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.oa-lb li .s{color:#e0c286;font-weight:700}
.oa-lb li.me{background:#262f2b;border-radius:8px}
.oa-lb .btns{display:grid;gap:8px}.oa-lb a.b,.oa-lb button.b{all:unset;box-sizing:border-box;display:block;text-align:center;padding:11px;border-radius:10px;border:1.5px solid #e0c286;color:#e0c286;font-weight:700;cursor:pointer}
.oa-lb .b.p{background:#e0c286;color:#151917}.oa-lb .small{font-size:13px;color:#c9bfa8;margin:8px 0 0}
.oa-lb form{margin:12px 0 0;display:grid;gap:8px}.oa-lb input[type=email]{padding:10px;border-radius:10px;border:1.5px solid #4a4230;background:#151917;color:#f6efdf;font-size:15px}
.oa-lb label{font-size:13px;color:#c9bfa8;display:flex;gap:8px;align-items:flex-start}.oa-lb .link{word-break:break-all;background:#151917;padding:8px;border-radius:8px;font-size:13px}`;
  document.head.appendChild(st);

  const latestDay = () => { const d = state().daily || {}; const k = Object.keys(d).sort(); return k.length ? k[k.length - 1] : null; };
  const todayKey = () => { const n = new Date(), p = x => String(x).padStart(2, '0'); return `${n.getFullYear()}-${p(n.getMonth() + 1)}-${p(n.getDate())}`; };

  function render(box, s) {
    const d = s.day, w = s.week;
    const big = admin ? 'Admin mode: your scores never show on the board.' : d.beatPct != null ? `You beat ${d.beatPct}% of today’s players` : d.of <= 1 ? 'You’re the first to finish today’s Daily!' : 'Score saved';
    const top = (s.top || []).map((r, i) => `<li class="${r.name === s.name ? 'me' : ''}"><span class="r">${i + 1}</span><span class="n">${flag(r.country)} ${esc(r.name)}</span><span class="s">${r.correct}</span></li>`).join('');
    const leagues = (s.leagues || []).map(l => `<a class="b" href="/leaderboard.html?league=${l.code}">${esc(l.name)}</a>`).join('');
    box.innerHTML = `<h3>Leaderboard</h3><p class="who">${flag(s.country)} ${esc(s.name)} (you)</p>
      <p class="big">${big}</p>
      <div class="stats"><div><b>${d.rank ? '#' + d.rank : '–'}</b><span>today of ${d.of}</span></div><div><b>${w.rank ? '#' + w.rank : '–'}</b><span>this week of ${w.of}</span></div><div><b>${s.streak}🔥</b><span>day streak</span></div></div>
      ${top ? `<p class="small" style="margin:0 0 4px">This week (correct answers)</p><ol>${top}</ol>` : ''}
      <div class="btns"><a class="b p" href="/leaderboard.html">Full leaderboard</a>${leagues}<button class="b" id="oa-mk">Start a league with your mates</button>
      ${admin ? '<button class="b" id="oa-replay">Replay today (admin)</button><a class="b" href="/admin.html">Admin page</a>' : ''}</div>
      <div id="oa-lg"></div>
      ${s.emailSaved || admin ? '' : `<form id="oa-em"><p class="small" style="margin:0">Want the Daily in your inbox each morning? We’ll start sending soon.</p>
        <input type="email" id="oa-em-i" placeholder="you@example.com" required autocomplete="email">
        <label><input type="checkbox" id="oa-em-c" required> Yes, email me the Daily and Odd Archive news. Unsubscribe any time. (13+)</label>
        <button class="b" type="submit">Keep me posted</button><p class="small" id="oa-em-m"></p></form>`}
      <p class="small">Names are random and anonymous. Weekly board resets every Monday. <a href="/privacy.html" style="color:#c9bfa8">Privacy</a></p>`;
    box.querySelector('#oa-mk').onclick = async () => { const o = box.querySelector('#oa-lg');
      try { const j = await api('/league', {}); const link = `https://oddarchivequiz.com/leaderboard.html?league=${j.code}`;
        o.innerHTML = `<p class="small">Send this to your mates. Anyone who opens it joins your league:</p><p class="link">${link}</p><button class="b p" id="oa-sh">Share link</button>`;
        o.querySelector('#oa-sh').onclick = async () => { try { if (navigator.share) await navigator.share({text: 'Join my Odd Archive history quiz league. New 10-question Daily every day: ' + link}); else { await navigator.clipboard.writeText(link); o.querySelector('#oa-sh').textContent = 'Copied!'; } } catch (e) {} };
      } catch (e) { o.innerHTML = `<p class="small">Couldn’t make a league (${esc(e.message)}).</p>`; } };
    const rp = box.querySelector('#oa-replay');
    if (rp) rp.onclick = () => { const S = state(), day = latestDay(); if (S.daily) delete S.daily[day]; if (S.active && S.active.mode === 'daily') S.active = null;
      ls.set(GKEY, JSON.stringify(S)); ls.del('oa-home-' + day); ls.del('oa-lb-sub-' + day); location.href = '/play.html?go=daily'; };
    const f = box.querySelector('#oa-em');
    if (f) f.onsubmit = async e => { e.preventDefault(); const m = f.querySelector('#oa-em-m');
      try { await api('/email', {email: f.querySelector('#oa-em-i').value, consent: f.querySelector('#oa-em-c').checked}); f.innerHTML = '<p class="small">Saved. Thanks!</p>'; }
      catch (err) { m.textContent = err.message === 'bad email' ? 'That email doesn’t look right.' : 'Couldn’t save that. Try again later.'; } };
  }

  let busy = false;
  async function decorate() {
    if (busy || game.querySelector('.oa-lb')) return;
    const results = game.querySelector('#again') && /Daily challenge #\d+ complete/.test(game.textContent);
    const homeDone = game.querySelector('#share-daily');
    if (!results && !homeDone) return;
    const day = latestDay(); if (!day) return;
    const rec = (state().daily || {})[day]; if (!rec || rec.n !== 10) return;
    busy = true;
    const box = document.createElement('div'); box.className = 'oa-lb'; box.innerHTML = '<p class="small">Loading leaderboard…</p>';
    const anchor = results ? game.querySelector('#again').closest('.stack') : game.querySelector('.panel.daily');
    (anchor || game.lastElementChild).after(box);
    const k = game.querySelector('.oa-kofi'); if (k) box.after(k);   // leaderboard first, tip jar under it
    try {
      let s; const subKey = 'oa-lb-sub-' + day;
      if (!ls.get(subKey) || !ls.get('oa-lb-token')) {
        s = await api('/submit', {day, marks: rec.marks, points: rec.points || 0, league: ls.get('oa-lb-join') || undefined});
        ls.set(subKey, '1'); ls.del('oa-lb-join');
      }
      s = await api('/me?day=' + day);
      render(box, s);
    } catch (e) { box.innerHTML = `<p class="small">Leaderboard unavailable right now (${esc(e.message)}). Your score is saved on this device.</p>`; }
    busy = false;
  }
  new MutationObserver(() => decorate()).observe(game, {childList: true}); decorate();
})();
