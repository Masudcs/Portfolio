// ---------- Data (from CV) ----------
const EXPERIENCE = [
  {
    role: "Software Engineer (iOS)",
    company: "Softzino Technologies · Dhaka, Bangladesh",
    date: "May 2025 – Nov 2026",
    project: "Enterprise Operations Dashboard App (Apple internal, 35,000+ devices)",
    desc: "Contributed to Apple's enterprise retail application, built using a modular Tuist architecture with 9 feature modules and shared core modules. Developed 20+ reusable server-driven widgets and delivered the Review and Approval feature, supporting enterprise authentication, role-based access control, and secure data access.",
    bullets: [
      "Authored a shared SwiftUI design-system and networking Swift Package (SPM) — 25+ reusable components, certificate-pinned networking, and type-safe navigation, adopted by every feature module.",
      "Architected the networking foundation — a generic async/await Moya layer with typed results and reusable backend/DataSource abstractions, secured with TLS and session management.",
      "Led the migration from Combine to Swift Observation — converted 50+ files to @Observable and async/await, simplifying state management.",
      "Designed a custom @Observable navigation router on NavigationStack — added Jetpack-style semantics (popUpTo, launchSingleTop) across 32 typed destinations.",
      "Strengthened enterprise app security – implemented jailbreak detection to block compromised devices from accessing sensitive enterprise data.",
      "Implemented app-wide localization – added multi-language support and locale-aware formatting for dates, numbers, and currencies.",
      "Optimized offline data handling and performance – implemented SwiftData persistence and caching, with Kingfisher downsampling, lazy grids, and pagination for image-heavy catalog.",
      "Developed reusable SwiftUI features using MVVM – applied UseCase and Repository patterns to improve modularity and separation of concerns.",
      "Improved app-wide accessibility – implemented VoiceOver, Dynamic Type, and accessible UI interactions across application screens.",
      "Strengthened application reliability – wrote XCTest unit tests using stubbed dependencies and Given-When-Then naming conventions to validate business logic.",
    ],
    tags: ["SwiftUI", "UIKit", "MVVM", "Tuist", "Moya", "async/await", "Lottie"],
  },
  {
    role: "Associate Software Engineer (iOS)",
    company: "Softzino Technologies · Dhaka, Bangladesh",
    date: "Nov 2022 – Apr 2025",
    project: "Enterprise Retail Store App (Apple internal, 35,000+ devices)",
    desc: "Developed Apple's enterprise retail application using a modular Tuist architecture with 15+ feature modules and shared core and UI layers. Delivered features including barcode scanning, photo and video capture with image markup, audits, surveys, work-order management, replenishment, ordering, training content, and real-time alerts. Shipped 6 features end to end with adaptive iPhone and iPad layouts.",
    bullets: [
      "Bridged UIKit into SwiftUI with UIViewRepresentable - wrapped camera capture and DGCharts, and implemented interactive charts, progress rings, and drag-to-reorder lists using SwiftUIIntrospect.",
      "Raised accessibility and test coverage — added VoiceOver and Dynamic Type across 150+ files and wrote 250+ XCTest unit/UI tests with protocol-based mocks and Given-When-Then naming.",
      "Built offline-capable data flows — implemented Swift Data persistence, auto-save, and caching, while optimizing image-heavy catalogs with Kingfisher downsampling, lazy grids, and pagination.",
      "Validated REST API integrations – tested request/response payloads, authentication, HTTP status codes, and error handling using Postman.",
      "Improved team collaboration and code quality – used Git and GitHub for feature branching, pull requests, code reviews, and version control.",
    ],
    tags: ["SwiftUI", "UIKit", "MVVM", "RxSwift", "Combine", "Tuist", "Core Data", "Moya"],
  },
  {
    role: "Intern Software Engineer (iOS)",
    company: "Softzino Technologies · Dhaka, Bangladesh",
    date: "Jun 2022 – Oct 2022",
    project: "",
    desc: "",
    bullets: [
      "Built SwiftUI screens and reusable components in an MVVM + UseCase/Repository architecture.",
      "Integrated REST APIs with URLSession and Alamofire, handling JSON decoding and error/loading states.",
      "Added VoiceOver and Dynamic Type support to assigned screens.",
      "Wrote XCTest unit tests with stubbed dependencies and Given-When-Then naming.",
      "Worked in Git/GitHub (branches, PRs, code review) and tested APIs with Postman.",
    ],
    tags: ["SwiftUI", "MVVM", "URLSession", "Alamofire", "XCTest"],
  },
];

const PROJECTS = [
  {
    name: "Talkora",
    icon: "💬",
    desc: "SwiftUI messaging app (iOS 17+) with chats, groups, channels, calls, stories, payments, and OTP login with app lock. 14-module Tuist project (~25K LOC) with MVVM (@Observable), protocol-based repositories, swappable mock/stubbed/live backends, and 370+ XCTest unit/UI tests.",
    tags: ["Swift", "SwiftUI", "Observation", "Moya", "Alamofire", "Tuist", "XCTest"],
  },
  {
    name: "SwiftSpree",
    icon: "🛍️",
    desc: "E-commerce iOS app with 17 feature areas: personalized home, voice/visual/barcode search, cart and wishlists, orders and returns, loyalty and rewards, support chat, and a seller dashboard with Charts analytics. Includes biometric auth, local notifications, deep linking, and a protocol-based networking layer with mock clients.",
    tags: ["SwiftUI", "Observation", "Charts", "ARKit", "RealityKit", "MapKit", "App Intents"],
  },
  {
    name: "RidingApps",
    icon: "🚗",
    desc: "SwiftUI ride-hailing app (iOS 17+) with fare negotiation, live trip tracking, in-trip chat, wallet payments, driver earnings, and SOS safety features. MVVM with repository protocols, token-refresh REST client, Keychain-backed trip recording, Bengali localization, and 130 Swift Testing unit tests.",
    tags: ["Swift", "SwiftUI", "Observation", "MapKit", "CoreLocation", "Keychain", "Swift Testing"],
  },
  {
    name: "AI ChatBox",
    icon: "🤖",
    desc: "Native iOS chat app with on-device AI replies via Apple's Foundation Models, persistent SwiftData history with in-memory fallback, and swipe-to-delete conversations. Dev, Staging, and Production build configs with unit tests.",
    tags: ["SwiftUI", "MVVM", "Foundation Models", "SwiftData"],
  },
];

const SKILLS = [
  { label: "Languages", items: ["Swift", "C", "C++", "C#", "Python", "Java", "SQL"] },
  { label: "iOS & Frameworks", items: ["SwiftUI", "UIKit (interop)", "Combine", "Swift Concurrency", "Observation (@Observable)", "SwiftData", "AVFoundation", "MapKit", "CoreLocation", "Localization", "Design Systems"] },
  { label: "Architecture", items: ["MVVM", "Clean Architecture", "SOLID", "Dependency Injection", "Protocol-Oriented Programming"] },
  { label: "Networking & Services", items: ["URLSession", "Alamofire", "Moya", "REST", "TLS certificate pinning", "OAuth 2.0 / OIDC", "Keychain", "Firebase"] },
  { label: "Libraries", items: ["Kingfisher", "DGCharts", "Lottie", "IQKeyboardManager", "SwiftUIIntrospect"] },
  { label: "Tooling", items: ["Tuist", "SPM authoring & publishing", "Xcode", "Instruments", "mise", "Git/GitHub", "Postman"] },
  { label: "Testing", items: ["XCTest", "Swift Testing", "XCUITest", "protocol-based mocking/stubs"] },
];

// ---------- Render ----------
const tagList = (tags) => `<div class="tags">${tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>`;

function renderTimeline() {
  document.getElementById("timeline").innerHTML = EXPERIENCE.map((e) => `
    <div class="tl-item reveal">
      <div class="tl-item__top">
        <span class="tl-item__role">${e.role}</span>
        <span class="tl-item__date">${e.date}</span>
      </div>
      <div class="tl-item__company">${e.company}</div>
      ${e.project ? `<div class="tl-item__project">${e.project}</div>` : ""}
      ${e.desc ? `<p class="tl-item__desc">${e.desc}</p>` : ""}
      <ul class="tl-item__bullets">${e.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
      ${tagList(e.tags)}
    </div>`).join("");
}

function renderProjects() {
  document.getElementById("projects-grid").innerHTML = PROJECTS.map((p) => `
    <article class="project reveal">
      <div class="project__head">
        <h3 class="project__name">${p.name}</h3>
        <span class="project__icon">${p.icon}</span>
      </div>
      <p class="project__desc">${p.desc}</p>
      ${tagList(p.tags)}
    </article>`).join("");
}

function renderSkills() {
  document.getElementById("skills-grid").innerHTML = SKILLS.map((s) => `
    <div class="skill-group reveal">
      <h3>${s.label}</h3>
      ${tagList(s.items)}
    </div>`).join("");
}

// ---------- Interactions ----------
function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); obs.unobserve(en.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
}

function initNav() {
  const nav = document.getElementById("nav");
  const links = document.getElementById("navLinks");
  const burger = document.getElementById("navBurger");
  const progress = document.getElementById("scrollProgress");

  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 10);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (window.scrollY / h) * 100 + "%";
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  burger.addEventListener("click", () => {
    links.classList.toggle("open");
    burger.classList.toggle("open");
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => { links.classList.remove("open"); burger.classList.remove("open"); })
  );
}

function initTheme() {
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));
  toggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderTimeline();
  renderProjects();
  renderSkills();
  initReveal();
  initNav();
  initTheme();
  document.getElementById("year").textContent = new Date().getFullYear();
});
