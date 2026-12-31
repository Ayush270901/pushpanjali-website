// Draws the demo illustrations. Replace public/images/* with real shop photos later.
import { writeFileSync } from "node:fs";
const W = 600, H = 750;
const out = (name, body, bg, w = W, h = H) =>
  writeFileSync(`public/images/${name}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : ""}${body}</svg>`);

const motifs = {
  butta: (c) => `<g fill="${c}"><circle cx="30" cy="30" r="5"/><ellipse cx="30" cy="18" rx="4" ry="7"/><ellipse cx="30" cy="42" rx="4" ry="7"/><ellipse cx="18" cy="30" rx="7" ry="4"/><ellipse cx="42" cy="30" rx="7" ry="4"/></g>`,
  dot: (c) => `<g fill="${c}"><circle cx="15" cy="15" r="3.5"/><circle cx="45" cy="45" r="3.5"/></g>`,
  paisley: (c) => `<path fill="${c}" d="M34 12c14 8 14 30-2 34-12 3-20-10-12-18 6-6 14-1 11 5 8-4 9-14 3-21z"/>`,
  check: (c) => `<g fill="${c}" opacity=".35"><rect width="18" height="60"/><rect width="60" height="18"/><rect x="32" width="4" height="60"/><rect y="32" width="60" height="4"/></g>`,
  stripe: (c) => `<g fill="${c}" opacity=".6"><rect x="8" width="4" height="60"/><rect x="18" width="1.5" height="60"/><rect x="38" width="10" height="60" opacity=".35"/></g>`,
  plain: () => "",
};
const defs = (id, base, motif, accent, size = 60) =>
  `<defs><pattern id="${id}" width="${size}" height="${size}" patternUnits="userSpaceOnUse" viewBox="0 0 60 60"><rect width="60" height="60" fill="${base}"/>${motifs[motif](accent)}</pattern>
  <linearGradient id="${id}f" x1="0" x2="1" spreadMethod="repeat" gradientUnits="objectBoundingBox">
  <stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".07" stop-color="#000" stop-opacity="0"/><stop offset=".12" stop-color="#fff" stop-opacity=".16"/><stop offset=".19" stop-color="#000" stop-opacity=".06"/><stop offset=".22" stop-color="#000" stop-opacity=".28"/></linearGradient>
  <linearGradient id="${id}g" x1="0" x2=".22" spreadMethod="repeat"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".35" stop-color="#fff" stop-opacity=".12"/><stop offset=".65" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs>`;
// woven zari border: gold band with temple points
const zari = (x, y, w, h, gold, line) => {
  let t = "";
  const n = Math.round(w / 22), s = w / n;
  for (let i = 0; i < n; i++) t += `<path d="M${x + i * s} ${y}l${s / 2} -16 ${s / 2} 16z" fill="${gold}"/><rect x="${x + i * s + s / 2 - 4}" y="${y + h / 2 - 4}" width="8" height="8" transform="rotate(45 ${x + i * s + s / 2} ${y + h / 2})" fill="${line}"/>`;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${gold}"/>${t}<rect x="${x}" y="${y + 7}" width="${w}" height="3" fill="${line}"/><rect x="${x}" y="${y + h - 10}" width="${w}" height="3" fill="${line}"/>`;
};
const rail = (y, x1, x2) => `<rect x="${x1}" y="${y}" width="${x2 - x1}" height="14" rx="7" fill="#7a5a2a"/><circle cx="${x1}" cy="${y + 7}" r="13" fill="#C99A2E"/><circle cx="${x2}" cy="${y + 7}" r="13" fill="#C99A2E"/>`;

function saree(name, base, accent, gold, bg, motif) {
  const body = `M150 92H450C462 250 488 470 500 680Q420 706 350 684T220 690Q150 704 100 678C116 470 138 250 150 92Z`;
  out(name, `${defs("p", base, motif, accent, 56)}<clipPath id="c"><path d="${body}"/></clipPath>
  <ellipse cx="300" cy="708" rx="220" ry="14" fill="#000" opacity=".12"/>
  <path d="${body}" fill="url(#p)"/><g clip-path="url(#c)">${zari(80, 560, 440, 78, gold, base)}<rect width="600" height="750" fill="url(#pg)"/></g>
  <path d="M322 86h122c8 150 26 300 40 430l-44 14-42-18-44 16c-12-150-24-300-32-442z" fill="${accent}"/>
  <path d="M322 86h26c6 150 18 300 34 432l-28 10c-12-150-24-300-32-442zM420 86h24c8 150 26 300 40 430l-27 9c-14-140-28-290-37-439z" fill="${gold}"/>
  ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M${362 + i * 13} ${524 + (i % 2) * 6}l-2 34" stroke="${gold}" stroke-width="4" stroke-linecap="round"/>`).join("")}
  ${rail(74, 90, 510)}`, bg);
}

function folded(name, layers, bg, motif) {
  let s = `<ellipse cx="300" cy="640" rx="240" ry="20" fill="#000" opacity=".14"/>`;
  layers.forEach(([base, accent], i) => {
    const y = 500 - i * 118, x = 84 + (i % 2) * 22;
    s += defs("p" + i, base, motif, accent, 48) + `<g><rect x="${x}" y="${y}" width="420" height="126" rx="22" fill="url(#p${i})"/>
    <rect x="${x + 70}" y="${y}" width="36" height="126" fill="#C99A2E"/><rect x="${x + 78}" y="${y}" width="3" height="126" fill="${base}"/><rect x="${x + 95}" y="${y}" width="3" height="126" fill="${base}"/>
    <rect x="${x}" y="${y + 88}" width="420" height="38" rx="19" fill="#000" opacity=".16"/><rect x="${x}" y="${y}" width="420" height="14" rx="7" fill="#fff" opacity=".2"/></g>`;
  });
  out(name, s, bg);
}

function bolts(name, list, bg, motif) {
  let s = `<ellipse cx="300" cy="668" rx="250" ry="18" fill="#000" opacity=".14"/>`;
  list.forEach(([base, accent], i) => {
    const x = 96 + i * 140, top = 130 + (i % 2) * 70;
    s += defs("p" + i, base, motif, accent, 46) + `<rect x="${x}" y="${top}" width="126" height="${660 - top}" rx="10" fill="url(#p${i})"/>
    <rect x="${x}" y="${top}" width="30" height="${660 - top}" fill="#000" opacity=".14"/><ellipse cx="${x + 63}" cy="${top}" rx="63" ry="17" fill="${base}"/><ellipse cx="${x + 63}" cy="${top}" rx="20" ry="6" fill="#e9dcc3"/>
    <rect x="${x + 28}" y="${top + 200}" width="70" height="44" rx="4" fill="#fff"/><rect x="${x + 38}" y="${top + 213}" width="50" height="5" fill="#4A1238"/><rect x="${x + 38}" y="${top + 226}" width="34" height="5" fill="#C99A2E"/>`;
  });
  out(name, s, bg);
}

function lehenga(name, base, accent, gold, bg) {
  const skirt = `M232 340H368C420 450 500 560 536 660Q420 704 300 696T64 660C100 560 180 450 232 340Z`;
  out(name, `${defs("p", base, "butta", accent, 52)}<clipPath id="c"><path d="${skirt}"/></clipPath>
  <ellipse cx="300" cy="698" rx="250" ry="18" fill="#000" opacity=".14"/>
  <path d="${skirt}" fill="url(#p)"/><g clip-path="url(#c)">${[-150, -90, -30, 30, 90, 150].map((d) => `<path d="M300 320L${300 + d * 1.7 - 26} 720h52z" fill="#000" opacity=".13"/>`).join("")}${zari(40, 614, 520, 58, gold, base)}</g>
  <path d="M236 176q64 44 128 0l48 26-14 70-34-10-2 60H238l-2-60-34 10-14-70z" fill="${accent}"/><path d="M236 176q64 44 128 0" fill="none" stroke="${gold}" stroke-width="10"/><rect x="230" y="322" width="140" height="24" rx="6" fill="${gold}"/>
  <path d="M372 186C470 260 452 470 500 596l-48 10C420 470 396 330 332 250z" fill="${gold}" opacity=".62"/>
  <path d="M300 92v36m0 0c0 18-70 30-72 54m72-54c0 18 70 30 72 54" fill="none" stroke="#7a5a2a" stroke-width="7" stroke-linecap="round"/><path d="M300 94c0-30 40-22 22-2" fill="none" stroke="#7a5a2a" stroke-width="7" stroke-linecap="round"/>`, bg);
}

saree("saree-paithani", "#6B1F5C", "#0F5C5C", "#D4A437", "#F3E3EC", "butta");
saree("saree-silk", "#A8123E", "#4A1238", "#D4A437", "#F9E4E2", "paisley");
saree("saree-cotton", "#0F6B66", "#B4165A", "#E0B84C", "#E2F0EC", "dot");
saree("saree-daily", "#D9731A", "#8A1748", "#F0CB62", "#FBEBD8", "paisley");
folded("dress-cotton", [["#1D4E89", "#9CC3EC"], ["#E4A11B", "#fff1c4"], ["#B4165A", "#ffd1e3"]], "#E8EEF7", "butta");
folded("dress-printed", [["#2F6B3A", "#cfe8b8"], ["#C2452D", "#ffd9c2"], ["#4A1238", "#e7b9d6"]], "#F1ECE4", "paisley");
bolts("men-shirting", [["#DCE8F5", "#1D4E89"], ["#F4EFE2", "#8a6a3a"], ["#E6F1EA", "#2F6B3A"]], "#E4E9F0", "stripe");
bolts("men-check", [["#A23B3B", "#f6d9b0"], ["#1F4F6B", "#bfe0ef"], ["#4E5B31", "#e5ecc0"]], "#EFEADF", "check");
bolts("men-suiting", [["#2D3142", "#6b7089"], ["#6B6257", "#a99e90"], ["#1E3A34", "#4f7a6f"]], "#E7E5E2", "stripe");
lehenga("festive-lehenga", "#9E0F45", "#4A1238", "#D4A437", "#F8E1EA");
lehenga("festive-teal", "#0F5C5C", "#8A1748", "#E0B84C", "#DFEEEC");

// Hero: three drapes under a marigold toran
let hero = "";
[["#B4165A", "#ffd1e3", "butta", 60, 620], ["#0F5C5C", "#8fd1c4", "paisley", 250, 660], ["#D9731A", "#ffe0a8", "dot", 440, 590]].forEach(([b, a, m, x, h], i) => {
  const d = `M${x + 14} 96h142c4 180 20 350 34 ${h - 96}q-52 26-104 2t-106 0c16-180 30-350 34-${h - 98}z`;
  hero += defs("h" + i, b, m, a, 44) + `<clipPath id="k${i}"><path d="${d}"/></clipPath><path d="${d}" fill="url(#h${i})"/><g clip-path="url(#k${i})">${zari(x - 40, h - 82, 260, 56, "#D4A437", b)}<rect x="${x - 40}" y="90" width="270" height="${h}" fill="url(#h${i}g)"/></g>`;
});
hero += rail(82, 36, 664);
for (let i = 0; i <= 24; i++) {
  const x = 30 + i * 26.6, y = 36 + Math.abs(Math.sin((i / 24) * Math.PI * 3)) * 34;
  hero += `<circle cx="${x}" cy="${y}" r="15" fill="${i % 2 ? "#F2A01F" : "#E8741A"}"/><circle cx="${x}" cy="${y}" r="7" fill="#FFC84A"/>${i % 4 === 0 ? `<path d="M${x} ${y + 14}q14 22 0 40q-14-18 0-40z" fill="#3f8f4a"/>` : ""}`;
}
out("hero", hero, "", 700, 690);

// App icon: five-petal flower (pushpa)
const flower = (s) => `<rect width="512" height="512" fill="#4A1238"/><g transform="translate(256 256) scale(${s})">${[0, 72, 144, 216, 288].map((r) => `<path transform="rotate(${r})" d="M0 -18C-92 -70 -70 -184 0 -200C70 -184 92 -70 0 -18Z" fill="#E03A7F" stroke="#D4A437" stroke-width="12"/>`).join("")}<circle r="46" fill="#D4A437"/><circle r="18" fill="#4A1238"/></g>`;
writeFileSync("public/icons/icon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${flower(1)}</svg>`);
writeFileSync("public/icons/maskable.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${flower(0.78)}</svg>`);
