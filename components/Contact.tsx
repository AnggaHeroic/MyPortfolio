import type { CSSProperties } from "react";
import { profile } from "@/data/portfolio";

const stripes =
  "repeating-linear-gradient(135deg, var(--contact-stripe) 0, var(--contact-stripe) 1px, transparent 1px, transparent 14px)";
const fade = "linear-gradient(to left, #000 0%, transparent 100%)";

export default function Contact() {
  const email = profile.email;

  return (
    <section
      id="contact"
      className="on-dark relative overflow-hidden bg-contact-bg text-contact-fg"
    >
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 w-[42%]"
        style={{
          backgroundImage: stripes,
          maskImage: fade,
          WebkitMaskImage: fade,
        }}
      />
      <div className="relative mx-auto flex max-w-[1200px] flex-col gap-10 px-8 py-[112px]">
        <h2
          data-reveal="short"
          suppressHydrationWarning
          className="m-0 font-heading text-[clamp(40px,5.4vw,72px)] font-extrabold leading-[1.1] tracking-[-0.035em]"
        >
          <span className="block text-contact-body">Have a project</span>{" "}
          <span className="block">in mind?</span>
        </h2>
        <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-8 border-t border-contact-line pt-10">
          <p
            data-reveal="short"
            suppressHydrationWarning
            style={{ "--d": "100ms" } as CSSProperties}
            className="m-0 min-w-0 flex-[1_1_420px] text-[17px] font-medium leading-[1.6] text-contact-body"
          >
            <span className="block">Tell me what you&apos;re working on.</span>{" "}
            <span className="block">I&apos;d be glad to hear about it.</span>
          </p>
          <a
            href={`mailto:${email}`}
            data-reveal="short"
            suppressHydrationWarning
            style={{ "--d": "200ms" } as CSSProperties}
            className="flex-[0_1_280px] rounded-[2px] bg-contact-btn-bg text-center text-[18px] font-semibold leading-[72px] text-contact-btn-fg underline-offset-[5px] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-contact-fg"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
