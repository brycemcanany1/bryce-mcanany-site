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
    photo: {
      src: photos.youthSports ?? photos.lacrosse,
      alt: "Bryce in a white Kettle Run lacrosse uniform with eye black, holding the Region 4B Boys Lacrosse Champion trophy on the field",
      caption: "Holding the Region 4B championship trophy with my Kettle Run High School team. Photo by my coach.",
      aspect: "aspect-[3/4]",
    },
    body: "Sports shaped me more than anything else growing up. I played football for about seven years and lacrosse for ten, and some of my best friends today are people I met on those teams. Being part of a team taught me how to show up for the people around me, take coaching, and keep working when things don't go my way.",
  },
  {
    label: "Finding my lane",
    title: "Marketing at James Madison University",
    photo: photos.jmu
      ? {
          src: photos.jmu,
          alt: "James Madison University Duke Dog logo, a purple and gold bulldog wearing a crown",
          caption: (
            <>
              The JMU Duke Dog. Logo courtesy of{" "}
              <a
                href="https://jmusports.com/sports/2020/7/2/jmu-logos-and-marks"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-fg"
              >
                JMU Athletics<span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </>
          ),
          aspect: "aspect-[4/5]",
          contain: true,
        }
      : null,
    body: "At JMU I chose Marketing with a concentration in Digital Marketing. Classes like Marketing Analytics showed me that the best marketing decisions start with good data, from segmenting customers with k-means clustering to finding the promotions that actually convert. That's when analytics went from a class requirement to something I wanted to get really good at.",
  },
  {
    label: "Seeing it in the real world",
    title: "Studying marketing in Greece and Turkey",
    photo: {
      src: photos.kilic,
      alt: "Bryce and the JMU study abroad group in red hats on a floating platform at the Kilic fish farm in Bodrum, Turkey",
      caption: "Our group on a behind the scenes visit to the Kilic fish farm in Bodrum, Turkey. Photo by a classmate.",
      aspect: "aspect-[3/2]",
    },
    body: "In the summer of 2026 I spent three weeks studying cross-cultural consumer behavior across the Greek islands and Bodrum, Turkey. What worked in Greece didn't always work in Turkey, and that taught me to start with the audience and let the numbers confirm it.",
  },
  {
    label: "Doing the work",
    title: "From intern to associate at Premium Service Brands",
    photo: {
      src: photos.presenting,
      alt: "Bryce presenting his final internship project, From Audit to Action, to the Premium Service Brands team",
      caption: "Presenting From Audit to Action at the end of my internship. Photo used with permission.",
      aspect: "aspect-[4/5]",
    },
    body: "That same summer I joined Premium Service Brands as a Digital Marketing Intern, auditing analytics, marketing accounts, and social media across the company's franchise brands. In August 2026 I moved into a Digital Marketing Associate role, where I build GA4 reports for individual locations and work under the Vice President of Marketing on day to day strategy.",
  },
  {
    label: "Brotherhood",
    title: "Outside of class",
    photo: {
      src: photos.thetaChi,
      alt: "Bryce and four of his Theta Chi roommates in blazers and cowboy hats before a fraternity horse derby event",
      caption: "With my roommates before a Theta Chi derby event. Photo by a friend.",
      aspect: "aspect-[4/5]",
    },
    body: "When I'm not in class or at work, most of my time goes to Theta Chi and the guys I live with. Some of my closest friends at JMU are my roommates, and a lot of my best memories in college come from events like this derby. I've served as Recruitment Chair, where I helped recruit more than 50 new members and earned the Phil S. Randall Award for recruitment excellence. Now, as Risk Management Chair, I register large outdoor social gatherings by communicating with Harrisonburg City Hall and local authorities to make sure events are approved in a timely manner.",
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
        <ol className="space-y-24 md:space-y-32">
          {chapters.map((c, i) => (
            <li key={c.title}>
              <div className={`grid items-center gap-10 ${c.photo ? "md:grid-cols-2" : ""}`}>
                {c.photo && c.photo.src && (
                  <Reveal className={i % 2 ? "md:order-2" : ""}>
                    <Photo src={c.photo.src} alt={c.photo.alt} caption={c.photo.caption} aspect={c.photo.aspect} contain={"contain" in c.photo && c.photo.contain} />
                  </Reveal>
                )}
                <Reveal delay={0.1} className={c.photo ? "" : "max-w-3xl"}>
                  <p className="font-mono text-sm text-accent">0{i + 1}</p>
                  <Eyebrow>{c.label}</Eyebrow>
                  <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{c.title}</h2>
                  <p className="mt-5 text-lg leading-relaxed text-muted">{c.body}</p>
                </Reveal>
              </div>
            </li>
          ))}
        </ol>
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
