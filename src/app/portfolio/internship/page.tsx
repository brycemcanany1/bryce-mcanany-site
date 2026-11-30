import ShareButtons from "@/components/ShareButtons";
import { Button, Eyebrow, PageHeader, Photo, Reveal, Section } from "@/components/ui";
import { pageMeta, photos } from "@/lib/site";

export const metadata = pageMeta(
  "/portfolio/internship",
  "Premium Service Brands",
  "Bryce McAnany's work at Premium Service Brands, from Digital Marketing Intern to Digital Marketing Associate: GA4 and GTM audits, account recovery, social media strategy, and location reporting."
);

const roles = [
  {
    title: "Digital Marketing Associate",
    dates: "August 2026 to present",
    items: [
      "Build personalized GA4 and Data Studio reports for individual brand locations.",
      "Schedule social posts through Rallio and set up automated drip campaigns in HouseCallPro.",
      "Work under the Vice President of Marketing on daily marketing strategy and operations in a fast paced environment.",
    ],
  },
  {
    title: "Digital Marketing Intern",
    dates: "June 2026 to August 2026",
    items: [
      "Audited the analytics setup across 17 Google Tag Manager containers and 11 brand websites, finding tracking gaps, ownership issues, and security risks.",
      "Verified GA4 and GTM accuracy across brand properties and coordinated fixes with an outside marketing agency.",
      "Audited marketing account logins across dozens of platforms and led the recovery of a locked Meta Business Manager account, including a formal dispute letter drafted with legal counsel.",
      "Ran a full social media audit across seven platforms for 10+ brands, producing a content strategy guide and a national YouTube strategy and playbook adopted by franchise owners.",
      "Designed and pitched an AI powered Brand Reputation Manager concept to company leadership.",
    ],
  },
];

export default function Internship() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio · Premium Service Brands"
        title={
          <>
            From intern to associate at <span className="text-gradient">Premium Service Brands.</span>
          </>
        }
        intro="Premium Service Brands is a home services franchisor behind brands like 360° Painting, Maid Right, and Window Gang. I joined as an intern in June 2026 and moved into a Digital Marketing Associate role that August."
        glow="from-accent/45 via-accent-2/25"
      />
      <Section>
        <ol className="space-y-8">
          {roles.map((r, i) => (
            <li key={r.title}>
              <Reveal delay={i * 0.06}>
                <article className="rounded-3xl border border-line bg-surface p-8 md:p-12">
                  <p className="label text-accent">{r.dates}</p>
                  <h2 className="mt-3 text-2xl font-semibold md:text-3xl">{r.title}</h2>
                  <ul className="mt-6 space-y-3">
                    {r.items.map((it) => (
                      <li key={it} className="flex gap-3 text-lg leading-relaxed text-muted">
                        <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="pt-0">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <Photo
              src={photos.presenting}
              alt="Bryce presenting his final internship project, titled From Audit to Action, to the Premium Service Brands team in the Charlottesville office"
              aspect="aspect-[3/4]"
              caption="Presenting From Audit to Action at the Charlottesville office. Photo used with permission."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow>Final presentation</Eyebrow>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">From Audit to Action</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              To wrap up my internship, I presented my work to the marketing team and company leadership. I covered
              the three biggest projects I took on: connecting GA4 to each franchise brand&apos;s data, auditing and
              recovering marketing account logins, and building a YouTube strategy guide for franchise owners. For
              each one, I walked through what I found, what it meant for the business, and what I recommended going
              forward.
            </p>
            <div className="mt-8">
              <Button href="/resume">See it on my resume</Button>
            </div>
          </Reveal>
        </div>
        <div className="mt-16">
          <ShareButtons path="/portfolio/internship" title="Bryce McAnany at Premium Service Brands" />
        </div>
      </Section>
    </>
  );
}
