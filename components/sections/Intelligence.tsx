import Image from "next/image";
import { AutoVideo } from "@/components/ui/AutoVideo";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Z-axis cascade: three cards sitting at slightly different depths and
 * angles, so the block reads as physical objects on a table rather than a
 * grid. All offsets and rotations are md-and-up only, because overlapping
 * touch targets on a phone are a bug, not a style.
 */
export function Intelligence() {
  return (
    <section
      id="intelligence"
      aria-labelledby="intelligence-title"
      className="relative overflow-hidden bg-background py-28 md:py-40"
    >
      <div className="mx-auto max-w-[1400px] px-4 md:px-10">
        <Reveal>
          <h2 id="intelligence-title" className="sr-only">
            Built for Apple Intelligence
          </h2>
          <Image
            src="/title.png"
            alt="Built for Apple Intelligence."
            width={1397}
            height={249}
            sizes="(max-width: 768px) 92vw, 56rem"
            className="h-auto w-full max-w-[56rem]"
          />
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mt-8 max-w-[52ch] text-base leading-relaxed text-muted md:text-lg">
            The Neural Engine runs the models on the machine in front of you, so
            the work stays local and the fans stay quiet.
          </p>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 gap-6 md:mt-28 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-7">
            <article className="md:translate-y-6 md:-rotate-[1.1deg]">
              <div className="bezel">
                <div className="bezel-core relative aspect-[16/9]">
                  <AutoVideo
                    src="/videos/feature-1.mp4"
                    poster="/videos/posters/feature-1.jpg"
                    label="Writing Tools opening inside a message compose window"
                    className="absolute inset-0 size-full object-cover"
                  />
                </div>
              </div>
              <p className="mt-5 max-w-[36ch] px-1 text-sm leading-relaxed text-muted">
                Writing Tools rewrites and proofreads inside the apps you
                already type in.
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-5">
            <article className="md:-translate-y-4 md:rotate-1">
              <div className="bezel">
                <div className="bezel-core relative aspect-[480/380]">
                  <Image
                    src="/highlight-bg.png"
                    alt="A rendered landscape with a stylised animal in the foreground"
                    fill
                    sizes="(max-width: 768px) 92vw, 34vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <p className="mt-5 max-w-[32ch] px-1 text-sm leading-relaxed text-muted">
                Scenes that used to go out to a render farm now finish on the
                laptop.
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.16} className="md:col-span-8 md:col-start-4">
            <article className="md:translate-y-2">
              <div className="bezel">
                <div className="bezel-core relative aspect-[16/9]">
                  <AutoVideo
                    src="/videos/feature-3.mp4"
                    poster="/videos/posters/feature-3.jpg"
                    label="A long email being condensed into a short summary"
                    className="absolute inset-0 size-full object-cover"
                  />
                </div>
              </div>
              <p className="mt-5 max-w-[40ch] px-1 text-sm leading-relaxed text-muted">
                Long threads arrive already condensed to the part you need to
                answer.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
