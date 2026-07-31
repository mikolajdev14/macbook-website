import Image from "next/image";
import { AutoVideo } from "@/components/ui/AutoVideo";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Five cells for five claims. Two carry moving footage, three carry a tinted
 * wash behind a product glyph, so the grid never becomes five identical
 * text boxes.
 */
export function Bento() {
  return (
    <section
      id="battery"
      aria-labelledby="bento-title"
      className="bg-background py-28 md:py-40"
    >
      <div className="mx-auto max-w-[1400px] px-4 md:px-10">
        <Reveal>
          <h2
            id="bento-title"
            className="display-type max-w-[16ch] text-[clamp(2rem,5.4vw,4.4rem)]"
          >
            What else it does.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-5 md:mt-20 md:grid-cols-12 md:gap-6">
          {/* Gaming. The tall cell anchors the grid. */}
          <Reveal className="md:col-span-7 md:row-span-2">
            <article className="bezel h-full">
              <div className="bezel-core relative flex h-full min-h-[22rem] flex-col justify-end">
                <AutoVideo
                  src="/videos/game.mp4"
                  poster="/videos/posters/game.jpg"
                  className="absolute inset-0 size-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#060607] via-[#060607]/75 to-[#060607]/10"
                />
                <div className="relative p-7 md:p-9">
                  <h3 className="display-type text-[clamp(1.7rem,3vw,2.5rem)]">
                    It plays, too.
                  </h3>
                  <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-foreground/75">
                    Hardware accelerated ray tracing and MetalFX upscaling,
                    running on the same chip that does the day job.
                  </p>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Battery. */}
          <Reveal delay={0.06} className="md:col-span-5">
            <StatCell
              glyph="/battery.png"
              glyphAlt=""
              value="24 hours"
              title="One charge, one long day"
              body="And the same performance on battery as it has plugged in."
              wash="radial-gradient(120% 100% at 12% 0%, rgba(52,199,89,0.16) 0%, rgba(6,6,7,0) 62%)"
            />
          </Reveal>

          {/* Outdoor brightness. */}
          <Reveal delay={0.12} className="md:col-span-5">
            <StatCell
              glyph="/sun.png"
              glyphAlt=""
              value="1000 nits"
              title="Bright enough for outside"
              body="Full SDR brightness on a balcony, not just at a desk."
              wash="radial-gradient(120% 100% at 12% 0%, rgba(255,159,10,0.16) 0%, rgba(6,6,7,0) 62%)"
            />
          </Reveal>

          {/* Neural Engine. */}
          <Reveal delay={0.06} className="md:col-span-5">
            <StatCell
              glyph="/ai.png"
              glyphAlt=""
              value="16 cores"
              title="A Neural Engine that stays busy"
              body="On-device models for the features that used to need a server."
              wash="radial-gradient(120% 100% at 12% 0%, rgba(191,90,242,0.16) 0%, rgba(6,6,7,0) 62%)"
            />
          </Reveal>

          {/* Photos. */}
          <Reveal delay={0.12} className="md:col-span-7">
            <article className="bezel h-full">
              <div className="bezel-core relative flex h-full min-h-[18rem] flex-col justify-end">
                <AutoVideo
                  src="/videos/feature-2.mp4"
                  poster="/videos/posters/feature-2.jpg"
                  className="absolute inset-0 size-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#060607] via-[#060607]/70 to-[#060607]/10"
                />
                <div className="relative p-7 md:p-9">
                  <h3 className="text-lg font-medium tracking-[-0.015em]">
                    Clean Up, on a full resolution clip
                  </h3>
                  <p className="mt-2.5 max-w-[42ch] text-sm leading-relaxed text-foreground/75">
                    Remove what wandered into the frame and keep scrubbing.
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

type StatCellProps = {
  glyph: string;
  glyphAlt: string;
  value: string;
  title: string;
  body: string;
  wash: string;
};

function StatCell({
  glyph,
  glyphAlt,
  value,
  title,
  body,
  wash,
}: StatCellProps) {
  return (
    <article className="bezel h-full">
      <div className="bezel-core relative flex h-full min-h-[16rem] flex-col justify-between p-7 md:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: wash }}
        />
        <div className="relative h-9">
          <Image
            src={glyph}
            alt={glyphAlt}
            width={44}
            height={44}
            className="h-full w-auto"
          />
        </div>
        <div className="relative mt-10">
          <p className="display-type text-[clamp(2rem,3.4vw,2.9rem)]">
            {value}
          </p>
          <h3 className="mt-4 text-[15px] font-medium tracking-[-0.01em]">
            {title}
          </h3>
          <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-muted">
            {body}
          </p>
        </div>
      </div>
    </article>
  );
}
