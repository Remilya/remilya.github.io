export const STORAGE_KEY = "remilya-locale";
export const SUPPORTED_LOCALES = ["en", "tr", "ja"];

export const urls = {
  github: "https://github.com/Remilya",
  linkedin: "https://tr.linkedin.com/in/ilker-agirkaya",
  twitter: "https://x.com/Remilya356",
  itchProfile: "https://remilya356.itch.io/",
  scarletSurvivorsPlayStore:
    "https://play.google.com/store/apps/details?id=com.remilya.scarletsurvivors",
  shortPlayStore: "https://remilya.dev/playstore/",
  scarletSurvivorsItch: "https://remilya356.itch.io/scarlet-survivors",
  scarletSurvivorsBooth: "https://remilya.booth.pm/items/9210281",
  scarletSurvivorsNekoPack:
    "https://remilya356.itch.io/scarlet-survivors-scarlet-neko-pack",
  scarletSurvivorsTrailer: "https://youtu.be/6hnC6EJNm78",
  scarletSurvivorsOst: "https://www.youtube.com/watch?v=3eh4nAdgP3g",
  touhouGarakutaNews: "https://touhougarakuta.com/news/261206a/",
  patreon: "https://www.patreon.com/c/Remilya",
  pressKitEn:
    "https://docs.google.com/document/d/1rCgEZLhTd3N0fVyJSrEdOOEmmwk61TAUOpVImN6cWwc/edit?usp=drivesdk",
  pressKitJa:
    "https://docs.google.com/document/d/1zWfB0l1icjz5FcMsgyQe7c7d0S1AJeE8Luf8PgszbWA/edit?usp=drivesdk",
  pressKitTr:
    "https://docs.google.com/document/d/1hLHN5JaqhDvknmB_tssGD8TtG8sTycpCK5wytil7I6s/edit?usp=drivesdk",
  pressKitFolder:
    "https://drive.google.com/drive/folders/1HRCDxSYaf8CXHISrf8S8XNoqWvs5Y5R",
  shortScarletSurvivors: "https://remilya.dev/ScarletSurvivors/",
  gensokyoAtlas: "https://remilya.dev/Gensokyo/",
  repoGensokyoAssets: "https://github.com/Remilya/gensokyo-assets",
  higurashiArchive: "https://remilya.dev/Higurashi/",
  uminekoArchive: "https://remilya.dev/Umineko/",
  shortRaidou: "https://remilya.dev/Raidou/",
  shortScarlet: "https://remilya.dev/ScarletSavior/",
  shortVoicevox: "https://remilya.dev/Voicevox/",
  shortScrollHero: "https://remilya.dev/ScrollHero/",
  shortWatermark: "https://remilya.dev/Watermark/",
  shortWebGrab: "https://remilya.dev/WebGrab/",
  repoWatermark: "https://github.com/Remilya/Watermark-Deksmo",
  repoScrap: "https://github.com/Remilya/DeksmoScrap",
  repoVoicevox: "https://github.com/Remilya/voicevox-expressive-tts",
  repoScrollHero: "https://github.com/Remilya/scroll-hero",
  itchScarlet: "https://remilya356.itch.io/scarlet-savior",
  repoRaidou: "https://github.com/Remilya/raidou-remastered-tr",
  repoHigurashi: "https://github.com/Remilya/Higurashi",
  repoUmineko: "https://github.com/Remilya/Umineko",
  uminekoTrailer: "https://remilya.dev/Umineko/assets/umineko-tr-fragman.mp4",
  mangaEp1:
    "https://manga-tr.com/manga-umineko-no-naku-koro-ni-episode-1-legend-of-the-golden-witch.html",
  mangaEp2:
    "https://manga-tr.com/manga-umineko-no-naku-koro-ni-episode-2-turn-of-the-golden-witch.html",
  mangaRezero:
    "https://manga-tr.com/manga-rezero-kara-hajimeru-isekai-seikatsu.html"
};

export const higurashiQuotes = [
  {
    id: "onikakushi",
    speaker: {
      en: "RENA RYUGU · ONIKAKUSHI",
      tr: "RENA RYUGU · ONIKAKUSHI",
      ja: "竜宮 レナ ・ 鬼隠し編"
    },
    lines: {
      tr: "Yalan söyledin! Az önce gözlerimin içine baka baka yalan söyledin, değil mi?",
      en: "Liar! You just looked me straight in the eyes and lied, didn't you?",
      ja: "嘘だッ！！　今、レナの目を見て嘘をついたよね？"
    }
  }
];

export const uminekoQuotes = [
  {
    id: "red-truth",
    speaker: {
      en: "BEATRICE · THE GOLDEN WITCH",
      tr: "BEATRICE · ALTIN CADI",
      ja: "ベアトリーチェ ・ 黄金の魔女"
    },
    lines: {
      tr: "Dinle ve hatırla! Kırmızıyla söylediğim her şey mutlak gerçektir! Kanıta ya da tartışmaya asla ihtiyaç duymaz!",
      en: "Listen closely! Everything I speak in red is the absolute truth! There is zero need for proof or debate!",
      ja: "よく聞け。妾が赤で語ることは全て真実だ！　証拠も議論も一切不要！"
    }
  }
];

export const stackGroups = [
  "Godot 4 (GDScript / C#)",
  "Android / Google Play (AAB)",
  "Python",
  "Node.js",
  "JavaScript (ES6+)",
  "Three.js / WebGL",
  "Ren'Py Visual Novel",
  "UnityPy & SDF Fonts",
  "07th-Mod / BurikoScript",
  "VOICEVOX TTS",
  "CustomTkinter & Pillow",
  "HTML5 Canvas",
  "Manifest V3",
  "Blender & 3D Assets"
];

export const shortRoutes = [
  { label: "/playstore", href: urls.shortPlayStore, external: false },
  { label: "/ScarletSurvivors", href: urls.shortScarletSurvivors, external: false },
  { label: "/Gensokyo", href: urls.gensokyoAtlas, external: false },
  { label: "/Higurashi", href: urls.higurashiArchive, external: false },
  { label: "/Umineko", href: urls.uminekoArchive, external: false },
  { label: "/Raidou", href: urls.shortRaidou, external: false },
  { label: "/ScarletSavior", href: urls.shortScarlet, external: false },
  { label: "/Voicevox", href: urls.shortVoicevox, external: false },
  { label: "/ScrollHero", href: urls.shortScrollHero, external: false },
  { label: "/Watermark", href: urls.shortWatermark, external: false },
  { label: "/WebGrab", href: urls.shortWebGrab, external: false }
];

export const content = {
  en: {
    meta: {
      title: "Remilya | Scarlet Survivors, Open-Source Tools & Game Localizations",
      description:
        "Independent developer behind Scarlet Survivors (live on Google Play, 9× #1 on itch.io, featured on 東方我楽多叢誌), Gensokyo 1:1 Atlas, VOICEVOX/Python desktop tools, and Turkish game patches.",
      ogLocale: "en_US"
    },
    aria: {
      skipLink: "Skip to main content",
      brandLink: "Back to top",
      primaryNav: "Main navigation",
      dotsNav: "Page sections",
      localeSwitcher: "Site language",
      languageChanged: "Language switched to English"
    },
    brandSubtitle: "Software · Games · Localization",
    nav: {
      top: "Home",
      press: "Press",
      library: "Projects",
      work: "Tools",
      translations: "Manga",
      experience: "About",
      contact: "Contact"
    },
    panelLabels: {
      top: "Home",
      press: "Press",
      library: "Projects",
      work: "Tools",
      translations: "Manga",
      experience: "About",
      contact: "Contact"
    },
    hero: {
      pressBanner: {
        badge: "★ 9× #1 · LIVE",
        text: "Now on Google Play & Featured in Japan!",
        meta: "Google Play · 9× #1 itch.io · 東方我楽多叢誌",
        cta: "↓"
      },
      kicker: "REMILYA // SOFTWARE · GAMES · LOCALIZATION",
      lead:
        "Building indie games in Godot 4, local voice & desktop tools, and full Turkish game & manga localizations.",
      sub:
        "Creator of Touhou 6 survivors fangame Scarlet Survivors (Google Play, PC, Steam Deck & Web), Gensokyo 1:1 3D Atlas, Ren'Py VN Scarlet Savior, and open-source utilities.",
      ctaPrimary: "Browse Projects",
      ctaSecondary: "GitHub Profile",
      scrollHint: "Scroll down or press ↓",
      quickLinks: [
        { label: "Google Play", href: urls.shortPlayStore, external: false },
        { label: "Scarlet Survivors", href: urls.scarletSurvivorsItch, external: true },
        { label: "Gensokyo 1:1 Atlas", href: urls.gensokyoAtlas, external: false },
        { label: "Higurashi TR", href: urls.higurashiArchive, external: false },
        { label: "Umineko TR", href: urls.uminekoArchive, external: false }
      ],
      medallionBadges: [
        { code: "Scarlet Survivors", label: "Google Play · Win / Linux / Web" },
        { code: "Gensokyo 1:1", label: "2D & 3D Atlas" },
        { code: "Umineko & Higurashi", label: "Turkish Patches" }
      ]
    },
    press: {
      eyebrow: "PRESS & RANKINGS · DEC 2026",
      cap: "F",
      restTitle: "eatured in Japan!",
      subhead:
        "First Turkish developer featured on Touhou Garakuta. Now live on Google Play and 9× #1 on itch.io.",
      outletJp: "東方我楽多叢誌",
      outlet: "TOUHOU GARAKUTA",
      date: "2026.12.06",
      stamp: "号外",
      firstBadge: "★ FIRST TURKISH DEV",
      kind: "PRESS RELEASE",
      gameSub: "Touhou 6 (EoSD) · Free Offline Danmaku Survivors",
      jpHeadline:
        "「東方紅魔郷リスペクトの完全無料・3Dピクセル弾幕サバイバーズ『Scarlet Survivors』v2.0.5公開！日本語完全対応・描き下ろし水彩エンディング＆全15曲アレンジOST収録」",
      summary:
        "My Touhou 6 fangame Scarlet Survivors got featured on Japan's biggest Touhou media portal, hit 9× #1 on itch.io, and launched free on Google Play.",
      source: "touhougarakuta.com/news/261206a/",
      cardLink: "Open Article ↗",
      ctaArticle: "Read on Touhou Garakuta ↗",
      ctaPlayStore: "Google Play →",
      ctaPlay: "itch.io (PC / Web) →",
      footLinks: [
        { label: "15-Track OST →", href: urls.scarletSurvivorsOst, external: true },
        { label: "Press Kit (EN) →", href: urls.pressKitEn, external: true }
      ],
      stats: [
        {
          highlight: true,
          value: "#1 Survivor-like",
          label: "9× #1 itch.io · #3 Bullet Hell"
        },
        {
          value: "Google Play",
          label: "177+ Countries · Free & Offline"
        },
        {
          value: "FIRST TR",
          label: "Touhou Garakuta Feature"
        },
        {
          value: "12 Heroes",
          label: "7 Stages · 5 Lang · 15 OST"
        }
      ]
    },
    slices: {
      srTitle: "Featured Projects",
      compBanner: "PROJECT OVERVIEW // PICK A SLICE",
      compInspect: "Open Slice",
      compLaunch: "Open ↗",
      compLaunchPrefix: "Open",
      scarletPlayAria: "Scarlet Survivors v2.1 - Play official 16:9 YouTube trailer",
      scarletVideoTitle: "v2.1 Official 16:9 Trailer",
      ytPlayAria: "Higurashi When They Cry TR - Play YouTube video",
      higuLangLabel: "Script Language",
      umiPlayAria: "Umineko When They Cry TR - Play Special Tea Party trailer",
      umiLangLabel: "Script Language",
      items: [
        {
          k: 1,
          eyebrow: "01 // GODOT 4 DANMAKU SURVIVORS (GOOGLE PLAY · PC · DECK · WEB)",
          cap: "S",
          restTitle: "carlet Survivors",
          fullTitle: "Scarlet Survivors",
          shortLabel: "Scarlet Survivors",
          compSub: "Google Play · PC · Web",
          desc:
            "Free, offline Touhou 6 danmaku survivors fangame. Now live on Google Play and 9× #1 on itch.io.",
          pressLabel: "★ FIRST TR · Touhou Garakuta Feature ↗",
          pressHref: urls.touhouGarakutaNews,
          pills: [
            "Google Play · Win · Linux · Web",
            "#1 Survivor-like · #3 Bullet Hell",
            "5 Languages (EN / TR / JP / ES / 中文)"
          ],
          playStoreLabel: "Google Play →",
          playStoreHref: urls.scarletSurvivorsPlayStore,
          primaryLabel: "itch.io Free →",
          primaryHref: urls.scarletSurvivorsItch,
          primaryExternal: true,
          extraLinks: [
            { label: "BOOTH (JP) →", href: urls.scarletSurvivorsBooth, external: true },
            { label: "Neko Pack + OST ($5) →", href: urls.scarletSurvivorsNekoPack, external: true },
            { label: "16:9 Trailer →", href: urls.scarletSurvivorsTrailer, external: true }
          ]
        },
        {
          k: 2,
          eyebrow: "02 // 2D MAP & THREE.JS 3D ATLAS",
          cap: "G",
          restTitle: "ensokyo 1:1 Interactive Atlas",
          fullTitle: "Gensokyo 1:1 Interactive Atlas",
          shortLabel: "Gensokyo 1:1",
          compSub: "2D & 3D Map",
          desc:
            "Explore Touhou's Gensokyo across a 2D cartographic scroll or a Three.js 3D terrain view, with location guides, character profiles, and a point-to-point travel calculator.",
          pills: [
            "2D Scroll & Three.js 3D",
            "114+ Regions & 143 Cast",
            "Route & Travel Calculator"
          ],
          primaryLabel: "Open remilya.dev/Gensokyo →",
          primaryHref: urls.gensokyoAtlas,
          primaryExternal: false,
          secondaryLabel: "Sprite Repo (GitHub) →",
          secondaryHref: urls.repoGensokyoAssets,
          secondaryExternal: true
        },
        {
          k: 3,
          eyebrow: "03 // CHAPTERS 1-10 COMPLETE TURKISH PATCH",
          cap: "H",
          restTitle: "igurashi When They Cry TR",
          fullTitle: "Higurashi When They Cry TR",
          shortLabel: "Higurashi TR",
          compSub: "All 10 Games · TR Patch",
          desc:
            "07th-Mod compatible Turkish patch covering all 10 Higurashi Hou, Rei, and Hou+ games. Includes translated in-game visuals and a one-click installer.",
          primaryLabel: "Open remilya.dev/Higurashi →",
          primaryHref: urls.higurashiArchive,
          primaryExternal: false,
          secondaryLabel: "GitHub / Installer →",
          secondaryHref: urls.repoHigurashi,
          secondaryExternal: true
        },
        {
          k: 4,
          eyebrow: "04 // EPISODES 1-8 COMPLETE TURKISH PATCH",
          cap: "U",
          restTitle: "mineko When They Cry TR",
          fullTitle: "Umineko When They Cry TR",
          shortLabel: "Umineko TR",
          compSub: "All 8 Episodes · TR Patch",
          desc:
            "07th-Mod compatible Turkish patch covering Question & Answer Arcs (Episodes 1-8). Includes Kanji-ready fonts, translated UI and puzzles, and a one-click installer.",
          primaryLabel: "Open remilya.dev/Umineko →",
          primaryHref: urls.uminekoArchive,
          primaryExternal: false,
          secondaryLabel: "GitHub / Installer →",
          secondaryHref: urls.repoUmineko,
          secondaryExternal: true
        },
        {
          k: 5,
          eyebrow: "05 // PC · 100% TURKISH PATCH",
          cap: "R",
          restTitle: "AIDOU Remastered TR",
          fullTitle: "RAIDOU Remastered TR",
          shortLabel: "RAIDOU TR",
          compSub: "100% Turkish Patch",
          desc:
            "100% Turkish patch for the PC version. Installs translated fonts and full game text in a single click.",
          primaryLabel: "GitHub / Download →",
          primaryHref: urls.repoRaidou,
          primaryExternal: true,
          secondaryLabel: "/Raidou Short Link",
          secondaryHref: urls.shortRaidou,
          secondaryExternal: false
        },
        {
          k: 6,
          eyebrow: "06 // TOUHOU PSYCHOLOGICAL HORROR VISUAL NOVEL",
          cap: "S",
          restTitle: "carlet Savior",
          fullTitle: "Scarlet Savior",
          shortLabel: "Scarlet Savior",
          compSub: "Ren'Py Visual Novel",
          badge: "Ren'Py Visual Novel",
          desc:
            "A psychological horror visual novel built in Ren'Py and set inside the Scarlet Devil Mansion. Features full Japanese voice acting with Turkish, English, and Japanese subtitles.",
          primaryLabel: "Download on itch.io →",
          primaryHref: urls.itchScarlet,
          primaryExternal: true,
          secondaryLabel: "3D Game Assets →",
          secondaryHref: urls.itchProfile,
          secondaryExternal: true
        }
      ]
    },
    work: {
      eyebrow: "OPEN SOURCE // GITHUB REPOSITORIES",
      cap: "O",
      restTitle: "pen-source tools.",
      copy:
        "Local Node.js voice bridges, vanilla JS libraries, Python desktop utilities, and browser extensions.",
      projects: [
        {
          index: "01",
          accent: "amethyst",
          title: "VOICEVOX Expressive TTS",
          type: "NODE.JS · LOCAL TTS BRIDGE",
          summary:
            "Exposes local VOICEVOX as an OpenAI-compatible TTS endpoint for SillyTavern, Project AIRI, and AIVTubers. Converts Turkish and English text to Katakana phonetics and includes 430+ anime phrases.",
          stack: ["Node.js", "VOICEVOX", "TR/EN Katakana", "SillyTavern & AIRI"],
          icon: "i-voice",
          links: [
            { label: "GitHub →", href: urls.repoVoicevox, external: true },
            { label: "/Voicevox", href: urls.shortVoicevox, external: false }
          ]
        },
        {
          index: "02",
          accent: "lavender",
          title: "Scroll-Hero",
          type: "VANILLA JS/ESM · CANVAS PLAYER",
          summary:
            "Turns FFmpeg-extracted WebP video frames into a scroll-scrubbed HTML5 Canvas banner. Runs on plain JavaScript with no runtime dependencies and falls back cleanly under reduced motion.",
          stack: ["JavaScript (ESM)", "HTML5 Canvas", "WebP Frames", "FFmpeg CLI"],
          icon: "i-reel",
          links: [
            { label: "GitHub →", href: urls.repoScrollHero, external: true },
            { label: "/ScrollHero", href: urls.shortScrollHero, external: false }
          ]
        },
        {
          index: "03",
          accent: "violet",
          title: "Watermark-Deksmo",
          type: "PYTHON · DESKTOP APP (v1.2)",
          summary:
            "Batch watermarking app for manga chapters and image folders. Place logos by clicking directly on the preview, browse pages with arrow keys, and save per-page scale overrides to JSON.",
          stack: ["Python 3.10+", "CustomTkinter", "Pillow", "PyInstaller"],
          logo: "assets/logos/watermark-deksmo.webp",
          links: [
            { label: "GitHub →", href: urls.repoWatermark, external: true },
            { label: "/Watermark", href: urls.shortWatermark, external: false }
          ]
        },
        {
          index: "04",
          accent: "orchid",
          title: "Deksmo WebGrab",
          type: "MANIFEST V3 · BROWSER EXTENSION (v1.3)",
          summary:
            "Chrome and Edge extension for grabbing full-resolution images from Pixiv, Pinterest, X, and web galleries. Reorder pages by drag-and-drop and export chapters as PDF or ZIP.",
          stack: ["JavaScript", "Manifest V3", "PDF Manager", "ZIP Batch Export"],
          logo: "assets/logos/deksmo-webgrab.png",
          links: [
            { label: "GitHub →", href: urls.repoScrap, external: true },
            { label: "/WebGrab", href: urls.shortWebGrab, external: false }
          ]
        }
      ]
    },
    manga: {
      eyebrow: "MANGA TRANSLATIONS // TURKISH EDITIONS",
      cap: "U",
      restTitle: "mineko & Re:Zero",
      copy:
        "Manga series I translated and typeset into Turkish from start to finish.",
      readLabel: "Read in Turkish →",
      roleLabel: "Turkish Translation & Typesetting",
      prevAria: "Previous manga volume",
      nextAria: "Next manga volume",
      items: [
        {
          index: "01",
          ep: "Episode 1",
          title: "Legend of the Golden Witch",
          subtitle: "ウミネコのナク頃に",
          series: "Umineko When They Cry",
          note:
            "The opening arc on Rokkenjima Island. Full Turkish translation and speech-bubble typesetting for the Episode 1 manga adaptation.",
          cover: "assets/ep1-cover.webp",
          href: urls.mangaEp1
        },
        {
          index: "02",
          ep: "Episode 2",
          title: "Turn of the Golden Witch",
          subtitle: "ウミネコのナク頃に",
          series: "Umineko When They Cry",
          note:
            "Beatrice steps onto the board and introduces the Red Truth. Complete Turkish translation and lettering for Episode 2.",
          cover: "assets/ep2-cover.webp",
          href: urls.mangaEp2
        },
        {
          index: "03",
          ep: "Arc 1",
          title: "A Day in the Capital",
          subtitle: "Re:ゼロから始める異世界生活",
          series: "Re:Zero - Starting Life in Another World",
          note:
            "Subaru's first time loop in the royal capital. Complete Turkish manga translation of the opening arc.",
          cover: "assets/rezero-cover.jpg",
          href: urls.mangaRezero
        }
      ]
    },
    experience: {
      eyebrow: "BACKGROUND // WORK & TOOLS",
      cap: "B",
      restTitle: "ackground & tools.",
      copy:
        "Where I studied, what I worked on, and the tools I use day to day.",
      stackLabel: "LANGUAGES, ENGINES & TOOLS",
      timeline: [
        {
          period: "B.A. · C1 ENGLISH",
          kind: "Education",
          title: "New Media & Communication",
          summary:
            "Undergraduate degree focused on digital publishing, visual design, and media production. Working proficiency in C1 English."
        },
        {
          period: "2024-2025",
          kind: "Post-Production",
          title: "Production & Subtitle Intern",
          summary:
            "Assisted with studio video editing workflows and translated English-to-Turkish subtitles."
        },
        {
          period: "2025-PRESENT",
          kind: "Web & SEO",
          title: "Freelance Web & Digital Project Manager",
          summary:
            "Building fast static and frontend sites for client brands alongside technical SEO."
        },
        {
          period: "ONGOING",
          kind: "OSS · Games · Modding",
          title: "Independent Software & Game Localization",
          summary:
            "Built Touhou 6 fangame Scarlet Survivors (live on Google Play, 9× #1 on itch.io, featured on Touhou Garakuta), Gensokyo 1:1 Atlas, Ren'Py VN Scarlet Savior, Turkish patches for Umineko, Higurashi, and RAIDOU Remastered, plus open-source desktop tools."
        }
      ]
    },
    contact: {
      eyebrow: "CONTACT // LINKS & SHORT ROUTES",
      title: "Get in Touch",
      copy:
        "You can reach me through any of the accounts below for software work, localization projects, or questions.",
      routesTitle: "SHORT LINKS (REMILYA.DEV)",
      footerNote: "REMILYA · INDEPENDENT SOFTWARE, GAMES & LOCALIZATION",
      backTop: "Back to Top ↑",
      socials: [
        {
          label: "GitHub",
          handle: "@Remilya",
          desc: "Umineko TR, Higurashi TR, RAIDOU TR & open-source repos",
          href: urls.github,
          icon: "i-gh"
        },
        {
          label: "X / Twitter",
          handle: "@Remilya356",
          desc: "Patch updates & dev notes",
          href: urls.twitter,
          icon: "i-x-social"
        },
        {
          label: "LinkedIn",
          handle: "İlker Ağırkaya",
          desc: "Web projects, media & SEO",
          href: urls.linkedin,
          icon: "i-in"
        },
        {
          label: "itch.io",
          handle: "@remilya356",
          desc: "Scarlet Survivors (PC/Web/APK), Neko Pack & Scarlet Savior VN",
          href: urls.itchProfile,
          icon: "i-game"
        }
      ]
    }
  },
  tr: {
    meta: {
      title: "Remilya | Scarlet Survivors, Açık Kaynak Araçlar ve Oyun Yerelleştirme",
      description:
        "Google Play'de yayında, itch.io'da 9× #1 ve Japon Touhou medyası 東方我楽多叢誌'de yer alan ilk Türk geliştirici: Scarlet Survivors, 2D/3D Gensokyo 1:1 Atlası, yerel VOICEVOX/Python araçları ve Türkçe oyun yamaları.",
      ogLocale: "tr_TR"
    },
    aria: {
      skipLink: "Ana içeriğe geç",
      brandLink: "En üste dön",
      primaryNav: "Ana menü",
      dotsNav: "Sayfa bölümleri",
      localeSwitcher: "Site dili",
      languageChanged: "Site dili: Türkçe"
    },
    brandSubtitle: "Yazılım · Oyun · Çeviri",
    nav: {
      top: "Giriş",
      press: "Haber",
      library: "Projeler",
      work: "Araçlar",
      translations: "Manga",
      experience: "Hakkımda",
      contact: "İletişim"
    },
    panelLabels: {
      top: "Giriş",
      press: "Haber",
      library: "Projeler",
      work: "Araçlar",
      translations: "Manga",
      experience: "Hakkımda",
      contact: "İletişim"
    },
    hero: {
      pressBanner: {
        badge: "★ 9× #1 · YAYINDA",
        text: "Google Play'de & Japonya'da Haberde!",
        meta: "Google Play · itch.io 9× #1 · 東方我楽多叢誌",
        cta: "↓"
      },
      kicker: "REMILYA // YAZILIM · OYUN · ÇEVİRİ",
      lead:
        "Godot 4 ile oyunlar, yerel ses ve masaüstü araçları geliştiriyor; oyun ve mangaları Türkçeye çeviriyorum.",
      sub:
        "Google Play, PC, Steam Deck ve Web için Scarlet Survivors (Touhou 6 hayran oyunu), 2D/3D Gensokyo 1:1 Atlası, Scarlet Savior görsel romanı ve açık kaynak araçlar.",
      ctaPrimary: "Projelere Bak",
      ctaSecondary: "GitHub Profili",
      scrollHint: "Aşağı kaydır veya ↓ tuşuna bas",
      quickLinks: [
        { label: "Google Play", href: urls.shortPlayStore, external: false },
        { label: "Scarlet Survivors", href: urls.scarletSurvivorsItch, external: true },
        { label: "Gensokyo 1:1 Atlas", href: urls.gensokyoAtlas, external: false },
        { label: "Higurashi TR", href: urls.higurashiArchive, external: false },
        { label: "Umineko TR", href: urls.uminekoArchive, external: false }
      ],
      medallionBadges: [
        { code: "Scarlet Survivors", label: "GOOGLE PLAY · WIN / LINUX / WEB" },
        { code: "Gensokyo 1:1", label: "2D & 3D ATLAS" },
        { code: "Umineko & Higurashi", label: "TÜRKÇE YAMA" }
      ]
    },
    press: {
      eyebrow: "BASINDA VE SIRALAMALAR · ARALIK 2026",
      cap: "H",
      restTitle: "abere Çıktım!",
      subhead:
        "Touhou Garakuta'da yer alan ilk Türk geliştirici. Şimdi Google Play'de yayında ve itch.io'da 9× #1.",
      outletJp: "東方我楽多叢誌",
      outlet: "TOUHOU GARAKUTA",
      date: "06.12.2026",
      stamp: "号外",
      firstBadge: "★ İLK TÜRK GELİŞTİRİCİ",
      kind: "BASIN BÜLTENİ",
      gameSub: "Touhou 6 (EoSD) · Ücretsiz & Çevrimdışı Danmaku",
      jpHeadline:
        "「東方紅魔郷リスペクトの完全無料・3Dピクセル弾幕サバイバーズ『Scarlet Survivors』v2.0.5公開！日本語完全対応・描き下ろし水彩エンディング＆全15曲アレンジOST収録」",
      summary:
        "Touhou 6 hayran oyunum Scarlet Survivors, Japonya'nın en büyük Touhou yayın platformunda haber oldu; itch.io'da 9× #1'e ulaşıp Google Play'de yayına girdi.",
      source: "touhougarakuta.com/news/261206a/",
      cardLink: "Japonca Haberi Aç ↗",
      ctaArticle: "Haberi Oku · Touhou Garakuta ↗",
      ctaPlayStore: "Google Play →",
      ctaPlay: "itch.io (PC / Web) →",
      footLinks: [
        { label: "15 Parça OST →", href: urls.scarletSurvivorsOst, external: true },
        { label: "Press Kit (TR) →", href: urls.pressKitTr, external: true }
      ],
      stats: [
        {
          highlight: true,
          value: "9× #1 · itch.io",
          label: "#1 Survivor-like · #3 Bullet Hell"
        },
        {
          value: "Google Play",
          label: "177+ Ülke · Ücretsiz & Çevrimdışı"
        },
        {
          value: "İLK TÜRK",
          label: "Touhou Garakuta Haberi"
        },
        {
          value: "12 Karakter",
          label: "7 Bölüm · 5 Dil · 15 OST"
        }
      ]
    },
    slices: {
      srTitle: "Öne Çıkan Projeler",
      compBanner: "TÜM PROJELER // BİR DİLİM SEÇ",
      compInspect: "Dilimi Aç",
      compLaunch: "Aç ↗",
      compLaunchPrefix: "Aç:",
      scarletPlayAria: "Scarlet Survivors v2.1 - Resmi 16:9 YouTube fragmanını oynat",
      scarletVideoTitle: "v2.1 Resmi 16:9 Fragman",
      ytPlayAria: "Higurashi When They Cry TR - YouTube videosunu oynat",
      higuLangLabel: "Metin Dili",
      umiPlayAria: "Umineko When They Cry TR - Özel Çay Partisi fragmanını oynat",
      umiLangLabel: "Metin Dili",
      items: [
        {
          k: 1,
          eyebrow: "01 // GODOT 4 DANMAKU SURVIVORS (GOOGLE PLAY · PC · DECK · WEB)",
          cap: "S",
          restTitle: "carlet Survivors",
          fullTitle: "Scarlet Survivors",
          shortLabel: "Scarlet Survivors",
          compSub: "Google Play · PC · Web",
          desc:
            "Touhou 6 temalı, tamamen ücretsiz ve çevrimdışı danmaku hayatta kalma oyunu. Google Play'de yayında, itch.io'da 9× #1.",
          pressLabel: "★ İLK TÜRK · Touhou Garakuta Haberi ↗",
          pressHref: urls.touhouGarakutaNews,
          pills: [
            "Google Play · Win · Linux · Web",
            "#1 Survivor-like · #3 Bullet Hell",
            "5 Dil (TR / EN / JP / ES / 中文)"
          ],
          playStoreLabel: "Google Play →",
          playStoreHref: urls.scarletSurvivorsPlayStore,
          primaryLabel: "itch.io Ücretsiz →",
          primaryHref: urls.scarletSurvivorsItch,
          primaryExternal: true,
          extraLinks: [
            { label: "BOOTH (JP) →", href: urls.scarletSurvivorsBooth, external: true },
            { label: "Neko Pack + OST ($5) →", href: urls.scarletSurvivorsNekoPack, external: true },
            { label: "16:9 Fragman →", href: urls.scarletSurvivorsTrailer, external: true }
          ]
        },
        {
          k: 2,
          eyebrow: "02 // 2D HARİTA VE THREE.JS 3D ATLAS",
          cap: "G",
          restTitle: "ensokyo 1:1 Interactive Atlas",
          fullTitle: "Gensokyo 1:1 Interactive Atlas",
          shortLabel: "Gensokyo 1:1",
          compSub: "2D & 3D Harita",
          desc:
            "Touhou evrenindeki Gensokyo'yu hem 2D parşömen haritada hem de Three.js 3D arazide gezebileceğin interaktif atlas. Bölge ve karakter rehberleriyle iki nokta arası yolculuk hesaplayıcı içerir.",
          pills: [
            "2D Harita & Three.js 3D",
            "114+ Bölge & 143 Karakter",
            "Rota ve Süre Hesaplayıcı"
          ],
          primaryLabel: "remilya.dev/Gensokyo →",
          primaryHref: urls.gensokyoAtlas,
          primaryExternal: false,
          secondaryLabel: "Portre Deposu (GitHub) →",
          secondaryHref: urls.repoGensokyoAssets,
          secondaryExternal: true
        },
        {
          k: 3,
          eyebrow: "03 // BÖLÜM 1-10 TAM SERİ TÜRKÇE YAMA",
          cap: "H",
          restTitle: "igurashi When They Cry TR",
          fullTitle: "Higurashi When They Cry TR",
          shortLabel: "Higurashi TR",
          compSub: "10 Oyun · Türkçe Yama",
          desc:
            "Higurashi Hou, Rei ve Hou+ serisindeki 10 oyunun tamamını Türkçeye çeviren, 07th-Mod uyumlu yama. Oyun içi görselleri ve tek tıkla kurulum aracını içerir.",
          primaryLabel: "remilya.dev/Higurashi →",
          primaryHref: urls.higurashiArchive,
          primaryExternal: false,
          secondaryLabel: "GitHub / Kurulum →",
          secondaryHref: urls.repoHigurashi,
          secondaryExternal: true
        },
        {
          k: 4,
          eyebrow: "04 // BÖLÜM 1-8 TAM SERİ TÜRKÇE YAMA",
          cap: "U",
          restTitle: "mineko When They Cry TR",
          fullTitle: "Umineko When They Cry TR",
          shortLabel: "Umineko TR",
          compSub: "Bölüm 1-8 · Türkçe Yama",
          desc:
            "Question ve Answer Arcs (Bölüm 1-8) oyunlarının tamamını Türkçeye çeviren, 07th-Mod uyumlu yama. Kanji destekli fontları, oyun içi arayüz/bulmaca görsellerini ve tek tıkla kurulum aracını içerir.",
          primaryLabel: "remilya.dev/Umineko →",
          primaryHref: urls.uminekoArchive,
          primaryExternal: false,
          secondaryLabel: "GitHub / Kurulum →",
          secondaryHref: urls.repoUmineko,
          secondaryExternal: true
        },
        {
          k: 5,
          eyebrow: "05 // PC · %100 TÜRKÇE YAMA",
          cap: "R",
          restTitle: "AIDOU Remastered TR",
          fullTitle: "RAIDOU Remastered TR",
          shortLabel: "RAIDOU TR",
          compSub: "%100 Türkçe Yama",
          desc:
            "PC sürümü için hazırladığım %100 Türkçe yama. Türkçe fontlarla birlikte tek tıkla oyuna kurulur.",
          primaryLabel: "GitHub / İndir →",
          primaryHref: urls.repoRaidou,
          primaryExternal: true,
          secondaryLabel: "/Raidou Kısa Link",
          secondaryHref: urls.shortRaidou,
          secondaryExternal: false
        },
        {
          k: 6,
          eyebrow: "06 // TOUHOU PSİKOLOJİK KORKU GÖRSEL ROMANI",
          cap: "S",
          restTitle: "carlet Savior",
          fullTitle: "Scarlet Savior",
          shortLabel: "Scarlet Savior",
          compSub: "REN'PY GÖRSEL ROMAN",
          badge: "Ren'Py Görsel Roman",
          desc:
            "Kızıl Şeytan Malikanesi'nde geçen bu psikolojik korku görsel romanını Ren'Py ile geliştirdim. Tam Japonca seslendirmeli oyunda Türkçe, İngilizce ve Japonca altyazı seçeneği var.",
          primaryLabel: "itch.io'da İndir →",
          primaryHref: urls.itchScarlet,
          primaryExternal: true,
          secondaryLabel: "3D Oyun Modelleri →",
          secondaryHref: urls.itchProfile,
          secondaryExternal: true
        }
      ]
    },
    work: {
      eyebrow: "AÇIK KAYNAK // GITHUB REPOLARI",
      cap: "A",
      restTitle: "çık kaynak araçlar.",
      copy:
        "Kendi ihtiyaçlarım için yazıp GitHub'da paylaştığım masaüstü programları, yerel ses köprüleri ve tarayıcı eklentileri.",
      projects: [
        {
          index: "01",
          accent: "amethyst",
          title: "VOICEVOX Expressive TTS",
          type: "NODE.JS · YEREL TTS KÖPRÜSÜ",
          summary:
            "Yerel VOICEVOX motorunu SillyTavern, Project AIRI ve AIVTuber araçları için OpenAI uyumlu bir TTS endpoint'ine çevirir. Türkçe ve İngilizce metinleri Katakana okunuşuna aktarır, çoklu ses etiketlerini ve 430+ hazır anime repliğini destekler.",
          stack: ["Node.js", "VOICEVOX", "TR/EN Katakana", "SillyTavern & AIRI"],
          icon: "i-voice",
          links: [
            { label: "GitHub →", href: urls.repoVoicevox, external: true },
            { label: "/Voicevox", href: urls.shortVoicevox, external: false }
          ]
        },
        {
          index: "02",
          accent: "lavender",
          title: "Scroll-Hero",
          type: "VANILLA JS/ESM · CANVAS OYNATICI",
          summary:
            "FFmpeg script'leriyle videodan çıkarılan WebP karelerini sayfa kaydıkça ilerleyen bir HTML5 Canvas animasyonuna çevirir. Dış kütüphane gerektirmez, saf JavaScript ile çalışır.",
          stack: ["JavaScript (ESM)", "HTML5 Canvas", "WebP Kareler", "FFmpeg CLI"],
          icon: "i-reel",
          links: [
            { label: "GitHub →", href: urls.repoScrollHero, external: true },
            { label: "/ScrollHero", href: urls.shortScrollHero, external: false }
          ]
        },
        {
          index: "03",
          accent: "violet",
          title: "Watermark-Deksmo",
          type: "PYTHON · MASAÜSTÜ UYGULAMASI (v1.2)",
          summary:
            "Manga bölümlerine ve kalabalık görsel klasörlerine toplu filigran ekleyen Python uygulaması. Önizleme üzerine tıklayarak konumu seçebilir, ok tuşlarıyla sayfaları gezip özel ölçek ayarlarını JSON'a kaydedebilirsin.",
          stack: ["Python 3.10+", "CustomTkinter", "Pillow", "PyInstaller"],
          logo: "assets/logos/watermark-deksmo.webp",
          links: [
            { label: "GitHub →", href: urls.repoWatermark, external: true },
            { label: "/Watermark", href: urls.shortWatermark, external: false }
          ]
        },
        {
          index: "04",
          accent: "orchid",
          title: "Deksmo WebGrab",
          type: "MANIFEST V3 · TARAYICI EKLENTİSİ (v1.3)",
          summary:
            "Pixiv, Pinterest, X ve manga sitelerindeki görselleri çözünürlüğe göre filtreleyip topluca indiren Chrome/Edge eklentisi. İçindeki sayfa yöneticisiyle görselleri sürükleyip sıralayabilir, bölümleri PDF veya ZIP halinde kaydedebilirsin.",
          stack: ["JavaScript", "Manifest V3", "PDF Yöneticisi", "ZIP Arşiv"],
          logo: "assets/logos/deksmo-webgrab.png",
          links: [
            { label: "GitHub →", href: urls.repoScrap, external: true },
            { label: "/WebGrab", href: urls.shortWebGrab, external: false }
          ]
        }
      ]
    },
    manga: {
      eyebrow: "MANGA ÇEVİRİLERİ // TÜRKÇE SERİLER",
      cap: "U",
      restTitle: "mineko & Re:Zero",
      copy:
        "Çevirisini ve balon dizgisini baştan sona hazırladığım Türkçe manga serileri.",
      readLabel: "Türkçe Oku →",
      roleLabel: "Türkçe Çeviri ve Dizgi",
      prevAria: "Önceki manga cildi",
      nextAria: "Sonraki manga cildi",
      items: [
        {
          index: "01",
          ep: "BÖLÜM 1",
          title: "Legend of the Golden Witch",
          subtitle: "ウミネコのナク頃に",
          series: "Umineko When They Cry",
          note:
            "Umineko serisinin Rokkenjima adasında başlayan ilk bölümü. Manga uyarlamasının Türkçe çevirisini ve balon dizgisini hazırladım.",
          cover: "assets/ep1-cover.webp",
          href: urls.mangaEp1
        },
        {
          index: "02",
          ep: "BÖLÜM 2",
          title: "Turn of the Golden Witch",
          subtitle: "ウミネコのナク頃に",
          series: "Umineko When They Cry",
          note:
            "Beatrice'in oyuna katıldığı ve Kızıl Hakikat'in (Red Truth) ilk kez kullanıldığı ikinci bölüm. Manga uyarlamasının Türkçe çeviri ve dizgisini yaptım.",
          cover: "assets/ep2-cover.webp",
          href: urls.mangaEp2
        },
        {
          index: "03",
          ep: "ARK 1",
          title: "A Day in the Capital",
          subtitle: "Re:ゼロから始める異世界生活",
          series: "Re:Zero - Başka Bir Dünyada Sıfırdan Hayat",
          note:
            "Subaru'nun Lugunica başkentindeki ilk zaman döngüsünü anlatan açılış cildini Türkçeye çevirdim.",
          cover: "assets/rezero-cover.jpg",
          href: urls.mangaRezero
        }
      ]
    },
    experience: {
      eyebrow: "HAKKIMDA // DENEYİM VE ARAÇLAR",
      cap: "D",
      restTitle: "eneyim ve kullandığım araçlar.",
      copy:
        "Eğitim geçmişim, çalıştığım işler ve projelerimi geliştirirken kullandığım diller.",
      stackLabel: "KULLANDIĞIM DİLLER VE ARAÇLAR",
      timeline: [
        {
          period: "LİSANS · İNGİLİZCE C1",
          kind: "Eğitim",
          title: "Yeni Medya ve İletişim",
          summary:
            "Dijital yayıncılık, görsel tasarım ve medya üretimi üzerine lisans eğitimi aldım. İleri seviye (C1) İngilizceyle çalışıyorum."
        },
        {
          period: "2024-2025",
          kind: "Post-Prodüksiyon",
          title: "Prodüksiyon ve Altyazı Stajyeri",
          summary:
            "Stüdyo ortamında video kurgu işlerine destek verdim ve İngilizce-Türkçe altyazı çevirileri yaptım."
        },
        {
          period: "2025-GÜNÜMÜZ",
          kind: "Web & SEO",
          title: "Freelance Web ve Dijital Proje Yöneticisi",
          summary:
            "Markalar için hızlı açılan web siteleri kuruyor ve teknik SEO çalışmalarını yürütüyorum."
        },
        {
          period: "DEVAM EDİYOR",
          kind: "Açık Kaynak · Oyun · Yama",
          title: "Bağımsız Yazılım ve Oyun Yerelleştirme",
          summary:
            "Google Play'de yayımlanan, itch.io'da 9× #1'e ulaşan ve Touhou Garakuta'da haber olan Scarlet Survivors, 2D/3D Gensokyo 1:1 atlası, Scarlet Savior, Umineko/Higurashi/RAIDOU Türkçe yamaları ve açık kaynak araçlar geliştirdim."
        }
      ]
    },
    contact: {
      eyebrow: "İLETİŞİM // HESAPLAR VE KISA LİNKLER",
      title: "Bana Ulaş",
      copy:
        "Yazılım işleri, oyun/manga çevirileri veya soruların için aşağıdaki hesaplardan bana yazabilirsin.",
      routesTitle: "KISA LİNKLER (REMILYA.DEV)",
      footerNote: "REMILYA · BAĞIMSIZ YAZILIM, OYUN VE ÇEVİRİ",
      backTop: "Başa Dön ↑",
      socials: [
        {
          label: "GitHub",
          handle: "@Remilya",
          desc: "Umineko TR, Higurashi TR, RAIDOU TR ve açık kaynak kodlar",
          href: urls.github,
          icon: "i-gh"
        },
        {
          label: "X / Twitter",
          handle: "@Remilya356",
          desc: "Yama güncellemeleri ve geliştirici notları",
          href: urls.twitter,
          icon: "i-x-social"
        },
        {
          label: "LinkedIn",
          handle: "İlker Ağırkaya",
          desc: "Web projeleri, medya ve SEO",
          href: urls.linkedin,
          icon: "i-in"
        },
        {
          label: "itch.io",
          handle: "@remilya356",
          desc: "Scarlet Survivors (PC/Web/APK), Neko Pack ve Scarlet Savior VN",
          href: urls.itchProfile,
          icon: "i-game"
        }
      ]
    }
  },
  ja: {
    meta: {
      title: "Remilya | Scarlet Survivors・オープンソース開発・ゲームローカライズ",
      description:
        "Google Play配信中・itch.io 9冠・トルコ人初となる東方我楽多叢誌掲載作『Scarlet Survivors』や幻想郷1:1アトラス、VOICEVOXツールを手掛ける個人開発者Remilyaのポートフォリオ。",
      ogLocale: "ja_JP"
    },
    aria: {
      skipLink: "メインコンテンツへ移動",
      brandLink: "トップへ戻る",
      primaryNav: "メインナビゲーション",
      dotsNav: "ページセクション",
      localeSwitcher: "表示言語",
      languageChanged: "表示言語を日本語に切り替えました"
    },
    brandSubtitle: "開発 · ゲーム · ローカライズ",
    nav: {
      top: "ホーム",
      press: "メディア",
      library: "作品",
      work: "ツール",
      translations: "",
      experience: "経歴",
      contact: "連絡先"
    },
    panelLabels: {
      top: "ホーム",
      press: "メディア",
      library: "作品",
      work: "ツール",
      translations: "",
      experience: "経歴",
      contact: "連絡先"
    },
    hero: {
      pressBanner: {
        badge: "★ itch.io 9冠",
        text: "Google Play配信中 & 東方我楽多叢誌に掲載！",
        meta: "Google Play · itch.io 9冠 · 東方我楽多叢誌",
        cta: "↓"
      },
      kicker: "REMILYA // ソフトウェア · ゲーム · ローカライズ",
      lead:
        "Godot 4によるインディーゲーム、ローカル音声・デスクトップツール、ゲームローカライズを制作しています。",
      sub:
        "東方紅魔郷二次創作『Scarlet Survivors』（Google Play / PC / Steam Deck / Web）、幻想郷 1:1 3Dアトラス、Ren'Py作品『Scarlet Savior』、オープンソースツールを開発。",
      ctaPrimary: "作品を見る",
      ctaSecondary: "GitHub",
      scrollHint: "スクロール または ↓ キーで進む",
      quickLinks: [
        { label: "Google Play", href: urls.shortPlayStore, external: false },
        { label: "Scarlet Survivors", href: urls.scarletSurvivorsItch, external: true },
        { label: "幻想郷 1:1 アトラス", href: urls.gensokyoAtlas, external: false },
        { label: "ひぐらし TR", href: urls.higurashiArchive, external: false },
        { label: "うみねこ TR", href: urls.uminekoArchive, external: false }
      ],
      medallionBadges: [
        { code: "Scarlet Survivors", label: "GOOGLE PLAY · WIN / LINUX / WEB" },
        { code: "Gensokyo 1:1", label: "2D & 3D アトラス" },
        { code: "ひぐらし・うみねこ", label: "トルコ語ローカライズ" }
      ]
    },
    press: {
      eyebrow: "PRESS & RANKINGS · 2026.12",
      cap: "東",
      restTitle: "方我楽多叢誌に掲載！",
      subhead:
        "トルコ人開発者として初掲載。Google Play配信中、さらにitch.ioで9冠を達成しました。",
      outletJp: "東方我楽多叢誌",
      outlet: "TOUHOU GARAKUTA",
      date: "2026.12.06",
      stamp: "号外",
      firstBadge: "★ トルコ人開発者初",
      kind: "プレスリリース",
      gameSub: "東方紅魔郷リスペクト · 完全無料・オフライン弾幕",
      jpHeadline:
        "「東方紅魔郷リスペクトの完全無料・3Dピクセル弾幕サバイバーズ『Scarlet Survivors』v2.0.5公開！日本語完全対応・描き下ろし水彩エンディング＆全15曲アレンジOST収録」",
      summary:
        "東方紅魔郷の二次創作ゲーム『Scarlet Survivors』が東方我楽多叢誌に掲載され、itch.io 9冠達成およびGoogle Play無料配信を開始しました。",
      source: "touhougarakuta.com/news/261206a/",
      cardLink: "掲載記事を開く ↗",
      ctaArticle: "東方我楽多叢誌の記事を読む ↗",
      ctaPlayStore: "Google Play →",
      ctaPlay: "itch.io (PC / Web) →",
      footLinks: [
        { label: "BOOTH (日本) →", href: urls.scarletSurvivorsBooth, external: true },
        { label: "全15曲 OST →", href: urls.scarletSurvivorsOst, external: true },
        { label: "Press Kit (JP) →", href: urls.pressKitJa, external: true }
      ],
      stats: [
        {
          highlight: true,
          value: "itch.io 9冠",
          label: "サバイバー1位 · 弾幕3位"
        },
        {
          value: "Google Play",
          label: "世界177+地域 · 完全無料"
        },
        {
          value: "トルコ人初",
          label: "東方我楽多叢誌 掲載"
        },
        {
          value: "12キャラ・5言語",
          label: "全7面 · 31スペル · 15曲OST"
        }
      ]
    },
    slices: {
      srTitle: "主要プロジェクト",
      compBanner: "プロジェクト一覧 // スライスを選択",
      compInspect: "開く",
      compLaunch: "開く ↗",
      compLaunchPrefix: "開く:",
      scarletPlayAria: "Scarlet Survivors v2.1 - 公式16:9トレーラーを再生",
      scarletVideoTitle: "v2.1 公式 16:9 トレーラー",
      ytPlayAria: "ひぐらしのなく頃に トルコ語パッチ - YouTube動画を再生",
      higuLangLabel: "テキスト言語",
      umiPlayAria: "うみねこのなく頃に トルコ語パッチ - 特別お茶会トレーラーを再生",
      umiLangLabel: "テキスト言語",
      items: [
        {
          k: 1,
          eyebrow: "01 // GODOT 4 弾幕サバイバー（GOOGLE PLAY · PC · DECK · WEB）",
          cap: "S",
          restTitle: "carlet Survivors",
          fullTitle: "Scarlet Survivors",
          shortLabel: "Scarlet Survivors",
          compSub: "Google Play · PC · Web",
          desc:
            "完全無料・オフラインの東方紅魔郷弾幕サバイバーゲーム。Google Play配信中、itch.io 9冠達成。",
          pressLabel: "★ トルコ人初 · 東方我楽多叢誌 掲載記事 ↗",
          pressHref: urls.touhouGarakutaNews,
          pills: [
            "Google Play · Win · Linux · Web",
            "itch.io 9冠 · 弾幕3位",
            "5言語対応 (JP / EN / TR / ES / 中文)"
          ],
          playStoreLabel: "Google Play →",
          playStoreHref: urls.scarletSurvivorsPlayStore,
          primaryLabel: "itch.io 無料プレイ →",
          primaryHref: urls.scarletSurvivorsItch,
          primaryExternal: true,
          extraLinks: [
            { label: "BOOTH →", href: urls.scarletSurvivorsBooth, external: true },
            { label: "Neko Pack + OST ($5) →", href: urls.scarletSurvivorsNekoPack, external: true },
            { label: "16:9トレーラー →", href: urls.scarletSurvivorsTrailer, external: true }
          ]
        },
        {
          k: 2,
          eyebrow: "02 // 2D地図 & THREE.JS 3Dアトラス",
          cap: "G",
          restTitle: "ensokyo 1:1 Interactive Atlas",
          fullTitle: "Gensokyo 1:1 Interactive Atlas",
          shortLabel: "Gensokyo 1:1",
          compSub: "2D & 3D マップ",
          desc:
            "東方Projectの幻想郷を2D絵巻マップとThree.js 3D地形の両方で探索できるインタラクティブ・アトラス。各スポット解説、キャラクター図鑑、二点間の移動ルート・所要時間計算機能を搭載。",
          pills: [
            "2Dスクロール & Three.js 3D",
            "114+エリア & 143キャラ収録",
            "ルート・移動時間計算"
          ],
          primaryLabel: "remilya.dev/Gensokyo を開く →",
          primaryHref: urls.gensokyoAtlas,
          primaryExternal: false,
          secondaryLabel: "素材リポジトリ (GitHub) →",
          secondaryHref: urls.repoGensokyoAssets,
          secondaryExternal: true
        },
        {
          k: 3,
          eyebrow: "03 // 全10作対応 トルコ語ローカライズ",
          cap: "H",
          restTitle: "igurashi When They Cry TR",
          fullTitle: "Higurashi When They Cry TR",
          shortLabel: "Higurashi TR",
          compSub: "全10作 · トルコ語パッチ",
          desc:
            "『ひぐらしのなく頃に 奉・礼・奉+』全10作品をカバーする07th-Mod互換のトルコ語パッチ。ゲーム内画像ローカライズとワンクリック導入インストーラーを同梱。",
          primaryLabel: "remilya.dev/Higurashi を開く →",
          primaryHref: urls.higurashiArchive,
          primaryExternal: false,
          secondaryLabel: "GitHub / インストーラー →",
          secondaryHref: urls.repoHigurashi,
          secondaryExternal: true
        },
        {
          k: 4,
          eyebrow: "04 // EP1〜8 完全対応 トルコ語ローカライズ",
          cap: "U",
          restTitle: "mineko When They Cry TR",
          fullTitle: "Umineko When They Cry TR",
          shortLabel: "Umineko TR",
          compSub: "全8エピソード · トルコ語パッチ",
          desc:
            "『うみねこのなく頃に』出題編・展開編（EP1〜8）を完全翻訳した07th-Mod互換トルコ語パッチ。漢字対応フォント、UI・謎解き画像翻訳、ワンクリック導入ツールを搭載。",
          primaryLabel: "remilya.dev/Umineko を開く →",
          primaryHref: urls.uminekoArchive,
          primaryExternal: false,
          secondaryLabel: "GitHub / インストーラー →",
          secondaryHref: urls.repoUmineko,
          secondaryExternal: true
        },
        {
          k: 5,
          eyebrow: "05 // PC版 · 100% トルコ語ローカライズ",
          cap: "R",
          restTitle: "AIDOU Remastered TR",
          fullTitle: "RAIDOU Remastered TR",
          shortLabel: "RAIDOU TR",
          compSub: "100% トルコ語パッチ",
          desc:
            "PC版向けの100%トルコ語ローカライズパッチ。専用フォントと全ゲームテキストをワンクリックで導入できます。",
          primaryLabel: "GitHub / ダウンロード →",
          primaryHref: urls.repoRaidou,
          primaryExternal: true,
          secondaryLabel: "/Raidou 短縮リンク",
          secondaryHref: urls.shortRaidou,
          secondaryExternal: false
        },
        {
          k: 6,
          eyebrow: "06 // 東方サイコロジカルホラー ノベルゲーム",
          cap: "S",
          restTitle: "carlet Savior",
          fullTitle: "Scarlet Savior",
          shortLabel: "Scarlet Savior",
          compSub: "Ren'Py ノベルゲーム",
          badge: "Ren'Py ノベルゲーム",
          desc:
            "紅魔館を舞台にRen'Pyで制作したサイコロジカルホラー・ビジュアルノベル。日本語フルボイスに加え、日本語・英語・トルコ語の字幕切替に対応。",
          primaryLabel: "itch.ioでダウンロード →",
          primaryHref: urls.itchScarlet,
          primaryExternal: true,
          secondaryLabel: "3Dゲーム素材を見る →",
          secondaryHref: urls.itchProfile,
          secondaryExternal: true
        }
      ]
    },
    work: {
      eyebrow: "オープンソース // GITHUB リポジトリ",
      cap: "オ",
      restTitle: "ープンソースツール",
      copy:
        "ローカルNode.js音声ブリッジ、バニラJSライブラリ、Pythonデスクトップユーティリティ、ブラウザ拡張機能。",
      projects: [
        {
          index: "01",
          accent: "amethyst",
          title: "VOICEVOX Expressive TTS",
          type: "NODE.JS · ローカル TTS ブリッジ",
          summary:
            "ローカルVOICEVOXをSillyTavern・Project AIRI・AIVTuber向けのOpenAI互換TTSエンドポイントとして公開するブリッジ。英語・トルコ語のカタカナ変換と430種以上の表現フレーズに対応。",
          stack: ["Node.js", "VOICEVOX", "TR/EN カタカナ変換", "SillyTavern & AIRI"],
          icon: "i-voice",
          links: [
            { label: "GitHub →", href: urls.repoVoicevox, external: true },
            { label: "/Voicevox", href: urls.shortVoicevox, external: false }
          ]
        },
        {
          index: "02",
          accent: "lavender",
          title: "Scroll-Hero",
          type: "VANILLA JS/ESM · CANVAS プレイヤー",
          summary:
            "FFmpegで抽出したWebP連番フレームを、スクロール連動のHTML5 Canvasバナーとして再生する軽量ライブラリ。外部依存なしの純JavaScript製で、視覚効果の軽減設定にも対応。",
          stack: ["JavaScript (ESM)", "HTML5 Canvas", "WebP連番", "FFmpeg CLI"],
          icon: "i-reel",
          links: [
            { label: "GitHub →", href: urls.repoScrollHero, external: true },
            { label: "/ScrollHero", href: urls.shortScrollHero, external: false }
          ]
        },
        {
          index: "03",
          accent: "violet",
          title: "Watermark-Deksmo",
          type: "PYTHON · デスクトップアプリ (v1.2)",
          summary:
            "大量の画像フォルダへ一括で透かし（ウォーターマーク）を配置できるPython製デスクトップアプリ。プレビュー上で位置をクリック指定し、ページごとのサイズ設定をJSONで保存できます。",
          stack: ["Python 3.10+", "CustomTkinter", "Pillow", "PyInstaller"],
          logo: "assets/logos/watermark-deksmo.webp",
          links: [
            { label: "GitHub →", href: urls.repoWatermark, external: true },
            { label: "/Watermark", href: urls.shortWatermark, external: false }
          ]
        },
        {
          index: "04",
          accent: "orchid",
          title: "Deksmo WebGrab",
          type: "MANIFEST V3 · ブラウザ拡張機能 (v1.3)",
          summary:
            "Webギャラリーの画像を高解像度でフィルタリングし、ドラッグ＆ドロップで並び替えてPDFやZIPアーカイブとして整理できるChrome/Edge向け拡張機能。",
          stack: ["JavaScript", "Manifest V3", "PDF整理", "ZIP一括出力"],
          logo: "assets/logos/deksmo-webgrab.png",
          links: [
            { label: "GitHub →", href: urls.repoScrap, external: true },
            { label: "/WebGrab", href: urls.shortWebGrab, external: false }
          ]
        }
      ]
    },
    manga: {
      eyebrow: "",
      cap: "",
      restTitle: "",
      copy: "",
      readLabel: "",
      roleLabel: "",
      prevAria: "",
      nextAria: "",
      items: []
    },
    experience: {
      eyebrow: "経歴 // 実績と使用技術",
      cap: "経",
      restTitle: "歴・使用技術",
      copy:
        "学歴・実務経験と、開発で日常的に使用している言語・エンジン・ツール。",
      stackLabel: "使用言語・エンジン・ツール",
      timeline: [
        {
          period: "学士 · 英語 C1",
          kind: "学歴",
          title: "ニューメディア＆コミュニケーション学科",
          summary:
            "デジタルパブリッシング、ビジュアルデザイン、メディア制作を専攻。英語（C1レベル）での業務に対応。"
        },
        {
          period: "2024-2025",
          kind: "ポストプロダクション",
          title: "映像制作・字幕インターン",
          summary:
            "スタジオでの映像編集ワークフロー補助および英語〜トルコ語の字幕翻訳を担当。"
        },
        {
          period: "2025-現在",
          kind: "Web & SEO",
          title: "フリーランス Web・デジタルPM",
          summary:
            "クライアント向けに高速な静的・フロントエンドサイトを構築し、テクニカルSEOを運用。"
        },
        {
          period: "進行中",
          kind: "OSS · ゲーム · ローカライズ",
          title: "個人ゲーム開発・ソフトウェア・ローカライズ",
          summary:
            "Google Play配信中・itch.io 9冠・東方我楽多叢誌掲載の『Scarlet Survivors』、幻想郷1:1アトラス、『Scarlet Savior』、ひぐらし・うみねこ・RAIDOUのトルコ語パッチおよびOSSツールを開発。"
        }
      ]
    },
    contact: {
      eyebrow: "連絡先 // リンク & 短縮URL",
      title: "お問い合わせ",
      copy:
        "ソフトウェア開発、ゲーム制作、ローカライズに関するご相談やご連絡は下記アカウントよりお気軽にどうぞ。",
      routesTitle: "短縮リンク (REMILYA.DEV)",
      footerNote: "REMILYA · 個人ソフトウェア・ゲーム開発・ローカライズ",
      backTop: "トップへ戻る ↑",
      socials: [
        {
          label: "GitHub",
          handle: "@Remilya",
          desc: "ひぐらしTR・うみねこTR・RAIDOU TR・OSSリポジトリ",
          href: urls.github,
          icon: "i-gh"
        },
        {
          label: "X / Twitter",
          handle: "@Remilya356",
          desc: "開発進捗・アップデート情報",
          href: urls.twitter,
          icon: "i-x-social"
        },
        {
          label: "LinkedIn",
          handle: "İlker Ağırkaya",
          desc: "Web制作・メディア・SEO",
          href: urls.linkedin,
          icon: "i-in"
        },
        {
          label: "itch.io",
          handle: "@remilya356",
          desc: "Scarlet Survivors (PC/Web/APK)・Neko Pack・Scarlet Savior VN",
          href: urls.itchProfile,
          icon: "i-game"
        }
      ]
    }
  }
};
