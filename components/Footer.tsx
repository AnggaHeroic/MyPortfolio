import { footer, profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="on-dark border-t border-on-dark-line bg-accent text-sm text-on-dark-muted">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-8 pb-20 pt-6">
        <p>
          &copy; {footer.year} {profile.fullName}. All rights reserved.
        </p>
        <a href="#home" className="inline-flex min-h-11 items-center">
          Back to top
        </a>
      </div>
    </footer>
  );
}
