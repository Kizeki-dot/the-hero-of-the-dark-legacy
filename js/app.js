const LATEST_ANNOUNCEMENTS = [

  {
    enabled: false,
    labelMy: "✦ အခန်းသစ်",
    labelEn: "✦ NEW",

    titleMy: "ငွေသစ်တောတွင် ထိုနေ့က ပန်းကလေးများပွင့်ခဲ့သည်",
    titleEn: "",

    descriptionMy: "အခန်း ၁",
    descriptionEn: "Chapter 1",

    chapterIndex: 8
  },

{
    enabled:  false,
    labelMy: "✦ အခန်းသစ်",
    labelEn: "✦ NEW",

    titleMy: "ငွေသစ်တောတွင် ထိုနေ့က ပန်းကလေးများပွင့်ခဲ့သည် (အပိုင်း ၂)",
    titleEn: "",

    descriptionMy: "အခန်း ၂",
    descriptionEn: "Chapter 2",

    chapterIndex: 9
  },

  {
    enabled:  false,
    labelMy: "✦ အခန်းသစ်",
    labelEn: "✦ NEW",

    titleMy: "ငွေသစ်တောတွင် ထိုနေ့က ပန်းကလေးများပွင့်ခဲ့သည် (အပိုင်း ၃)",
    titleEn: "",

    descriptionMy: "အခန်း ၃",
    descriptionEn: "Chapter 3",

    chapterIndex: 10
  },

  {
    enabled:  false,
    labelMy: "✦ အခန်းသစ်",
    labelEn: "✦ NEW",

    titleMy: "ငွေသစ်တောတွင် ထိုနေ့က ပန်းကလေးများပွင့်ခဲ့သည် (အပိုင်း ၄)",
    titleEn: "",

    descriptionMy: "အခန်း ၄",
    descriptionEn: "Chapter 4",

    chapterIndex: 11
  },

  {
    enabled: true,
    labelMy: "✦ အထူးအပိုင်း ကြားဖြတ်အပိုင်းငယ် အခန်း(၂)",
    labelEn: "✦ SPECIAL",

    titleMy: "ဒဏ္ဍာရီတစ်ခုကို ပုံဖော်ပေးသော ဘဝငယ်လေးများ",
    titleEn: "A Voice in the Darkness",

    descriptionMy: "အထူးအပိုင်း",
    descriptionEn: "Special Episode",

    chapterIndex: 12
  },

  {
    enabled: true,
    labelMy: "✦ အထူးအပိုင်း ကြားဖြတ်အပိုင်းငယ် အခန်း(၂.၁)",
    labelEn: "✦ SPECIAL",

    titleMy: "ဒဏ္ဍာရီတစ်ခုကို ပုံဖော်ပေးသော ဘဝငယ်လေးများ",
    titleEn: "A Voice in the Darkness",

    descriptionMy: "အထူးအပိုင်း",
    descriptionEn: "Special Episode",

    chapterIndex: 13
  },

  {
    enabled: true,
    labelMy: "✦ အထူးအပိုင်း ကြားဖြတ်အပိုင်းငယ် အခန်း(၂.၂)",
    labelEn: "✦ SPECIAL",

    titleMy: "ဒဏ္ဍာရီတစ်ခုကို ပုံဖော်ပေးသော ဘဝငယ်လေးများ",
    titleEn: "A Voice in the Darkness",

    descriptionMy: "အထူးအပိုင်း",
    descriptionEn: "Special Episode",

    chapterIndex: 14
  },

  {
    enabled: true,
    labelMy: "✦ အထူးအပိုင်း ကြားဖြတ်အပိုင်းငယ် အခန်း(၂.၃)",
    labelEn: "✦ SPECIAL",

    titleMy: "ဒဏ္ဍာရီတစ်ခုကို ပုံဖော်ပေးသော ဘဝငယ်လေးများ",
    titleEn: "A Voice in the Darkness",

    descriptionMy: "အထူးအပိုင်း",
    descriptionEn: "Special Episode",

    chapterIndex: 15
  },

  {
    enabled: true,
    labelMy: "✦ အထူးအပိုင်း ကြားဖြတ်အပိုင်းငယ် အခန်း(၂.၄)",
    labelEn: "✦ SPECIAL",

    titleMy: "ဒဏ္ဍာရီတစ်ခုကို ပုံဖော်ပေးသော ဘဝငယ်လေးများ",
    titleEn: "A Voice in the Darkness",

    descriptionMy: "အထူးအပိုင်း",
    descriptionEn: "Special Episode",

    chapterIndex: 16
  }
  
];

const menuBtn = document.getElementById("menuBtn");
const header=document.querySelector(".site-header");
if(menuBtn) {
  menuBtn.addEventListener("click",()=>{
    header.classList.toggle("nav-open");
    menuBtn.setAttribute("aria-label", header.classList.contains("nav-open") ? t("closeMenu") : t("openMenu"));
  });
  document.addEventListener("languagechange",()=>{
    menuBtn.setAttribute("aria-label", header.classList.contains("nav-open") ? t("closeMenu") : t("openMenu"));
  });
}

function setupContinueReading() {
  const data = (() => {
    try {
      return JSON.parse(localStorage.getItem("novelRecentReading"));
    } catch {
      return null;
    }
  })();

  if (!data || data.volume !== "volume-01") return;

  const section = document.getElementById("continueReading");
  const title = document.getElementById("continueChapterTitle");
  const subtitle = document.getElementById("continueChapterSubtitle");
  const button = document.getElementById("continueReadingBtn");

  if (!section || !title || !subtitle || !button) return;

  const isMyanmar = getLanguage() === "my";
const myanmarNumber = String(data.number).replace(/\d/g, digit => "၀၁၂၃၄၅၆၇၈၉"[digit]);

title.textContent = isMyanmar
  ? (data.titleMy
      ? String(data.titleMy).replace(/\d/g, digit => "၀၁၂၃၄၅၆၇၈၉"[digit])
      : `အခန်း ${myanmarNumber}`)
  : (data.titleEn || `Chapter ${data.number}`);

subtitle.textContent = isMyanmar
  ? `အတွဲ ၁ — အခန်း ${myanmarNumber}${data.selectTitleMy ? ` [${data.selectTitleMy.replace(/\d/g, digit => "၀၁၂၃၄၅၆၇၈၉"[digit])}]` : ""}`
  : `Volume 01 — Chapter ${data.number}${data.selectTitleEn ? ` [${data.selectTitleEn}]` : ""}`;

  button.textContent = isMyanmar ? "ဆက်ဖတ်ရန် →" : "Continue →";

  button.href = `chapters/volume-01.html?chapter=${Number(data.index) + 1}`;

  section.hidden = false;
}

document.addEventListener("DOMContentLoaded", setupContinueReading);

document.addEventListener("languagechange", setupContinueReading);

function setupLatestAnnouncements() {
  const section = document.getElementById("newChapterAnnouncement");

  if (!section) return;

  const announcements = LATEST_ANNOUNCEMENTS.filter(item => item.enabled);

  if (!announcements.length) {
    section.hidden = true;
    return;
  }

  const isMyanmar = getLanguage() === "my";

  const card = section.querySelector(".new-chapter-card");

  card.innerHTML = announcements.map(item => `
    <div class="announcement-item">
      <p class="eyebrow">
        ${isMyanmar ? item.labelMy : item.labelEn}
      </p>

      <h2>
        ${isMyanmar ? item.titleMy : item.titleEn}
      </h2>

      <p class="announcement-description">
        ${isMyanmar ? item.descriptionMy : item.descriptionEn}
      </p>

      <a
        class="announcement-read"
        href="chapters/volume-01.html?chapter=${item.chapterIndex + 1}"
      >
        ${isMyanmar ? "ဖတ်ရန် →" : "Read →"}
      </a>
    </div>
  `).join("");

  section.hidden = false;
}

document.addEventListener("DOMContentLoaded", setupLatestAnnouncements);
document.addEventListener("languagechange", setupLatestAnnouncements);


/* Always start at the top when the homepage is refreshed */
window.addEventListener("pageshow", () => {
  const navigation = performance.getEntriesByType("navigation")[0];

  if (navigation?.type === "reload") {
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
    });
  }
});
