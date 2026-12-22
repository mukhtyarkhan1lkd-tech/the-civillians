{
const $ = s => document.getElementById(s);
const wa = t => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`;
const rs = n => "₹" + n.toLocaleString("en-IN");
const LINKS = { app: SITE.app, youtube: SITE.youtube, web: SITE.web, sub: SITE.youtube + "?sub_confirmation=1", wa: wa("नमस्ते सर, मुझे बैच की जानकारी चाहिए।") };
document.querySelectorAll("[data-link]").forEach(a => { a.href = LINKS[a.dataset.link]; a.target = "_blank"; a.rel = "noopener"; });

/* ---------- चित्र: पाषाण काल से इंडिया गेट तक ---------- */
const [A, B, C] = ["#4a0606", "#340303", "#7a1408"];           // मुख्य, छाया, रोशनी
const r = (x, y, w, h, f = A) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const p = (d, f = A) => `<path d="${d}" fill="${f}"/>`;
const range = n => [...Array(n).keys()];
const hole = (x, y, w, h) => p(`M${x} ${y}v${-h * .55}q${w / 2} ${-h * .7} ${w} 0v${h * .55}z`, "#e2571a");
const dome = (x, y, w, h, f = A) => p(`M${x} ${y}c${-w * .12} ${-h * .55} ${w * .3} ${-h * .72} ${w / 2} ${-h}c${w * .2} ${h * .28} ${w * .62} ${h * .45} ${w / 2} ${h}z`, f);
const tower = (x, top, w, y = 300) => p(`M${x} ${y}L${x + w * .18} ${top}h${w * .64}L${x + w} ${y}z`) + p(`M${x + w * .6} ${y}L${x + w * .56} ${top}h${w * .26}L${x + w} ${y}z`, B);
const ART = [
  // गुफा और महापाषाण
  () => p("M0 300q10-120 90-150q90-20 130 60q30 40 40 90z") + p("M130 152q80 0 100 70l30 78h-70q-10-90-60-148z", B) + p("M60 300q0-80 50-84q48 6 46 84z", "#e2571a") + r(262, 210, 20, 90) + r(318, 210, 20, 90, B) + p("M246 212l10-24 92 4 6 20z", C),
  // हड़प्पा का दुर्ग और अन्नागार
  () => p("M10 300l16-70h270l16 70z") + p("M210 230h86l16 70h-90z", B) + range(5).map(i => r(40 + i * 36, 244, 14, 34, C)).join("") + r(60, 170, 96, 60) + r(126, 170, 30, 60, B) + r(180, 190, 80, 40, C) + r(74, 188, 16, 26, "#e2571a") + r(100, 188, 16, 26, "#e2571a"),
  // साँची स्तूप
  () => p("M50 270a110 112 0 0 1 220 0z") + p("M180 160a112 112 0 0 1 90 110h-70q10-60-20-110z", B) + r(24, 268, 272, 32) + r(136, 138, 48, 24, C) + r(157, 96, 6, 44) + p("M138 118h44l-6-8h-32zM144 104h32l-5-7h-22z", C) + r(126, 196, 9, 104, C) + r(186, 196, 9, 104, C) + r(112, 204, 98, 8, C) + r(112, 222, 98, 8, C),
  // अशोक स्तंभ
  () => r(90, 284, 140, 16) + r(112, 268, 96, 16, C) + p("M146 268l5-168h18l5 168z") + p("M162 100h7l5 168h-10z", B) + p("M140 100q20-26 40 0z", C) + r(136, 78, 48, 10) + p("M138 78q-6-34 14-40q8-12 16 0q20 6 14 40z") + p("M160 34q26 0 22 44h-20z", B),
  // द्रविड़ मंदिर
  () => range(6).map(i => { const w = 170 - i * 25, y = 250 - i * 32; return r(160 - w / 2, y, w, 26, i % 2 ? C : A) + r(160 + w / 5, y, w * .3, 26, B) + r(154 - w / 2, y + 26, w + 12, 6, B); }).join("") + p("M136 90q24-46 48 0z", C) + r(157, 44, 6, 24) + r(20, 240, 60, 60) + r(240, 240, 60, 60, B) + hole(143, 300, 34, 40) + range(3).map(i => r(28 + i * 16, 254, 7, 46, C)).join(""),
  // कुतुब मीनार
  () => tower(122, 176, 76) + tower(134, 112, 52, 180) + tower(142, 62, 36, 116) + tower(148, 24, 24, 66) + r(126, 170, 68, 9, C) + r(136, 108, 48, 8, C) + r(143, 60, 34, 7, C) + dome(150, 25, 20, 16, C) + r(10, 220, 96, 80) + hole(30, 300, 50, 70) + r(214, 240, 90, 60, B) + hole(236, 300, 40, 44),
  // गोल गुम्बज
  () => r(60, 178, 200, 122) + r(190, 178, 70, 122, B) + p("M74 178q-14-112 86-122q100 10 86 122z") + p("M168 56q92 14 78 122h-52q12-80-26-122z", B) + [36, 252].map(x => r(x, 130, 32, 170, C) + dome(x, 130, 32, 30, C) + range(5).map(i => r(x + 10, 146 + i * 30, 12, 16, "#b8380f")).join("")).join("") + hole(130, 300, 60, 84) + r(158, 36, 4, 22),
  // मुगल मकबरा
  () => r(10, 280, 300, 20, B) + r(82, 186, 156, 94) + r(190, 186, 48, 94, B) + dome(118, 186, 84, 112) + p("M160 74c18 32 58 50 42 112h-28c12-60-2-84-14-112z", B) + dome(88, 186, 28, 36, C) + dome(204, 186, 28, 36, C) + hole(134, 280, 52, 76) + [96, 200].map(x => hole(x, 280, 24, 36)).join("") + [24, 282].map(x => tower(x, 116, 16, 280) + dome(x + 2, 116, 12, 18, C)).join(""),
  // जहाज
  () => p("M40 240h240l-34 48h-172z") + p("M190 240h90l-34 48h-70z", B) + r(108, 70, 6, 170) + r(190, 50, 6, 190) + p("M114 84q52 24 0 66zM114 158q62 26 0 70zM196 64q62 28 0 76zM196 148q70 26 0 80z", C) + p("M106 96q-42 30 0 60zM188 80q-46 36 0 66z") + p("M0 288q20-12 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0v12h-320z", "#240202") + p("M196 50h30l-8 8 8 8h-30z", "#ffc22e"),
  // इंडिया गेट और तिरंगा
  () => p("M80 300v-196h140v196h-34v-96q-36-54-72 0v96z") + p("M190 104h30v196h-34v-96z", B) + r(70, 94, 160, 12, C) + r(88, 76, 124, 18) + r(108, 62, 84, 14, C) + r(270, 40, 5, 260) + r(275, 44, 60, 13, "#ff9a2e") + r(275, 57, 60, 13, "#fff") + r(275, 70, 60, 13, "#16834a") + `<circle cx="305" cy="63.500" r="5" fill="none" stroke="#17308a" stroke-width="1.500"/>`
];
const STEP = 400, W = STEP * ART.length + 400;
const strip = `<svg viewBox="0 0 ${W} 330" preserveAspectRatio="xMinYMax meet">` +
  p(`M0 270${range(W / 200).map(() => "q50-60 100-20t100 20").join("")}V330H0z`, "#8f1c0a") +
  ART.map((f, i) => `<g transform="translate(${i * STEP + 240} 0)">${f()}</g>`).join("") + r(0, 299, W, 31, "#240202") + "</svg>";
document.querySelector(".skyline").innerHTML = strip;
$("pano").innerHTML = strip;
$("rays").innerHTML = range(18).map(i => `<path d="M300 300L282 30h36z" fill="#ffd566" transform="rotate(${i * 20} 300 300)"/>`).join("");

/* ---------- समय का सफ़र ---------- */
const era = $("era"), dlg = $("dlg"), inner = $("dlg-in"), svg = $("pano").firstChild;
era.max = ERAS.length - 1;
const showEra = () => {
  const e = ERAS[era.value];
  $("e-when").textContent = e.when; $("e-name").textContent = e.name; $("e-len").textContent = e.len + ", फ्री";
  $("e-img").src = `https://i.ytimg.com/vi/${e.vid}/mqdefault.jpg`;
  $("e-play").setAttribute("aria-label", e.name + " की क्लास चलाएँ");
  era.setAttribute("aria-valuetext", e.when + ", " + e.name);
  svg.style.transform = `translateX(${-(e.art * STEP + 400) / W * 100}%)`;
  $("prev").disabled = +era.value === 0; $("next").disabled = +era.value === ERAS.length - 1;
};
era.oninput = showEra;
$("prev").onclick = () => { era.value--; showEra(); };
$("next").onclick = () => { era.value++; showEra(); };
const open = node => { inner.replaceChildren(node); if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; };
$("e-play").onclick = () => { const e = ERAS[era.value], u = "https://www.youtube.com/watch?v=" + e.vid; open(postFull({ type: e.when, title: e.name, video: u }, u)); };
showEra();

/* ---------- तैयारी कार्ड ---------- */
let exam = EXAMS[0];
const chipRow = (box, names, on, pick) => box.replaceChildren(...names.map(n => { const b = el("button", "", n); b.type = "button"; b.setAttribute("aria-pressed", n === on); b.onclick = () => pick(n); return b; }));
const step = (label, items) => { const li = el("li"); li.append(el("b", "", label), ...items.map(([t, h, x]) => { const a = link("", t, h); if (x) a.append(el("span", "", x)); return a; })); return li; };
const slip = () => {
  const nm = $("nm").value.trim(), cs = COURSES.filter(c => c.exam === exam.name);
  chipRow($("chips"), EXAMS.map(e => e.name), exam.name, n => { exam = EXAMS.find(e => e.name === n); slip(); $("chips").querySelector("[aria-pressed=true]").focus({ preventScroll: true }); });
  $("s-name").textContent = nm || "भावी गुरुजी"; $("s-exam").textContent = exam.name;
  $("s-steps").replaceChildren(
    step("पहले YouTube पर फ्री क्लास देखें", [[exam.free, "https://www.youtube.com/playlist?list=" + exam.list]]),
    step("फिर ऐप में बैच लें", cs.length ? cs.map(c => [c.name, `${SITE.web}/${c.id}`, rs(c.price)]) : [["ऐप में मौजूद बैच देखें", SITE.app]]));
  $("s-wa").href = wa(`नमस्ते सर,${nm ? ` मेरा नाम ${nm} है।` : ""} मुझे ${exam.name} की तैयारी करनी है। बैच की जानकारी दीजिए।`);
};
$("nm").oninput = slip; slip();

/* ---------- बैच ---------- */
$("courses").replaceChildren(...COURSES.map(c => { const a = link("course", "", `${SITE.web}/${c.id}`), e = el("em", "", rs(c.price)); e.append(el("s", "", rs(c.mrp))); a.append(el("b", "", c.name), el("span", "", c.exam), e); return a; }));
$("up").src = "https://www.youtube-nocookie.com/embed/videoseries?list=" + SITE.uploads;

/* ---------- पोस्ट ---------- */
let posts = [], type = "सभी";
const home = location.href.split("#")[0];
const draw = () => {
  chipRow($("filters"), ["सभी", ...new Set(posts.map(x => x.type))], type, n => { type = n; draw(); });
  const q = $("q").value.trim().toLowerCase();
  const hit = posts.filter(x => (type === "सभी" || x.type === type) && (x.title + " " + x.body).toLowerCase().includes(q));
  $("list").replaceChildren(...(hit.length ? hit.map(x => { const c = postCard(x); c.onclick = () => { location.hash = "post=" + x.id; }; return c; }) : [el("p", "", posts.length ? "इस खोज से कोई पोस्ट नहीं मिली।" : "अभी कोई पोस्ट नहीं है।")]));
};
const route = () => {
  const m = location.hash.match(/^#post=(.+)$/), x = m && posts.find(y => y.id === decodeURIComponent(m[1]));
  if (x) open(postFull(x, home + "#post=" + x.id));
};
$("q").oninput = draw;
addEventListener("hashchange", route);
dlg.querySelector(".x").onclick = () => dlg.close();
dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
dlg.onclose = () => { inner.replaceChildren(); if (location.hash.startsWith("#post=")) history.replaceState(null, "", home); };
fetch("data/posts.json?t=" + Date.now()).then(x => { if (!x.ok) throw 0; return x.json(); }).then(d => { posts = d; draw(); route(); })
  .catch(() => $("list").replaceChildren(el("p", "", "पोस्ट लोड नहीं हुईं। पेज दोबारा खोलें।")));
}
