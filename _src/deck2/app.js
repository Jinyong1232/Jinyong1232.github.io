// ===== 카드 덱 v2: 화면 그리기와 움직임 =====  (DATA, dart(), cardArt() 는 위에 있다)
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const h = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const mod = (n, m) => ((n % m) + m) % m;
const S = DATA.sections, P = DATA.projects, ME = DATA.me;
const SK = typeof SKIN === "undefined" ? "a" : SKIN, WINBG = SK === "b" ? "var(--m)" : "var(--s)";
const PEEK = (id, m) => h(id === "resume" ? (m === 2 ? PAGES.resume[0].pk : (PAGES.resume[m] || {}).t) || "" : id === "portfolio" ? (P[m - 1] || {}).title || "" : id === "skills" ? (DATA.skills.groups[m - 1] || {}).name || "" : (DATA.log[m - 1] || {}).title || "");
const BACK = id => {
  if (id === "resume") return `<span class="bk rsb"><span class="photo">${PHOTO()}</span><b>${h(ME.name)}</b><em>${h(ME.job)}</em></span>`;
  if (id === "log") { const l = DATA.log[0]; return `<span class="bk lgb"><time>${h(l.date)}</time><b>${h(l.title)}</b><span>${h(l.excerpt)}</span></span>`; }
  const L = id === "portfolio" ? P.map(p => p.title) : DATA.skills.groups.map(g => g.name);
  return `<span class="bk lst">${L.map((t, i) => `<span><i>${two(i + 1)}</i>${h(t)}</span>`).join("")}</span>`;
};
const artB = id => cardArt(id).replace(/fill="#F2B33D"/g, 'style="fill:var(--ac2)"').replace(/fill="#C2DBFF"/g, 'fill="#fff"').replace('stroke-width="3"', 'stroke-width="2"').replace('stroke-width="3.5"', 'stroke-width="2.3"');
if (!document.documentElement.dataset.bg) document.documentElement.dataset.bg = "home";
const HK = { resume: "table", portfolio: "flow", skills: "curve", log: "wire" };
const RM = matchMedia("(prefers-reduced-motion: reduce)"), calm = () => RM.matches;
const wait = ms => new Promise(r => setTimeout(r, ms));
const two = n => String(n).padStart(2, "0");
const linkOf = label => (ME.links.find(l => l.label === label) || {}).value || "";
// 주소와 이미지: "notion.so/..."처럼 적어도 https://를 붙이고, 이미지 파일 이름만 적으면 img/ 폴더에서 찾는다
const url = v => !v ? "" : /^(https?:|mailto:|#)/.test(v) ? v : "https://" + v.replace(/^\/+/, "");
const src = f => !f ? "" : /^(https?:|data:|\.\.?\/|\/)/.test(f) ? f : "img/" + f;
const pic = (f, alt = "") => `<img class="pic" src="${h(src(f))}" alt="${h(alt)}" decoding="async" onerror="this.hidden=true">`;
const ext = (v, tip, ic, cls = "ib") => `<a class="${cls}" href="${h(url(v))}" target="_blank" rel="noopener" data-tip="${h(tip)}" aria-label="${h(tip)}">${ic}</a>`;

// ----- 아이콘: 24칸, 같은 굵기의 선 -----
const U = d => `<svg class="ui" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const IC = {
  x: U('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),
  l: U('<path d="M15.25 5.5L8.75 12l6.5 6.5"/>'),
  r: U('<path d="M8.75 5.5L15.25 12l-6.5 6.5"/>'),
  back: U('<path d="M9 13.75L4.5 9.25 9 4.75"/><path d="M4.5 9.25h10a5 5 0 0 1 0 10H11"/>'),
  fwd: U('<path d="M15 13.75l4.5-4.5L15 4.75"/><path d="M19.5 9.25h-10a5 5 0 0 0 0 10H13"/>'),
  next: U('<path d="M4.5 12h14.5M13.5 6.5L19 12l-5.5 5.5"/>'),
  grid: U('<rect x="4" y="4" width="6.5" height="6.5" rx="1.4"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.4"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.4"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.4"/>'),
  mail: U('<rect x="4" y="6" width="16" height="12" rx="2.3"/><path d="M5 8l7 5 7-5"/>'),
  copy: U('<rect x="8.5" y="8.5" width="11" height="11" rx="2.2"/><path d="M15.5 8.5V6.6c0-1.2-.9-2.1-2.1-2.1H6.6c-1.2 0-2.1.9-2.1 2.1v6.8c0 1.2.9 2.1 2.1 2.1h1.9"/>'),
  check: U('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  doc: U('<rect x="4.5" y="3.5" width="15" height="17" rx="2.6"/><path d="M9.5 15.5v-7l5 7v-7"/>'),
  pdf: U('<path d="M13.5 3.5H7.1c-1.2 0-2.1.9-2.1 2.1v12.8c0 1.2.9 2.1 2.1 2.1h9.8c1.2 0 2.1-.9 2.1-2.1V8z"/><path d="M13.5 3.5V8H18"/><path d="M12 10.5v6.2M9.2 13.9l2.8 2.8 2.8-2.8"/>'),
  out: U('<path d="M7 17L17 7M9 7h8v8"/>'),
  play: U('<path d="M8.5 6.6v10.8c0 .7.8 1.1 1.4.7l8.2-5.4c.5-.3.5-1.1 0-1.4L9.9 5.9c-.6-.4-1.4 0-1.4.7z"/>'),
  job: U('<rect x="3.5" y="7.5" width="17" height="12" rx="2.4"/><path d="M9 7.5V5.8c0-.7.6-1.3 1.3-1.3h3.4c.7 0 1.3.6 1.3 1.3v1.7M3.5 12.5h17"/>'),
  zoom: U('<path d="M14 4.5h5.5V10M10 19.5H4.5V14M19.5 4.5l-6 6M4.5 19.5l6-6"/>'),
  stack: U('<rect x="8.5" y="3.5" width="11" height="15" rx="2"/><path d="M5.5 6.5v12c0 1.1.9 2 2 2h8"/>'),
  page: U('<path d="M13.5 3.5H7.1c-1.2 0-2.1.9-2.1 2.1v12.8c0 1.2.9 2.1 2.1 2.1h9.8c1.2 0 2.1-.9 2.1-2.1V8z"/><path d="M13.5 3.5V8H18"/><path d="M8.5 12.2h7M8.5 15.2h7M8.5 9.2h2.2"/>'),
  retro: U('<path d="M11.5 4.5H6.6c-1.2 0-2.1.9-2.1 2.1v10.8c0 1.2.9 2.1 2.1 2.1h10.8c1.2 0 2.1-.9 2.1-2.1v-4.9"/><path d="M17.6 3.9l2.5 2.5-7.6 7.6-3.2.7.7-3.2z"/>'),
  plus: U('<circle cx="12" cy="12" r="8.5"/><path d="M12 8.5v7M8.5 12h7"/>'),
  minus: U('<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12h7"/>'),
  tool: U('<path d="M14.6 4.2a4.6 4.6 0 0 0-5.3 6.1L4.2 15.4a2 2 0 0 0 2.8 2.8l5.1-5.1a4.6 4.6 0 0 0 6.1-5.3l-2.8 2.8-2.5-.4-.4-2.5z"/>'),
  game: U('<path d="M7.6 7.5h8.8a4.4 4.4 0 0 1 4.3 5.3l-.7 3.5a2.4 2.4 0 0 1-4.1 1.1l-1.5-1.6H9.6l-1.5 1.6A2.4 2.4 0 0 1 4 16.3l-.7-3.5a4.4 4.4 0 0 1 4.3-5.3z"/><path d="M8 10.5v3.6M6.2 12.3h3.6"/>')
};
// 메뉴 아이콘: 주색 몸통 + 흰 부분 + 잉크 선. 크기와 선 굵기가 모두 같다
const SI = {
  resume: '<rect class="k" x="4.5" y="4" width="15" height="17.5" rx="2.3"/><rect class="w" x="7.2" y="7.4" width="9.6" height="11.4" rx="1.1"/><rect class="w" x="8.8" y="2.5" width="6.4" height="3.5" rx="1.2"/><path d="M9.6 11h4.8M9.6 13.6h4.8M9.6 16.2h2.8"/>',
  portfolio: '<path class="k" d="M7.6 7h8.8a4.5 4.5 0 0 1 4.4 5.4l-.75 3.7a2.5 2.5 0 0 1-4.25 1.2L14.3 15.7H9.7l-1.5 1.6a2.5 2.5 0 0 1-4.25-1.2L3.2 12.4A4.5 4.5 0 0 1 7.6 7z"/><path d="M8 9.9v3.8M6.1 11.8h3.8"/><circle class="w" cx="15.6" cy="10.6" r="1.25"/><circle class="w" cx="17.4" cy="13.3" r="1.25"/>',
  skills: '<path d="M9 7.5V5.6c0-.6.4-1.1 1.1-1.1h3.8c.7 0 1.1.5 1.1 1.1v1.9"/><rect class="k" x="3" y="7.5" width="18" height="12.5" rx="2.2"/><path d="M3 12.6h18"/><rect class="w" x="10.1" y="10.8" width="3.8" height="3.8" rx=".9"/>',
  log: '<rect class="k" x="3.8" y="3.5" width="13.2" height="17" rx="2.1"/><path d="M7.3 3.5v17"/><path d="M10 8.3h4M10 11.3h4"/><path class="w" d="M19.9 9.3l1.7 1.7-7.3 7.3-2.5.8.8-2.5z"/>'
};
const si = id => `<svg class="si" viewBox="0 0 24 24" aria-hidden="true">${SI[id]}</svg>`;
// 카드 그림: 노랑 → 주색, 하늘 → 강조색 (메뉴 세 색 안에서)
const art = id => SK === "b" ? artB(id) : cardArt(id).replace(/fill="#F2B33D"/g, 'style="fill:var(--m)"').replace(/fill="#C2DBFF"/g, 'style="fill:var(--a)"');
const SEAL = SK === "b" ? `<svg class="seal" viewBox="0 0 24 24" aria-hidden="true" style="fill:none;stroke:var(--m);stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round"><circle cx="12" cy="9.5" r="6"/><path d="M12 6.6l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z"/><path d="M8.6 14.4L7 21l5-2.4 5 2.4-1.6-6.6"/></svg>` : `<svg class="seal" viewBox="0 0 40 46" aria-hidden="true"><g stroke="#1d2240" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M13 27l-4 15 5.5-3 3.5 5 3-13z" fill="#fff"/><path d="M27 27l4 15-5.5-3-3.5 5-3-13z" fill="#fff"/><circle cx="20" cy="18" r="15" style="fill:var(--a)"/><circle cx="20" cy="18" r="10.5" style="fill:var(--m)"/><path d="M20 11.4l2 4.1 4.5.7-3.3 3.2.8 4.5-4-2.1-4 2.1.8-4.5-3.3-3.2 4.5-.7z" fill="#fff"/></g></svg>`;
const PHOTO = () => ME.photo ? `<img src="${h(ME.photo)}" alt="${h(ME.name)} 사진">` : `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="15" r="7"/><path d="M6 37c1.5-8 7-12 14-12s12.5 4 14 12"/></svg><em>증명사진 3:4</em>`;
const plate = (kind, cls, lab = false, extra = "", img = "") => img ? `<span class="plate ${cls} img">${extra}${pic(img)}</span>` : `<span class="plate ${cls}">${extra}<span class="dw">${dart(kind, lab)}</span></span>`;
const pcls = i => (i % 2 ? "ps" : "pm");   // 프로젝트 그림 판: 주색과 보조색을 번갈아

// ----- 이력에 쓰는 글 (내용은 shared.js의 DATA.resume.military, DATA.play, DATA.playMore) -----
const RS = (() => {
  const ed = DATA.resume.education[0] || {};
  return {
    edu: ed.org ? `${ed.org} ${ed.role || ""}`.trim() + (ed.term ? ` (${ed.term})` : "") : "학력 한 줄",
    military: DATA.resume.military || "병역 한 줄",
    play: DATA.play || [],
    more: DATA.playMore || [], about: DATA.about || []
  };
})();
const STEPS = ["개요", "내가 한 일", "주요 화면", "마무리"];
const KINDL = typeof KIND !== "undefined" ? KIND : {};
let playSel = 0, shot = 0;

// ----- 장 목록: 메뉴마다 넘겨 보는 카드 -----
const PAGES = {
  resume: [{ t: "한눈에 보기", pk: "지금까지 경험해 본 것", r: rsHome }, { t: "플레이 히스토리", r: rsPlay }],
  portfolio: [{ t: "전체 프로젝트", r: pfAll }, ...P.flatMap((p, i) => pfSolo(p) ? [{ t: p.title, i, r: () => pfOne(i) }] : [{ t: p.title, i, sub: 0, r: () => pfOne(i) }, { t: p.title, i, sub: 1, r: () => pfTwo(i) }])],
  skills: [{ t: "", r: skPage }],
  log: [{ t: "", r: lgPage }]
};
const COUNT = { resume: PAGES.resume.length, portfolio: P.length, skills: DATA.skills.groups.length, log: DATA.log.length };

function rsHome() {
  const mail = linkOf("이메일");
  const R = DATA.resume, yr = y => { const m = String(y).match(/\d{4}/); return m ? +m[0] : -1; };
  // 경력(회사·팀)과 프로젝트를 한 줄 연표로: 최근 해부터, 같은 해는 경력 먼저
  const ex = [...R.experience.map(x => ({ t: "job", y: yr(x.term), title: x.org, sub: x.role, desc: x.desc, term: x.term, mo: x.months || "", proj: -1 })),
    ...P.map((p, i) => ({ t: "proj", y: yr(p.period), title: p.resumeTitle || p.title, sub: p.role, desc: p.summary, mo: p.months || "", proj: p.resumeLink === false ? -1 : i }))]
    .map((r, i) => ({ ...r, o: i })).sort((p, q) => (q.y - p.y) || ((p.t === "job" ? 0 : 1) - (q.t === "job" ? 0 : 1)) || (p.o - q.o));
  let last = null;
  const li = ex.map((r, i) => { const on = r.proj >= 0, same = r.y === last; last = r.y;
    const th = r.t === "proj" ? `<span class="th ic">${IC.game}</span>` : `<span class="th jb">${IC.job}</span>`;
    const body = `${th}<span class="tx"><b>${h(r.title)}<em>${h(r.sub)}</em></b><span class="ds">${h(r.desc)}</span></span>${on ? `<span class="go">${IC.out}</span>` : r.mo ? "" : `<span class="tm">${h(r.term)}</span>`}`;
    return `<li class="${r.t}${same ? " same" : ""}"><span class="yc"><span class="yr">${r.y > 0 ? r.y : ""}</span><span class="mo">${r.mo ? h(r.mo) : "&nbsp;"}</span></span><span class="dot" aria-hidden="true"></span>${on ? `<button class="tc" data-proj="${r.proj}" aria-label="${h(r.title)} 프로젝트 보기">${body}</button>` : `<div class="tc">${body}</div>`}</li>`; }).join("");
  const aw = R.awards.map(x => `<li class="awc">${SEAL}<span><span class="ay">${h(x.term)}</span><b>${h(x.org)}</b>${x.desc ? `<span class="ds">${h(x.desc)}</span>` : ""}</span><em class="pz">${h(x.role)}</em></li>`).join("");
  return `<div class="pg rsH in">
    <aside class="me" style="--k:0"><div class="idr"><div class="photo">${PHOTO()}</div>
        <div class="nm"><b>${h(ME.name)}</b><span class="en">${h(ME.en)}</span><span class="job">${h(ME.jobEn)}</span><div class="acts"><a class="ib fill" href="${SK === "b" ? "resume_b.html?v=212" : "resume.html"}" data-tip="이력서 PDF (A4 한 장)" aria-label="이력서 PDF 열기">${IC.pdf}</a>
        <a class="ib" href="${h(url(linkOf("노션")) || "#")}"${linkOf("노션") ? ' target="_blank" rel="noopener"' : ""} data-tip="노션 포트폴리오 열기" aria-label="노션 포트폴리오">${IC.doc}</a>
        <a class="ib" href="mailto:${h(mail)}" data-tip="메일 보내기" aria-label="메일 보내기">${IC.mail}</a></div></div></div>
      <p class="tg">${h(ME.tagline)}</p><p class="intro">${h(ME.intro).replace(/[|\n]/g, "<br>")}</p>
      <dl class="fx"><div><dt>학력</dt><dd><span>${h(RS.edu)}</span></dd></div><div><dt>병역</dt><dd><span>${h(RS.military)}</span></dd></div>
        ${ME.phone ? `<div><dt>연락처</dt><dd><span>${h(ME.phone)}</span><button class="ib sm" data-copy="${h(ME.phone)}" data-tip="연락처 복사" aria-label="연락처 복사">${IC.copy}</button></dd></div>` : ""}
        <div><dt>이메일</dt><dd><span>${h(mail)}</span><button class="ib sm" data-copy="${h(mail)}" data-tip="이메일 복사" aria-label="이메일 복사">${IC.copy}</button></dd></div></dl>
      <div class="sg"><p class="eh"><b>SKILLS</b></p><div class="sgl">${DATA.skills.groups.map(g => `<button data-go="skills" data-tip="보유역량에서 근거 보기">${h(g.short || g.name)}</button>`).join("")}</div></div>
</aside>
    <section class="xp" style="--k:1" aria-label="경험과 프로젝트"><p class="eh"><b>EXPERIENCE</b></p><ol class="tl" style="--n:${ex.length}">${li}</ol></section>
    <section class="awr" style="--k:2" aria-label="수상"><p class="eh"><b>AWARDS</b></p><ul class="aws">${aw}</ul></section></div>`;
}
function rsPlay() {
  return `<div class="pg rsY in"><section class="pl" style="--k:0"><p class="eh"><b>PLAY HISTORY</b><span class="lg">${IC.plus}주목한 점</span><span class="lg">${IC.minus}아쉬운 점</span></p>
    <div class="pls" style="--rows:${Math.ceil(RS.play.length / 2)}">${RS.play.map(g => `<article class="pc"><header><b>${h(g.name)}</b><span class="lv">${h(g.level)}</span><span class="kd">${h(g.genre)}</span></header><p class="gb" aria-label="주목한 점">${IC.plus}<span>${h(g.good)}</span></p><p class="gb" aria-label="아쉬운 점">${IC.minus}<span>${h(g.bad)}</span></p></article>`).join("")}</div></section>
    <aside class="ab" style="--k:1"><p class="eh"><b>ABOUT ME</b></p>${RS.about.map(a => `<section${a.p ? "" : ' class="emp"'}><h3>${h(a.h)}</h3><p>${a.p ? h(a.p) : "내용 준비 중"}</p></section>`).join("")}</aside>
    <div class="mg" style="--k:2"><p class="eh"><b>OTHER GAMES</b></p>${RS.more.map(m => `<span class="g"><em>${h(m.g)}</em>${h(m.list.join(", "))}</span>`).join("")}</div></div>`;
}
function gdHTML() {
  const g = RS.play[playSel];
  return `<div class="top"><span class="chip"><span class="tx">${h(g.genre)}</span></span><span class="no"><b>${playSel + 1}</b> / ${RS.play.length}</span></div><h2>${h(g.name)}</h2><p class="lv">${h(g.level)}</p>${g.img ? `<div class="cvb img">${pic(g.img, g.name)}</div>` : `<div class="cvb">${IC.game}게임 이미지 자리</div>`}
    <div class="two"><section><h3>${IC.plus}주목한 점</h3><p>${h(g.good)}</p></section><section><h3>${IC.minus}아쉬운 점</h3><p>${h(g.bad)}</p></section></div>`;
}
function pfAll() {
  return `<div class="pg pfA in">${P.map((p, i) => `<button class="pcv" data-open="${i}" style="--k:${i}" aria-label="${h(p.title)} 펼치기">${plate(p.kind, pcls(i), false, `<span class="no">${two(i + 1)}</span>`, p.thumb || p.img)}<span class="gn">${h(p.genre)}</span><b>${h(p.title)}</b><span class="pss">${h(p.summary)}</span><span class="po">${IC.check}<span>${h(p.outcome)}</span></span><span class="pd"><span>${h(p.role)} / ${h(p.period)}</span>${IC.next}</span></button>`).join("")}</div>`;
}
const fig = (p, i, kind, cap, idx, tot, img) => `<figure class="fig plate ${pcls(i)}"><div class="fh"><span>${h(img ? "" : KINDL[kind] || "")}</span><span>${idx} / ${tot}</span></div>${img ? `<div class="dw2 img">${pic(img, cap)}</div>` : `<div class="dw2">${dart(kind, true)}</div>`}<figcaption>${h(cap)}</figcaption></figure>`;
const figOf = (i, s) => { const p = P[i], x = p.shots[s]; return fig(p, i, x.kind, x.cap, s + 1, p.shots.length, x.img); };
const subNav = (i, sub) => {
  if (pfSolo(P[i])) return "";
  const SUBN = P[i].vis ? SUBV : SUBN0, L = sub === 0, prev = L ? "" : `data-page="${pfIndex(i)}"`, next = L ? `data-page="${pfIndex(i) + 1}"` : "";
  return `<nav class="subnav" aria-label="프로젝트 안 장 넘기기">
    <button class="sn l" ${prev || "disabled"} data-tip="${L ? "" : `1 / 2 ${SUBN[0]}`}" aria-label="앞 장: ${SUBN[0]}">${IC.l}</button>
    <div class="sdots" role="group" aria-label="장 번호">${SUBN.map((n, k) => `<button data-page="${pfIndex(i) + k}" ${k === sub ? 'aria-current="page"' : ""} data-tip="${k === sub ? "지금 보는 장" : `${k + 1}장 ${n} 보기`}" aria-label="${k + 1}장 ${n}"><i></i><span>${k + 1}장 ${n}</span></button>`).join("")}</div>
    <button class="sn r" ${next || "disabled"} data-tip="${L ? `2 / 2 ${SUBN[1]}` : ""}" aria-label="다음 장: ${SUBN[1]}">${IC.r}</button></nav>`;
};
const pfHead = (p, i) => `<div class="tp"><span class="chip"><span class="tx">${h(p.genre)}</span></span>
        ${pLinks(p)}</div>`;
// 프로젝트 바깥 링크 (0~3개) + 노션. 주소가 비어 있으면 단추가 없다
const LKT = { video: ["플레이 영상 보기", "play", "플레이 영상"], pdf: ["기획서 PDF 보기", "pdf", "기획서 PDF"], play: ["직접 플레이하기", "game", "직접 플레이"], web: ["바깥 링크 열기", "out", "링크"], code: ["GitHub 저장소 보기", "out", "GitHub"], docs: ["기획서 보기", "page", "기획서"], retro: ["회고 읽기", "retro", "회고"] };
const pLinks = p => { const L = (p.links || []).filter(l => l && l.url).slice(0, 3).map((l, n) => { const [tip, ic, lb] = LKT[l.type] || LKT.web; return n ? ext(l.url, l.tip || tip, IC[ic]) : `<a class="ib lb k-${ic}" href="${h(url(l.url))}" target="_blank" rel="noopener" aria-label="${h(l.tip || tip)}">${IC[ic]}<span>${h(l.lb || lb)}</span></a>`; });
  if (p.notion) L.push(ext(p.notion, "노션에서 자세히 보기", IC.doc));
  return L.length ? `<span class="lks">${L.join("")}</span>` : ""; };
// 1장 작업 목록형 (r44): works가 있는 프로젝트(그 밖의 작업). 왼쪽 소개, 오른쪽 두 칸에 작업 목록
function pfOneW(i) {
  const p = P[i];
  return `<div class="pg pfO pfX pfW in">
    <section class="inf" style="--k:0">${pfHead(p, i)}
      <h2 class="pt">${h(p.title)}</h2><p class="sum">${h(p.summary)}</p>
      <dl class="m4"><div><dt>역할</dt><dd>${h(p.role)}</dd></div><div><dt>기간</dt><dd>${h(p.periodFull || p.period)}</dd></div><div><dt>팀</dt><dd>${h(p.teamFull || p.team)}</dd></div><div><dt>도구</dt><dd>${h(p.toolsFull || p.tools)}</dd></div></dl>
      <div class="res"><span class="rl">${IC.check}<span class="tx">배운 점</span></span><p>${h(p.outcome)}</p></div>
    </section>
    <section class="wks" style="--k:1"><p class="eh"><b>WORKS</b></p>
      <ul class="wk${p.works.some(w => w.feat) ? " wkf" : ""}">${[...p.works].sort((x, y) => (y.feat ? 1 : 0) - (x.feat ? 1 : 0)).map(w => `<li${w.feat ? ' class="ft"' : ""}><a href="${h(url(w.link))}" target="_blank" rel="noopener" data-tip="노션에서 ${h(w.t)} 보기" aria-label="${h(w.t)} 노션에서 보기">${w.feat && w.img ? `<span class="fi"><img src="img/${h(w.img)}" alt="${h(w.t)} 화면" loading="lazy"></span>` : ""}<span class="wm">${h(w.m)}</span><b>${h(w.t)}</b><span class="wd">${h(w.d)}</span>${IC.out}</a></li>`).join("")}</ul>
    </section></div>${subNav(i, 0)}`;
}
// 그림 위주 (r47): vis가 있는 프로젝트. 글은 제목, 한 줄 소개, 한 일 이름, 그림 설명 한 줄만 남긴다
const vfig = (y, i, wd) => !y.img ? `<figure class="emp"><span class="plate emp"><span>자료 준비 중</span></span><figcaption><b>${h(y.cap)}</b></figcaption></figure>` : `<figure${wd ? ` class="wd${y.whole ? " wh" : ""}${y.tall ? " vt" : ""}"` : ""}><button class="zb" data-zoom="${h(src(y.full || y.img))}"${/_fullb?\./.test(y.full || "") ? " data-long" : ""} data-cap="${h(y.cap)}"${y.src ? ` data-src="${h(y.src)}"` : ""} aria-label="${h(y.cap)} 크게 보기">${plate("map", pcls(i), false, `<i class="zi">${IC.zoom}</i>`, y.img)}</button>${y.full ? `<img hidden alt="" src="${h(src(y.full))}">` : ""}<figcaption>${wd ? `<i class="dk" aria-hidden="true">${IC.page}</i>` : ""}<b>${h(y.cap)}</b>${y.desc ? `<span>${h(y.desc)}</span>` : ""}</figcaption></figure>`;
// 그림 크게 보기 (r52): 그림을 누르면 화면 위에 크게. 바깥이나 닫기를 누르거나 Esc로 닫는다
let zoomFrom = null;
function zoomOpen(b) { zoomClose(); zoomFrom = b; const d = document.createElement("div"); d.className = "zv" + ("long" in b.dataset ? " lg" : ""); d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", b.dataset.cap + " 크게 보기");
  d.innerHTML = `<div class="zw"><button class="ib" data-zclose aria-label="닫기">${IC.x}</button><figure><figcaption><b>${h(b.dataset.cap)}</b>${b.dataset.src ? `<span>${h(b.dataset.src)}</span>` : ""}</figcaption><div class="zs" tabindex="0"><img src="${h(b.dataset.zoom)}" alt="${h(b.dataset.cap)}" decoding="sync"></div></figure></div>`; const im = d.querySelector("img"); const show = () => { if (zoomFrom !== b || d.isConnected || document.querySelector(".zv:not(.out)")) return; document.body.appendChild(d); d.querySelector("button").focus(); }; im.complete ? show() : (im.onload = im.onerror = show, setTimeout(() => d.isConnected || zoomFrom !== b || show(), 1200)); }
function zoomClose() { const d = document.querySelector(".zv:not(.out)"); if (!d) return false; if (calm()) d.remove(); else { d.classList.add("out"); setTimeout(() => d.remove(), 150); }   // 닫힐 때도 짧게 옅어진다 (r102)
  if (zoomFrom && zoomFrom.isConnected) zoomFrom.focus({ preventScroll: true }); zoomFrom = null; return true; }
function pfOneV(i) {
  const p = P[i], V = p.vis;
  return `<div class="pg pfO pfX pfV in">
    <section class="inf" style="--k:0">${pfHead(p, i)}
      <h2 class="pt">${h(p.title)}</h2><p class="sum">${h(p.summary)}</p>
      <dl class="m4"><div><dt>역할</dt><dd>${h(p.role)}</dd></div><div><dt>기간</dt><dd>${h(p.periodFull || p.period)}</dd></div><div><dt>팀</dt><dd>${h(p.teamFull || p.team)}</dd></div><div><dt>도구</dt><dd>${h(p.toolsFull || p.tools)}</dd></div></dl>
      <div class="did${p.tasks.every(t => t.v) ? " dv" : ""}"><p class="eh"><b>WHAT I DID</b></p>
        <ul class="t4${p.tasks.every(t => t.v) ? " tv" : ""}">${p.tasks.map(t => t.v ? `<li><h3>${h(t.v)}</h3></li>` : `<li><h3>${h(t.t)}</h3><p>${h(t.s || t.d)}</p></li>`).join("")}</ul></div>
    </section>
    <section class="vw" style="--k:1">${V.pages ? `<div class="vpg"><div class="sh2" style="--c:2">${V.pages.map(y => vfig(y, i)).join("")}</div></div>` : V.video ? `<div class="vv"><video src="${h(src(V.video))}" poster="${h(src(p.img))}" muted loop playsinline controls preload="metadata" ${matchMedia("(prefers-reduced-motion: reduce)").matches ? "" : "autoplay"} aria-label="${h(p.title)} 소개 영상"></video></div>` : !V.side ? `<div class="vv pic1">${plate(p.kind, pcls(i), false, "", p.img)}</div>` : `<div class="vm"><div class="cov">${plate(p.kind, pcls(i), false, "", p.img)}</div>
      <div class="vs">${V.side.map(y => `<figure>${plate("map", pcls(i), false, "", y.img)}<figcaption>${h(y.cap)}</figcaption></figure>`).join("")}</div></div>`}
      ${p.steps ? `<div class="tml"><ol style="--n:${p.steps.length}">${p.steps.map(x => `<li><time>${h(x.d)}</time><b>${h(x.t)}</b></li>`).join("")}</ol></div>` : ""}
    </section></div>${subNav(i, 0)}`;
}
function pfTwoV(i) {
  const p = P[i], V = p.vis;
  let hinted = !V.groups.some(g => (g.pair || [g]).some(q => q.work.some(y => y.img)));
  const vrow = g => `<div class="vr"><p class="eh"><b>${h(g.h)}</b>${hinted ? "" : (hinted = true, `<span class="vhint">${IC.zoom}<span>그림을 누르면 크게 볼 수 있습니다</span></span>`)}</p><div class="sh2" style="--c:${g.work.length}">${g.work.map(y => vfig(y, i, g.work.length <= 2 && !!y.desc)).join("")}</div></div>`;
  return `<div class="pg pfO pfX pfV pfV2 in${V.groups && V.groups.length === 1 ? " one" : ""}"><section class="vg" style="--k:0">
    ${V.split ? `<div class="vsp">${vrow(V.groups[0])}<div class="vcol">${V.groups.slice(1).map(vrow).join("")}</div></div>` : V.groups ? V.groups.map(g => g.pair ? `<div class="vr2">${g.pair.map(vrow).join("")}</div>` : vrow(g)).join("") : `<div class="sh2" style="--c:${V.cols || 3}">${V.work.map(y => vfig(y, i)).join("")}</div>`}</section></div>${subNav(i, 1)}`;
}
// 1장 넓게 쓰기 (r42): story가 있는 프로젝트만. 세 칸 = 소개와 한 일 / 문제, 결정, 결과 / 그림과 숫자
function pfOneX(i) {
  const p = P[i], S = p.story, ST = [["문제", S.problem], ["결정", S.decision], ["결과", S.result || p.outcome]];
  return `<div class="pg pfO pfX in">
    <section class="inf" style="--k:0">${pfHead(p, i)}
      <h2 class="pt">${h(p.title)}</h2><p class="sum">${h(p.summary)}</p>
      <dl class="m4"><div><dt>역할</dt><dd>${h(p.role)}</dd></div><div><dt>기간</dt><dd>${h(p.periodFull || p.period)}</dd></div><div><dt>팀</dt><dd>${h(p.teamFull || p.team)}</dd></div><div><dt>도구</dt><dd>${h(p.toolsFull || p.tools)}</dd></div></dl>
      <div class="did"><p class="eh"><b>WHAT I DID</b></p>
        <ul class="t4">${p.tasks.map(t => `<li><h3>${h(t.t)}</h3><p>${h(t.s || t.d)}</p></li>`).join("")}</ul></div>
    </section>
    <section class="sty" style="--k:1"><p class="eh"><b>HOW IT WENT</b></p>
      <ol class="st3">${ST.map(([k, v], n) => `<li class="${n === 2 ? "on" : ""}"><span class="tn">${n === 2 ? IC.check : n + 1}</span><div><h3>${k}</h3><p>${h(v)}</p></div></li>`).join("")}</ol>
      ${p.steps ? `<div class="tml"><p class="eh"><b>${h(p.stepsTitle || "TIMELINE")}</b></p><ol style="--n:${p.steps.length}">${p.steps.map(x => `<li><time>${h(x.d)}</time><b>${h(x.t)}</b></li>`).join("")}</ol></div>` : ""}
    </section>
    <section class="sid${p.aside ? " as" : ""}" style="--k:2"><div class="cov">${plate(p.kind, pcls(i), false, "", p.img)}</div>
      ${(X => X.length ? `<div class="sh2">${X.map(y => `<figure>${plate(y.kind, pcls(i), false, "", y.img)}<figcaption><b>${h(y.cap)}</b>${y.desc ? `<span>${h(y.desc)}</span>` : ""}</figcaption></figure>`).join("")}</div>` : "")(p.side || [])}${p.aside ? blk(p.aside) : ""}
    </section></div>${subNav(i, 0)}`;
}
// 1장: 개요 (대표 이미지 + 무엇, 정보, 결과)
function pfOne(i) {
  const p = P[i];
  if (p.works) return pfOneW(i);
  if (p.vis) return pfOneV(i);
  if (p.story) return pfOneX(i);
  return `<div class="pg pfO pf1 in">
    <section class="inf" style="--k:0">${pfHead(p, i)}
      <h2 class="pt">${h(p.title)}</h2><p class="sum">${h(p.summary)}</p>
      <dl class="m4"><div><dt>역할</dt><dd>${h(p.role)}</dd></div><div><dt>기간</dt><dd>${h(p.period)}</dd></div><div><dt>팀</dt><dd>${h(p.team)}</dd></div><div><dt>도구</dt><dd>${h(p.tools)}</dd></div></dl>
      <div class="res"><span class="rl">${IC.check}<span class="tx">결과</span></span><p>${h(p.outcome)}</p></div>
    </section>
    <section class="cov" style="--k:1">${plate(p.kind, pcls(i), false, "", p.img)}${p.img ? "" : `<span class="cvl">대표 이미지 자리</span>`}${p.video ? ext(p.video, "플레이 영상 보기 (유튜브)", IC.play, "vplay") : ""}</section></div>${subNav(i, 0)}`;
}
// 자세히 장에 쓰는 묶음 (r44). type: rows(기본) | bars | list.  rows: k 이름, v 설명, x 오른쪽 값
const blk = b => {
  const hd = `<h3>${h(b.h)}</h3>${b.note ? `<p class="bn">${h(b.note)}</p>` : ""}${b.img ? plate("table", "ps", false, "", b.img) : ""}`;
  if (b.type === "bars") return `<div class="dbk">${hd}<ul class="br">${b.rows.map(r => `<li><span>${h(r.k)}</span><i><b style="width:${r.p}%"></b></i><em>${h(r.x)}</em></li>`).join("")}</ul></div>`;
  if (b.type === "note") return `<div class="dbk">${hd}</div>`;
  if (b.type === "list") return `<div class="dbk">${hd}<ul class="dbl">${b.rows.map(t => `<li>${h(t)}</li>`).join("")}</ul></div>`;
  const row = (r, c = "") => `<li${c}><b>${h(r.k)}</b><span>${h(r.v || "")}</span>${r.x != null ? `<em>${h(r.x)}</em>` : ""}</li>`;
  return `<div class="dbk">${hd}<ul class="rw${b.c3 ? " c3" : ""}${b.stack ? " st" : ""}" style="--kw:${typeof b.kw === "string" ? b.kw : (b.kw || 9) + "rem"}">${b.head ? row({ k: b.head[0], v: b.head[1], x: b.head[2] }, ' class="hh"') : ""}${b.rows.map(r => row(r)).join("")}</ul></div>`;
};
// 2장 넓게 쓰기 (r44): detail이 있는 프로젝트. 칸마다 묶음을 쌓고, 실제 그림이 2장 이상이면 마지막 칸은 그림
function pfTwoX(i) {
  const p = P[i], D = p.detail, G = p.shots.every(y => y.img) && p.shots.length >= 2, s = Math.min(shot, p.shots.length - 1);
  return `<div class="pg pfO pfX pfY in${G ? "" : " ng"}">${D.map((c, k) => `<section class="dcl" style="--k:${k}">${k ? "" : pfHead(p, i)}${c.map(blk).join("")}</section>`).join("")}
    ${G ? `<section class="vis" style="--k:${D.length}">${figOf(i, s)}
      <div class="th3" role="group" aria-label="주요 화면" style="--cols:${p.shots.length <= 4 ? 2 : 3}">${p.shots.map((y, n) => `<button data-shot="${n}" aria-pressed="${n === s}" aria-label="${h(y.cap)}">${plate(y.kind, pcls(i), false, "", y.img)}<span><b>${h(y.cap)}</b></span></button>`).join("")}</div></section>` : ""}</div>${subNav(i, 1)}`;
}
// 2장: 한 일과 주요 화면
function pfTwo(i) {
  const p = P[i], s = Math.min(shot, p.shots.length - 1);
  if (p.vis) return pfTwoV(i);
  if (p.detail) return pfTwoX(i);
  return `<div class="pg pfO pf2 in">
    <section class="inf" style="--k:0">${pfHead(p, i)}
      <div class="did"><p class="eh"><b>WHAT I DID</b></p>
        <ol class="t3">${p.tasks.map((t, n) => `<li><span class="tn">${n + 1}</span><div><h3>${h(t.t)}</h3><p>${h(t.d)}</p></div></li>`).join("")}</ol></div>
    </section>
    <section class="vis" style="--k:1">${figOf(i, s)}
      <div class="th3" role="group" aria-label="주요 화면" style="--cols:${p.shots.length <= 3 ? p.shots.length : p.shots.length === 4 ? 2 : 3}">${p.shots.map((y, n) => `<button data-shot="${n}" aria-pressed="${n === s}">${plate(y.kind, pcls(i), false, "", y.img)}<span><b>${h(y.cap)}</b><span>${h(y.img ? (y.note || "") : KINDL[y.kind] || "")}</span></span></button>`).join("")}</div></section></div>${subNav(i, 1)}`;
}
function skPage() {
  const K = DATA.skills, KD = ["flow", "map", "curve", "table"], TI = K.toolIcons;
  return `<div class="pg skA in${TI ? " tic" : ""}"><div class="skG">${K.groups.map((g, k) => `<article class="tile sk" style="--k:${k}"><header class="skh"><span>SKILL</span><b>${two(k + 1)}</b></header>${plate(KD[k % 4], g.fit ? "ps fit" : g.doc ? "ps doc" : "ps", false, "", g.img || "")}<h2>${h(g.card || g.name)}</h2><p>${h(g.cardDesc || g.desc)}</p>${g.points ? `<ul class="skp">${g.points.map(t => `<li>${h(t)}</li>`).join("")}</ul>` : ""}
      <div class="pf"><span class="pfl">${g.link ? "더 보기" : "관련 프로젝트"}</span>${g.link ? `<a class="pfb" href="${h(url(g.link.url))}" target="_blank" rel="noopener" data-tip="${h(g.link.t)} 열기"><i>${IC.out}</i><span class="tx">${h(g.link.t)}</span></a>` : ""}${g.proof.map(t => { const j = P.findIndex(p => p.title === t); return j < 0 ? `<span class="pfb"><span class="tx">${h(t)}</span></span>` : `<button class="pfb" data-open="${j}" data-tip="${h(t)} 프로젝트 보기"><i>${IC.game}</i><span class="tx">${h(t)}</span></button>`; }).join("")}</div></article>`).join("")}</div>
    <ul class="tools${TI ? " ic" : ""}" style="--k:4" aria-label="쓰는 도구"><span class="lb">${IC.tool}<span class="tx">TOOLS</span></span>${K.tools.map(t => { const f = TI && TI[t], o = f && TOOL_FIT[f] || {}; const nt = K.toolNotes && K.toolNotes[t]; return !TI ? `<li>${h(t)}</li>` : `<li${nt ? ` data-tip="${h(nt)}"` : ""}>${f ? `<span class="lg"><img src="${h(src(f))}" alt="" style="--w:${o.w || 1};--h:${o.h || o.w || 1};--dx:${o.dx || 0}${o.r ? ";border-radius:" + o.r + "rem" : ""}"></span>` : ""}<span class="nm">${h(t)}</span></li>`; }).join("")}</ul></div>`;
}
function lgPage() {
  const n = DATA.log.length, c = n === 4 ? 2 : Math.min(3, n);
  return `<div class="pg lgA in" style="--cols:${c};--rows:${Math.ceil(n / c)}">${DATA.log.map((l, i) => `<a class="tile nc" href="${h(url(l.link) || "#")}"${l.link ? ' target="_blank" rel="noopener"' : ""} style="--k:${i}" aria-label="${h(l.title)} 글 전체 읽기"><div class="hd">${l.sec ? `<span class="sc">${h(l.sec)}</span><time>${h(l.date)}</time>` : `<time>${h(l.date)}</time><span class="tg2">${h(l.tag)}</span>`}</div><div class="bd"><h2>${h(l.title)}</h2>${l.sum ? `<p class="sm">${h(l.sum)}</p><p class="rt"><b>한 줄 회고</b><span class="hl">${h(l.excerpt)}</span></p>` : `<p>${h(l.excerpt)}</p>`}</div><div class="ft">${l.sec ? `<span class="kd">${h(l.tag)}</span><span class="rd">노션에서 읽기${IC.out}</span>` : `<span class="tx">LOG ${two(i + 1)}</span>${IC.out}`}</div></a>`).join("")}</div>`;
}

// ----- 막대와 첫 화면 -----
if (SK === "b") $(".brand .logo").outerHTML = `<svg class="logo home-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 10.4L12 4.2l7.5 6.2v8.3c0 .9-.7 1.6-1.6 1.6H14.6v-5.6H9.4v5.6H6.1c-.9 0-1.6-.7-1.6-1.6z"/></svg>`;
$("#bn").textContent = ME.name; $("#bj").textContent = ME.job; $("#bs").hidden = !DATA.sample;
$("#nav").innerHTML = S.map(s => `<button data-go="${s.id}" data-t="${s.id}">${si(s.id)}<span>${h(s.ko)}</span></button>`).join("");
function homeHTML() {
  const tag = h(ME.tagline);
  const LK = `<div class="links"><a class="ib lb k-pdf" href="${SK === "b" ? "resume_b.html?v=212" : "resume.html"}" aria-label="이력서 PDF 열기">${IC.pdf}<span>이력서 PDF</span></a>
      <a class="ib" href="${h(url(linkOf("노션")) || "#")}"${linkOf("노션") ? ' target="_blank" rel="noopener"' : ""} data-tip="노션 포트폴리오 열기" aria-label="노션 포트폴리오">${IC.doc}</a>
      <button class="ib" data-copy="${h(linkOf("이메일"))}" data-tip="이메일 주소 복사" aria-label="이메일 복사">${IC.mail}</button></div>`;
  const top = SK === "b" ? `<header class="hero">
      <div class="who"><span class="photo">${PHOTO()}</span>
        <div class="id"><span class="role">${h(ME.jobEn)}</span><h1 class="nm">${h(ME.name)}<em>${h(ME.en)}</em></h1>
          <ul class="kw" aria-label="할 수 있는 일">${DATA.skills.groups.map(g => `<li>${h(g.short || g.name)}</li>`).join("")}</ul></div></div>
      <div class="say"><p class="tag">${tag}</p>${LK}</div></header>` : `<p class="tag">${tag}</p>`;
  return `${top}
    <div class="hand" id="hand">${S.map((s, i) => { const n = COUNT[s.id], e = SK === "b" ? Math.min(2, n) : Math.min(3, Math.max(1, n - 1));
      return `<button class="hc" data-t="${s.id}" data-card="${s.id}" style="--i:${i}" aria-label="${h(s.ko)} 카드 펼치기 (${n}장)">
        <span class="edges" aria-hidden="true">${Array.from({ length: e }, (_, k) => `<i style="--e:${e - k}">${SK === "b" ? `<b>${PEEK(s.id, k + 1)}</b>` : ""}</i>`).join("")}</span>
        <span class="tilt"><span class="flip">${SK === "b" ? `<span class="face front"><span class="tt"><span class="ix">${two(i + 1)}</span><span class="en">${h(s.en.toUpperCase())}</span><span class="cnt">${IC.stack}${n}</span></span><span class="win plate ps"><span class="wi"><span class="wf">${artB(s.id)}</span><span class="wb">${BACK(s.id)}</span></span></span><span class="ti">${si(s.id)}<b>${h(s.ko)}</b><span class="go" aria-hidden="true">${IC.next}</span></span><span class="shine"></span></span>` : `<span class="face front"><span class="tt"><span class="ict">${si(s.id)}</span><b>${h(s.ko)}</b><span class="cnt">${IC.stack}${n}</span></span><span class="win">${art(s.id)}</span><span class="shine"></span></span>`}
        <span class="face back"><span class="ict">${si(s.id)}</span></span></span></span></button>`; }).join("")}</div>
    ${SK === "b" ? "" : LK}`;
}
const home = $("#home"), reader = $("#reader"), rc = $("#rc");
home.innerHTML = homeHTML();

// ----- 펼친 카드 그리기 -----
let cur = { id: null, pg: 0 }, busy = false;
const hist = { back: [], fwd: [], step: null };
const SUBN0 = ["개요", "자세히"], SUBN = SUBN0, SUBV = ["개요", "작업 화면"];
const placeName = q => { const s = S.find(x => x.id === q.id), L = PAGES[q.id][q.pg], t = L.t + (L.sub != null ? ` (${SUBN[L.sub]})` : ""); return L.t && L.t !== s.ko ? `${s.ko}: ${t}` : s.ko; };
function bandHTML(id, pg) {
  const L = PAGES[id], s = S.find(x => x.id === id), p = L[pg];
  let label = h(p.t), pips = "";
  if (id === "portfolio") {
    const ci = pg === 0 ? -1 : p.i;
    if (pg > 0) label = `${two(p.i + 1)} ${h(p.t)}`;
    pips = `<div class="pips"><button class="all" data-page="0" ${pg === 0 ? 'aria-current="page"' : ""} data-tip="전체 프로젝트" aria-label="전체 프로젝트 목록">${IC.grid}</button><i class="dv" aria-hidden="true"></i>${P.map((q, i) => `<button data-open="${i}" ${ci === i ? 'aria-current="page"' : ""} data-tip="${two(i + 1)} ${h(q.title)}" aria-label="${h(q.title)}"><span class="tx">${i + 1}</span></button>`).join("")}</div>`;
  } else if (L.length > 1) pips = `<div class="pips">${L.map((q, k) => `<button data-page="${k}" ${k === pg ? 'aria-current="page"' : ""} data-tip="${h(q.t)}" aria-label="${h(q.t)}"><span class="tx">${k + 1}</span></button>`).join("")}</div>`;
  const pj = id === "portfolio", tipOf = (k, w) => pj ? (k === 0 ? "전체 프로젝트" : `${w} 프로젝트: ${L[k].t}`) : `${w} 장: ${L[k].t}`;
  let prv = L.length > 1 ? `<button class="ib" data-flip="-1" ${pg === 0 ? "disabled" : ""} data-tip="${pg > 0 ? h(tipOf(pg - 1, "이전")) + " (←)" : ""}" aria-label="이전">${IC.l}</button>` : "";
  let nxt = L.length > 1 ? `<button class="ib" data-flip="1" ${pg === L.length - 1 ? "disabled" : ""} data-tip="${pg < L.length - 1 ? h(tipOf(pg + 1, "다음")) + " (→)" : ""}" aria-label="다음">${IC.r}</button>` : "";
  if (pj && pg > 0) {
    const a = P[p.i - 1], z = P[p.i + 1];
    prv = `<button class="ib" data-proj="${p.i - 1}" data-dir="-1" ${a ? "" : "disabled"} data-tip="${a ? `이전 프로젝트: ${h(a.title)}` : ""}" aria-label="이전 프로젝트">${IC.l}</button>`;
    nxt = `<button class="ib" data-proj="${p.i + 1}" data-dir="1" ${z ? "" : "disabled"} data-tip="${z ? `다음 프로젝트: ${h(z.title)}` : ""}" aria-label="다음 프로젝트">${IC.r}</button>`;
  }
  const nav = prv && !(pj && pg === 0) ? `<div class="pager">${prv}${pips}${nxt}</div>` : "";
  const crumb = id === "portfolio" && pg > 0 ? `<span class="crumb"><button class="cb" data-page="0" data-tip="전체 프로젝트 목록" aria-label="전체 프로젝트 목록으로">${IC.grid}<span class="eb"><i>${two(S.indexOf(s) + 1)}</i><span class="ew">${h(s.en.toUpperCase())}</span></span></button><span class="sep" aria-hidden="true">/</span><b>${h(p.t)}</b>${p.i != null ? `<span class="cpn" aria-label="${P.length}개 중 ${p.i + 1}번째"><em>${two(p.i + 1)}</em> / ${two(P.length)}</span>` : ""}</span>` : "";
  const ttl = SK === "b" ? `<div class="bt">${crumb || `<span class="eb"><i>${two(S.indexOf(s) + 1)}</i><span class="ew">${h(s.en.toUpperCase())}</span></span>`}<div class="bh"><span class="ict">${si(id)}</span><h1 tabindex="-1">${h(s.ko)}</h1><span class="pl">${label}</span></div></div>` : `<span class="ict">${si(id)}</span><h1 tabindex="-1">${h(s.ko)}</h1><span class="pl">${label}</span>`;
  const hb = hist.back[hist.back.length - 1], hf = hist.fwd[hist.fwd.length - 1];
  const hs = hb || hf ? `<div class="hist">${hb ? `<button class="ib" data-hist="back" data-tip="돌아가기: ${h(placeName(hb))}" aria-label="돌아가기: ${h(placeName(hb))}">${IC.back}</button>` : ""}${hf ? `<button class="ib" data-hist="fwd" data-tip="다시 가기: ${h(placeName(hf))}" aria-label="다시 가기: ${h(placeName(hf))}">${IC.fwd}</button>` : ""}</div>` : "";
  return `<header class="band">${hs}${ttl}
    <div class="ctl">${nav}<button class="ib" data-close data-tip="처음 화면으로 (Esc)" aria-label="닫고 처음 화면으로">${IC.x}</button></div></header>`;
}
function paint(id, pg) {
  document.documentElement.dataset.bg = id; reader.dataset.t = id; reader.dataset.left = Math.min(2, PAGES[id].length - 1 - pg);
  rc.innerHTML = bandHTML(id, pg) + `<div class="panel">${PAGES[id][pg].r()}</div>`;
  $$("#nav button").forEach(b => b.dataset.go === id ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
}

// ----- 움직임 -----
// 기기 픽셀 한 점의 크기: 움직이는 거리를 여기에 맞춰 반 픽셀에 걸치지 않게 한다 (r84)
const setDp = () => { const d = window.devicePixelRatio || 1, st = document.documentElement.style; let q = 1; while (q < 8 && Math.abs(q * d - Math.round(q * d)) > .001) q++; if (q === 8) q = 1;
  st.setProperty("--dp", (1 / d) + "px"); st.setProperty("--dq", q + "px"); }; setDp(); addEventListener("resize", setDp);
const rect = el => el.getBoundingClientRect();
const anim = (el, kf, o) => el.animate(kf, { fill: "both", ...o }).finished.catch(() => {});
function ghostFrom(id, r, rad, bh, withArt) {
  const g = document.createElement("div"); g.className = "ghost"; g.dataset.t = id;
  g.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:${rad}px;--bh:${bh}px`;
  const gs = S.find(x => x.id === id);
  g.innerHTML = `<div class="gb">${SK === "b" ? `<div class="bt"><span class="eb"><i>${two(S.indexOf(gs) + 1)}</i><span class="ew">${h(gs.en.toUpperCase())}</span></span><div class="bh"><span class="ict">${si(id)}</span><b>${h(gs.ko)}</b></div></div>` : `<span class="ict">${si(id)}</span><b>${h(gs.ko)}</b>`}</div><div class="gw">${withArt ? art(id) : ""}</div>`;
  document.body.appendChild(g); return g;
}
// 첫 화면 카드 한 장의 기울지 않은 자리와 치수
function cardBox(card) {
  const prev = card.style.cssText; card.style.transition = "none"; card.style.rotate = "0deg"; card.style.scale = "none";
  card.style.translate = "none"; card.style.top = "round(-4em, var(--dq, 1px))"; const r = rect($(".front", card)), em = parseFloat(getComputedStyle(card).fontSize), wn = $(".win", card), w = rect(wn), ix = $(".tt .ix", card), xr = ix && rect(ix), lab = ix ? { x: xr.left - r.left, y: xr.top + xr.height / 2 - r.top, fs: parseFloat(getComputedStyle(ix).fontSize) } : null;
  card.style.cssText = prev; return { r, em, k: { lab, bh: w.top - r.top, ml: w.left - r.left, mb: r.bottom - w.bottom, wr: parseFloat(getComputedStyle(wn).borderTopLeftRadius), bg: getComputedStyle(wn).backgroundColor } };
}
// 사본의 번호·영문 이름표를 카드의 것과 같은 자리·크기로 보이게 하는 변환 (r95). 카드 자리 r, 치수 k 기준
function labelAt(g, r, k) {
  const eb = $(".eb", g), gi = eb && $("i", eb); if (!gi || !k.lab) return null;
  const keep = g.style.cssText; g.style.cssText += `;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;--bh:${k.bh}px`;
  eb.style.transformOrigin = "0 0"; const s = k.lab.fs / parseFloat(getComputedStyle(gi).fontSize), e = rect(eb), a = rect(gi);
  const dx = r.left + k.lab.x - (e.left + (a.left - e.left) * s), dy = r.top + k.lab.y - (e.top + (a.top + a.height / 2 - e.top) * s);
  g.style.cssText = keep; return { el: eb, t: `translate(${dx}px, ${dy}px) scale(${s})` };
}
async function openFromCard(id, pg) {
  delete document.documentElement.dataset.peek;
  const card = $(`.hc[data-card="${id}"]`);
  stopNudge(); busy = true;
  card.classList.add("lift"); home.classList.add("leave");
  await wait(calm() ? 0 : 110);
  const { r, em, k } = cardBox(card);
  rc.classList.add("hold"); paint(id, pg); reader.hidden = false; reader.style.visibility = "hidden"; const to = rect(rc); const rcs = getComputedStyle(rc);
  if (calm()) { rc.classList.remove("hold"); home.hidden = true; reader.style.visibility = ""; await anim(reader, [{ opacity: 0 }, { opacity: 1 }], { duration: 180 }); reader.getAnimations().forEach(a => a.cancel()); card.classList.remove("lift"); home.classList.remove("leave"); return done(); }
  // 카드가 미리보기 면을 보이고 있으면(마우스를 올렸거나 키보드로 고름) 사본에 표지 그림을 넣지 않는다 (r95)
  const wbEl = $(".wb", card), back = !!wbEl && +getComputedStyle(wbEl).opacity > .5; if (back) k.bg = "#fff";
  const g = ghostFrom(id, r, 5 * em, k.bh, !back); const gw = $(".gw", g), lab = labelAt(g, r, k);
  // 시작: 카드와 그 위의 사본을 잠깐 겹쳐서 바꾼다 (첫 장면이 툭 바뀌지 않게)
  card.style.opacity = "0"; const xf = [anim(card, [{ opacity: 1 }, { opacity: 0 }], { duration: 120, easing: "ease-out" }), anim(g, [{ opacity: 0 }, { opacity: 1 }], { duration: 120, easing: "ease-out", fill: "backwards" })];
  gw.style.cssText = `margin:0 ${k.ml}px ${k.mb}px;border-radius:${k.wr}px`;
  const D = 380, E = "cubic-bezier(.3,.75,.2,1)", pad = parseFloat(rcs.paddingLeft), bandH = parseFloat(rcs.gridTemplateRows);
  const pr = parseFloat(getComputedStyle($(".panel", rc)).borderTopLeftRadius);
  const gsh = getComputedStyle(g).boxShadow, rsh = rcs.boxShadow;   // 끝나는 순간 그림자가 툭 바뀌지 않게 같이 옮긴다
  await Promise.all([
    anim(g, [{ left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", borderRadius: 5 * em + "px", gridTemplateRows: `${k.bh}px 1fr`, boxShadow: gsh },
      { left: to.left + "px", top: to.top + "px", width: to.width + "px", height: to.height + "px", borderRadius: rcs.borderTopLeftRadius, gridTemplateRows: `${bandH}px 1fr`, boxShadow: rsh }], { duration: D, easing: E }),
    anim(gw, [{ margin: `0 ${k.ml}px ${k.mb}px`, borderRadius: k.wr + "px", backgroundColor: k.bg }, { margin: `0 ${pad}px ${pad}px`, borderRadius: pr + "px", backgroundColor: "#fff" }], { duration: D, easing: E }),
    back ? null : anim($(".art", gw), [{ opacity: 1, scale: 1 }, { opacity: 0, scale: .94 }], { duration: 260, easing: "ease-in" }),
    lab ? anim(lab.el, [{ transform: lab.t }, { transform: "none" }], { duration: D, easing: E }) : null
  ]);
  await Promise.all(xf); card.getAnimations().forEach(a => a.cancel());
  home.hidden = true; card.style.opacity = ""; card.classList.remove("lift"); home.classList.remove("leave");
  reader.style.visibility = ""; rc.classList.remove("hold"); anim($(".band .ctl", rc), [{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
  // 뒤에 겹친 장들은 툭 나타나지 않고 카드 뒤에서 밀려 나온다
  $$(".re", reader).forEach((e, i) => e.animate([{ translate: "0 0", opacity: 0 }, {}], { duration: 260, delay: i * 40, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }));
  g.remove(); done();
}
async function closeToCard() {
  const id = cur.id; busy = true; stopNudge();
  home.hidden = false; home.classList.add("leave"); const card = $(`.hc[data-card="${id}"]`);
  card.classList.add("lift"); card.style.opacity = "0";
  const { r, em, k } = cardBox(card), from = rect(rc), rcs = getComputedStyle(rc);
  $$("#nav button").forEach(b => b.removeAttribute("aria-current")); document.documentElement.dataset.bg = "home";
  if (calm()) { reader.hidden = true; card.style.opacity = ""; card.classList.remove("lift"); home.classList.remove("leave"); cur = { id: null, pg: 0 }; busy = false; card.focus({ preventScroll: true }); return; }
  const g = ghostFrom(id, from, parseFloat(rcs.borderTopLeftRadius), parseFloat(rcs.gridTemplateRows), true); const gw = $(".gw", g);
  const pad = parseFloat(rcs.paddingLeft), pr = parseFloat(getComputedStyle($(".panel", rc)).borderTopLeftRadius);
  gw.style.cssText = `margin:0 ${pad}px ${pad}px;border-radius:${pr}px;background:#fff`; $(".art", gw).style.opacity = "0";
  const pn = $(".panel", rc), pb = rect(pn), snap = still(pn.cloneNode(true));
  snap.style.cssText = `position:absolute;left:0;top:0;width:${pb.width}px;height:${pb.height}px;margin:0;transform-origin:0 0`; gw.appendChild(snap);
  // 카드 그림 칸의 바탕(색과 무늬)을 사본에도 깔아 서서히 올린다 (끝에 흰 칸이 색 칸으로 툭 바뀌지 않게)
  const wcs = getComputedStyle($(".wf", card) || $(".win", card)), tint = document.createElement("i"); tint.style.cssText = `position:absolute;inset:0;opacity:0;pointer-events:none;background:${wcs.background}`; gw.insertBefore(tint, gw.firstChild);
  rc.style.visibility = "hidden";   // 뒤에 겹친 장들은 툭 사라지지 않고 카드 뒤로 들어간다
  $$(".re", reader).forEach(e => e.animate([{}, { translate: "0 0", opacity: 0 }], { duration: 180, easing: "ease-in", fill: "forwards" }));
  const D = 420, E = "cubic-bezier(.3,.7,.2,1)", lab = labelAt(g, r, k);
  setTimeout(() => home.classList.remove("leave"), D * .38);   // 다른 카드와 머리글은 날아오는 동안 먼저 돌아와 있다
  const gsh = getComputedStyle(g).boxShadow, rsh = rcs.boxShadow;
  await Promise.all([
    anim(g, [{ left: from.left + "px", top: from.top + "px", width: from.width + "px", height: from.height + "px", borderRadius: rcs.borderTopLeftRadius, gridTemplateRows: `${parseFloat(rcs.gridTemplateRows)}px 1fr`, boxShadow: rsh },
      { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", borderRadius: 5 * em + "px", gridTemplateRows: `${k.bh}px 1fr`, boxShadow: gsh }], { duration: D, easing: E, fill: "forwards" }),
    anim(gw, [{ margin: `0 ${pad}px ${pad}px`, borderRadius: pr + "px", backgroundColor: "#fff" }, { margin: `0 ${k.ml}px ${k.mb}px`, borderRadius: k.wr + "px", backgroundColor: k.bg }], { duration: D, easing: E, fill: "forwards" }),
    anim($(".art", gw), [{ opacity: 0 }, { opacity: 1 }], { duration: 220, delay: D - 300, easing: "ease-out", fill: "both" }),
    lab ? anim(lab.el, [{ transform: "none" }, { transform: lab.t }], { duration: D, easing: E, fill: "forwards" }) : null,
    anim(tint, [{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: 120, easing: "ease-out" }),
    anim(snap, [{ opacity: 1 }, { opacity: 0 }], { duration: 170, easing: "ease-out", fill: "forwards" }),
    // 끝: 사본과 실제 카드를 잠깐 겹쳐서 바꾼다 (마지막 장면이 툭 바뀌지 않게)
    // 실제 카드가 사본 밑에서 먼저 다 나타난 뒤에 사본이 걷힌다 (둘 다 반쯤 비쳐 뒤가 보이는 순간이 없게)
    anim(card, [{ opacity: 0 }, { opacity: 1 }], { duration: 120, delay: D - 130, easing: "ease-out", fill: "both" }),
    anim(g, [{ opacity: 1 }, { opacity: 0 }], { duration: 180, delay: D - 10, easing: "ease-out", fill: "forwards" })
  ]);
  reader.hidden = true; rc.style.visibility = ""; $$(".re", reader).forEach(e => e.getAnimations().forEach(a => a.cancel()));
  card.style.transition = "none"; card.style.opacity = ""; void card.offsetWidth; card.getAnimations().forEach(a => { if (a.effect && a.effect.getKeyframes().some(f => "opacity" in f)) a.cancel(); }); card.style.transition = ""; g.remove();
  home.classList.remove("leave"); await wait(60); card.classList.remove("lift");
  cur = { id: null, pg: 0 }; busy = false; card.focus({ preventScroll: true }); armNudge(); setTimeout(route, 0);
}
// 장 넘기기: 맨 위 카드가 옆으로 빠지고 아래 카드가 올라온다
async function turn(id, pg, dir) {
  busy = true;
  if (calm()) { paint(id, pg); await anim(rc, [{ opacity: .3 }, { opacity: 1 }], { duration: 160 }); rc.getAnimations().forEach(a => a.cancel()); return done(); }
  const r = rect(rc), fly = still(rc.cloneNode(true)); fly.removeAttribute("id"); fly.classList.add("fly"); keepHover(rc, fly);
  fly.style.cssText = `inset:auto;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;
  $$("[id]", fly).forEach(e => e.removeAttribute("id")); fly.dataset.t = reader.dataset.t; document.body.appendChild(fly);
  paint(id, pg); const np = $(".panel", rc);
  const s = dir >= 0 ? -1 : 1;
  await Promise.all([
    // 부드러운 넘김: 위쪽 띠는 그대로 두고 본문만 바꾼다.
    // 앞 장 본문은 넘기는 쪽으로 조금 밀리며 먼저 사라지고, 다음 장 본문은 반대쪽에서 살짝 들어온다 (겹쳐 보이는 시간을 짧게)
    anim(fly, [{ transform: "none", opacity: 1 }, { transform: `translateX(${s * 2}%)`, opacity: 0 }], { duration: 240, easing: "cubic-bezier(.4,0,.6,1)" })
  ]);
  fly.remove(); done();
}
// 사라지는 장(사본)은 마우스가 올라간 상태를 잃는다. 올려 둔 것이 첫 화면에 툭 돌아가지 않게, 지금 모양을 사본에 그대로 적는다 (r101)
function keepHover(from, to) {
  const hv = $$(":hover", from); if (!hv.length) return; const top = hv[hv.length - 1], root = top.closest("button, a, [tabindex], [data-zoom], [data-flip], [data-go]") || top;
  if (root === from || !from.contains(root)) return; const A = $$("*", from), B = $$("*", to); if (A.length !== B.length) return;
  [root, ...$$("*", root)].forEach(e => { const i = A.indexOf(e), c = B[i]; if (i < 0 || !c) return; const s = getComputedStyle(e);
    ["scale", "translate", "rotate", "transform", "top", "opacity", "color", "backgroundColor", "borderColor", "boxShadow", "filter"].forEach(p => c.style[p] = s[p]); c.style.transition = "none"; });
}
function still(el) { $$(".in", el).forEach(e => e.classList.remove("in")); $$(".swap", el).forEach(e => e.classList.remove("swap")); el.classList.remove("in"); return el; }
function done() { busy = false; setTimeout(route, 0); const t = $(".band h1", rc); if (t) t.focus({ preventScroll: true }); }

// ----- 길 찾기: 주소 #메뉴/장 -----
function parse() { const [id, pg] = location.hash.slice(1).split("/"); return PAGES[id] ? { id, pg: Math.max(0, Math.min(PAGES[id].length - 1, +pg || 0)) } : { id: null, pg: 0 }; }
function go(id, pg = 0) { const want = id ? `#${id}/${pg}` : "#"; if (location.hash === want || (!id && !location.hash)) return route(); location.hash = want; }
async function route() {
  if (busy) return;
  const n = parse();
  if (n.id === cur.id && n.pg === cur.pg) { hist.step = null; return; }
  zoomClose();   // 장이 바뀌면 크게 보기는 닫는다 (r101)
  const prev = cur; cur = n;
  const step = hist.step; hist.step = null;
  const same = (a, b) => a && b && a.id === b.id && a.pg === b.pg, last = a => a[a.length - 1];
  if (!n.id) { hist.back = []; hist.fwd = []; }
  else if (!step && same(last(hist.back), n)) { hist.back.pop(); hist.fwd.push(prev); }   // 브라우저 뒤로 가기도 같은 기록을 쓴다
  else if (!step && same(last(hist.fwd), n)) { hist.fwd.pop(); hist.back.push(prev); }    // 브라우저 앞으로 가기
  else if (prev.id && prev.id !== n.id && !step) { hist.back.push(prev); hist.fwd = []; if (hist.back.length > 20) hist.back.shift(); }
  if (!n.id) { if (prev.id) { cur = prev; return closeToCard(); } return; }
  if (!prev.id) return openFromCard(n.id, n.pg);
  return turn(n.id, n.pg, n.id === prev.id ? n.pg - prev.pg : 1);
}
addEventListener("hashchange", route);

// ----- 첫 등장: 덱에서 네 장을 나눠 주고 한 장씩 뒤집는다 -----
let nudgeT = null, touched = false;
function armPeek() {
  if (calm()) return; clearTimeout(nudgeT);
  nudgeT = setTimeout(() => {
    const cs = $$("#hand .hc"); if (!cs.length || home.hidden || busy) return armPeek();
    if (!cs.some(c => c.matches(":hover"))) { let k; do { k = Math.floor(Math.random() * cs.length); } while (cs.length > 1 && k === peekLast); peekLast = k;
      const c = cs[k]; c.classList.add("peek"); setTimeout(() => c.classList.remove("peek"), 1700); }
    armPeek();
  }, 3600);
}
function stopNudge() { $$("#hand .hc.peek").forEach(c => c.classList.remove("peek")); clearTimeout(nudgeT); $("#hand") && $("#hand").classList.remove("nudge"); }
let peekLast = -1;
function armNudge() { if (SK === "b") return armPeek(); if (calm() || touched) return; clearTimeout(nudgeT); nudgeT = setTimeout(() => { const hd = $("#hand"); if (!hd || home.hidden || touched) return; hd.classList.remove("nudge"); void hd.offsetWidth; hd.classList.add("nudge"); armNudge(); }, 5200); }
let intro = null;
function endIntro() { if (!intro) return; const it = intro; intro = null; it.forEach(a => { try { a.finish(); } catch (e) {} });
  $$("#hand .hc").forEach(c => c.getAnimations().forEach(a => a.cancel())); home.classList.remove("intro"); busy = false; const hv = $("#hand .hc:hover"); if (hv && !cur.id) document.documentElement.dataset.peek = hv.dataset.card; }
async function dealB() {
  const cards = $$("#hand .hc");
  if (calm()) return armNudge();
  busy = true; home.classList.add("intro");
  const as = cards.map((c, i) => c.animate([{ opacity: 0, transform: "translateY(2.4rem)" }, { opacity: 1, transform: "none" }],
    { duration: 520, delay: 160 + i * 70, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }));
  intro = as;
  await Promise.all(as.map(a => a.finished.catch(() => {})));
  if (intro !== as) return armNudge();
  endIntro(); armNudge();
}
async function deal() {
  if (SK === "b") return dealB();
  const cards = $$(".hc"), hd = rect($("#hand"));
  if (calm()) return armNudge();
  cards.forEach(c => c.classList.add("down"));
  const cx = hd.left + hd.width / 2, cy = hd.top + hd.height * .62;
  $(".tag", home).style.opacity = "0"; $(".links", home).style.opacity = "0";
  await Promise.all(cards.map((c, i) => { const r = rect(c), dx = cx - (r.left + r.width / 2), dy = cy - (r.top + r.height / 2) + 40;
    return anim(c, [{ transform: `translate(${dx}px, ${dy}px) rotate(${(i - 1.5) * -3}deg) scale(.86)`, opacity: 0, offset: 0 }, { opacity: 1, offset: .25 }, { transform: "none", opacity: 1 }],
      { duration: 520, delay: 120 + i * 80, easing: "cubic-bezier(.2,.8,.25,1)" }); }));
  cards.forEach(c => c.getAnimations().forEach(a => a.cancel()));
  for (let i = 0; i < cards.length; i++) { cards[i].classList.remove("down"); await wait(90); }
  $(".tag", home).style.opacity = ""; $(".links", home).style.opacity = "";
  armNudge();
}

// ----- 손 위의 빛과 아주 작은 기울기 -----
home.addEventListener("pointermove", e => {
  const c = e.target.closest(".hc"); if (!c) return; touched = true; if (SK !== "b") stopNudge(); else c.classList.remove("peek");
  const r = rect(c), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  c.style.setProperty("--mx", (x * 100).toFixed(1) + "%"); c.style.setProperty("--my", (y * 100).toFixed(1) + "%");
});
home.addEventListener("pointerover", e => { const c = e.target.closest(".hc"); if (c && !cur.id && !busy) document.documentElement.dataset.peek = c.dataset.card; });
home.addEventListener("pointerout", e => { const c0 = e.target.closest(".hc"); if (c0 && !c0.contains(e.relatedTarget)) delete document.documentElement.dataset.peek; });

// ----- 이름표 (마우스를 올리거나 키보드로 고르면) -----
const tip = $("#tip"); let tipT = null;
function showTip(el) { clearTimeout(tipT); tipT = setTimeout(() => { if (!el.isConnected) return; tip.textContent = el.dataset.tip; tip.classList.add("on"); const r = rect(el), w = tip.offsetWidth, th = tip.offsetHeight;
  let x = r.left + r.width / 2 - w / 2, y = r.bottom + 10; if (y + th > innerHeight - 6) y = r.top - th - 10; x = Math.max(8, Math.min(innerWidth - w - 8, x)); tip.style.left = x + "px"; tip.style.top = y + "px"; }, 260); }
function hideTip() { clearTimeout(tipT); tip.classList.remove("on"); }
document.addEventListener("pointerover", e => { const el = e.target.closest("[data-tip]"); if (el) showTip(el); });
document.addEventListener("pointerout", e => { const el = e.target.closest("[data-tip]"); if (el && !el.contains(e.relatedTarget)) hideTip(); });
document.addEventListener("focusin", e => { const el = e.target.closest("[data-tip]"); el && el.matches(":focus-visible") ? showTip(el) : hideTip(); });
document.addEventListener("pointerdown", hideTip);

// ----- 알림 -----
const toast = $("#toast"); let toastT = null;
function say(t) { toast.innerHTML = IC.check + h(t); toast.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove("on"), 1800); }
async function copy(t, btn) { try { await navigator.clipboard.writeText(t); } catch (e) { const a = document.createElement("textarea"); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); } catch (x) {} a.remove(); } say("이메일을 복사했습니다");
  if (btn && !btn.classList.contains("ok")) { const was = btn.innerHTML; btn.classList.add("ok"); btn.innerHTML = IC.check; setTimeout(() => { btn.classList.remove("ok"); btn.innerHTML = was; }, 1600); } }

// ----- 누르기 -----
function pfSolo(p) { return !!(p.solo || (p.vis && p.vis.pages) || p.works); }   // 한 장짜리 프로젝트
const pfIndex = i => 1 + P.slice(0, i).reduce((a, p) => a + (pfSolo(p) ? 1 : 2), 0);   // 프로젝트 i의 첫 장 (프로젝트마다 2장)
document.addEventListener("click", e => {
  // 바깥 링크: 겉 틀(index.html) 안에서 열렸으면 겉 틀 쪽에서 새 탭을 연다 (안쪽 틀에서는 새 탭이 막히는 곳이 있다)
  const xa = e.target.closest && e.target.closest('a[target="_blank"]');
  if (xa && window.parent !== window) { try { const d = window.parent.document, a = d.createElement("a"); a.href = xa.href; a.target = "_blank"; a.rel = "noopener"; a.style.display = "none"; d.body.appendChild(a); a.click(); a.remove(); e.preventDefault(); return; } catch (err) {} }
  const t = e.target; let b;
  if ((b = t.closest('a[href="#"]'))) e.preventDefault();
  endIntro();
  if (busy) return;
  if (document.querySelector(".zv:not(.out)")) { if (t.closest("[data-zclose]") || !t.closest(".zv figure")) zoomClose(); return; }
  if ((b = t.closest("[data-zoom]"))) return zoomOpen(b);
  if ((b = t.closest("figure.wd")) && (b = b.querySelector("[data-zoom]"))) return zoomOpen(b);   // 넓은 칸은 표지 글을 눌러도 크게 보기
  if ((b = t.closest("[data-copy]"))) return copy(b.dataset.copy, b);
  if ((b = t.closest("[data-home]"))) { e.preventDefault(); return go(null); }
  if ((b = t.closest("[data-card]"))) { touched = true; return go(b.dataset.card, 0); }
  if ((b = t.closest("[data-go]"))) return go(b.dataset.go, 0);
  if ((b = t.closest("[data-close]"))) return go(null);
  if ((b = t.closest("[data-hist]"))) { const bk = b.dataset.hist === "back", from = bk ? hist.back : hist.fwd, to = bk ? hist.fwd : hist.back;
    const q = from.pop(); if (!q) return; to.push({ ...cur }); hist.step = true; shot = 0; return go(q.id, q.pg); }
  if ((b = t.closest("[data-flip]"))) { shot = 0; return go(cur.id, cur.pg + +b.dataset.flip); }
  if ((b = t.closest("[data-page]"))) return go(cur.id, +b.dataset.page);
  if ((b = t.closest("[data-open]"))) { shot = 0; return go("portfolio", pfIndex(+b.dataset.open)); }
  if ((b = t.closest("[data-proj]"))) { shot = 0; return go("portfolio", pfIndex(+b.dataset.proj)); }
  if ((b = t.closest("[data-play]"))) { playSel = +b.dataset.play; const d = $("#gd"); d.innerHTML = gdHTML(); $$(".gc").forEach((x, k) => x.setAttribute("aria-pressed", k === playSel)); d.classList.remove("swap"); void d.offsetWidth; d.classList.add("swap"); return; }
  if ((b = t.closest("[data-shot]"))) { shot = +b.dataset.shot; const p = PAGES.portfolio[cur.pg], f = $(".vis .fig", rc); if (!f) return;
    f.outerHTML = figOf(p.i, shot); $$(".th3 button", rc).forEach((x, n) => x.setAttribute("aria-pressed", n === shot)); $(".vis .fig", rc).classList.add("swap"); return; }
});
document.addEventListener("keydown", e => {
  if (!(e.altKey || e.ctrlKey || e.metaKey)) endIntro();
  if (e.altKey || e.ctrlKey || e.metaKey || busy) return;
  const k = e.key;
  if (!cur.id) { const n = "1234".indexOf(k); if (n >= 0) { touched = true; return go(S[n].id, 0); } return; }
  if (k === "Escape" && zoomClose()) { e.preventDefault(); return; }
  if (document.querySelector(".zv:not(.out)")) return;   // 크게 보기 중에는 뒤 장을 넘기지 않는다 (r101)
  if (k === "Escape") { e.preventDefault(); return go(null); }
  if (k === "Backspace" && hist.back.length && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); const q = hist.back.pop(); hist.fwd.push({ ...cur }); hist.step = true; shot = 0; return go(q.id, q.pg); }
  if (k === "ArrowRight" || k === "ArrowLeft") { const d = k === "ArrowRight" ? 1 : -1, n = cur.pg + d; if (n >= 0 && n < PAGES[cur.id].length) { e.preventDefault(); shot = 0; go(cur.id, n); } }
});

// ----- 시작 -----
(function start() {
  const n = parse();
  if (n.id) { cur = n; paint(n.id, n.pg); reader.hidden = false; home.hidden = true; return; }
  requestAnimationFrame(() => deal());
})();

// ----- 방문 기록 (GoatCounter, r85) -----
// 공개 주소(github.io, netlify.app)에서만 센다. 미리보기나 내 컴퓨터에서 연 것은 세지 않는다.
// 주소가 바뀌지 않는 한 장짜리 사이트라, 어느 화면을 열었는지와 얼마나 살펴봤는지를 직접 알려 준다.
//   화면: 첫 화면, 이력, 프로젝트 목록, 프로젝트별, 보유역량, 기획일지  (같은 화면을 연달아 두 번 세지 않는다)
//   행동: 프로젝트 2장까지 봄, 그림 크게 보기, 바깥 링크, 이력서 PDF, 이메일 복사, 프로젝트를 몇 개 봤는지, 머문 시간
(() => {
  if (!/(^|\.)github\.io$|(^|\.)netlify\.app$/.test(location.hostname)) return;
  const q = []; let ready = false;
  const send = o => { try { window.goatcounter.count(o); } catch (e) {} };
  const hit = (path, title, event) => { const o = { path: location.host + "/" + path, title, event: !!event }; ready ? send(o) : q.push(o); };
  window.goatcounter = { no_onload: true, path: p => location.host + p };
  const s = document.createElement("script"); s.async = true; s.src = "https://gc.zgo.at/count.js"; s.dataset.goatcounter = "https://jinyong-portfolio.goatcounter.com/count";
  s.onload = () => { ready = true; q.splice(0).forEach(send); }; document.head.appendChild(s);
  const once = new Set(), ev = (key, title) => { if (once.has(key)) return; once.add(key); hit(key, title, true); };
  const NAME = { resume: "이력", portfolio: "프로젝트", skills: "보유역량", log: "기획일지" }, seen = new Set(); let last = null;
  const view = () => {
    const { id, pg } = parse(); let path = "", title = "첫 화면";
    if (id) { const L = PAGES[id][pg] || {}; path = id; title = NAME[id] || id;
      if (id === "portfolio" && L.i != null) { const p = P[L.i]; path = "portfolio/" + p.id; title = "프로젝트: " + p.title; seen.add(p.id);
        if (L.sub === 1) ev("2장까지 봄/" + p.id, "2장까지 봄: " + p.title);
        if (seen.size >= 3) ev("프로젝트 3개 이상 봄", "프로젝트 3개 이상 봄"); if (seen.size >= P.length) ev("프로젝트 전부 봄", "프로젝트 전부 봄"); } }
    if (path !== last) { last = path; hit(path, title); }
  };
  addEventListener("hashchange", view); view();
  document.addEventListener("click", e => {
    const t = e.target, where = () => { const { id, pg } = parse(), L = id ? PAGES[id][pg] || {} : {}; return id === "portfolio" && L.i != null ? P[L.i].title : NAME[id] || "첫 화면"; };
    let b;
    if ((b = t.closest("[data-zoom]") || (t.closest("figure.wd") && t.closest("figure.wd").querySelector("[data-zoom]")))) return ev("그림 크게 보기/" + where() + "/" + b.dataset.cap, "그림 크게 보기: " + where() + " / " + b.dataset.cap);
    if ((b = t.closest("[data-copy]"))) return ev("이메일 복사", "이메일 복사");
    if ((b = t.closest("a[href]"))) { const h = b.getAttribute("href") || "";
      if (/resume(_b)?\.html/.test(h)) return ev("이력서 PDF 열기", "이력서 PDF 열기");
      if (b.target === "_blank") { const lb = (b.getAttribute("aria-label") || b.textContent || "").trim().replace(/\s+/g, " ").slice(0, 40); ev("링크/" + where() + "/" + lb, "링크: " + where() + " / " + lb); } }
  }, true);
  // 머문 시간: 화면이 보이는 동안만 잰다
  let shown = 0, t0 = document.hidden ? 0 : Date.now(); const MARK = [[30, "30초"], [60, "1분"], [180, "3분"], [300, "5분"], [600, "10분"]];
  const tick = () => { const sec = (shown + (t0 ? Date.now() - t0 : 0)) / 1000; MARK.forEach(([n, lb]) => { if (sec >= n) ev("머문 시간 " + lb + " 이상", "머문 시간 " + lb + " 이상"); }); };
  document.addEventListener("visibilitychange", () => { if (document.hidden) { if (t0) shown += Date.now() - t0; t0 = 0; } else t0 = Date.now(); });
  setInterval(tick, 5000);
})();
