import type { Metadata } from "next";
import Image from "next/image";
import ExternalLink from "@/components/ExternalLink";
import PageHero from "@/components/PageHero";
import { ArrowDown } from "lucide-react";

export const metadata: Metadata = {
  title: "Projects | Ojo Ifeanyi Ukiwe",
};

const sections = [
  { id: "sleektyne", label: "Sleektyne" },
  { id: "redaction-assistant", label: "Redaction Assistant" },
  { id: "webaudit", label: "WebAudit" },
  { id: "north-east-places", label: "North East Places" },
  { id: "padfect", label: "Padfect Store" },
  { id: "infinisculpt", label: "Infinisculpt" },
];
type CaseStudy = {
  id: string;
  title: string;
  stack: string;
  summary: string;
  github?: string;
  liveSite?: string;
  image?: string;
  alt?: string;
  problem: string;
  built: string;
  decision: string;
  learnt: string;
};
const caseStudies: CaseStudy[] = [
  {
    id: "sleektyne",
    title: "Sleektyne: website for a local trades business",
    stack:
      "Next.js · React · TypeScript · Tailwind CSS · Leaflet · OpenStreetMap · Vercel",
    summary:
      "A website for a fictional plumbing and heating business in Northumberland and Tyneside, built to turn visitors into quote requests. It scores 100 for Accessibility, Best Practices and SEO in Lighthouse, and the mid-90s for Performance on mobile.",
    github: "https://github.com/ifeanyiukiwe/sleektyne",
    liveSite: "https://sleektyne.vercel.app",
    image: "/images/sleektyne-postcode-checker.png",
    alt: "Sleektyne postcode checker: the postcode NE2 1AE entered, a green message saying “Great news, we cover NE2, including Jesmond”, and the Newcastle region card highlighted with a “Your area” badge and Jesmond filled in blue among the town names.",
    problem:
      "Trades customers arrive with two questions: do you cover my area, and how much will it cost? They are often on a phone, sometimes in an emergency, and leave if the answers are hard to find.",
    built:
      "A Next.js site with a postcode checker that validates UK postcodes and matches the district to the towns covered, across three tiers: covered, extended and outside. The homepage search and service cards open the quote form already filled in, and the form uses GOV.UK-style error messages linked to each field.",
    decision:
      "I stored postcode districts at town level instead of region level, so a district shared by two towns, like NE12 for Killingworth and Longbenton, matches both without duplicating data. All the business content lives in one data file, so it could move to a CMS or API later without changing the components.",
    // CHECK: rewrite this in your own words. You'll be asked about it at interview.
    learnt:
      "Lighthouse showed a Total Blocking Time of 1,200 ms. I traced it to the footer map loading on page load, and lazy-loaded it with IntersectionObserver so it only loads as the visitor scrolls near it. Blocking time dropped below 100 ms and Performance went from 75 to the mid-90s. Now I measure before I optimise.",
  },
  {
    id: "redaction-assistant",
    title: "Redaction Assistant: finding personal data before release",
    stack:
      "Python · FastAPI · Pydantic · pytest · Next.js · TypeScript · Tailwind CSS · GitHub Actions · Render · Vercel",
    summary:
      "A tool that highlights email addresses, UK postcodes and phone numbers in a document, so a caseworker can accept or reject each suggestion before the redacted text is produced.",
    github: "https://github.com/ifeanyiukiwe/redaction-assistant",
    liveSite: "https://redaction-assistant.vercel.app",
    image: "/images/redaction-tool.png",
    alt: "Redaction Assistant review screen: a sample document with an email address, a postcode and a phone number highlighted, beside a review list where each item has Accept and Reject buttons, and the redacted text shown underneath.",
    problem:
      "Organisations that release documents must remove personal data first. Doing it by hand is slow, and missing one detail can mean a data breach.",
    built:
      "A FastAPI service that detects personal data and returns where each item appears, and a Next.js review screen where the caseworker accepts or rejects every suggestion. It has 18 automated tests (14 unit, 4 API), run by GitHub Actions on every push, and is deployed on Render and Vercel.",
    decision:
      "I chose rules-based detection over machine learning, so every result can be explained and tested, and I made sure a person makes every redaction decision. The tool stores no documents or personal data, and the allowed origins are set through environment variables rather than hard-coded.",
    // CHECK: rewrite this in your own words. You'll be asked about it at interview.
    learnt:
      "Writing each test before the code changed how I work: I now think about what could go wrong before I build anything. Finding my own postcode in the public test data also taught me to treat every repository as public from the first commit.",
  },
  {
    id: "webaudit",
    title: "WebAudit: accessibility auditing tool",
    stack: "PHP 8.2 (OOP, PDO) · MySQL · JavaScript · Chart.js",
    summary:
      "Enter a public web address and WebAudit runs 15 automated WCAG 2.1 AA checks, explains each issue with the offending HTML and a fix, scores the page out of 100 and tracks the score over time.",
    github: "https://github.com/ifeanyiukiwe/webaudit",
    image: "/images/dashboard.png",
    alt: "WebAudit dashboard showing 3 audits run, 33 critical issues, an average score of 63 and 1 project; a score trend rising from 0 to 100 then 89 across three runs; a doughnut chart of issues by severity; and a recent audits table for gov.uk (89), the W3C demo after page (100) and the W3C demo before page (0)",
    problem:
      "Accessibility reports are often long lists of errors. Developers struggle to see what matters most, so serious problems stay unfixed.",
    built:
      "An object-oriented PHP audit engine using DOMDocument and XPath, a JSON API, and a six-table MySQL schema with foreign keys. Every query that uses input is a prepared statement.",
    decision:
      "Because the tool fetches any address a user types, I protected it against server-side request forgery: only public http and https addresses are allowed, private ranges are blocked, and every redirect is checked again.",
    learnt:
      "Auditing my own React app gave a perfect score, because the crawler only sees the empty root element before JavaScript runs. I documented the limitation and planned a warning for JavaScript-rendered pages.",
  },
  {
    id: "north-east-places",
    title: "North East Places: accessible map",
    stack:
      "SvelteKit · Svelte 5 · TypeScript · MapLibre GL JS · Tailwind CSS · Vitest",
    summary:
      "An interactive map of towns across North East England, with a searchable list beside it. Selecting a place in the list flies the map to it, and clicking a marker highlights it in the list.",
    github: "https://github.com/ifeanyiukiwe/north-east-places",
    liveSite: "https://north-east-places.vercel.app",
    image: "/images/north-east-places2.png",
    alt: "North East Places: a street map zoomed in on Hartlepool with its popup open, beside a search box showing 10 places found and Hartlepool highlighted in the list.",
    problem:
      "Interactive maps are hard or impossible to use with a keyboard or a screen reader, so the information on them is often out of reach for the people who need it most.",
    built:
      "A SvelteKit app using Svelte 5 runes. One piece of shared state keeps the MapLibre map and the place list in sync in both directions, and a search filters the list by town or county. The search logic is a separate function covered by five Vitest unit tests.",
    decision:
      "I built the list as the accessible alternative to the map, not an afterthought: real buttons with aria-pressed, a labelled search box, and a results count that screen readers announce as you type.",
    learnt:
      "The map worked in development but its tiles were blank in production. I traced it to MapLibre's background worker, whose path broke when the build bundled the library, and fixed it by importing the worker as a URL. Now I always check a production build locally before deploying.",
  },
  {
    id: "padfect",
    title: "Padfect Store: gaming e-commerce platform",
    stack: "PHP · MySQL · JavaScript · HTML · CSS",
    summary:
      "My highest-scoring MSc project: an online shop where gamers can browse and buy gaming accessories, with customer accounts, live search, a cart, checkout and an admin dashboard for managing orders.",
    github: "https://github.com/ifeanyiukiwe/msc-ecommerce",
    image: "/images/e-commerce.png",
    alt: 'Padfect Store home page: a purple navigation bar with Home, Product, Cart, Search, Contact, Resources, Login and Admin links, above a photo of a white game controller on a bowl of tortilla chips, with the heading "Everything Game", the tagline "Fascinating. Fun. Affordable." and a Shop Now button.',
    problem:
      "Gamers needed one place to find accessories, compare them and buy them, and the shop needed a simple way to manage orders.",
    built:
      "A full-stack PHP application with sign-up and login using hashed passwords, separate session-based access for customers and admins, and a six-table MySQL database (users, admins, products, cart, orders and order items) queried with joins.",
    decision:
      "I made the PHP endpoints return JSON, so JavaScript could update the search results and cart without reloading the page, and I used prepared statements for every query that takes user input.",
    // CHECK: is this a lesson you'd stand behind? Rewrite in your own words if not.
    learnt:
      "Looking back, the white tagline over a busy hero photo does not meet colour contrast requirements. Since specialising in accessibility, I check contrast while designing rather than after.",
  },
  {
    id: "infinisculpt",
    title: "Infinisculpt: booking platform for a local business",
    stack: "React · Tailwind CSS · Node.js · Express · MongoDB · Vercel",
    summary:
      "A full website and booking system I built, unpaid, for a local beauty business, so customers could choose a treatment and book a time online.",
    liveSite: "https://infinisculpt.com",
    image: "/images/infinisculpt.png",
    alt: 'Infinisculpt home page: a navigation bar with the IS Sculpt logo, a 24-hour badge and Book, Express, Gallery and Find Us links, above a large nail-polish bottle image with the heading "Enhance Your Natural Beauty", the line "Premium nail, lash and beauty treatments tailored just for you" and a Book Now button.',
    problem:
      "The business needed customers to book treatments online without the risk of two people booking the same slot.",
    built:
      "A five-step booking journey backed by a REST API, with an admin area secured by bcrypt and JWT, a CORS allowlist, a health-check route and clear error responses.",
    decision:
      "I generated the available slots and checked for overlaps on the server, not in the browser, so double bookings could not happen even if two customers booked at the same moment.",
    // CHECK: what did you learn from this project? Write it in your own words.
    learnt:
      "Working for a real client taught me to turn their needs into features and to keep the booking journey simple for customers on their phones.",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="CASE STUDIES · 6 PROJECTS"
        title="Projects I've designed and built"
        intro="From an accessibility auditing tool that became my MSc research to a tested SvelteKit map application. Each case study covers the problem, what I built, a decision I made and what I learnt."
      >
        <nav aria-label="On this page">
          <ul className="flex flex-wrap gap-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-white no-underline hover:bg-white hover:text-petrol-deep"
                >
                  {section.label}
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div className="container-page py-16 flex flex-col gap-14">
        {caseStudies.map((study) => {
          const blocks = [
            { heading: "The problem", text: study.problem },
            { heading: "What I built", text: study.built },
            { heading: "A decision I made", text: study.decision },
            { heading: "What I learnt", text: study.learnt },
          ];
          return (
            <article
              key={study.id}
              id={study.id}
              aria-labelledby={`${study.id}-heading`}
              className="scroll-mt-28 bg-surface border border-line rounded p-8 flex flex-col gap-6"
            >
              <p className="font-mono text-sm text-muted">{study.stack}</p>
              <h2 id={`${study.id}-heading`} className="text-3xl font-bold">
                {study.title}
              </h2>
              <p className="max-w-3xl text-lg">{study.summary}</p>
              <div className="flex flex-wrap gap-6">
                {study.github && (
                  <ExternalLink
                    href={study.github}
                    className="underline text-petrol hover:text-petrol-dark"
                  >
                    Code and README on GitHub
                    <span className="sr-only"> for {study.title}</span>
                  </ExternalLink>
                )}
                {study.liveSite && (
                  <ExternalLink
                    href={study.liveSite}
                    className="underline text-petrol hover:text-petrol-dark"
                  >
                    View live site
                    <span className="sr-only"> for {study.title}</span>
                  </ExternalLink>
                )}
              </div>
              {study.image && (
                <Image
                  src={study.image}
                  alt={study.alt ?? ""}
                  width={1200}
                  height={700}
                  className="w-full h-auto rounded border border-line"
                />
              )}
              <div className="grid gap-8 md:grid-cols-2">
                {blocks.map((block) => (
                  <div key={block.heading}>
                    <h3 className="text-xl font-bold">{block.heading}</h3>
                    <p className="mt-2 text-muted">{block.text}</p>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
