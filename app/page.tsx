import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only fixed start-4 top-4 z-50 rounded-md bg-white px-4 py-3 text-black focus:not-sr-only"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1 bg-black">
        <h1 className="sr-only">MacBook Pro</h1>
      </main>
    </>
  );
}
