import Image from "next/image";
import SkillCard from "@/components/ui/SkillCard";
import { about, profile, skills } from "@/data/site";

export default function About() {
  return (
    <section id="about" className="bg-bg-alt pb-14 pt-8 md:pb-20">
      <div className="mx-auto max-w-[1200px] px-8">
        <h2
          data-reveal="line"
          suppressHydrationWarning
          className="section-label"
        >
          About
        </h2>

        <div className="mt-10 flex flex-wrap items-start gap-x-14 gap-y-12">
          <figure className="order-2 max-w-[400px] flex-[1_1_280px] min-[840px]:order-1">
            <div className="corners relative">
              <div className="relative aspect-[5/6] overflow-hidden rounded-xs bg-placeholder">
                {profile.photo ? (
                  <Image
                    src={profile.photo.src}
                    alt={profile.photo.alt}
                    fill
                    sizes="(min-width: 768px) 400px, 100vw"
                    className="object-cover object-center"
                  />
                ) : (
                  <div className="absolute inset-0 grid place-items-center text-sm font-semibold text-muted">
                    Your portrait photo
                  </div>
                )}
              </div>
            </div>
            <figcaption className="mt-4">
              <p className="font-heading text-lg font-extrabold text-fg">
                {profile.fullName}
              </p>
              <p className="text-sm text-body">{profile.role}</p>
            </figcaption>
          </figure>

          <div className="order-1 flex flex-[1_1_440px] flex-col gap-5 min-[840px]:order-2">
            <p className="font-heading text-[clamp(26px,7vw,52px)] [overflow-wrap:anywhere] font-extrabold leading-[1.1] tracking-[-0.035em] text-fg">
              {about.headline.main}
              <span className="block text-muted">{about.headline.muted}</span>
            </p>
            <p className="font-heading text-[22px] font-semibold leading-[1.5] text-fg">
              {about.lead}
            </p>
            {about.paragraphs.map((text) => (
              <p key={text} className="leading-[1.75] text-body">
                {text}
              </p>
            ))}
          </div>

          <div className="order-3 mt-4 basis-full md:mt-8">
            <h2
              data-reveal="line"
              suppressHydrationWarning
              className="section-label"
            >
              Tech Stack
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {skills.map((group, i) => (
                <SkillCard key={group.title} group={group} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
