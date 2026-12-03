import { footer, profile, socials } from "@/data/site";
import FooterEmail from "@/components/ui/FooterEmail";
import SocialIcon from "@/components/ui/SocialIcon";

export default function Footer() {
  return (
    // min-h: tinggi layar dikurangi navbar dikurangi tinggi Contact (sekitar 444px). Saat menu
    // Contact diklik, halaman bisa di-scroll sampai Contact tepat di bawah navbar dan sisa
    // Education tidak terlihat. Teks tetap di atas karena kelebihan tinggi jatuh ke bawah.
    <footer className="on-dark min-h-[calc(100svh-var(--nav-h)-444px)] border-t border-footer-line bg-footer-bg text-sm text-footer-fg">
      <div className="mx-auto flex max-w-[1200px] flex-col-reverse items-center gap-y-3 px-8 pb-24 pt-6 text-center md:flex-row md:flex-wrap md:justify-between md:gap-x-6 md:gap-y-1 md:text-left md:max-[1295px]:pr-20">
        <p>
          &copy; {footer.year} {profile.fullName}.{" "}
          <span className="block md:inline">All rights reserved.</span>
        </p>
        <ul className="flex items-center gap-x-4 md:gap-x-1">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="group relative inline-flex size-11 items-center justify-center transition-transform duration-200 hover:-translate-y-0.5 hover:text-contact-fg motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <SocialIcon label={social.label} />
                {/* Nama tautan, tampil saat di-hover atau difokus keyboard. Sudah dibaca dari aria-label. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-full left-1/2 mb-1 -translate-x-1/2 whitespace-nowrap rounded-[2px] border border-footer-line bg-footer-bg px-2 py-1 text-xs font-semibold text-contact-fg opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                >
                  {social.label}
                </span>
              </a>
            </li>
          ))}
          <li>
            <FooterEmail email={profile.email} />
          </li>
        </ul>
      </div>
    </footer>
  );
}
