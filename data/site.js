/* वेबसाइट की सारी जानकारी इसी फ़ाइल में है।
   स्रोत: यूट्यूब चैनल, प्ले स्टोर और thecivillianswithshekher.akamai.net.in (22 दिसंबर 2026) */
const SITE = {
  repo: "mukhtyarkhan1lkd-tech/the-civillians",   // एडमिन पेज इसी में पोस्ट डालता है
  branch: "main",
  call: "9140819077",
  whatsapp: "918960952951",
  app: "https://play.google.com/store/apps/details?id=com.kgxxqk.wxgvnu",
  web: "https://thecivillianswithshekher.akamai.net.in/new-courses",
  youtube: "https://www.youtube.com/@TheCivillianswithShekherPandey",
  uploads: "UUtvYT6S-sxP6K2oDPTKGfPQ"
};
const COURSES = [
  { id: "9-tgt-2025", name: "TGT इतिहास 2025", exam: "TGT", price: 1499, mrp: 3000 },
  { id: "64-tgt-civics-2025", name: "TGT नागरिक शास्त्र 2025", exam: "TGT", price: 1499, mrp: 3000 },
  { id: "13-pgt-2025", name: "PGT इतिहास 2025", exam: "PGT", price: 1500, mrp: 3000 },
  { id: "104-pgt-indianworld-history", name: "PGT भारत और विश्व इतिहास", exam: "PGT", price: 4000, mrp: 5000 },
  { id: "55-pgt-political-science-2025", name: "PGT राजनीति विज्ञान 2025", exam: "PGT", price: 1500, mrp: 3000 },
  { id: "111-lt-pre", name: "LT Pre (इतिहास)", exam: "LT Grade / GIC", price: 2000, mrp: 3000 },
  { id: "107-pc4-107", name: "DEC Exam History 2026", exam: "UGC NET", price: 4500, mrp: 5000 },
  { id: "66-net-exam-history-2025", name: "NET Exam History 2025", exam: "UGC NET", price: 3499, mrp: 5000 },
  { id: "81-history-assit-prof-2025-26", name: "Assistant Professor इतिहास 2025-26", exam: "Assistant Professor", price: 4500, mrp: 5500 },
  { id: "168-history-2025-26", name: "इतिहास टेस्ट सीरीज 2025-26", exam: "टेस्ट सीरीज", price: 399, mrp: 500 },
  { id: "167-political-science-2025-26", name: "राजनीति विज्ञान टेस्ट सीरीज 2025-26", exam: "टेस्ट सीरीज", price: 399, mrp: 500 },
  { id: "6-political-science-crash-course-test-series-2025", name: "राजनीति विज्ञान क्रैश कोर्स + टेस्ट 2025", exam: "टेस्ट सीरीज", price: 999, mrp: 1500 }
];
const EXAMS = [
  { name: "TGT", list: "PLF6_Ql32ygGI78ECVMoR6o-iKUbwcp53k", free: "TGT PGT 2026 सामान्य अध्ययन" },
  { name: "PGT", list: "PLF6_Ql32ygGI5xO4ZHJEC48vS8aDeZLoX", free: "इतिहास चैप्टर वाइज़ महामैराथन" },
  { name: "प्रधानाचार्य", list: "PLNcFLFJJzfoI", free: "UPESSC प्रधानाचार्य मैराथन सीरीज" },
  { name: "LT Grade / GIC", list: "PLF6_Ql32ygGLXvTLMqL1n6RX16E8GJgE9", free: "LT Grade इतिहास मुख्य परीक्षा" },
  { name: "UGC NET", list: "PLa7Kt5VoQjL0", free: "NET JRF पेपर 1 प्रैक्टिस सेट" },
  { name: "Assistant Professor", list: "PLXLodwhjT6Jg", free: "Assistant Professor इतिहास 2026" },
  { name: "UPPCS / RO-ARO", list: "PLDAgINbAmj9k", free: "UPPCS प्रीलिम्स 2026" },
  { name: "UPTET", list: "PLF6_Ql32ygGJl_FkS_xcjtmQPUekHqqeJ", free: "UPTET 2026" },
  { name: "Super TET", list: "PLPcRmIsCwFOk", free: "Super TET सम्पूर्ण सिलेबस 2026" },
  { name: "UPSI", list: "PLEoxewyqVSIY", free: "UPSI 2026 फ्री क्लास" }
];
/* art = चित्र की पट्टी में जगह (0–9) */
const ERAS = [
  { when: "प्रागैतिहासिक", name: "पाषाण काल", vid: "lXiilZenw1Y", len: "4 घंटे की मैराथन", art: 0 },
  { when: "2600 ई.पू.", name: "हड़प्पा सभ्यता", vid: "YcoRBxMrBOQ", len: "7 घंटे की मैराथन", art: 1 },
  { when: "1500 ई.पू.", name: "वैदिक संस्कृति", vid: "izTB2BIA7is", len: "8 घंटे की मैराथन", art: 1.5 },
  { when: "600 ई.पू.", name: "जैन एवं बौद्ध धर्म", vid: "4CoPicWXen4", len: "7 घंटे की मैराथन", art: 2 },
  { when: "322 ई.पू.", name: "मौर्य साम्राज्य", vid: "GNqG7x2yxUI", len: "3 घंटे की मैराथन", art: 3 },
  { when: "300 ई.पू.", name: "संगम काल", vid: "1VbXZugSv9o", len: "शेखर सर की क्लास", art: 3.5 },
  { when: "275 ई.", name: "पल्लव स्थापत्य कला", vid: "0AaPCZm2OK4", len: "शेखर सर की क्लास", art: 4 },
  { when: "543 ई.", name: "चालुक्य वंश", vid: "6E8cOAQgd3s", len: "शेखर सर की क्लास", art: 4.2 },
  { when: "753 ई.", name: "राष्ट्रकूट साम्राज्य", vid: "8iPb4gM4j50", len: "शेखर सर की क्लास", art: 4.5 },
  { when: "1206 ई.", name: "दिल्ली सल्तनत", vid: "Z4vye040mXo", len: "पूरी मैराथन", art: 5 },
  { when: "1490 ई.", name: "बीजापुर और गोलकुंडा", vid: "9j3sKblmhzE", len: "एक नज़र में", art: 6 },
  { when: "1526 ई.", name: "मुगल साम्राज्य", vid: "nfOK4j84bHA", len: "3 घंटे की मैराथन", art: 7 },
  { when: "1674 ई.", name: "मराठा साम्राज्य", vid: "5Q-l_hhj7_0", len: "महा मैराथन", art: 7.5 },
  { when: "1757 ई.", name: "ईस्ट इंडिया कंपनी का विस्तार", vid: "1t6XqmaDslM", len: "4 घंटे की मैराथन", art: 8 },
  { when: "1885 ई.", name: "राष्ट्रीय आन्दोलन", vid: "uxEbnKf32so", len: "7 घंटे की मैराथन", art: 9 }
];
