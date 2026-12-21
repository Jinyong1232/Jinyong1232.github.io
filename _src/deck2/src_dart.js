const KIND = { flow: "흐름도", curve: "곡선 그래프", map: "레벨 지도", table: "표", wire: "화면 설계" };
function dart(kind, lab) {
  const T = (x, y, s, a = "middle", c = "") => lab ? `<text x="${x}" y="${y}" dy=".35em" text-anchor="${a}" class="${c}">${s}</text>` : "";
  const AR = { r: "l-5.5-2.8v5.6z", l: "l5.5-2.8v5.6z", d: "l-2.8-5.5h5.6z", u: "l-2.8 5.5h5.6z" }, ar = (x, y, d, c = "f") => `<path class="${c}" d="M${x} ${y}${AR[d]}"/>`;
  const dot = (x, y, c = "f") => `<circle class="${c}" cx="${x}" cy="${y}" r="1.9"/>`;
  let g = "";
  if (kind === "flow") {
    g = `<g transform="translate(0 4)"><rect class="s t d" x="132" y="28" width="130" height="134" rx="6"/>${T(138, 21, "반복 구간", "start", "m")}
      <rect class="s" x="14" y="50" width="40" height="24" rx="12"/>${T(34, 62, "시작")}<path class="s" d="M54 62h17"/>${ar(72, 62, "r")}
      <rect class="s" x="72" y="46" width="48" height="32" rx="3"/>${T(96, 62, "준비")}<path class="s" d="M120 62h21"/>${ar(142, 62, "r")}
      <rect class="s" x="142" y="46" width="52" height="32" rx="3"/>${T(168, 62, "선택")}<path class="s" d="M194 62h13"/>${ar(208, 62, "r")}
      <path class="s" d="M208 62l24-22 24 22-24 22z"/>${T(232, 62, "조건")}<path class="s" d="M256 62h13"/>${ar(270, 62, "r")}${T(263, 52, "예", "middle", "m")}
      <rect class="fa" x="270" y="46" width="38" height="32" rx="3"/>${T(289, 62, "결과", "middle", "on")}
      <path class="s" d="M232 84v39"/>${ar(232, 124, "d")}${T(238, 104, "아니오", "start", "m")}
      <rect class="s" x="206" y="124" width="52" height="28" rx="3"/>${T(232, 138, "다시 시도")}<path class="s" d="M206 138h-27"/>${ar(178, 138, "l")}
      <rect class="s" x="142" y="124" width="36" height="28" rx="3"/>${T(160, 138, "보정")}<path class="s" d="M160 124V79"/>${ar(160, 78, "u")}
      <path class="s" d="M289 78v47"/>${ar(289, 126, "d")}<rect class="s" x="269" y="126" width="40" height="24" rx="12"/>${T(289, 138, "끝")}
      <path class="s t d" d="M96 78v46"/><path class="s" d="M80 124h26l8 8v22H80z"/><path class="s t" d="M106 124v8h8M86 138h20M86 144h20M86 150h12"/>${T(97, 166, "기록", "middle", "m")}
      ${dot(54, 62)}${dot(120, 62)}${dot(194, 62)}${dot(256, 62)}${dot(232, 84)}${dot(289, 78)}${dot(96, 78)}</g>`;
  } else if (kind === "curve") {
    const act = "M40 154C90 150 105 120 130 104S170 70 210 60 270 40 296 36";
    g = `<g class="s t">${[58, 92, 126].map(y => `<path d="M40 ${y}h260"/>`).join("")}${Array.from({ length: 10 }, (_, i) => `<path d="M${65.6 + i * 25.6} 160v4"/>`).join("")}${[24, 58, 92, 126].map(y => `<path d="M36 ${y}h4"/>`).join("")}</g>
      <path class="s t d" d="M120 24v136M210 24v136"/>${T(80, 30, "초반", "middle", "m")}${T(165, 30, "중반", "middle", "m")}${T(255, 30, "후반", "middle", "m")}
      <path class="fa o2" d="${act}V160H40z"/><path class="s" d="M40 18v142h264"/>${ar(40, 16, "u")}${ar(306, 160, "r")}
      <path class="s d" d="M40 152C110 146 180 120 296 60"/><path class="s k a" d="${act}"/>
      <path class="s t a d" d="M130 104v56M210 60v100M296 36v124"/>
      ${[[130, 104], [210, 60], [296, 36]].map(([x, y]) => `<circle class="fa" cx="${x}" cy="${y}" r="4"/><circle class="f0" cx="${x}" cy="${y}" r="1.5"/>`).join("")}
      ${T(304, 172, "시간", "end", "m")}${T(34, 12, "값", "end", "m")}
      ${lab ? `<path class="s k a" d="M40 184h16"/>${T(61, 184, "실제", "start")}<path class="s d" d="M92 184h16"/>${T(113, 184, "목표", "start")}` : ""}`;
  } else if (kind === "map") {
    const pf = [[20, 80, 140], [100, 150, 118], [176, 214, 140], [236, 300, 104], [150, 214, 76], [60, 120, 56], [20, 46, 88], [250, 300, 44]];
    const lad = (x, y1, y2) => `<path class="s" d="M${x} ${y1}V${y2}M${x + 8} ${y1}V${y2}"/><path class="s t" d="${Array.from({ length: Math.floor((y2 - y1) / 7) }, (_, i) => `M${x} ${y1 + 5 + i * 7}h8`).join("")}"/>`;
    g = `<path class="s t" d="${Array.from({ length: 29 }, (_, i) => `M${20 + i * 10} 168l-6 8`).join("")}"/><path class="s k" d="M14 168h292"/>
      ${pf.map(([a, b, y]) => `<path class="s k" d="M${a} ${y}H${b}"/><path class="s t" d="M${a + 3} ${y + 4}H${b - 3}"/>`).join("")}
      ${lad(192, 140, 168)}${lad(254, 44, 104)}
      <path class="s" d="M94 168l4-7 4 7 4-7 4 7 4-7 4 7 4-7 4 7 4-7 4 7"/>
      <path class="s dd" d="M150 70Q134 38 116 50H66Q50 58 42 84"/>${T(96, 40, "비밀 길", "middle", "m")}
      <path class="s a d" d="M34 134H74Q90 96 106 112H144Q146 72 158 70H208Q228 58 242 98H250M258 100V38H280"/>
      ${[[122, 108], [198, 130], [276, 94], [184, 66], [90, 46], [32, 78]].map(([x, y]) => `<path class="f" d="M${x} ${y}l3.4 3.4-3.4 3.4-3.4-3.4z"/>`).join("")}
      <circle class="s a k" cx="34" cy="130" r="5"/>${T(34, 151, "시작", "middle")}
      <path class="s" d="M290 44V22"/><path class="fa" d="M290 22l13 5-13 5z"/>${T(275, 26, "도착", "middle")}
      <path class="s t" d="M178 148h34"/>${ar(176, 148, "l", "f o5")}${ar(214, 148, "r", "f o5")}
      ${lab ? `<path class="f" d="M24 186l3.4 3.4-3.4 3.4-3.4-3.4z"/>${T(32, 189.4, "아이템", "start", "m")}<path class="s a d" d="M70 189.4h16"/>${T(91, 189.4, "기본 경로", "start", "m")}<path class="s dd" d="M140 189.4h16"/>${T(161, 189.4, "비밀 길", "start", "m")}` : ""}`;
  } else if (kind === "table") {
    const X = [20, 44, 124, 172, 220, 260, 300], Y = [22, 40, 63, 86, 109, 132, 155, 178], mid = i => (X[i] + X[i + 1]) / 2;
    const nameW = [52, 40, 60, 46, 56, 34], cost = [18, 30, 12, 36, 24, 0], eff = [22, 14, 34, 26, 10, 0], grade = [2, 1, 3, 2, 1, 0];
    g = `<rect class="f" x="20" y="22" width="280" height="18"/>
      ${lab ? ["", "항목", "비용", "효과", "등급", "비고"].map((s, i) => T(mid(i), 31, s, "middle", "on")).join("") : [1, 2, 3, 4, 5].map(i => `<rect class="f0" x="${mid(i) - 8}" y="29.5" width="16" height="3" rx="1.5"/>`).join("")}
      <rect class="fa o2" x="172" y="86" width="48" height="23"/><rect class="s a k" x="172" y="86" width="48" height="23"/><path class="fa" d="M260 40h-9l9 9z"/>
      <g class="s t">${Y.slice(2, 7).map(y => `<path d="M20 ${y}h280"/>`).join("")}${X.slice(1, 6).map(x => `<path d="M${x} 40v138"/>`).join("")}</g><path class="s" d="M20 155h280"/>
      ${Y.slice(1, 7).map((y, r) => { const c = y + 11.5, last = r === 5;
        return (lab ? T(32, c, last ? "" : r + 1, "middle", "m") : "") + (last ? T(52, c, "합계", "start") + `<rect class="f" x="128" y="${c - 4.5}" width="38" height="9" rx="1"/><rect class="fa" x="176" y="${c - 4.5}" width="38" height="9" rx="1"/>`
          : `<rect class="f o5" x="52" y="${c - 1.5}" width="${nameW[r]}" height="3" rx="1.5"/><rect class="f o2" x="128" y="${c - 4.5}" width="${cost[r]}" height="9" rx="1"/><path class="s" d="M${128 + cost[r]} ${c - 4.5}v9"/><rect class="fa" opacity=".42" x="176" y="${c - 4.5}" width="${eff[r]}" height="9" rx="1"/><path class="s a" d="M${176 + eff[r]} ${c - 4.5}v9"/>${Array.from({ length: 3 }, (_, k) => `<circle class="${k < grade[r] ? "f" : "s t"}" cx="${231 + k * 9}" cy="${c}" r="2.6"/>`).join("")}${r % 2 ? "" : `<rect class="f o2" x="266" y="${c - 1.5}" width="${r === 2 ? 26 : 18}" height="3" rx="1.5"/>`}`); }).join("")}
      <rect class="s" x="20" y="22" width="280" height="156"/>`;
  } else if (kind === "wire") {
    g = `<rect class="s" x="24" y="18" width="228" height="164" rx="6"/><path class="s" d="M24 36h228"/>${[34, 41, 48].map(x => `<circle class="f" cx="${x}" cy="27" r="1.8"/>`).join("")}<rect class="s t" x="108" y="22.5" width="60" height="9" rx="4.5"/>
      <rect class="s" x="34" y="46" width="124" height="80" rx="3"/><path class="s t" d="M34 46l124 80M158 46L34 126"/>
      <rect class="f" x="40" y="52" width="44" height="4.5" rx="1"/><rect class="fa" x="40" y="60" width="28" height="4.5" rx="1"/><rect class="s t" x="40" y="60" width="44" height="4.5" rx="1"/>
      <rect class="s" x="168" y="46" width="74" height="11" rx="2"/>
      ${[65, 84, 103].map(y => `<rect class="s" x="168" y="${y}" width="13" height="13" rx="2"/><path class="s" d="M187 ${y + 3.5}h54"/><path class="s t" d="M187 ${y + 9.5}h36"/>`).join("")}
      <rect class="fa" x="168" y="122" width="74" height="13" rx="6.5"/>
      ${[0, 1, 2, 3, 4].map(i => i === 2 ? `<rect class="fa o2" x="${34 + i * 26}" y="136" width="21" height="32" rx="2.5"/><rect class="s a k" x="${34 + i * 26}" y="136" width="21" height="32" rx="2.5"/>` : `<rect class="s" x="${34 + i * 26}" y="142" width="21" height="32" rx="2.5"/><path class="s t" d="M${38 + i * 26} 150h13M${38 + i * 26} 155h9"/>`).join("")}
      <path class="s" d="M168 152h74M168 160h74"/><path class="s t" d="M168 168h46"/>
      ${[[51, 1], [128, 2], [152, 3]].map(([y, n]) => `<path class="s t a" d="M${n === 3 ? 97 : 242} ${y}H276"/><circle class="f0" cx="284" cy="${y}" r="7.5"/><circle class="s a" cx="284" cy="${y}" r="7.5"/><text x="284" y="${y}" dy=".35em" text-anchor="middle" style="font-size:8px">${n}</text><path class="s t" d="M296 ${y - 3}h14M296 ${y + 3}h9"/>`).join("")}`;
  }
  return `<svg class="dart" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${g}</svg>`;
}
// 그림 판(위: 종류와 번호, 가운데: 그림, 아래: 캡션)
