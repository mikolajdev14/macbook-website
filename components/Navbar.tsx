import Image from "next/image";
import Link from "next/link";

interface NavbarProps {
  className?: string;
}

const navigationItems = [
  { label: "Mac", href: "#mac" },
  { label: "iPad", href: "#ipad" },
  { label: "iPhone", href: "#iphone" },
  { label: "Watch", href: "#watch" },
  { label: "AirPods", href: "#airpods" },
  { label: "Support", href: "#support" },
];

export function Navbar({ className = "" }: NavbarProps) {
  return (
    <header className={`w-full bg-black text-white ${className}`}>
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-12 w-full max-w-5xl items-center justify-between px-4 sm:px-6"
      >
        <Link
          href="/"
          aria-label="Apple home"
          className="flex min-h-11 min-w-11 items-center justify-center rounded-full transition-opacity duration-200 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <Image src="/logo.svg" alt="" width={24} height={24} priority />
        </Link>

        <ul className="hidden items-center gap-7 text-xs font-normal text-white/80 md:flex">
          {navigationItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="rounded-sm px-1 py-3 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center">
          <Link
            href="#search"
            aria-label="Search"
            className="flex min-h-11 min-w-11 items-center justify-center rounded-full transition-opacity duration-200 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Image src="/search.svg" alt="" width={24} height={24} />
          </Link>
          <Link
            href="#bag"
            aria-label="Shopping bag"
            className="flex min-h-11 min-w-11 items-center justify-center rounded-full transition-opacity duration-200 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Image src="/cart.svg" alt="" width={24} height={24} />
          </Link>
        </div>
      </nav>
    </header>
  );
}
