import Image from "next/image";

const COLUMNS = [
  {
    heading: "Mac",
    links: ["MacBook Pro", "MacBook Air", "Mac mini", "Mac Studio"],
  },
  {
    heading: "Learn",
    links: ["Tech specs", "Compare Mac", "Why Mac", "Switch from PC"],
  },
  {
    heading: "Support",
    links: ["Repair", "Trade in", "Financing", "Contact"],
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-background">
      <div className="mx-auto max-w-[1400px] px-4 py-16 md:px-10 md:py-20">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Image src="/logo.svg" alt="" width={18} height={18} />
            <p className="mt-5 max-w-[28ch] text-sm leading-relaxed text-muted">
              A personal front-end study of a product page. Not affiliated with
              Apple.
            </p>
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.heading} aria-label={column.heading}>
              <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                {column.heading}
              </h2>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#configure"
                      className="text-sm text-foreground/75 transition-colors duration-500 ease-out-expo hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className="mt-16 text-xs text-muted">
          Built by Mikolaj Siwiecki. Product imagery and video belong to their
          respective owners.
        </p>
      </div>
    </footer>
  );
}
