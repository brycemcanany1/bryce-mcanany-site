import ShareButtons from "@/components/ShareButtons";
import { Button, Eyebrow, PageHeader, Photo, Reveal, Section } from "@/components/ui";
import { pageMeta, photos } from "@/lib/site";

export const metadata = pageMeta(
  "/study-abroad/bodrum",
  "Bodrum, Turkey",
  "Bryce McAnany's final week of study abroad in Bodrum, Turkey: visiting the Kilic fish farm, the Bodrum Chamber of Commerce, and seeing how Turkish businesses market themselves."
);

export default function Bodrum() {
  return (
    <>
      <PageHeader
        eyebrow="Study abroad · Bodrum"
        title={
          <>
            One week in <span className="text-gradient">Bodrum, Turkey.</span>
          </>
        }
        intro="After two weeks on the water in Greece, we finished the program with a week on the Turkish coast."
        glow="from-[#f5b83d]/40 via-warm/20"
      />

      <Section>
        <div className="grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <Photo
              src={photos.kilic}
              alt="Bryce's JMU study abroad group in red hats waving on a floating platform at the Kilic fish farm, surrounded by circular fish pens on the sea"
              aspect="aspect-[4/3]"
              caption="Our group on the water at Kilic, one of the largest fish farms in the world. Photo by a classmate."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow>Behind the scenes</Eyebrow>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Inside a world leader</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              One of the highlights of the week was visiting Kilic, one of the largest fish farms in the world. We
              got a behind the scenes look at how one of the global leaders in the industry runs its operation, out
              on the water where the work actually happens.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section className="pt-0">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <Reveal className="md:order-2">
            <Photo
              src={photos.globalDukes}
              alt="Bryce and the JMU study abroad group posing on a staircase with professors, holding a purple JMU Global Dukes banner at the Bodrum Chamber of Commerce"
              aspect="aspect-[3/2]"
              caption="Our JMU Global Dukes group at the Bodrum Chamber of Commerce. Photo by a classmate."
            />
          </Reveal>
          <Reveal delay={0.1} className="md:order-1">
            <Eyebrow>Crossing cultures</Eyebrow>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Same message, different audience</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Bodrum gave us a direct comparison to everything we had seen in Greece. One thing that stood out right
              away was how common it was to negotiate prices, even at places like corner stores.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              The shops were also much more aggressive with their marketing. Most stores had a worker out front
              trying to draw people inside at all hours of the day. It was a real life example of how the same goal,
              getting a customer through the door, looks completely different from one culture to the next.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/portfolio/class-projects">See the class project</Button>
              <Button href="/study-abroad" variant="ghost">
                Back to Study Abroad
              </Button>
            </div>
          </Reveal>
        </div>
        <div className="mt-16">
          <ShareButtons path="/study-abroad/bodrum" title="A week in Bodrum, Turkey" />
        </div>
      </Section>
    </>
  );
}
