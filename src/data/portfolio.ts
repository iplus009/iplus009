export type Lang = "en" | "bn";

export interface LocalizedText {
  en: string;
  bn: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  year: string;
  filterKey: "android" | "web" | "systems";
  previewType: "phone" | "browser" | "pdf-ui" | "agent-ui";
  featured?: boolean;
  category: LocalizedText;
  tagline: LocalizedText;
  story: LocalizedText;
  challenge: LocalizedText;
  aiRole: LocalizedText;
  highlights: LocalizedText[];
  stack: string[];
  cover: string | null;
  gallery: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export const PROFILE = {
  name: "Ismail Hossain",
  shortName: "Ismail",
  banglaName: "ইসমাইল",
  banglaFullName: "ইসমাইল হোসেন",
  brand: "iPlus",
  location: { en: "Rajshahi & Dhaka, Bangladesh", bn: "রাজশাহী ও ঢাকা, বাংলাদেশ" },
  timezone: "Asia/Dhaka",
  email: "ismailhossainq08@gmail.com",
  facebook: "https://www.facebook.com/ismail2250",
  github: "https://github.com/iplus009",
  education: {
    degree: {
      en: "Diploma in Electronics Engineering",
      bn: "ডিপ্লোমা ইন ইলেকট্রনিক্স ইঞ্জিনিয়ারিং"
    },
    place: {
      en: "Rajshahi, Bangladesh",
      bn: "রাজশাহী, বাংলাদেশ"
    },
    semester: {
      en: "8th Semester (Final Year)",
      bn: "৮ম সেমিস্টার (শেষ বর্ষ)"
    },
    summary: {
      en: "Studying Electronics Engineering in Rajshahi shaped how I think about real systems, combining hardware discipline, circuits, and testing with modern AI software creation.",
      bn: "রাজশাহীতে ইলেকট্রনিক্স ইঞ্জিনিয়ারিং পড়াশোনা আমাকে বাস্তব সিস্টেম ও হার্ডওয়্যার বুঝতে শিখিয়েছে। সেই ব্যবহারিক চিন্তার সাথে আধুনিক AI মিলিয়ে তৈরি করছি প্রতিদিনের দরকারি অ্যাপ ও সফটওয়্যার।"
    }
  },
  roleLabel: {
    en: "Electronics Student · AI Product Builder",
    bn: "ইলেকট্রনিক্স শিক্ষার্থী · AI প্রোডাক্ট নির্মাতা"
  },
  heroLine1: {
    en: "My ideas & direction.",
    bn: "ভাবনা ও দিকনির্দেশনা আমার।"
  },
  heroLine2: {
    en: "Built with AI.",
    bn: "বাস্তবায়নে AI এজেন্ট।"
  },
  heroSubline: {
    en: "8th semester Electronics Engineering student in Rajshahi building native Android apps, Bangla tools, and fast web platforms by directing modern AI coding agents.",
    bn: "রাজশাহীতে ইলেকট্রনিক্স ইঞ্জিনিয়ারিংয়ের ৮ম সেমিস্টারের শিক্ষার্থী। নিজের বাস্তব প্রয়োজন ও ডিজাইন ভাবনা থেকে AI কোডিং এজেন্টদের সাথে মিলে তৈরি করি অ্যান্ড্রয়েড অ্যাপ, বাংলা টুলস ও ওয়েব প্ল্যাটফর্ম।"
  },
  honestNote: {
    en: "I do not pretend I typed every line of code alone. Every product starts from my real problem, product vision, UI taste, and device testing, built collaboratively with AI agents and open source editors.",
    bn: "আমি দাবি করি না যে প্রতিটি লাইন কোড একা হাতে লিখেছি। প্রতিটি প্রজেক্টের শুরু আমার বাস্তব সমস্যা, আইডিয়া, ডিজাইন রুচি ও ফোনে হাতে কলমে টেস্টিং থেকে, আর কোডিংয়ের কাজটি করি AI এজেন্ট ও ওপেন সোর্স এডিটরের সাথে মিলে।"
  },
  photos: {
    studio: "/images/portraits/ismail-studio.webp",
    direct: "/images/portraits/ismail-direct.jpg",
    avatar: "/images/portraits/ismail-avatar.webp"
  }
} as const;

export const STATS = [
  {
    value: "06",
    label: { en: "Shipped Products", bn: "তৈরি করা প্রোডাক্ট" }
  },
  {
    value: "04",
    label: { en: "Platforms (Android · Desktop · Web · CLI)", bn: "প্ল্যাটফর্ম (Android · Desktop · Web · CLI)" }
  },
  {
    value: "8th",
    label: { en: "Semester · Electronics, Rajshahi", bn: "সেমিস্টার · ইলেকট্রনিক্স, রাজশাহী" }
  },
  {
    value: "100%",
    label: { en: "My Ideas · Built with AI", bn: "নিজস্ব ভাবনা · AI সহযোগে তৈরি" }
  }
] as const;

export const NOW_LIST: LocalizedText[] = [
  {
    en: "Completing my 8th semester in Diploma in Electronics Engineering in Rajshahi.",
    bn: "রাজশাহীতে ডিপ্লোমা ইন ইলেকট্রনিক্স ইঞ্জিনিয়ারিংয়ের ৮ম সেমিস্টার শেষ করছি।"
  },
  {
    en: "Refining Kunjo Drive desktop builds and parallel download reliability.",
    bn: "Kunjo Drive অ্যাপের ডেস্কটপ ভার্সন ও প্যারালাল ডাউনলোড ইঞ্জিন আরও উন্নত করছি।"
  },
  {
    en: "Expanding Keybird themes and smooth Bangla typing tests on physical Android phones.",
    bn: "Keybird কিবোর্ডের নতুন থিম ও আসল অ্যান্ড্রয়েড ফোনে বাংলা টাইপিং আরও স্মুথ করছি।"
  },
  {
    en: "Building faster multi agent product workflows with Antigravity, OpenCode, Zcode, and Claude.",
    bn: "Antigravity, OpenCode, Zcode ও Claude দিয়ে দ্রুততর মাল্টি এজেন্ট প্রোডাক্ট ওয়ার্কফ্লো তৈরি করছি।"
  }
];

export const AI_STACK = {
  editorsAndAgents: [
    "Antigravity",
    "OpenCode",
    "Zcode",
    "Hermes",
    "Codex",
    "OSS Code Editors"
  ],
  aiModels: [
    "Claude",
    "ChatGPT",
    "Gemini",
    "DeepSeek",
    "MiniMax"
  ],
  myRole: [
    {
      step: "01",
      title: { en: "Idea & Real Need", bn: "আইডিয়া ও বাস্তব প্রয়োজন" },
      desc: {
        en: "Every project begins with a daily problem I personally face, from clean Bangla typing to private cloud storage.",
        bn: "প্রতিটি প্রজেক্ট শুরু হয় প্রতিদিনের বাস্তব সমস্যা থেকে, যেমন আরামদায়ক বাংলা টাইপিং কিংবা ব্যক্তিগত ক্লাউড স্টোরেজ।"
      }
    },
    {
      step: "02",
      title: { en: "Product Taste & UX Direction", bn: "ডিজাইন রুচি ও ইউজার ফ্লো" },
      desc: {
        en: "I decide how every screen should look, feel, and respond, choosing tactile craft over generic templates.",
        bn: "প্রতিটি স্ক্রিন কেমন দেখাবে, কীভাবে কাজ করবে এবং ব্যবহার করতে কতটা সহজ লাগবে, সেই সিদ্ধান্তগুলো আমি নিজে নিই।"
      }
    },
    {
      step: "03",
      title: { en: "Multi Agent Execution & QA", bn: "AI পরিচালনা ও ডিভাইস টেস্ট" },
      desc: {
        en: "I direct AI coding agents step by step, catch visual and logic bugs myself, and verify builds on real devices.",
        bn: "একাধিক AI কোডিং এজেন্টকে ধাপে ধাপে গাইড করে কোড তৈরি করি, নিজে বাগ ধরি এবং আসল ফোন ও ব্রাউজারে যাচাই করি।"
      }
    }
  ]
} as const;

export const UI_COPY = {
  navHome: { en: "Home", bn: "হোম" },
  navProjects: { en: "Projects", bn: "প্রজেক্ট" },
  navAbout: { en: "About", bn: "আমার পরিচয়" },
  navContact: { en: "Contact", bn: "যোগাযোগ" },
  navIntro: { en: "Intro", bn: "ইন্ট্রো" },
  doorHint: { en: "Tap the door", bn: "দরজায় ট্যাপ করুন" },
  ctaProjects: { en: "Explore Projects", bn: "প্রজেক্টগুলো দেখুন" },
  ctaAbout: { en: "About & Education", bn: "পরিচয় ও পড়াশোনা" },
  ctaContact: { en: "Get in Touch", bn: "যোগাযোগ করুন" },
  ctaAllProjects: { en: "View All 6 Projects", bn: "সব ৬টি প্রজেক্ট দেখুন" },
  ctaReadCaseStudy: { en: "Read Case Study", bn: "বিস্তারিত দেখুন" },
  ctaBackProjects: { en: "All Projects", bn: "সব প্রজেক্টে ফিরুন" },
  portraitStudio: { en: "Studio", bn: "স্টুডিও" },
  portraitDirect: { en: "Direct", bn: "সরাসরি" },
  featuredKicker: { en: "Featured Work", bn: "নির্বাচিত কাজ" },
  featuredHeading: { en: "Real products built from my ideas.", bn: "নিজস্ব আইডিয়ায় তৈরি বাস্তব সফটওয়্যার।" },
  featuredSub: {
    en: "Three flagship builds across Android, Bangla input, and full stack web. Open any card for the complete story and screenshots.",
    bn: "অ্যান্ড্রয়েড অ্যাপ, বাংলা কিবোর্ড ও ফুল স্ট্যাক ওয়েব নিয়ে আমার প্রধান ৩টি প্রজেক্ট। যেকোনো কার্ডে ক্লিক করে বিস্তারিত গল্প ও স্ক্রিনশট দেখুন।"
  },
  projectsPageKicker: { en: "Portfolio Archive", bn: "প্রজেক্ট আর্কাইভ" },
  projectsPageHeading: { en: "All 6 Shipped Products.", bn: "তৈরি করা সব ৬টি প্রোডাক্ট।" },
  projectsPageSub: {
    en: "Every app and web platform here started from a practical need, directed by me and built with AI coding agents.",
    bn: "এখানকার প্রতিটি অ্যাপ ও ওয়েবসাইট আমার বাস্তব প্রয়োজন ও পরিকল্পনা থেকে তৈরি, যা AI কোডিং এজেন্টদের সাথে মিলে বাস্তবায়ন করেছি।"
  },
  filterAll: { en: "All (6)", bn: "সবগুলো (৬)" },
  filterAndroid: { en: "Android & UI", bn: "অ্যান্ড্রয়েড ও UI" },
  filterWeb: { en: "Web", bn: "ওয়েব" },
  filterSystems: { en: "AI & Tools", bn: "AI ও টুলস" },
  eduKicker: { en: "Education & Background", bn: "শিক্ষা ও পটভূমি" },
  eduHeading: { en: "Electronics Engineering meets AI Software.", bn: "ইলেকট্রনিক্স ইঞ্জিনিয়ারিং ও AI সফটওয়্যারের সমন্বয়।" },
  aboutKicker: { en: "About Ismail", bn: "ইসমাইল সম্পর্কে" },
  aboutHeading: { en: "Hardware roots. AI native builder.", bn: "ইলেকট্রনিক্সের ভিত্তি, সাথে আধুনিক AI প্রোডাক্ট নির্মাণ।" },
  workflowKicker: { en: "Transparent Workflow", bn: "কাজের ধরন" },
  workflowHeading: { en: "Human vision. AI execution.", bn: "মানুষের পরিকল্পনা, AI দিয়ে বাস্তবায়ন।" },
  editorsTitle: { en: "AI Coding Agents & Editors", bn: "ব্যবহৃত AI এজেন্ট ও এডিটর" },
  modelsTitle: { en: "AI Models I Collaborate With", bn: "যেসব AI মডেলের সাথে কাজ করি" },
  caseIdea: { en: "The Idea", bn: "মূল ভাবনা" },
  caseChallenge: { en: "The Challenge", bn: "প্রধান চ্যালেঞ্জ" },
  caseAiRole: { en: "Built with AI", bn: "AI সহযোগে নির্মাণ" },
  caseHighlights: { en: "Key Highlights", bn: "মূল বৈশিষ্ট্য" },
  caseGallery: { en: "App Screenshots", bn: "অ্যাপের স্ক্রিনশট" },
  caseLive: { en: "Visit Live Site", bn: "লাইভ ওয়েবসাইট দেখুন" },
  caseRepo: { en: "View GitHub Code", bn: "গিটহাব কোড দেখুন" },
  caseNext: { en: "Next Project", bn: "পরবর্তী প্রজেক্ট" },
  casePrev: { en: "Previous Project", bn: "আগের প্রজেক্ট" },
  contactKicker: { en: "Collaborations", bn: "একসাথে কাজের সুযোগ" },
  contactHeading: { en: "Have an idea? Let's build something real.", bn: "নতুন কোনো আইডিয়া আছে? চলুন বাস্তবে রূপ দিই।" },
  contactSub: {
    en: "For Android apps, modern websites, or practical AI product experiments, reach out via Email, Facebook, or GitHub.",
    bn: "অ্যান্ড্রয়েড অ্যাপ, আধুনিক ওয়েবসাইট কিংবা AI ভিত্তিক নতুন কোনো প্রজেক্টের জন্য ইমেইল, ফেসবুক বা গিটহাবে যোগাযোগ করুন।"
  },
  copiedLabel: { en: "Email copied", bn: "ইমেইল কপি হয়েছে" },
  sendEmailLabel: { en: "Open Mail App", bn: "মেইল অ্যাপ খুলুন" },
  facebookLabel: { en: "Facebook Profile", bn: "ফেসবুক প্রোফাইল" },
  githubLabel: { en: "GitHub Repositories", bn: "গিটহাব রিপোজিটরি" },
  nowKicker: { en: "Current Focus", bn: "বর্তমান ব্যস্ততা" },
  nowHeading: { en: "What I am working on right now.", bn: "এই মুহূর্তে যেসব কাজ নিয়ে ব্যস্ত আছি।" },
  msgTitle: { en: "Send a Quick Message", bn: "সরাসরি বার্তা পাঠান" },
  msgSub: { en: "Write a short note below and it will open ready to send in your mail app.", bn: "নিচে সংক্ষেপে লিখুন, এক ক্লিকেই আপনার ইমেইল অ্যাপে প্রস্তুত হয়ে যাবে।" },
  msgNameLabel: { en: "Your Name", bn: "আপনার নাম" },
  msgTopicLabel: { en: "Topic", bn: "বিষয়" },
  msgBodyLabel: { en: "Message", bn: "বার্তা" },
  msgSendBtn: { en: "Prepare & Send Email", bn: "ইমেইল পাঠান" },
  cmdPlaceholder: { en: "Jump to page, project, or action...", bn: "পেজ, প্রজেক্ট বা অপশন খুঁজুন..." },
  msgNamePlaceholder: { en: "Your name", bn: "আপনার নাম লিখুন" },
  msgTopicPlaceholder: { en: "Android App / Website / Collaboration", bn: "অ্যান্ড্রয়েড অ্যাপ / ওয়েবসাইট / প্রজেক্ট" },
  msgBodyPlaceholder: { en: "Tell me about your idea...", bn: "আপনার আইডিয়া বা প্রয়োজন সংক্ষেপে লিখুন..." },
  notFoundHeading: { en: "Page not found.", bn: "পেজটি পাওয়া যায়নি।" },
  notFoundBody: { en: "This link does not exist yet. Head back to the portfolio home.", bn: "এই ঠিকানায় কোনো পেজ নেই। মূল পোর্টফোলিওতে ফিরে যান।" },
  notFoundCta: { en: "Back to Portfolio", bn: "হোমপেজে ফিরুন" }
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    slug: "kunjo-drive",
    title: "Kunjo Drive",
    year: "2026",
    filterKey: "android",
    previewType: "phone",
    featured: true,
    category: { en: "Android & Desktop App", bn: "অ্যান্ড্রয়েড ও ডেস্কটপ অ্যাপ" },
    tagline: {
      en: "Private cloud drive built on one shared Kotlin Multiplatform core with fast parallel downloads.",
      bn: "একই Kotlin Multiplatform কোরে তৈরি প্রাইভেট ক্লাউড ড্রাইভ, যেখানে বড় ফাইল দ্রুত ও নিরাপদে ডাউনলোড হয়।"
    },
    story: {
      en: "Most cloud storage apps either compromise privacy or lock files to one platform. I wanted one calm, encrypted drive that feels native on Android while running smoothly on Windows, Linux, and macOS.",
      bn: "বেশিরভাগ ক্লাউড অ্যাপ হয় প্রাইভেসি কমায়, নয়তো এক ডিভাইসে আটকে রাখে। তাই এমন একটি নিজস্ব এনক্রিপ্টেড ড্রাইভ তৈরি করেছি যা অ্যান্ড্রয়েড ফোন ও ডেস্কটপ দুই জায়গাতেই সমানভাবে চলে।"
    },
    challenge: {
      en: "Keep multi gigabyte downloads resumable after network drops while sharing encryption, Room storage, and sync state across four operating systems without relay servers.",
      bn: "কোনো রিলে সার্ভার ছাড়াই ইন্টারনেট বিচ্ছিন্ন হলে বড় ফাইল রিজিউম করা এবং চারটি অপারেটিং সিস্টেমে একই এনক্রিপশন ও স্টোরেজ কোর সচল রাখা।"
    },
    aiRole: {
      en: "Directed multi agent coding sessions across Kotlin Multiplatform, Jetpack Compose, C++ NDK signing, and AGSL shaders while designing every screen and testing on physical Android hardware.",
      bn: "Kotlin Multiplatform, Jetpack Compose, C++ NDK ও AGSL শেডারের কাজগুলো AI কোডিং এজেন্টদের দিয়ে ধাপে ধাপে করিয়েছি এবং প্রতিটি স্ক্রিন নিজের ফোনে পরীক্ষা করেছি।"
    },
    highlights: [
      { en: "Single shared Kotlin core across Android, Windows, Linux, and macOS", bn: "একই Kotlin কোর থেকে Android, Windows, Linux ও macOS সাপোর্ট" },
      { en: "Parallel segmented download engine with instant pause and resume", bn: "পজ ও রিজিউম সুবিধাসহ দ্রুতগতির প্যারালাল ডাউনলোড ইঞ্জিন" },
      { en: "Zero knowledge file privacy backed by native C++ NDK signing", bn: "নেটিভ C++ NDK সাইনিং ও AES এনক্রিপশনসহ সম্পূর্ণ ফাইল নিরাপত্তা" }
    ],
    stack: ["Kotlin Multiplatform", "Jetpack Compose", "Room", "C++ NDK", "AGSL"],
    cover: "/images/projects/kunjo/kunjo-home.webp",
    gallery: [
      "/images/projects/kunjo/kunjo-home.webp",
      "/images/projects/kunjo/kunjo-deck.webp",
      "/images/projects/kunjo/kunjo-files.webp",
      "/images/projects/kunjo/kunjo-settings.webp"
    ],
    repoUrl: "https://github.com/iplus009/KunjoDrive"
  },
  {
    slug: "keybird",
    title: "Keybird",
    year: "2026",
    filterKey: "android",
    previewType: "phone",
    featured: true,
    category: { en: "Bangla Android Keyboard", bn: "বাংলা অ্যান্ড্রয়েড কিবোর্ড" },
    tagline: {
      en: "Fast Bangla first Android keyboard with Avro and InScript layouts, 20 custom themes, and a cloud theme store.",
      bn: "অভ্র ও ইনস্ক্রিপ্ট লেআউট, ২০টি কাস্টম থিম এবং লাইভ ক্লাউড থিম স্টোরসহ দ্রুতগতির বাংলা অ্যান্ড্রয়েড কিবোর্ড।"
    },
    story: {
      en: "Typing Bangla on Android often means dealing with ads, cluttered bars, or laggy themes. Keybird was built to make daily Bangla and English typing clean, responsive, and comfortable.",
      bn: "অ্যান্ড্রয়েডে অনেক বাংলা কিবোর্ডেই বিজ্ঞাপন, বাড়তি টুলবার ও ল্যাগ থাকে। প্রতিদিনের বাংলা ও ইংরেজি টাইপিংকে হালকা, দ্রুত ও আরামদায়ক করতেই Keybird তৈরি করেছি।"
    },
    challenge: {
      en: "Fit four Bangla input layouts, inline translation, one handed mode, 1,979 emojis, and a live Supabase theme store inside a comfortable 292dp keyboard height.",
      bn: "মাত্র ২৯২dp উচ্চতার ভেতরে ৪টি বাংলা লেআউট, ইনলাইন অনুবাদ, ওয়ান হ্যান্ডেড মোড, ১,৯৭৯টি ইমোজি ও লাইভ Supabase থিম স্টোর গুছিয়ে বসানো।"
    },
    aiRole: {
      en: "Planned the keyboard ergonomics, layout switching rules, and 20 theme palettes, collaborating with AI agents to customize AOSP LatinIME and verify unit tests.",
      bn: "কিবোর্ডের মাপ, লেআউট পরিবর্তন ও ২০টি থিমের রঙ নিজে নির্ধারণ করে AI এজেন্টদের সহযোগিতায় AOSP LatinIME কাস্টমাইজ ও টেস্ট সম্পন্ন করেছি।"
    },
    highlights: [
      { en: "Four Bangla layouts including Avro Phonetic and InScript", bn: "অভ্র ফোনেটিক ও ইনস্ক্রিপ্টসহ মোট ৪টি বাংলা টাইপিং লেআউট" },
      { en: "20 crafted themes plus a live Supabase cloud Theme Store", bn: "২০টি নিজস্ব থিম এবং Supabase চালিত লাইভ ক্লাউড থিম স্টোর" },
      { en: "Compact 40dp action bar, one handed mode, and 1,979 emoji picker", bn: "ক্লিন ৪০dp অ্যাকশন বার, ওয়ান হ্যান্ডেড মোড ও ১,৯৭৯ ইমোজি পিকার" }
    ],
    stack: ["Java", "AOSP LatinIME", "Supabase", "Gradle"],
    cover: "/images/projects/keybird/1.png",
    gallery: [
      "/images/projects/keybird/1.png",
      "/images/projects/keybird/2.png",
      "/images/projects/keybird/3.png"
    ],
    repoUrl: "https://github.com/iplus009/iplus-keboard"
  },
  {
    slug: "nazifa-homeohall",
    title: "Nazifa Homeo Hall",
    year: "2026",
    filterKey: "web",
    previewType: "browser",
    featured: true,
    category: { en: "Live Full Stack Web App", bn: "লাইভ ফুল স্ট্যাক ওয়েবসাইট" },
    tagline: {
      en: "Production clinic website featuring live schedule updates, moderated patient reviews, and WhatsApp booking alerts.",
      bn: "চেম্বারের সময়সূচি আপডেট, রোগীদের রিভিউ অনুমোদন এবং তাৎক্ষণিক হোয়াটসঅ্যাপ বুকিং অ্যালার্টসহ লাইভ ক্লিনিক ওয়েবসাইট।"
    },
    story: {
      en: "A local homeopathy clinic needed a dependable website where staff could update chamber hours and approve patient reviews on their own without calling a developer.",
      bn: "একটি বাস্তব হোমিওপ্যাথি ক্লিনিকের জন্য এমন একটি নির্ভরযোগ্য ওয়েবসাইট প্রয়োজন ছিল যেখানে স্টাফরা নিজেরাই চেম্বারের সময় ও রোগীদের রিভিউ পরিচালনা করতে পারবেন।"
    },
    challenge: {
      en: "Deliver fast static page loads on mobile connections while protecting clinic write operations with Supabase Row Level Security and serverless webhooks.",
      bn: "মোবাইল ইন্টারনেটে দ্রুত পেজ লোড বজায় রেখে Supabase RLS ও সার্ভারলেস ওয়ার্কারের মাধ্যমে অ্যাডমিন ডেটা সম্পূর্ণ সুরক্ষিত রাখা।"
    },
    aiRole: {
      en: "Designed the patient booking flow, clinic admin dashboard, and WhatsApp notification pipeline, then built and deployed Astro 5, Supabase, and Cloudflare Workers with AI.",
      bn: "রোগীদের সিরিয়াল নেওয়া, অ্যাডমিন প্যানেল ও হোয়াটসঅ্যাপ নোটিফিকেশন ফ্লো সাজিয়ে AI সহযোগিতায় Astro 5, Supabase ও Cloudflare Workers দিয়ে লাইভ করেছি।"
    },
    highlights: [
      { en: "Running live in production at nazifa-homeohall.cyou", bn: "nazifa-homeohall.cyou ডোমেইনে সরাসরি লাইভ চালু রয়েছে" },
      { en: "Protected clinic admin panel using Supabase Row Level Security", bn: "Supabase RLS দ্বারা সুরক্ষিত প্রাইভেট অ্যাডমিন প্যানেল" },
      { en: "Automated WhatsApp appointment alerts via Cloudflare Workers and Twilio", bn: "Cloudflare Workers ও Twilio দিয়ে তাৎক্ষণিক হোয়াটসঅ্যাপ অ্যালার্ট" }
    ],
    stack: ["Astro 5", "Tailwind 4", "Supabase RLS", "Cloudflare Workers", "Twilio"],
    cover: "/images/projects/nazifa/1.webp",
    gallery: [
      "/images/projects/nazifa/1.webp",
      "/images/projects/nazifa/2.png"
    ],
    liveUrl: "https://nazifa-homeohall.cyou"
  },
  {
    slug: "glass-kit",
    title: "Glass Kit",
    year: "2026",
    filterKey: "android",
    previewType: "phone",
    category: { en: "Android UI Library", bn: "অ্যান্ড্রয়েড UI লাইব্রেরি" },
    tagline: {
      en: "Liquid Glass design system for Jetpack Compose shipping 12 components and real time AGSL refraction shaders.",
      bn: "১২টি রেডি কম্পোনেন্ট ও রিয়েল টাইম AGSL রিফ্র্যাকশন শেডারসহ Jetpack Compose এর Liquid Glass ডিজাইন সিস্টেম।"
    },
    story: {
      en: "Instead of rewriting custom glass shaders in every new Android app, I packaged my liquid glass visual style into a reusable Compose library with a single command setup CLI.",
      bn: "প্রতিটি নতুন অ্যান্ড্রয়েড অ্যাপে বারবার জটিল গ্লাস শেডার না লিখে, নিজের পছন্দের লিকুইড গ্লাস ডিজাইনগুলোকে একটি রিইউজেবল Compose লাইব্রেরি ও CLI টুলে রূপ দিয়েছি।"
    },
    challenge: {
      en: "Run smooth AGSL optical refraction on Android 13 and newer while falling back cleanly to translucent surfaces on older Android releases without crashes.",
      bn: "অ্যান্ড্রয়েড ১৩ বা তার পরের ভার্সনে স্মুথ AGSL রিফ্র্যাকশন চালানো এবং পুরনো অ্যান্ড্রয়েড ফোনে ক্র্যাশ ছাড়াই পরিষ্কার ট্রান্সলুসেন্ট ফলব্যাক রাখা।"
    },
    aiRole: {
      en: "Specified the 12 component tokens, surface highlights, and CLI setup workflow, pairing with AI coding agents to ship the AAR artifact, 11 unit tests, and Android 16 checks.",
      bn: "১২টি কম্পোনেন্টের ডিজাইন টোকেন ও CLI ব্যবহারবিধি ঠিক করে AI এজেন্টদের সাথে AAR প্যাকেজ ও ১১টি ইউনিট টেস্ট তৈরি করে অ্যান্ড্রয়েড ১৬ ফোনে যাচাই করেছি।"
    },
    highlights: [
      { en: "12 reusable Liquid Glass components for Jetpack Compose", bn: "Jetpack Compose এর জন্য ১২টি রেডিমেড লিকুইড গ্লাস কম্পোনেন্ট" },
      { en: "Single command Node CLI installer and MavenLocal AAR build", bn: "এক কমান্ডের Node CLI ইনস্টলার ও MavenLocal AAR প্যাকেজ" },
      { en: "11 unit tests verified on physical Android 16 hardware", bn: "১১টি ইউনিট টেস্ট ও আসল অ্যান্ড্রয়েড ১৬ ডিভাইসে পরীক্ষিত" }
    ],
    stack: ["Kotlin", "Jetpack Compose", "AGSL", "Node CLI"],
    cover: "/images/projects/glasskit/1.png",
    gallery: [
      "/images/projects/glasskit/1.png",
      "/images/projects/glasskit/2.png",
      "/images/projects/glasskit/3.png"
    ],
    repoUrl: "https://github.com/boname03/iplus-glass-kit"
  },
  {
    slug: "paper-plan",
    title: "Paper Plane by iPlus",
    year: "2026",
    filterKey: "systems",
    previewType: "pdf-ui",
    category: { en: "Offline Android Utility", bn: "অফলাইন অ্যান্ড্রয়েড টুল" },
    tagline: {
      en: "Offline Android PDF utility for merging, splitting, and rotating documents without uploading files anywhere.",
      bn: "কোনো সার্ভারে ফাইল আপলোড না করেই সম্পূর্ণ অফলাইনে PDF মার্জ, স্প্লিট ও রোটেট করার নিরাপদ অ্যান্ড্রয়েড অ্যাপ।"
    },
    story: {
      en: "Students and office users often upload private IDs and forms to unknown web PDF tools. Paper Plane processes every page locally on the phone and leaves original files untouched.",
      bn: "শিক্ষার্থী ও অফিসের অনেকেই জরুরি ডকুমেন্ট অচেনা অনলাইন PDF সাইটে আপলোড করেন। Paper Plane ফোনের ভেতরেই সম্পূর্ণ অফলাইনে কাজ করে এবং মূল ফাইল অক্ষত রাখে।"
    },
    challenge: {
      en: "Process large multi page PDFs on budget Android phones without running out of memory by streaming read only Storage Access Framework descriptors into atomic temp writes.",
      bn: "কম র‍্যামের ফোনেও বড় PDF ফাইল মেমোরি ক্র্যাশ ছাড়া প্রসেস করার জন্য রিড অনলি SAF স্ট্রিমিং ও নিরাপদ টেম্প ফাইল রাইট ব্যবহার করা।"
    },
    aiRole: {
      en: "Defined the clean Material 3 utility flow and file safety rules, guiding AI agents through PDFBox Android streaming implementation and real document edge cases.",
      bn: "সহজ Material 3 ইন্টারফেস ও ফাইল সুরক্ষার নিয়মগুলো নির্ধারণ করে AI এজেন্টদের সাথে PDFBox Android স্ট্রিমিং ও বাস্তব ডকুমেন্ট টেস্ট সম্পন্ন করেছি।"
    },
    highlights: [
      { en: "100% offline processing with zero internet permission", bn: "১০০% অফলাইন প্রসেসিং, অ্যাপে কোনো ইন্টারনেট পারমিশন নেই" },
      { en: "Read only source file protection with atomic output writes", bn: "মূল ফাইল অপরিবর্তিত রেখে নিরাপদ টেম্প ফাইল আউটপুট" },
      { en: "Focused Material 3 merge, split, and page rotation tools", bn: "সহজ Material 3 ডিজাইনে দ্রুত মার্জ, স্প্লিট ও পেজ রোটেট" }
    ],
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "PDFBox Android", "SAF"],
    cover: null,
    gallery: [],
    repoUrl: "https://github.com/iplus009/iplus009-paper-plan-"
  },
  {
    slug: "dishari",
    title: "Dishari",
    year: "2026",
    filterKey: "systems",
    previewType: "agent-ui",
    category: { en: "AI Agent Workspace", bn: "AI এজেন্ট ওয়ার্কস্পেস" },
    tagline: {
      en: "Local first dashboard that maps AI coding agents, shared rules, skills, and project handoffs in one place.",
      bn: "একাধিক AI কোডিং এজেন্ট, রুলস, স্কিল ও প্রজেক্ট হ্যান্ডঅফ এক জায়গায় গুছিয়ে রাখার লোকাল ফার্স্ট ড্যাশবোর্ড।"
    },
    story: {
      en: "Working across Antigravity, OpenCode, Zcode, Hermes, and Codex meant tracking prompts, rules, and progress across many folders. Dishari organizes that multi agent workflow on one clear board.",
      bn: "প্রতিদিন Antigravity, OpenCode, Zcode, Hermes ও Codex নিয়ে কাজ করতে গিয়ে সব রুলস ও প্রজেক্টের অগ্রগতি এক নজরে দেখার প্রয়োজন থেকেই Dishari তৈরি করা।"
    },
    challenge: {
      en: "Keep agent responsibilities, skill inventories, and handoff states clear and fast to browse without relying on a paid cloud database.",
      bn: "কোনো পেইড ক্লাউড ডেটাবেস ছাড়াই সব AI এজেন্টের দায়িত্ব, স্কিল তালিকা ও কাজের অবস্থা পরিষ্কারভাবে সাজিয়ে রাখা।"
    },
    aiRole: {
      en: "Designed the command center layout and agent role structure myself, collaborating with AI editors to ship the static dashboard on GitHub Pages.",
      bn: "কমান্ড সেন্টারের লেআউট ও এজেন্ট রোল কাঠামো নিজে পরিকল্পনা করে AI এডিটরের সাহায্যে GitHub Pages এ লাইভ প্রকাশ করেছি।"
    },
    highlights: [
      { en: "Static web command center live on GitHub Pages", bn: "GitHub Pages এ প্রকাশিত দ্রুতগতির স্ট্যাটিক কমান্ড সেন্টার" },
      { en: "Tracks multi agent roles, custom skills, and handoffs", bn: "একাধিক AI এজেন্টের রোল, স্কিল ও প্রজেক্ট হ্যান্ডঅফ ট্র্যাকিং" },
      { en: "Zero server cost with a lightweight local first structure", bn: "কোনো সার্ভার খরচ ছাড়াই হালকা ও পরিষ্কার লোকাল ফার্স্ট কাঠামো" }
    ],
    stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    cover: null,
    gallery: [],
    liveUrl: "https://iplus009.github.io/dishari/",
    repoUrl: "https://github.com/iplus009/dishari"
  }
];
