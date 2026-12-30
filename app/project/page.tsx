import Link from "next/link";
import Header from "../../components/Header";
import ProjectTimelineCard, { Project } from "../../components/ProjectTimelineCard";
import SocialLinks from "../../components/SocialLink";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { FaMedium } from "react-icons/fa6";
import { insertEvent } from "../../utils/lib/event";

const projects: Project[] = [
    {
        id: "2026-shop-audit-trail",
        year: 2026,
        month: "Q1",
        title: "Audit Trail Data Infrastructure for Shop Products",
        role: "Senior Software Engineer — Tokopedia Shop",
        subtitle:
            "Designed and built an end-to-end audit trail infrastructure after the Shop team took over the product listing flow, so every product event changes, additions, and mutations could be traced at the atomic event level for root-cause investigation. Sole author of the system design and documentation from ideation to realization, and owner of both backend development and QA for the service.",
        metrics: [
            { value: "2B+", label: "Audit Events Capacity" },
            { value: "300M+", label: "Daily Trail Logs Processed" },
            { value: "50%+", label: "MTTR Reduction" },
        ],
        bullets: [
            "Logged every product event changes, additions, and mutations into an Elasticsearch index via a consumer message queue spanning multiple microservices across the product events flow.",
            "Propagated a LogID through context headers across all upstream microservices so a single event transaction could be traced end-to-end without any missed events, and introduced multi-datacenter high availability for the Elasticsearch datastore in latest version for added resiliency.",
            "Designed a data retention plan to sustainably manage the massive size volume of audit events ingested every day.",
            "Addressed the observability gap introduced by that retention plan with a compacted persistent storage layer, letting the service analyze a persistence historical product logs even after raw events expired.",
        ],
        techGroups: [
            { category: "Languages & Protocols", items: ["Go"] },
            { category: "Database & Messaging", items: ["Elasticsearch", "Message Queue"] },
        ],
        images: [
            { src: "/projects/audit_trail.png", alt: "Audit Trail Shop Product", width: 1024, height: 547 },
        ],
    },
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
        links: [
            { label: "Tokopedia Digital App", href: "https://www.tokopedia.com/top-up-tagihan"}
        ],
        images: [
            { src: "/projects/cloud_migration.png", alt: "Cloud Server Migration", width: 1024, height: 547 },
        ],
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
        links: [],
        images: [
            { src: "/projects/enterprise_sanbox_tools.png", alt: "Sandbox Simulator Illustration", width: 1408, height: 768 },
            { src: "/projects/tokopedia-flight.png", alt: "Tokopedia Flight Page", width: 700, height: 621},
        ],
    },
    {
        id: "2019-sobat-dashboard",
        year: 2019,
        month: "Q3",
        title: "Mitra App & Sobat Dashboard",
        role: "Software Engineer — Tokopedia Mitra",
        subtitle:
        "Built and scaled Mitra App and Sobat Dashboard, Tokopedia's merchant onboarding and analytics platform for independent sellers, from the ground up.",
        metrics: [
            { value: "90%", label: "Faster Merchant Onboarding" },
            { value: "99%", label: "Uptime During Flash Sales" },
            { value: "2x", label: "Deployment Frequency" },
        ],
        bullets: [
            "Built an automated merchant onboarding pipeline, cutting manual onboarding time by 90% and supporting 100+ new merchants onboarded per month.",
            "Sustained 99% uptime across high-availability microservice clusters during flash-sale traffic spikes, using Redis-based caching and a queue system to absorb high traffic load.",
            "Led the refactor of legacy monolithic services into domain-driven microservices, reducing incident count by more than half while doubling deployment frequency.",
        ],
        techGroups: [
            { category: "Languages & Protocols", items: ["Go", "Svelte"] },
            { category: "Infrastructure & Cloud", items: ["Docker", "GCP"] },
            { category: "Database & Messaging", items: ["Postgres", "Redis", "NSQ"] },
        ],
        images: [
            { src: "/projects/mitra-page.jpeg", alt: "Mitra Tokopedia App", width: 539, height: 806 },
        ],
    },
];

// Per-row timeline rail geometry — keep in sync with the connector math below.
// The year sits beside the dot (not stacked above it) so the connector line
// runs straight down the dot's own axis without a label ever crossing it.
const RAIL_WIDTH = 80;
const DOT_SIZE = 10;
const LINE_WIDTH = 2;
const ROW_GAP = 40; // must match the flex column gap (gap-10 = 2.5rem)
const LABEL_ROW_HEIGHT = 28; // dot + year are vertically centered within this
const DOT_CENTER_Y = LABEL_ROW_HEIGHT / 2;

export default async function ProjectPage() {
    await insertEvent('/project')
    return (
        <div className="min-h-screen bg-[#f3f3f3]">
            <Header links={[
                { href: "/", label: "Home" },
                { href: "/#about", label: "About" },
                { href: "/#work", label: "Work" },
                { href: "/#freelance", label: "Project" },
                { href: "/#contact", label: "Contact" },
            ]} sticky/>
            <main className="container-max py-12">
                <header className="mb-14">
                    <Link
                        href="/"
                        className="hidden text-base font-medium text-gray-600 transition duration-300 hover:text-emerald-600 sm:inline-block"
                    >
                        ← Back home
                    </Link>
                    <div className="mt-3 text-center">
                        <h1 className="text-4xl font-bold tracking-tight">Tokopedia Projects</h1>
                        <p className="mx-auto mt-2 max-w-xl text-gray-500">
                            A focused timeline of major initiatives I led or contributed to between 2019 and 2026.
                        </p>
                    </div>
                </header>

                <div className="flex flex-col gap-10">
                    {projects.map((p, i) => {
                        const showYear = i === 0 || projects[i - 1].year !== p.year;
                        const isLast = i === projects.length - 1;
                        return (
                            <div key={p.id} className="grid grid-cols-1 gap-3 sm:grid-cols-[80px_1fr] sm:gap-6">
                                {/* Rail column — hidden on mobile, the card's own date chip already shows the year, and the fixed 80px column left too little room for the card content. */}
                                <div className="relative hidden sm:block">
                                    {!isLast && (
                                        <span
                                            aria-hidden="true"
                                            className="absolute z-0 bg-slate-400"
                                            style={{
                                                top: DOT_CENTER_Y,
                                                left: RAIL_WIDTH - DOT_SIZE / 2 - LINE_WIDTH / 2,
                                                width: LINE_WIDTH,
                                                // No "- DOT_CENTER_Y" here: the bottom edge must land at
                                                // 100% + ROW_GAP so it reaches the NEXT row's dot exactly
                                                // (which sits DOT_CENTER_Y px into that row) — subtracting
                                                // it back out just short-changes the line by that amount.
                                                height: `calc(100% + ${ROW_GAP}px)`,
                                            }}
                                        />
                                    )}
                                    <div
                                        className="relative z-10 flex items-center justify-end gap-2"
                                        style={{ height: LABEL_ROW_HEIGHT }}
                                    >
                                        {showYear && (
                                            <span className="text-lg font-semibold text-slate-700">
                                                {p.year}
                                            </span>
                                        )}
                                        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-slate-700" />
                                    </div>
                                </div>

                                <ProjectTimelineCard project={p} />
                            </div>
                        );
                    })}
                </div>
            </main>

            {/* === Footer Section === */}
            <footer className="border-t bg-gray-50 py-8">
                <div className="container-max flex flex-col items-center gap-6 text-center">
                    <p className="max-w-xl text-sm leading-relaxed text-gray-400">
                        Loosely designed in <span className="transition hover:text-emerald-400"><strong>Figma</strong></span> and coded in
                        <span className="transition hover:text-emerald-400"><strong> IntelliJ IDEA</strong></span>. Built with
                        <span className="transition hover:text-emerald-400"><strong> Next.js</strong></span> and <span className="transition hover:text-emerald-400"><strong>Tailwind CSS</strong></span>, deployed with
                        <span className="transition hover:text-emerald-400"><strong> Vercel</strong></span> and powered by<strong> Supabase</strong>. All text is set in the <span className="transition hover:text-emerald-400"><strong>Plus Jakarta Sans</strong></span> typeface.
                    </p>
                    <div className="pt-4">
                        <SocialLinks links={[
                            {
                                url: "https://github.com/kben19",
                                label: "GitHub",
                                icon: <SiGithub size={22} />,
                            },
                            {
                                url: "https://www.linkedin.com/in/kelvin-benzali/",
                                label: "LinkedIn",
                                icon: <SiLinkedin size={22} />,
                            },
                            {
                                url: "https://medium.com/@kevinesia",
                                label: "Medium",
                                icon: <FaMedium size={28}/>,
                            },
                        ]} />
                    </div>
                </div>
            </footer>
        </div>
    );
}
