import { navLinks, profile } from "@/data/portfolio";

// Navbar sticky. Di layar lebar: nama di kiri, menu tepat di tengah (grid 1fr auto 1fr).
// Di HP: nama dan menu tersusun dua baris, rata tengah.
export default function Navbar() {
  return (
    <header className="on-dark sticky top-0 z-10 border-b border-on-dark-line bg-accent text-white">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[1200px] flex-col items-center gap-1 px-8 py-4 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-0"
      >
        <a href="#home" className="font-heading text-lg font-extrabold">
          {profile.navName}
        </a>
        <ul className="flex gap-5 text-sm font-medium sm:gap-9 md:col-start-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="inline-flex min-h-11 items-center">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
