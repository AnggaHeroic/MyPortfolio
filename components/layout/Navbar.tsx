import { navLinks, profile } from "@/data/site";
import NavLinks from "@/components/layout/NavLinks";
import ThemeToggle from "@/components/layout/ThemeToggle";

// Navbar sticky. Di layar lebar: nama di kiri, menu tepat di tengah (grid 1fr auto 1fr).
// Di HP: nama dan menu tersusun dua baris, rata tengah.
export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-nav-line bg-bg text-fg">
      <nav
        aria-label="Main"
        className="relative mx-auto flex max-w-[1200px] flex-col items-center gap-1 px-4 py-4 md:grid md:px-8 md:grid-cols-[1fr_auto_1fr] md:gap-0"
      >
        <a href="#home" className="font-heading text-lg font-extrabold">
          {profile.navName}
        </a>
        <NavLinks links={navLinks} />
        <ThemeToggle className="absolute right-4 top-3 md:relative md:right-auto md:top-auto md:col-start-3 md:justify-self-end" />
      </nav>
    </header>
  );
}
