// Page sections that live inline in app/page.tsx, app/project/page.tsx and
// components/About.tsx (an async server component that queries Supabase).
// Markup and classes are copied from those files; change them there first.
import Image from "next/image";
import Link from "next/link";
import { SiGithub, SiGrab, SiLinkedin, SiMedium, SiSupabase } from "react-icons/si";
import DashboardPanel from "../../components/DashboardPanel";
import ProjectTimelineCard from "../../components/ProjectTimelineCard";
import SocialLinks from "../../components/SocialLink";
import TextTypeSource from "../../components/TextType";
import WorkCard from "../../components/WorkCard";
import { dashboard } from "./sample";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The site's typewriter; shown finished when the viewer asks for less motion.
export function TextType(props) {
  if (!reducedMotion()) return <TextTypeSource {...props} />;
  const text = Array.isArray(props.text) ? props.text[0] : props.text;
  return <div className={`inline-block whitespace-pre-wrap tracking-tight ${props.className || ""}`}>{text}</div>;
}

export const profileLinks = [
  { url: "https://github.com/kben19", label: "GitHub", icon: <SiGithub size={22} /> },
  { url: "https://www.linkedin.com/in/kelvin-benzali/", label: "LinkedIn", icon: <SiLinkedin size={22} /> },
  { url: "https://medium.com/@kevinesia", label: "Medium", icon: <SiMedium size={22} /> },
];

// app/page.tsx — "Hero"
export function Hero() {
  return (
    <section aria-label="Hero" className="container-max grid items-center gap-10 pb-16 pt-6 md:grid-cols-2 md:gap-12">
      <div className="space-y-6">
        <p className="text-sm sm:text-lg md:text-xl lg:text-2xl font-semibold text-gray-700">
          Senior Software Engineer | <SiGrab role="img" aria-label="Grab" viewBox="0 7.37 24 9.27" className="ml-[0.15em] inline-block aspect-[24/9.27] h-[1.15em] w-auto align-baseline text-[#00B14F]" />
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight tracking-tight">
          Kelvin Benzali
        </h1>
        <div className="text-gray-600">
          <TextType
            text={["Building the Grab driver app and solving problems for the drivers who rely on it every day to earn a living.\n\nOver 7 years of scalable microservices serving millions of users."]}
            typingSpeed={20}
            showCursor={true}
            cursorCharacter="|"
            loop={false}
            pauseDuration={500}
          />
        </div>
        <div className="pt-4">
          <SocialLinks links={profileLinks} />
        </div>
      </div>
      <div className="relative order-first aspect-[4/3] w-full overflow-hidden rounded-2xl border md:order-none md:aspect-[4/3]">
        <Image src="/me-hero.jpeg" alt="Kelvin Benzali at his desk" fill className="object-cover" />
      </div>
    </section>
  );
}

// components/About.tsx — the credit slot it passes to DashboardPanel
export function DashboardCredit() {
  return (
    <div className="flex items-center gap-2">
      <p className="text-xs text-white/40">Powered by Supabase</p>
      <SocialLinks links={[{ url: "https://supabase.com", label: "Supabase", icon: <SiSupabase size={22} /> }]} />
    </div>
  );
}

// components/About.tsx — "About Me:"
export function AboutSection({ data = dashboard }) {
  return (
    <section id="about" className="w-full bg-[#0f1b2a] text-white">
      <div className="container-max py-12 md:py-20 lg:py-36 grid min-w-0 gap-8 md:grid-cols-[5.5fr_4.5fr]">
        <div className="min-w-0 content-center">
          <h2 className="mb-6 text-3xl sm:text-3xl md:text-4xl lg:text-6xl font-bold tracking-tight">About Me:</h2>
          <div className="max-w-prose text-lg lg:text-xl text-white/90 leading-relaxed [&>p>strong]:text-rose-400 [&>p>b]:text-rose-400 content-center">
            <p>
              For me, creating an app is not just solving a problem. It is about the continuity and a{" "}
              <b>meaningful impact</b> that we can bring to others. Technology is constantly evolving, unlocking new
              possibilities that once seemed out of reach. What was once a barrier has now become an <b>enabler</b>.
              <br /><br />
              With the age of <b>AI</b> now unfolding, we can build almost anything we can think of. Suddenly, the only
              boundary left is how far our own creativity and imagination can take us. As engineers, we have the
              opportunity to shape this transformation and I’m determined to be part of the movement driving the next
              era of <b>digital innovation</b>.
            </p>
          </div>
        </div>
        <div className="min-w-0">
          <DashboardPanel {...data} credit={<DashboardCredit />} />
        </div>
      </div>
    </section>
  );
}

export const workCards = [
  {
    featured: true,
    href: "/project",
    title: "Grab",
    period: "Now",
    // The viewBox trims the icon's empty top and bottom
    logo: <SiGrab role="img" aria-label="Grab" viewBox="0 7.37 24 9.27" className="aspect-[24/9.27] h-auto w-[240px] text-[#00B14F] lg:w-[300px]" />,
    summary: "As a Senior Software Engineer in Grab’s Fulfillment team, I develop the Grab driver app and solve the everyday problems drivers face on the road.",
    linkLabel: "View project",
  },
  {
    href: "/project",
    title: "Tokopedia and ByteDance",
    period: "Before",
    logo: (
      <div className="flex flex-col items-start gap-5">
        <Image src="/Tokopedia_Logo.png" alt="Tokopedia" className="h-auto w-[230px] lg:w-[215px] xl:w-[280px]" />
        <Image src="/ByteDance_Logo.png" alt="ByteDance" className="h-auto w-[230px] lg:w-[215px] xl:w-[280px]" />
      </div>
    ),
    summary: "As a Senior Software Engineer at Tokopedia, I built products for its Digital team, then led the migration of its core services to ByteDance Cloud, strengthening reliability and scalability.",
    stats: [
      { value: "300M+", label: "daily trail logs processed" },
      { value: "99%", label: "uptime during flash sales" },
    ],
    linkLabel: "View projects",
  },
];

// app/page.tsx — "Work."
export function WorkSection() {
  return (
    <section id="work" aria-label="Work" className="py-20 md:py-32 w-full">
      <div className="relative container-max">
        <h2 className="font-extrabold tracking-tight relative top-[0.22em] z-20 text-[14vw] sm:text-[12vw] md:text-[10vw]">
          Work<span className="text-black">.</span>
        </h2>
      </div>
      <div className="relative grid lg:grid-cols-[1.6fr_1fr]">
        {workCards.map((c) => <WorkCard key={c.title} {...c} />)}
      </div>
    </section>
  );
}

// app/project/page.tsx — timeline rail geometry
const RAIL_WIDTH = 80;
const DOT_SIZE = 10;
const LINE_WIDTH = 2;
const ROW_GAP = 40;
const LABEL_ROW_HEIGHT = 28;
const DOT_CENTER_Y = LABEL_ROW_HEIGHT / 2;

export function ProjectTimeline({ projects }) {
  return (
    <div className="flex flex-col gap-10">
      {projects.map((p, i) => {
        const showYear = i === 0 || projects[i - 1].year !== p.year;
        const isLast = i === projects.length - 1;
        return (
          <div key={p.id} className="grid grid-cols-1 gap-3 sm:grid-cols-[80px_1fr] sm:gap-6">
            <div className="relative hidden sm:block">
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute z-0 bg-slate-400"
                  style={{ top: DOT_CENTER_Y, left: RAIL_WIDTH - DOT_SIZE / 2 - LINE_WIDTH / 2, width: LINE_WIDTH, height: `calc(100% + ${ROW_GAP}px)` }}
                />
              )}
              <div className="relative z-10 flex items-center justify-end gap-2" style={{ height: LABEL_ROW_HEIGHT }}>
                {showYear && <span className="text-lg font-semibold text-slate-700">{p.year}</span>}
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-slate-700" />
              </div>
            </div>
            <ProjectTimelineCard project={p} />
          </div>
        );
      })}
    </div>
  );
}

// app/project/page.tsx — page heading
export function ProjectPageHeading() {
  return (
    <header className="mb-14">
      <Link href="/" className="hidden text-base font-medium text-gray-600 transition duration-300 hover:text-emerald-600 sm:inline-block">
        ← Back home
      </Link>
      <div className="mt-3 text-center">
        <h1 className="text-4xl font-bold tracking-tight">Tokopedia Projects</h1>
        <p className="mx-auto mt-2 max-w-xl text-gray-500">
          A focused timeline of major initiatives I led or contributed to between 2019 and 2026.
        </p>
      </div>
    </header>
  );
}

// app/page.tsx and app/project/page.tsx — footer
export function Footer() {
  const Tool = ({ children }) => <span className="transition hover:text-emerald-400"><strong>{children}</strong></span>;
  return (
    <footer className="border-t bg-gray-50 py-8">
      <div className="container-max flex flex-col items-center gap-6 text-center">
        <p className="max-w-xl text-sm leading-relaxed text-gray-400">
          Loosely designed in <Tool>Figma</Tool> and coded in <Tool>IntelliJ IDEA</Tool>. Built with <Tool>Next.js</Tool> and{" "}
          <Tool>Tailwind CSS</Tool>, deployed with <Tool>Vercel</Tool> and powered by <strong>Supabase</strong>. All text is set
          in the <Tool>Plus Jakarta Sans</Tool> typeface.
        </p>
        <div className="pt-4">
          <SocialLinks links={profileLinks} />
        </div>
      </div>
    </footer>
  );
}
