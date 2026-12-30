// Sample content for previews. Dashboard figures are a snapshot of the public
// dashboard on kelvinbenzali.com taken 30 December 2026; production reads Supabase.
export const dashboard = {
  visitors: [
    { label: "Visitors", value: 105, delta: "-19%", deltaTone: "bad" },
    { label: "Page Views", value: 166, delta: "6%", deltaTone: "good" },
  ],
  series: {
    dates: ["Nov 30", ...Array.from({ length: 30 }, (_, i) => `Dec ${i + 1}`)],
    visitors: [4, 5, 3, 3, 1, 5, 1, 1, 6, 10, 7, 1, 1, 4, 5, 1, 1, 3, 3, 4, 2, 4, 3, 5, 5, 2, 9, 7, 2, 4, 2],
    pageViews: [5, 7, 3, 3, 1, 6, 1, 1, 9, 13, 11, 1, 1, 5, 7, 4, 1, 9, 5, 6, 2, 4, 3, 5, 8, 3, 18, 7, 2, 12, 3],
  },
  countries: [
    { code: "US", name: "United States", visitors: 53, pageViews: 53, uniqueVisitors: 29 },
    { code: "ID", name: "Indonesia", visitors: 14, pageViews: 14, uniqueVisitors: 13 },
    { code: "GB", name: "United Kingdom", visitors: 14, pageViews: 14, uniqueVisitors: 3 },
    { code: "CN", name: "China", visitors: 12, pageViews: 12, uniqueVisitors: 8 },
    { code: "IN", name: "India", visitors: 12, pageViews: 12, uniqueVisitors: 2 },
    { code: "DE", name: "Germany", visitors: 12, pageViews: 12, uniqueVisitors: 6 },
    { code: "SG", name: "Singapore", visitors: 5, pageViews: 5, uniqueVisitors: 5 },
  ],
  devices: [{ name: "desktop", visitors: 119 }, { name: "mobile", visitors: 47 }],
  browsers: [
    { name: "Chrome", visitors: 126 },
    { name: "Safari", visitors: 17 },
    { name: "Microsoft Edge", visitors: 13 },
    { name: "Firefox", visitors: 7 },
  ],
  os: [
    { name: "windows", visitors: 66, pageViews: 66, uniqueVisitors: 45 },
    { name: "macos", visitors: 46, pageViews: 46, uniqueVisitors: 30 },
    { name: "android", visitors: 39, pageViews: 39, uniqueVisitors: 19 },
    { name: "linux", visitors: 14, pageViews: 14, uniqueVisitors: 11 },
  ],
  referrers: [
    { name: "https://www.google.com/", visitors: 18 },
    { name: "https://l.instagram.com/", visitors: 3 },
    { name: "https://www.linkedin.com/", visitors: 1 },
  ],
};

// Two entries from app/project/page.tsx, copied as published.
export const projects = [
  {
    id: "2025-toko-migration",
    year: 2025,
    month: "Q1",
    title: "Cloud Migration — Migration Tokopedia Digital Core Service",
    role: "Senior Software Engineer — Tokopedia Digital",
    subtitle:
      "Directed the full-lifecycle migration of the digital core service to ByteDance Cloud, and rebuilt its distributed tracing and alerting pipeline.",
    status: { label: "Successful Migration With 99% Availability" },
    metrics: [
      { value: "50%+", label: "MTTR Reduction" },
      { value: "80%", label: "Fewer False-Positive Alerts" },
      { value: "~20%", label: "Infrastructure Cost Reduction" },
    ],
    bullets: [
      "Rebuilt the distributed tracing and alerting pipeline, eliminating alert fatigue and freeing up engineering time for product development.",
      "Directed the full-lifecycle migration of business-critical Go microservices and deep data dependencies from GCP to ByteDance Cloud on Kubernetes without impacting active SLOs.",
      "Raised automated test coverage by 30% and introduced a blameless post-mortem process, reducing repeat incidents.",
    ],
    techGroups: [
      { category: "Languages & Protocols", items: ["Go", "gRPC"] },
      { category: "Infrastructure & Cloud", items: ["Docker", "Kubernetes", "Nginx", "GCP", "AWS"] },
      { category: "Database & Messaging", items: ["Postgresql", "mysql", "Redis", "NSQ"] },
    ],
    links: [{ label: "Tokopedia Digital App", href: "https://www.tokopedia.com/top-up-tagihan" }],
    images: [{ src: "/projects/cloud_migration.png", alt: "Cloud Server Migration", width: 1024, height: 547 }],
  },
  {
    id: "2024-toko-sandbox",
    year: 2024,
    month: "Q4",
    title: "Toko Sandbox — CI/CD‑Gated Test Environment (Shift‑Left)",
    role: "Senior Software Engineer — Tokopedia Travel",
    subtitle:
      "Proposed and led the design of a self‑service sandbox simulator which established a reliable testing environment.",
    status: { label: "Improved Test Coverage And Automated Testing" },
    metrics: [
      { value: "~40–50%", label: "Faster Integration/Regression Testing" },
      { value: "~30%", label: "Increased Test Coverage" },
    ],
    bullets: [
      "Initiated and delivered a self-service sandbox to simulate multi-service dependencies at scale.",
      "Integrated with CI/CD pipelines to enable automated integration and regression testing, improving release confidence across services.",
    ],
    techGroups: [
      { category: "Languages & Protocols", items: ["Go", "REST API"] },
      { category: "Infrastructure & Cloud", items: ["Docker", "Kubernetes", "CICD"] },
      { category: "Database & Messaging", items: ["Postgresql", "Redis"] },
    ],
    images: [{ src: "/projects/enterprise_sanbox_tools.png", alt: "Sandbox Simulator Illustration", width: 1408, height: 768 }],
  },
];
