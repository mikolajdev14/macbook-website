import { AutoVideo } from "@/components/ui/AutoVideo";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/Reveal";

const SIZES = [
  {
    name: "14 inch",
    price: "From $1,599",
    panel: "3024 by 1964",
    chips: "M4, M4 Pro, or M4 Max",
    weight: "3.4 pounds",
  },
  {
    name: "16 inch",
    price: "From $2,499",
    panel: "3456 by 2234",
    chips: "M4 Pro or M4 Max",
    weight: "4.7 pounds",
  },
] as const;

export function Configure() {
  return (
    <section
      id="configure"
      aria-labelledby="configure-title"
      className="bg-background pb-28 pt-24 md:pb-40 md:pt-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 md:px-10">
        <Reveal>
          <div className="bezel">
            <div className="bezel-core relative aspect-[1440/420]">
              <AutoVideo
                src="/videos/hero.mp4"
                poster="/videos/posters/hero.jpg"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h2
            id="configure-title"
            className="display-type mt-16 max-w-[14ch] text-[clamp(2rem,5.4vw,4.4rem)] md:mt-24"
          >
            Two sizes. One decision.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {SIZES.map((size, index) => (
            <Reveal key={size.name} delay={index * 0.08}>
              <article className="bezel h-full">
                <div className="bezel-core h-full p-7 md:p-9">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="display-type text-[clamp(1.8rem,3vw,2.4rem)]">
                      {size.name}
                    </h3>
                    <p className="text-sm text-muted">{size.price}</p>
                  </div>

                  <dl className="mt-8 divide-y divide-white/[0.07] text-sm">
                    <div className="flex items-baseline justify-between gap-6 py-3.5">
                      <dt className="text-muted">Display</dt>
                      <dd className="text-right">{size.panel}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-6 py-3.5">
                      <dt className="text-muted">Chip</dt>
                      <dd className="text-right">{size.chips}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-6 py-3.5">
                      <dt className="text-muted">Weight</dt>
                      <dd className="text-right">{size.weight}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.16}>
          <div className="mt-14 flex flex-wrap items-center gap-3">
            <PillButton href="#configure">Configure</PillButton>
            <PillButton href="#pro-apps" variant="ghost">
              Compare models
            </PillButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
