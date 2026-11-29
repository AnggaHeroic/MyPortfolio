import { footer, profile, socials } from "@/data/portfolio";
import SocialIcon from "./SocialIcon";

export default function Footer() {
  return (
    // min-h: tinggi layar dikurangi navbar dikurangi tinggi Contact (sekitar 444px). Saat menu
    // Contact diklik, halaman bisa di-scroll sampai Contact tepat di bawah navbar dan sisa
    // Education tidak terlihat. Teks tetap di atas karena kelebihan tinggi jatuh ke bawah.
    <footer className="on-dark min-h-[calc(100svh-var(--nav-h)-444px)] border-t border-on-dark-line bg-accent text-sm text-on-dark-muted">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-8 pb-24 pt-6">
        <p>
          &copy; {footer.year} {profile.fullName}. All rights reserved.
        </p>
        <ul className="flex items-center gap-x-1">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-flex size-11 items-center justify-center hover:text-white"
              >
                <SocialIcon label={social.label} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
