import Link from "next/link";
import Image from "next/image";
import ExternalLink from "@/components/ExternalLink";
import PageHero from "@/components/PageHero";
export default function Home() {
  type FeaturedWork = {
    title: string;
    tech: string;
    description: string;
    image?: string;
    mobileImage?: string;
    alt?: string;
    caseStudy: string;
    github?: string;
    liveSite?: string;
    inProgress?: boolean;
  };
  const heroSkills = ["React", "TypeScript", "Next.js", "WCAG 2.1 AA"];
  const stack = [
    {
      title: "Front end",
      items: [
        "React",
        "TypeScript",
        "Next.js",
        "JavaScript",
        "HTML and CSS",
        "Bootstrap",
        "Tailwind CSS",
      ],
    },
    {
      title: "Accessibility",
      items: [
        "WCAG 2.1 AA",
        "Semantic HTML",
        "Keyboard access",
        "Colour contrast",
        "Automated auditing",
      ],
      highlight: true,
    },
    {
      title: "Back end and data",
      items: [
        "PHP",
        "Node.js and Express",
        "REST APIs",
        "Python",
        "MySQL",
        "PostgreSQL",
        "MongoDB",
      ],
    },
    {
      title: "Ways of working",
      items: [
        "Git and GitHub",
        "GitHub Actions",
        "Jest",
        "Jira and Agile sprints",
        "Code review",
      ],
    },
  ];
  const featured: FeaturedWork[] = [
    {
      title: "Sleektyne Home Services",
      tech: "Next.js · TypeScript · Tailwind CSS · Leaflet",
      description:
        "A fast, accessible website for a plumbing and heating business. A postcode checker tells customers if they're covered, and the homepage search opens a quote form already filled in.",
      image: "/images/sleektyne.png",
      alt: "Sleektyne homepage hero: the heading “Plumbing & Heating Engineers across Northumberland and Tyneside” on a deep blue panel, with a service dropdown, a postcode box and a yellow Search button, quick links for four services, and a white radiator on the right.",
      caseStudy: "/projects#sleektyne",
      github: "https://github.com/ifeanyiukiwe/sleektyne",
      liveSite: "https://sleektyne.vercel.app",
    },
    {
      title: "Redaction Assistant",
      tech: "Python · FastAPI · pytest · Next.js · TypeScript · Tailwind · GitHub Actions",
      description:
        "A tool that helps caseworkers find personal data in documents and review every suggestion before release, built test-first with CI on every push.",
      image: "/images/rs.png",
      mobileImage: "/images/redaction-assistant-1.png",
      alt: "Redaction Assistant after a search: 3 possible items of personal data found in a sample document. The phone number and email address have been accepted and blacked out, the postcode has been rejected, and the redacted text is shown underneath with a Copy button.",
      caseStudy: "/projects#redaction-assistant",
      github: "https://github.com/ifeanyiukiwe/redaction-assistant",
      liveSite: "https://redaction-assistant.vercel.app",
    },
    {
      title: "WebAudit",
      tech: "PHP 8.2 · MySQL · JavaScript · Chart.js",
      description:
        "An accessibility auditing tool that checks a page against WCAG 2.1 AA, explains each issue with a fix, and tracks scores over time. It became the basis of my dissertation.",
      image: "/images/dashboard.png",
      alt: "WebAudit dashboard showing 3 audits run, 33 critical issues, an average score of 63 and 1 project; a score trend rising from 0 to 100 then 89 across three runs; a doughnut chart of issues by severity; and a recent audits table for gov.uk (89), the W3C demo “after” page (100) and the W3C demo “before” page (0)",
      caseStudy: "/projects#webaudit",
      github: "https://github.com/ifeanyiukiwe/webaudit",
    },
    {
      title: "North East Places",
      tech: "SvelteKit · TypeScript · MapLibre GL JS · Vitest",
      description:
        "An accessible map of North East towns. The map and the place list stay in sync, the list gives keyboard and screen-reader users an equal alternative, and the search is covered by unit tests.",
      image: "/images/north-east-places1.png",
      alt: "North East Places: a street map zoomed in on Hartlepool with its popup open, beside a search box showing 10 places found and Hartlepool highlighted in the list.",
      caseStudy: "/projects#north-east-places",
      github: "https://github.com/ifeanyiukiwe/north-east-places",
      liveSite: "https://north-east-places.vercel.app",
    },
    {
      title: "Padfect Store",
      tech: "PHP · MySQL · JavaScript · HTML · CSS",
      description:
        "My highest-scoring MSc project: a full PHP shop with secure login, product search, cart, checkout and an admin dashboard for orders.",
      image: "/images/e-commerce.png",
      alt: "Padfect Store home page: a purple navigation bar with Home, Product, Cart, Search, Contact, Resources, Login and Admin links, above a photo of a white game controller on a bowl of tortilla chips, with the heading “Everything Game”, the tagline “Fascinating. Fun. Affordable.” and a Shop Now button.",
      caseStudy: "/projects#padfect",
      github: "https://github.com/ifeanyiukiwe/msc-ecommerce",
    },
    {
      title: "Infinisculpt",
      tech: "React · Node.js · Express · MongoDB",
      description:
        "A booking platform I built and launched for a local beauty business: a five-step booking journey, a REST API that checks for overlapping appointments, and a secure admin area.",
      image: "/images/infinisculpt1.png",
      alt: "Infinisculpt home page: a navigation bar with the IS Sculpt logo, a 24-hour badge and Book, Express, Gallery and Find Us links, above a large nail-polish bottle image with the heading “Enhance Your Natural Beauty”, the line “Premium nail, lash and beauty treatments tailored just for you” and a Book Now button.",
      caseStudy: "/projects#infinisculpt",
      liveSite: "https://infinisculpt.com",
    },
  ];
  return (
    <>
      <PageHero
        eyebrow="FRONT-END DEVELOPER · NORTH EAST ENGLAND"
        title="I build web applications that everyone can use."
        intro="Almost five years building React and TypeScript interfaces, most of them in an Agile team, an MSc in Computing from the University of Sunderland, and research into how accessibility reports help developers fix real problems."
        image={{
          src: "/images/ojo-ukiwe-removebg-preview.png",
          alt: "Ojo Ifeanyi Ukiwe",
        }}
      >
        <div className="mt-2 flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="inline-flex min-h-12 items-center rounded bg-white px-6 font-bold text-petrol-deep no-underline shadow-[0_3px_0_#0f2c36] hover:bg-page"
          >
            View my projects
          </Link>
          <a
            href="/ifeanyi_ukiwe_cv.pdf"
            download
            className="inline-flex min-h-12 items-center rounded border-2 border-white px-6 font-bold text-white no-underline hover:bg-white hover:text-petrol-deep"
          >
            Download my CV (PDF, 74 KB)
          </a>
        </div>

        <ul aria-label="Key skills" className="flex flex-wrap gap-2">
          {heroSkills.map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-sm text-white"
            >
              {skill}
            </li>
          ))}
        </ul>

        <p className="text-white/85">
          This site is built to meet WCAG 2.1 AA.{" "}
          <Link
            href="/accessibility"
            className="text-white underline hover:text-white/80"
          >
            Read the accessibility statement
          </Link>
        </p>
      </PageHero>

      <section aria-labelledby="bring-h">
        <div className="container-page py-18 flex flex-col gap-8">
          <h2 id="bring-h" className="text-4xl font-bold">
            What I bring
          </h2>
          <div className="flex flex-wrap gap-6">
            <div
              id="card-1"
              className="bg-petrol text-white rounded p-9 flex-1 basis-80"
            >
              <ul className="flex flex-col gap-7">
                <li>
                  <p className="text-6xl font-bold leading-none mb-2">
                    5 years
                  </p>
                  <p>
                    building web applications with React and TypeScript
                    including almost five years in a commercial Agile team
                  </p>
                </li>
                <li className="border-t border-white/30 pt-6">
                  <p className="text-xl font-bold">MSc Computing</p>
                  <p>University of Sunderland 2026</p>
                </li>
                <li className="border-t border-white/30 pt-6">
                  <p className="text-xl font-bold">35 developers</p>
                  <p>took part in my accessibility research</p>
                </li>
              </ul>
            </div>
            <div
              id="card-2"
              className="bg-surface border border-line rounded p-9 flex-[2] basis-[480px] flex flex-col gap-6"
            >
              {stack.map((group) => (
                <div key={group.title} className="flex flex-col gap-3">
                  <h3 className="text-xl font-bold">{group.title}</h3>
                  <ul className="flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className={`px-3.5 py-1.5 rounded border ${
                          group.highlight
                            ? "border-petrol bg-[#eaf1f3] text-petrol-dark"
                            : "border-line bg-page"
                        }`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="work-h">
        <div className="container-page py-18 flex flex-col gap-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="work-h" className="text-4xl font-bold">
              Selected work
            </h2>
            <Link
              href="/projects"
              className="text-lg underline text-petrol hover:text-petrol-dark"
            >
              All projects
            </Link>
          </div>
          {featured.map((work, index) => (
            <article
              key={work.title}
              className={`bg-surface border border-line rounded overflow-hidden flex flex-wrap ${
                index % 2 === 1 ? "flex-row-reverse" : ""
              }`}
            >
              {work.image && (
                <div className="flex-1 basis-[480px] min-w-0 bg-ink">
                  {work.mobileImage && (
                    <Image
                      src={work.mobileImage}
                      alt={work.alt ?? ""}
                      width={548}
                      height={740}
                      className="w-full h-auto md:hidden"
                    />
                  )}
                  <Image
                    src={work.image}
                    alt={work.alt ?? ""}
                    width={1200}
                    height={700}
                    className={`w-full h-[340px] object-cover object-left-top ${
                      work.mobileImage ? "hidden md:block" : ""
                    }`}
                  />
                </div>
              )}
              <div className="flex-1 basis-[380px] p-9 flex flex-col gap-4">
                <p className="font-mono text-sm text-muted">{work.tech}</p>
                <h3 className="text-3xl font-bold">
                  {work.title}
                  {work.inProgress && (
                    <span className="ml-3 align-middle text-sm font-normal px-2.5 py-1 rounded bg-notice-bg text-notice-text">
                      In progress
                    </span>
                  )}
                </h3>
                <p className="text-lg leading-relaxed">{work.description}</p>
                <div className="flex flex-wrap gap-5 mt-auto text-lg">
                  <Link
                    href={work.caseStudy}
                    className="font-bold underline text-petrol hover:text-petrol-dark"
                  >
                    Read the case study
                    <span className="sr-only"> for {work.title}</span>
                  </Link>
                  {work.github && (
                    <ExternalLink
                      href={work.github}
                      className="underline text-petrol hover:text-petrol-dark"
                    >
                      {work.inProgress
                        ? "Follow progress on GitHub"
                        : "Code on GitHub"}
                      <span className="sr-only"> for {work.title}</span>
                    </ExternalLink>
                  )}
                  {work.liveSite && (
                    <ExternalLink
                      href={work.liveSite}
                      className="underline text-petrol hover:text-petrol-dark"
                    >
                      View live site
                      <span className="sr-only"> for {work.title}</span>
                    </ExternalLink>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section
        aria-labelledby="research-h"
        className="bg-petrol-deep text-white"
      >
        <div className="container-page py-18 flex flex-wrap gap-10 items-start">
          <div className="flex-1 basis-[420px] flex flex-col gap-4">
            <p className="font-mono text-sm tracking-wide text-[#cde5e4]">
              MSC RESEARCH
            </p>
            <h2 id="research-h" className="text-4xl font-bold leading-tight">
              Do accessibility reports actually help developers fix things?
            </h2>
          </div>
          <div className="flex-1 basis-[420px] flex flex-col gap-4">
            <p className="text-[#e9f2f1] text-lg leading-relaxed">
              For my dissertation I ran a controlled experiment with 35
              developers, testing how different report formats affect which
              accessibility problems get fixed. The paper is being prepared for
              publication.
            </p>
            <Link
              href="/about#research"
              className="font-bold underline text-white self-start hover:text-[#cde5e4]"
            >
              More about my research
            </Link>
          </div>
        </div>
      </section>
      <section id="contact" aria-labelledby="contact-h">
        <div className="container-page py-18 flex flex-col gap-6">
          <h2 id="contact-h" className="text-4xl font-bold">
            Get in touch
          </h2>
          <p className="text-xl text-muted max-w-2xl leading-relaxed">
            I’m looking for a developer role in a team that cares about building
            for everyone. The quickest way to reach me is by email.
          </p>
          <ul className="flex flex-wrap gap-4">
            <li>
              <a
                href="mailto:info@ifeanyiukiwe.com"
                className="inline-flex items-center min-h-12 px-6 rounded bg-petrol text-white font-bold no-underline shadow-[0_3px_0_var(--color-petrol-shadow)] hover:bg-petrol-dark"
              >
                Email me
              </a>
            </li>
            <li>
              <ExternalLink
                href="https://www.linkedin.com/in/ifeanyiukiwe"
                className="inline-flex items-center min-h-12 px-6 rounded border-2 border-ink text-ink font-bold no-underline hover:bg-petrol-dark hover:border-petrol-dark hover:text-white"
              >
                LinkedIn
              </ExternalLink>
            </li>
            <li>
              <ExternalLink
                href="https://github.com/ifeanyiukiwe"
                className="inline-flex items-center min-h-12 px-6 rounded border-2 border-ink text-ink font-bold no-underline hover:bg-petrol-dark hover:border-petrol-dark hover:text-white"
              >
                GitHub
              </ExternalLink>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
