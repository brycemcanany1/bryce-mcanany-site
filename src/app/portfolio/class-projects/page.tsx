import ShareButtons from "@/components/ShareButtons";
import { Button, Eyebrow, PageHeader, Reveal, Section } from "@/components/ui";
import Image from "next/image";
import { pageMeta, site } from "@/lib/site";

export const metadata = pageMeta(
  "/portfolio/class-projects",
  "JMU Class Projects",
  "Marketing class projects by Bryce McAnany at James Madison University, including Buhi Supply Co. customer segmentation, a Shenandoah Caverns IMC campaign, cross-cultural consumer research, and a nonprofit social media strategy."
);

// Each project needs a descriptive paragraph (rubric). Image and link are optional.
type Project = {
  course: string;
  title: string;
  tags: string[];
  body: string;
  image?: { src: string; alt: string; width: number; height: number; caption: string };
  link?: { href: string; label: string };
};

const projects: Project[] = [
  {
    course: "MKTG 482 · Marketing Analytics · Spring 2026",
    title: "Customer segmentation for Buhi Supply Co.",
    tags: ["k-means clustering", "Segmentation", "Email marketing"],
    body: "For Buhi Supply Co., a bag and backpack retailer, I applied k-means cluster analysis to customer survey data to identify and profile distinct segments based on purchasing behavior and demographics. I turned those insights into segment profiles with targeted email marketing recommendations for each buyer group, and analyzed promotional messaging data to find the top performing categories by conversion rate.",
    image: {
      src: "/images/stukent-analytics-certificate.jpg",
      alt: "Stukent Certificate of Completion awarded to Bryce McAnany for the Marketing Analytics Simternship, completed May 10, 2026",
      width: 1200,
      height: 927,
      caption: "My Stukent Marketing Analytics Simternship certificate, earned through the Buhi Supply Co. simulation.",
    },
  },
  {
    course: "MKTG 384 · Integrated Marketing Communications · Spring 2026",
    title: "IMC campaign for Shenandoah Caverns",
    tags: ["IMC", "Paid, earned, owned media", "Budgeting"],
    body: "Working as part of an agency style team, we built a full integrated marketing communications plan for a real client, Shenandoah Caverns. After researching two key audience segments, Active Suburban Families and Adventurous Young Adults, I helped develop digital and social media recommendations across paid, earned, and owned channels, and supported the campaign rationale, budget allocation, content calendars, and performance measurement plan.",
    image: {
      src: "/images/imc-shenandoah-caverns.jpg",
      alt: "Cover of the Shenandoah Caverns IMC plan with cave formations, the tagline Hidden Wonder, Close to Home, and the team names for MKTG 384 with Professor Canessa Collins, Spring 2026",
      width: 816,
      height: 1056,
      caption: "Cover of our IMC plan for Shenandoah Caverns.",
    },
    link: { href: `${site.linkedin}details/projects/`, label: "View the full project on LinkedIn" },
  },
  {
    course: "MKTG 385 · Cross-Cultural Consumer Behavior · Summer 2026",
    title: "Consumer behavior across Greece and Turkey",
    tags: ["Field research", "Service encounters", "Cultural values"],
    body: "During my study abroad program led by Professor Tim Ozcan and Professor Eliz Ozcan, I documented and analyzed service encounters across multiple industries in the Greek islands and Bodrum, Turkey to find cross-cultural gaps in customer experience. I compared the United States, Greece, and Turkey on competitive versus cooperative and masculine versus feminine values, and presented the findings before and after the trip.",
    image: {
      src: "/images/ruins-group-turkey.jpg",
      alt: "Bryce and the MKTG 385 study abroad class standing among ancient stone columns in Turkey",
      width: 1600,
      height: 900,
      caption: "Our MKTG 385 class on a site visit in Turkey. Photo by a classmate.",
    },
    link: { href: "/docs/mktg385-post-travel-presentation.pdf", label: "View our post-travel presentation (PDF)" },
  },
  {
    course: "MKTG 410 · Social Media Marketing · Fall 2026",
    title: "Social media strategy for the Humane Society of Shenandoah County",
    tags: ["Platform strategy", "Content pillars", "Nonprofit"],
    body: "For a real nonprofit client, our team built a social media strategy for the Humane Society of Shenandoah County, an all volunteer, foster based organization. I helped define the platform strategy across Facebook, Instagram, TikTok, and X, and developed content pillar and evergreen content ideas focused on recruiting fosters and explaining their spay and neuter programs. We also had to create mock up designs, like the holiday giving graphic shown here, and go through the process of seeing how each post would look across different social channels using Meta Business Suite.",
    image: {
      src: "/images/hssc-holiday-giving.jpg",
      alt: "Holiday Giving social graphic for HSSC with kittens in a bed, the headline Who will you sponsor this holiday, and a Donate Now button",
      width: 1055,
      height: 1320,
      caption: "A holiday giving mock up I designed for HSSC.",
    },
  },
];

// Certifications, each with its certificate image (cropped to the certificate).
const certifications = [
  { name: "Google Analytics Certification", issuer: "Google Skillshop", date: "July 2026", src: "/images/certs/google-analytics.jpg", w: 1200, h: 925 },
  { name: "Google Ads Search Certification", issuer: "Google Skillshop", date: "August 2026", src: "/images/certs/google-ads-search.jpg", w: 1200, h: 925 },
  { name: "AI-Powered Performance Ads Certification", issuer: "Google Skillshop", date: "September 2026", src: "/images/certs/google-ai-performance-ads.jpg", w: 1200, h: 925 },
  { name: "Digital Marketing Certification", issuer: "HubSpot Academy", date: "March 2026", src: "/images/certs/hubspot-digital-marketing.jpg", w: 1140, h: 880 },
  { name: "AEO Fundamentals Certification", issuer: "HubSpot Academy", date: "October 2026", src: "/images/certs/hubspot-aeo.jpg", w: 1140, h: 880 },
  { name: "Marketing Analytics Simternship", issuer: "Stukent", date: "May 2026", src: "/images/certs/stukent-analytics.jpg", w: 1200, h: 927 },
];

export default function ClassProjects() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio · Class Projects"
        title={
          <>
            Projects from <span className="text-gradient">James Madison University.</span>
          </>
        }
        intro="A selection of my favorite marketing projects from JMU, with what I did and what I took away from each one."
      />
      <Section>
        <ol className="space-y-8">
          {projects.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 0.04}>
                <article className="grid gap-8 rounded-3xl border border-line bg-surface p-8 md:grid-cols-[0.35fr_0.65fr] md:p-12">
                  <div>
                    <p className="font-mono text-sm text-accent">0{i + 1}</p>
                    <Eyebrow>{p.course}</Eyebrow>
                    <ul className="flex flex-wrap gap-2" aria-label="Skills used">
                      {p.tags.map((t) => (
                        <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                          {t}
                        </li>
                      ))}
                    </ul>
                    {p.image && (
                      <figure className="mt-8">
                        <Image
                          src={p.image.src}
                          alt={p.image.alt}
                          width={p.image.width}
                          height={p.image.height}
                          sizes="(min-width: 768px) 30vw, 100vw"
                          className="h-auto w-full rounded-2xl border border-line"
                        />
                        <figcaption className="mt-3 text-sm text-muted">{p.image.caption}</figcaption>
                      </figure>
                    )}
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold md:text-3xl">{p.title}</h2>
                    <p className="mt-4 text-lg leading-relaxed text-muted">{p.body}</p>
                    {p.link && (
                      <a
                        href={p.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="label mt-6 inline-block border-b-2 border-accent pb-1 text-accent hover:opacity-80"
                      >
                        {p.link.label} <span aria-hidden="true">↗</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <section aria-labelledby="certs-title" className="mt-24">
          <Reveal>
            <h2 id="certs-title" className="text-3xl font-semibold tracking-tight md:text-4xl">Certifications</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              Certifications I&apos;ve earned alongside my coursework, from Google, HubSpot, and Stukent.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c) => (
              <li key={c.name}>
                <figure className="h-full overflow-hidden rounded-3xl border border-line bg-surface">
                  <Image
                    src={c.src}
                    alt={`${c.issuer} certificate awarded to Bryce McAnany for the ${c.name}, ${c.date}`}
                    width={c.w}
                    height={c.h}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="h-auto w-full bg-white"
                  />
                  <figcaption className="p-5">
                    <p className="font-semibold">{c.name}</p>
                    <p className="mt-1 text-sm text-muted">
                      {c.issuer} · {c.date}
                    </p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-6">
          <Button href="/portfolio/internship">Next: my internship work</Button>
          <ShareButtons path="/portfolio/class-projects" title="Bryce McAnany's JMU class projects" />
        </div>
      </Section>
    </>
  );
}
