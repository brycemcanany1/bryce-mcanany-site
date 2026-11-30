import ShareButtons from "@/components/ShareButtons";
import { Button, Eyebrow, PageHeader, Reveal, Section } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "/portfolio/class-projects",
  "JMU Class Projects",
  "Marketing class projects by Bryce McAnany at James Madison University, including Buhi Supply Co. customer segmentation, a Shenandoah Caverns IMC campaign, cross-cultural consumer research, and a nonprofit social media strategy."
);

// Each project needs a descriptive paragraph (rubric). Add a link or image per project when you have one.
const projects = [
  {
    course: "MKTG 482 · Marketing Analytics · Spring 2026",
    title: "Customer segmentation for Buhi Supply Co.",
    tags: ["k-means clustering", "Segmentation", "Email marketing"],
    body: "For Buhi Supply Co., a bag and backpack retailer, I applied k-means cluster analysis to customer survey data to identify and profile distinct segments based on purchasing behavior and demographics. I turned those insights into segment profiles with targeted email marketing recommendations for each buyer group, and analyzed promotional messaging data to find the top performing categories by conversion rate.",
  },
  {
    course: "MKTG 384 · Integrated Marketing Communications · Spring 2026",
    title: "IMC campaign for Shenandoah Caverns",
    tags: ["IMC", "Paid, earned, owned media", "Budgeting"],
    body: "Working as part of an agency style team, we built a full integrated marketing communications plan for a real client, Shenandoah Caverns. After researching two key audience segments, Active Suburban Families and Adventurous Young Adults, I helped develop digital and social media recommendations across paid, earned, and owned channels, and supported the campaign rationale, budget allocation, content calendars, and performance measurement plan.",
  },
  {
    course: "MKTG 385 · Cross-Cultural Consumer Behavior · Summer 2026",
    title: "Consumer behavior across Greece and Turkey",
    tags: ["Field research", "Service encounters", "Cultural values"],
    body: "During my study abroad program led by Professor Tim Ozcan and Professor Eliz Ozcan, I documented and analyzed service encounters across multiple industries in the Greek islands and Bodrum, Turkey to find cross-cultural gaps in customer experience. I compared the United States, Greece, and Turkey on competitive versus cooperative and masculine versus feminine values, and presented the findings before and after the trip.",
  },
  {
    course: "MKTG 410 · Social Media Marketing · Fall 2026",
    title: "Social media strategy for the Humane Society of Shenandoah County",
    tags: ["Platform strategy", "Content pillars", "Nonprofit"],
    body: "For a real nonprofit client, our team built a social media strategy for the Humane Society of Shenandoah County, an all volunteer, foster based organization. I helped define the platform strategy across Facebook, Instagram, TikTok, and X, and developed content pillar and evergreen content ideas focused on recruiting fosters and explaining their spay and neuter programs.",
  },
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
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold md:text-3xl">{p.title}</h2>
                    <p className="mt-4 text-lg leading-relaxed text-muted">{p.body}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-6">
          <Button href="/portfolio/internship">Next: my internship work</Button>
          <ShareButtons path="/portfolio/class-projects" title="Bryce McAnany's JMU class projects" />
        </div>
      </Section>
    </>
  );
}
