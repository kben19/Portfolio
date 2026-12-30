// app/page.tsx
import Image from "next/image";
import Header from "../components/Header";
import SocialLinks from "../components/SocialLink";
import WorkCard from "../components/WorkCard";
import Contact from "../components/Contact";
import tokopediaLogo from "../public/Tokopedia_Logo.png";
import bytedanceLogo from "../public/ByteDance_Logo.png";
import { SiGithub, SiGrab, SiLinkedin } from "react-icons/si";
import { FaMedium } from "react-icons/fa6";
import AboutSection from "../components/About";
import { insertEvent } from "../utils/lib/event";
import TextType from '../components/TextType';
import LuminNovel from "../components/LuminNovel";

export default async function HomePage() {
  await insertEvent('/')
  return (
    <>
      <Header links={[
          { href: "#about", label: "About" },
          { href: "#work", label: "Work" },
          { href: "#freelance", label: "Project" },
          { href: "#contact", label: "Contact" },
      ]}/>
      <section
        aria-label="Hero"
        className="container-max grid items-center gap-10 pb-16 pt-6 md:grid-cols-2 md:gap-12"
      >
        {/* Left: text */}
        <div className="space-y-6">
          <p className="text-sm sm:text-lg md:text-xl lg:text-2xl font-semibold text-gray-700">
            Senior Software Engineer |{" "}
            <SiGrab
                role="img"
                aria-label="Grab"
                viewBox="0 7.37 24 9.27"    // trims the icon's empty top and bottom
                className="ml-[0.15em] inline-block aspect-[24/9.27] h-[1.15em] w-auto align-baseline text-[#00B14F]"
            />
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

        {/* Right: photo */}
        <div className="relative order-first aspect-[4/3] w-full overflow-hidden rounded-2xl border md:order-none md:aspect-[4/3]">
          <Image
            src="/me-hero.jpeg"
            alt="Kelvin Benzali at his desk"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>
      </section>

      <AboutSection />

      {/* === Work Section === */}
      <section id="work" aria-label="Work" className="py-20 md:py-32 w-full">
        {/* Big heading, resting just above the panels */}
        <div className="relative container-max">
          <h2 className="font-extrabold tracking-tight relative top-[0.22em] z-20 text-[14vw] sm:text-[12vw] md:text-[10vw]">
            Work<span className="text-black">.</span>
          </h2>
        </div>

        {/* Full-bleed panels: current employer first and larger */}
        <div className="relative grid lg:grid-cols-[1.6fr_1fr]">
          <WorkCard
              featured
              href="/project"
              title="Grab"
              period="Now"
              logo={
                  <SiGrab
                      role="img"
                      aria-label="Grab"
                      viewBox="0 7.37 24 9.27"    // trims the icon's empty top and bottom
                      className="aspect-[24/9.27] h-auto w-[240px] text-[#00B14F] lg:w-[300px]"
                  />
              }
              summary="As a Senior Software Engineer in Grab’s Fulfillment team, I develop the Grab driver app and solve the everyday problems drivers face on the road."
              linkLabel="View project"
          />
          <WorkCard
              href="/project"
              title="Tokopedia and ByteDance"
              period="Before"
              logo={
                  <div className="flex flex-col items-start gap-5">
                      <Image
                          src={tokopediaLogo}
                          alt="Tokopedia"
                          placeholder="blur"
                          className="h-auto w-[230px] lg:w-[215px] xl:w-[280px]"
                      />
                      <Image
                          src={bytedanceLogo}
                          alt="ByteDance"
                          placeholder="blur"
                          className="h-auto w-[230px] lg:w-[215px] xl:w-[280px]"
                      />
                  </div>
              }
              summary="As a Senior Software Engineer at Tokopedia, I built products for its Digital team, then led the migration of its core services to ByteDance Cloud, strengthening reliability and scalability."
              stats={[
                  { value: "300M+", label: "daily trail logs processed" },
                  { value: "99%", label: "uptime during flash sales" },
              ]}
              linkLabel="View projects"
          />
        </div>
      </section>

      <LuminNovel />

      <Contact
        email="kevinesia@gmail.com"
        blurb={
            <>
                I love solving complex problems and designing resilient systems. If you are interested to connect,
                let’s chat — I’m open to collaborations and opportunities.
            </>
        }
        name="Kelvin Benzali"
        location="Jakarta, Indonesia"
        photoSrc="/contact-photo.jpeg"
      />

      {/* === Footer Section === */}
      <footer className="border-t bg-gray-50 py-8">
        <div className="container-max flex flex-col items-center gap-6 text-center">
            {/* === Build Info Section === */}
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
    </>
  );
}
