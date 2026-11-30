// 보관본 HTML: 앱의 모든 기록을 담은 HTML 파일 하나.
// 더블클릭하면 인터넷·Firebase·GitHub 없이 열리는 읽기 전용 사본이다.
// 파일로 열면 모듈과 fetch가 막히므로 데이터(JSON)와 화면 그리기 함수를 파일 안에 직접 넣는다.
// 아래 RENDER의 함수들은 문자열로 바뀌어 파일에 들어가므로, 바깥 변수를 쓰지 말고 함수 안에서 모두 해결해야 한다.
// 글꼴은 넣지 않고 기기 기본 글꼴을 쓴다(파일 크기).

const pad = n => String(n).padStart(2, '0');
const todayYmd = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };

export function downloadArchive({ app, lang, appName, color, data }) {
  const payload = { ...data, app, lang: lang === 'zh' ? 'zh' : 'ko', appName, color, madeAt: todayYmd() };
  const json = JSON.stringify(payload).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  const word = payload.lang === 'zh' ? '存档' : '보관본';
  const html = `<!DOCTYPE html>
<html lang="${payload.lang === 'zh' ? 'zh-CN' : 'ko'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>${escHtml(appName)} ${word} ${payload.madeAt}</title>
<style>${CSS.replace('__ACCENT__', color)}</style>
</head>
<body>
<div id="app" class="wrap"></div>
<noscript>${payload.lang === 'zh' ? '请允许运行 JavaScript 后查看。' : 'JavaScript를 켜야 볼 수 있어요.'}</noscript>
<script id="data" type="application/json">${json}</script>
<script>
${COMMON}
(${RENDER[app].toString()})(JSON.parse(document.getElementById('data').textContent));
</script>
</body>
</html>`;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
  a.download = `${appName}-${word}-${payload.madeAt}.html`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  return html.length;
}
function escHtml(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

/* ===================== 공통 모양 ===================== */
const CSS = `
:root{--accent:__ACCENT__;--bg:#F7F6F3;--surface:#FFFFFF;--ink:#1F1D1A;--muted:#6B665E;--line:#E3DFD8;--soft:#EFEDE8;--inc:#1F7A80;--save:#8A6410;--warn:#B3412E;color-scheme:light}
@media (prefers-color-scheme:dark){:root{--bg:#161514;--surface:#201F1D;--ink:#EDEAE4;--muted:#A39E95;--line:#36332F;--soft:#2A2825;--inc:#7DD3CF;--save:#E8C27A;--warn:#F08C78;color-scheme:dark}}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 system-ui,-apple-system,"Apple SD Gothic Neo","Malgun Gothic","PingFang SC","Microsoft YaHei","Noto Sans CJK KR",sans-serif}
.wrap{max-width:980px;margin:0 auto;padding:20px 16px 80px}
.top{border-bottom:3px solid var(--accent);padding-bottom:12px;margin-bottom:20px}
.top h1{margin:0;font-size:26px;line-height:1.3}
.top h1 small{font-size:15px;font-weight:500;color:var(--accent);margin-left:8px}
.top p{margin:4px 0 0;color:var(--muted);font-size:14px}
button,select,input{font:inherit;color:inherit}
button{cursor:pointer}
.btn{border:1px solid var(--line);background:var(--surface);border-radius:999px;min-height:38px;padding:0 14px}
.btn:hover{border-color:var(--accent)}
.btn:disabled{opacity:.35;cursor:default}
.icon{width:38px;padding:0}
.link{background:none;border:0;padding:6px 0;color:var(--accent);text-decoration:underline;text-underline-offset:3px}
.input,select{border:1px solid var(--line);background:var(--surface);border-radius:10px;min-height:40px;padding:0 12px}
.input:focus,select:focus,button:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
.nav{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:16px}
.nav h2{margin:0 6px 0 0;font-size:22px}
.muted{color:var(--muted)}
.num{font-variant-numeric:tabular-nums}
.empty{color:var(--muted);padding:24px 0}
.card{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px}
.figs{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-bottom:18px}
.figs div{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:10px 14px}
.figs dt{font-size:13px;color:var(--muted)}
.figs dd{margin:0;font-size:20px;font-weight:700}
.day{margin-top:18px}
.day h3{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:15px;margin:0 0 4px;padding-bottom:6px;border-bottom:1px solid var(--ink)}
.day h3 span{font-weight:400;color:var(--muted)}
.row{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid var(--line)}
.row .sub{font-size:13px;color:var(--muted)}
.row .amt{white-space:nowrap;text-align:right;font-weight:600}
.inc{color:var(--inc)}.save{color:var(--save)}.warn{color:var(--warn)}
.bar{height:8px;background:var(--soft);border-radius:4px;overflow:hidden;margin-top:4px}
.bar i{display:block;height:100%;background:var(--accent);border-radius:4px}
@media print{.nav button,.nav select,.no-print{display:none!important}body{background:#fff}}
`;

// 세 화면이 같이 쓰는 도우미(문자열로 들어감)
const COMMON = `
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad2 = n => String(n).padStart(2, '0');
const nf = n => Math.round(n).toLocaleString('ko-KR');
const nf1 = n => (Math.round(n * 10) / 10).toLocaleString('ko-KR');
const WD = { ko: ['일', '월', '화', '수', '목', '금', '토'], zh: ['日', '一', '二', '三', '四', '五', '六'] };
const ymText = (lang, ym) => lang === 'zh' ? \`\${+ym.slice(0, 4)}年\${+ym.slice(5, 7)}月\` : \`\${+ym.slice(0, 4)}년 \${+ym.slice(5, 7)}월\`;
const dayText = (lang, d) => { const x = new Date(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)), w = WD[lang][x.getDay()];
  return lang === 'zh' ? \`\${x.getMonth() + 1}月\${x.getDate()}日 周\${w}\` : \`\${x.getMonth() + 1}월 \${x.getDate()}일 \${w}요일\`; };
const fullDay = (lang, d) => (lang === 'zh' ? \`\${+d.slice(0, 4)}年\` : \`\${+d.slice(0, 4)}년 \`) + dayText(lang, d);
function header(D, sub) {
  return \`<header class="top"><h1>\${esc(D.appName)}<small>\${D.lang === 'zh' ? '存档' : '보관본'}</small></h1>
    <p>\${esc(D.lang === 'zh' ? D.madeAt + ' 生成 · 只读' : D.madeAt + ' 만듦 · 읽기 전용')}\${sub ? ' · ' + esc(sub) : ''}</p></header>\`;
}
// 달 이동(기록이 있는 달만)
function monthNav(D, months, cur) {
  const i = months.indexOf(cur);
  return \`<div class="nav"><h2>\${esc(ymText(D.lang, cur))}</h2>
    <button class="btn icon" data-m="\${months[i + 1] || ''}" \${months[i + 1] ? '' : 'disabled'} aria-label="\${D.lang === 'zh' ? '上个月' : '이전 달'}">‹</button>
    <button class="btn icon" data-m="\${months[i - 1] || ''}" \${months[i - 1] ? '' : 'disabled'} aria-label="\${D.lang === 'zh' ? '下个月' : '다음 달'}">›</button>
    <select aria-label="\${D.lang === 'zh' ? '选择月份' : '달 고르기'}">\${months.map(m => \`<option value="\${m}" \${m === cur ? 'selected' : ''}>\${esc(ymText(D.lang, m))}</option>\`).join('')}</select></div>\`;
}
function bindMonthNav(root, go) {
  root.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => b.dataset.m && go(b.dataset.m)));
  const sel = root.querySelector('.nav select'); if (sel) sel.addEventListener('change', () => go(sel.value));
}
`;

/* ===================== 앱별 화면 ===================== */
const RENDER = {
  /* ---------- 빛줍기: 달력·검색·태그·사진 ---------- */
  diary: function (D) {
    const ko = D.lang !== 'zh';
    const S = ko
      ? { count: n => `일기 ${n}편`, search: '제목, 내용, 태그로 찾기', all: '전체 보기', back: '‹ 목록으로', more: n => `더 보기 (${n}편 남음)`, none: '조건에 맞는 일기가 없어요.', found: n => `${n}편` }
      : { count: n => `日记 ${n} 篇`, search: '按标题、内容、标签搜索', all: '查看全部', back: '‹ 返回列表', more: n => `查看更多（还有 ${n} 篇）`, none: '没有符合条件的日记。', found: n => `${n} 篇` };
    const tmp = document.createElement('div');
    const list = D.entries.map(e => { tmp.innerHTML = e.html || ''; tmp.querySelectorAll('img').forEach(i => i.remove()); return { ...e, text: (tmp.textContent || '').replace(/\s+/g, ' ').trim() }; });
    const byDate = {}; list.forEach(e => (byDate[e.date] ||= []).push(e));
    const months = [...new Set(list.map(e => e.date.slice(0, 7)))].sort().reverse();
    const st = { q: '', date: null, tag: null, ym: months[0] || D.madeAt.slice(0, 7), limit: 30, open: null, scroll: 0 };
    const style = document.createElement('style');
    style.textContent = `.dg{display:grid;grid-template-columns:280px minmax(0,1fr);gap:28px}@media (max-width:760px){.dg{grid-template-columns:1fr}}
      .cal{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;text-align:center;font-size:13px}.cal .w{color:var(--muted);padding:2px 0}
      .cal button{border:0;background:none;border-radius:8px;aspect-ratio:1;padding:0;color:var(--muted)}.cal button.has{background:var(--soft);color:var(--ink);font-weight:700}
      .cal button.on{background:var(--accent);color:#fff}.side .nav h2{font-size:17px}.side .nav{margin-bottom:8px}
      .ent{display:block;width:100%;text-align:left;background:none;border:0;border-bottom:1px solid var(--line);padding:14px 0;color:inherit}
      .ent:hover .t{color:var(--accent)}.ent .t{font-weight:700;font-size:17px}.ent .x{color:var(--muted);font-size:14px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
      .meta{font-size:13px;color:var(--muted)}.tag{display:inline-block;border:0;background:var(--soft);color:var(--accent);border-radius:999px;padding:1px 10px;margin:4px 4px 0 0;font-size:13px}
      .body{font-size:17px;line-height:1.85;overflow-wrap:anywhere}.body img{max-width:100%;height:auto;border-radius:10px;display:block;margin:12px 0}
      .body blockquote{margin:12px 0;padding-left:14px;border-left:3px solid var(--line);color:var(--muted)}
      .detail h2{font-size:26px;margin:6px 0 4px;line-height:1.35}.filters{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0}`;
    document.head.appendChild(style);
    const app = document.getElementById('app');
    const matches = () => list.filter(e => (!st.date || e.date === st.date) && (!st.tag || (e.tags || []).includes(st.tag))
      && (!st.q || (e.title + ' ' + e.text + ' ' + (e.tags || []).join(' ')).toLowerCase().includes(st.q.toLowerCase())));
    function calendar() {
      const [y, m] = st.ym.split('-').map(Number), first = new Date(y, m - 1, 1).getDay(), last = new Date(y, m, 0).getDate();
      let h = WD[D.lang].map(w => `<span class="w">${w}</span>`).join('') + '<span></span>'.repeat(first);
      for (let d = 1; d <= last; d++) { const k = `${st.ym}-${pad2(d)}`, n = (byDate[k] || []).length;
        h += `<button data-day="${k}" class="${n ? 'has' : ''}${st.date === k ? ' on' : ''}" ${n ? '' : 'disabled'} aria-label="${esc(dayText(D.lang, k))}${n ? ' ' + S.found(n) : ''}">${d}</button>`; }
      return `<div class="side">${monthNav(D, months, st.ym)}<div class="cal">${h}</div></div>`;
    }
    function listView() {
      const res = matches(), shown = res.slice(0, st.limit);
      const chips = [st.date && `<button class="tag" data-clear="date">${esc(dayText(D.lang, st.date))} ✕</button>`, st.tag && `<button class="tag" data-clear="tag">#${esc(st.tag)} ✕</button>`].filter(Boolean).join('');
      return `<div class="dg">${months.length ? calendar() : '<div></div>'}<div>
        <input class="input" type="search" id="q" placeholder="${esc(S.search)}" aria-label="${esc(S.search)}" value="${esc(st.q)}" style="width:100%">
        <div class="filters">${chips}<span class="meta">${esc(S.found(res.length))}</span>${chips ? `<button class="link" data-clear="all">${esc(S.all)}</button>` : ''}</div>
        ${shown.map(e => `<button class="ent" data-open="${esc(e.id)}"><div class="meta">${esc(fullDay(D.lang, e.date))} ${esc(e.mood || '')} ${esc(e.weather || '')}</div>
          <div class="t">${esc(e.title)}</div><div class="x">${esc(e.text.slice(0, 200))}</div>
          ${(e.tags || []).length ? `<div class="meta">${e.tags.map(x => '#' + esc(x)).join(' ')}</div>` : ''}</button>`).join('') || `<p class="empty">${esc(S.none)}</p>`}
        ${res.length > st.limit ? `<p><button class="btn" data-more>${esc(S.more(res.length - st.limit))}</button></p>` : ''}</div></div>`;
    }
    function detailView(e) {
      return `<div class="detail"><button class="link" data-back>${esc(S.back)}</button>
        <div class="meta" style="margin-top:10px">${esc(fullDay(D.lang, e.date))} ${esc(e.mood || '')} ${esc(e.weather || '')}</div>
        <h2>${esc(e.title)}</h2><div>${(e.tags || []).map(x => `<button class="tag" data-tag="${esc(x)}">#${esc(x)}</button>`).join('')}</div>
        <div class="body">${e.html || ''}</div></div>`;
    }
    function render() {
      const e = st.open && list.find(x => x.id === st.open);
      app.innerHTML = header(D, S.count(list.length)) + (e ? detailView(e) : listView());
      bindMonthNav(app, m => { st.ym = m; render(); });
      const q = app.querySelector('#q');
      if (q) q.addEventListener('input', () => { st.q = q.value; st.limit = 30; const pos = q.selectionStart; render(); const n = app.querySelector('#q'); n.focus(); n.setSelectionRange(pos, pos); });
    }
    app.addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b || b.disabled) return;
      if (b.dataset.day) { st.date = st.date === b.dataset.day ? null : b.dataset.day; st.limit = 30; render(); }
      else if (b.dataset.open) { st.scroll = scrollY; st.open = b.dataset.open; render(); scrollTo(0, 0); }
      else if (b.hasAttribute('data-back')) { st.open = null; render(); scrollTo(0, st.scroll); }
      else if (b.dataset.tag) { st.tag = b.dataset.tag; st.open = null; st.date = null; render(); scrollTo(0, 0); }
      else if (b.dataset.clear) { if (b.dataset.clear !== 'tag') st.date = null; if (b.dataset.clear !== 'date') st.tag = null; if (b.dataset.clear === 'all') st.q = ''; render(); }
      else if (b.hasAttribute('data-more')) { st.limit += 30; render(); }
    });
    addEventListener('keydown', ev => { if (ev.key === 'Escape' && st.open) { st.open = null; render(); scrollTo(0, st.scroll); } });
    render();
  },

  /* ---------- 살림결: 월별 요약·분류 합계·내역 ---------- */
  budget: function (D) {
    const ko = D.lang !== 'zh';
    const S = ko
      ? { count: n => `내역 ${n}건`, inc: '수입', exp: '지출', sav: '저축', net: '잔액', budget: '예산', left: '남음', over: '초과', cats: '분류별 지출', list: '내역', none: '이 달에는 내역이 없어요.', noneCat: '지출이 없어요.' }
      : { count: n => `明细 ${n} 笔`, inc: '收入', exp: '支出', sav: '储蓄', net: '结余', budget: '预算', left: '剩余', over: '超出', cats: '分类支出', list: '明细', none: '这个月没有明细。', noneCat: '没有支出。' };
    const W = n => '₩' + nf(n), N = c => D.names[c] || c;
    const months = [...new Set(D.entries.map(e => e.d.slice(0, 7)))].sort().reverse();
    const budgetFor = ym => { const ks = Object.keys(D.budgets || {}).filter(k => k <= ym).sort(); return ks.length ? Number(D.budgets[ks[ks.length - 1]]) || 0 : 0; };
    let cur = months[0];
    const app = document.getElementById('app');
    function render() {
      if (!cur) { app.innerHTML = header(D, S.count(0)) + `<p class="empty">${esc(S.none)}</p>`; return; }
      const list = D.entries.filter(e => e.d.startsWith(cur));
      const sum = t => list.filter(e => e.t === t).reduce((s, e) => s + e.a, 0);
      const tin = sum('i'), tout = sum('e'), tsave = sum('s'), bud = budgetFor(cur);
      const cats = {}; list.filter(e => e.t === 'e').forEach(e => cats[e.c] = (cats[e.c] || 0) + e.a);
      const rows = Object.entries(cats).sort((a, b) => b[1] - a[1]), max = rows.length ? rows[0][1] : 1;
      const days = {}; list.forEach(e => (days[e.d] ||= []).push(e));
      app.innerHTML = header(D, S.count(D.entries.length)) + monthNav(D, months, cur)
        + `<dl class="figs num"><div><dt>${S.inc}</dt><dd class="inc">${W(tin)}</dd></div><div><dt>${S.exp}</dt><dd>${W(tout)}</dd></div>
          <div><dt>${S.sav}</dt><dd class="save">${W(tsave)}</dd></div><div><dt>${S.net}</dt><dd>${W(tin - tout - tsave)}</dd></div>
          ${bud ? `<div><dt>${S.budget} ${W(bud)}</dt><dd class="${tout > bud ? 'warn' : ''}">${tout > bud ? S.over + ' ' + W(tout - bud) : S.left + ' ' + W(bud - tout)}</dd></div>` : ''}</dl>
        <div class="card"><h3 style="margin:0 0 8px;font-size:16px">${S.cats}</h3>${rows.map(([c, a]) => `<div style="margin:8px 0"><div class="row num" style="border:0;padding:0"><span>${esc(N(c))}</span>
          <span>${W(a)} <span class="muted">${Math.round(a / tout * 100)}%</span></span></div><div class="bar"><i style="width:${(a / max * 100).toFixed(1)}%"></i></div></div>`).join('') || `<p class="muted">${S.noneCat}</p>`}</div>
        <h3 style="margin:24px 0 0;font-size:16px">${S.list}</h3>
        ${Object.keys(days).sort().reverse().map(d => { const g = days[d];
          return `<section class="day"><h3>${esc(dayText(D.lang, d))}</h3>${g.map(e => `<div class="row"><div><b>${esc(N(e.c))}</b> ${esc(e.m || '')}${e.p ? `<div class="sub">${esc(N(e.p))}</div>` : ''}</div>
            <div class="amt num ${e.t === 'i' ? 'inc' : e.t === 's' ? 'save' : ''}">${e.t === 'i' ? '+' : e.t === 's' ? '' : '−'}${W(e.a)}</div></div>`).join('')}</section>`; }).join('')}`;
      bindMonthNav(app, m => { cur = m; render(); });
    }
    render();
  },

  /* ---------- 끼니결: 달별 날짜별 식사 기록 ---------- */
  meal: function (D) {
    const ko = D.lang !== 'zh';
    const S = ko
      ? { count: n => `식사 ${n}건`, days: '기록한 날', avg: '하루 평균', macro: '하루 평균 탄·단·지', goal: '하루 목표', none: '이 달에는 기록이 없어요.', c: '탄', p: '단', f: '지', dayU: '일' }
      : { count: n => `餐食 ${n} 条`, days: '有记录的天数', avg: '日均热量', macro: '日均碳·蛋·脂', goal: '每日目标', none: '这个月没有记录。', c: '碳', p: '蛋', f: '脂', dayU: '天' };
    const tot = m => ({ k: m.kcal * m.amount, c: m.carb * m.amount, p: m.protein * m.amount, f: m.fat * m.amount });
    const months = [...new Set(D.meals.map(m => m.d.slice(0, 7)))].sort().reverse();
    let cur = months[0];
    const app = document.getElementById('app'), g = D.goals || {};
    function render() {
      if (!cur) { app.innerHTML = header(D, S.count(0)) + `<p class="empty">${esc(S.none)}</p>`; return; }
      const days = {}; D.meals.filter(m => m.d.startsWith(cur)).forEach(m => (days[m.d] ||= []).push(m));
      const keys = Object.keys(days).sort().reverse(), sums = {};
      keys.forEach(d => { const s = { k: 0, c: 0, p: 0, f: 0 }; days[d].forEach(m => { const x = tot(m); s.k += x.k; s.c += x.c; s.p += x.p; s.f += x.f; }); sums[d] = s; });
      const n = keys.length, avg = k => n ? keys.reduce((a, d) => a + sums[d][k], 0) / n : 0;
      app.innerHTML = header(D, S.count(D.meals.length)) + monthNav(D, months, cur)
        + `<dl class="figs num"><div><dt>${S.days}</dt><dd>${n}${S.dayU}</dd></div><div><dt>${S.avg}</dt><dd>${nf(avg('k'))} kcal</dd></div>
          <div><dt>${S.macro}</dt><dd>${nf(avg('c'))} · ${nf(avg('p'))} · ${nf(avg('f'))} g</dd></div>
          ${g.kcal ? `<div><dt>${S.goal}</dt><dd>${nf(g.kcal)} kcal</dd></div>` : ''}</dl>`
        + keys.map(d => { const s = sums[d], over = g.kcal && s.k > g.kcal * 1.1;
          return `<section class="day"><h3>${esc(dayText(D.lang, d))}<span class="num"><b class="${over ? 'warn' : ''}">${nf(s.k)} kcal</b> · ${S.c} ${nf1(s.c)} ${S.p} ${nf1(s.p)} ${S.f} ${nf1(s.f)}</span></h3>
            ${days[d].sort((a, b) => a.time.localeCompare(b.time)).map(m => { const x = tot(m);
              return `<div class="row"><div><span class="muted num">${esc(m.time)}</span> <b>${esc(m.name)}</b>
                <div class="sub">${esc([m.amount !== 1 ? '× ' + nf1(m.amount) : '', m.unit].filter(Boolean).join(' '))}</div></div>
                <div class="amt num">${nf(x.k)} kcal<div class="sub" style="font-weight:400">${S.c} ${nf1(x.c)} ${S.p} ${nf1(x.p)} ${S.f} ${nf1(x.f)}</div></div></div>`; }).join('')}</section>`; }).join('');
      bindMonthNav(app, m => { cur = m; render(); });
    }
    render();
  }
};
