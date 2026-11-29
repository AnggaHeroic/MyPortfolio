import { contact, profile, socials } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="on-dark bg-accent text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-5 px-8 py-14 text-center md:py-20">
        <h2 className="font-heading text-[clamp(32px,4vw,48px)] font-extrabold leading-[1.15] tracking-[-0.03em]">
          {contact.title}
        </h2>
        <p className="max-w-[460px] text-base text-on-dark-muted">{contact.text}</p>
        <a href={`mailto:${profile.email}`} className="btn btn-light">
          Send an Email
        </a>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-10">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
