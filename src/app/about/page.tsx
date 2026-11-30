import ShareButtons from "@/components/ShareButtons";
import { Button, Eyebrow, PageHeader, Photo, Reveal, Section } from "@/components/ui";
import { pageMeta, photos } from "@/lib/site";

export const metadata = pageMeta(
  "/about",
  "About Me",
  "The story behind Bryce McAnany: growing up playing football and lacrosse in Warrenton, Virginia, studying Marketing at James Madison University, and building a career in digital marketing."
);

const chapters = [
  {
    label: "Where it started",
    title: "Growing up in Warrenton, Virginia",
    body: "Sports shaped me more than anything else growing up. I played football for about seven years and lacrosse for ten, and some of my best friends today are people I met on those teams. Being part of a team taught me how to show up for the people around me, take coaching, and keep working when things don't go my way.",
  },
  {
    label: "Finding my lane",
    title: "Marketing at James Madison University",
    body: "At JMU I chose Marketing with a concentration in Digital Marketing. Classes like Marketing Analytics showed me that the best marketing decisions start with good data, from segmenting customers with k-means clustering to finding the promotions that actually convert. That's when analytics went from a class requirement to something I wanted to get really good at.",
  },
  {
    label: "Seeing it in the real world",
    title: "Studying marketing in Greece and Turkey",
    body: "In the summer of 2026 I spent three weeks studying cross-cultural consumer behavior across the Greek islands and Bodrum, Turkey. What worked in Greece didn't always work in Turkey, and that taught me to start with the audience and let the numbers confirm it.",
  },
  {
    label: "Doing the work",
    title: "From intern to associate at Premium Service Brands",
    body: "That same summer I joined Premium Service Brands as a Digital Marketing Intern, auditing analytics, marketing accounts, and social media across the company's franchise brands. In August 2026 I moved into a Digital Marketing Associate role, where I build GA4 reports for individual locations and work under the Vice President of Marketing on day to day strategy.",
  },
  {
    label: "Outside the office",
    title: "Still on the field",
    body: "I still play lacrosse in a local men's league in the summer. At JMU I've served as Recruitment Chair and now Risk Management Chair for Theta Chi, where I helped recruit more than 50 new members and earned the Phil S. Randall Award for recruitment excellence.",
  },
];

const certifications = [
  "Google Analytics Certification",
  "Google Ads Search Professional Certification",
  "HubSpot Digital Marketing Certification",
  "Stukent Marketing Analytics Simternship Certificate",
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About me"
        title={
          <>
            The short version: <span className="text-gradient">curious, coachable, and data driven.</span>
          </>
        }
        intro="My home page is the introduction. This is the story of how I got here."
      />

      <Section>
        <div className="grid gap-16 md:grid-cols-[0.8fr_1.2fr]">
          <div className="md:sticky md:top-28 md:self-start">
            <Reveal>
              <Photo
                src={photos.lacrosse}
                alt="Bryce in lacrosse gear, holding his stick on a lit turf field at night"
                aspect="aspect-square"
                caption="Getting ready for a game in my summer men's lacrosse league. Photo by a friend."
              />
            </Reveal>
          </div>
          <ol className="relative space-y-14 border-l border-line pl-8">
            {chapters.map((c, i) => (
              <li key={c.title} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-2 border-accent bg-ink"
                />
                <Reveal delay={i * 0.05}>
                  <Eyebrow>{c.label}</Eyebrow>
                  <h2 className="text-2xl font-semibold md:text-3xl">{c.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-muted">{c.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section className="pt-0">
        <Reveal className="rounded-3xl border border-line bg-surface p-10 md:p-14">
          <h2 className="text-2xl font-semibold md:text-4xl">Certifications</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {certifications.map((c) => (
              <li key={c} className="rounded-2xl border border-line px-5 py-4 text-muted">
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section className="pt-0">
        <Reveal className="rounded-3xl border border-line bg-surface p-10 md:p-14">
          <h2 className="text-2xl font-semibold md:text-4xl">What I&apos;m looking for</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            I&apos;m looking for entry level digital marketing roles, like a Digital Marketing Analyst or Digital
            Marketing Associate, starting after I graduate in May 2027. Long term, my goal is to grow into a Digital
            Marketing Specialist once I&apos;ve built up the experience.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/portfolio">See my portfolio</Button>
            <Button href="/contact" variant="ghost">
              Contact me
            </Button>
          </div>
        </Reveal>
        <div className="mt-10">
          <ShareButtons path="/about" title="About Bryce McAnany" />
        </div>
      </Section>
    </>
  );
}
