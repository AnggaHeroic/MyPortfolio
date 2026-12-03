import { Fragment } from "react";
import Image from "next/image";
import BoxedName from "@/components/ui/BoxedName";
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

        {/* Ponsel: judul, foto, deskripsi (urutan sumber). Mulai 840px: foto di kiri, judul dan
            deskripsi di kanan. */}
        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] items-start gap-x-14 gap-y-10 min-[840px]:grid-cols-[clamp(280px,calc(100%-496px),400px)_minmax(0,1fr)] min-[840px]:grid-rows-[auto_1fr_auto] min-[840px]:gap-y-5">
          <p className="font-heading text-[clamp(26px,7vw,52px)] [overflow-wrap:anywhere] font-extrabold leading-[1.1] tracking-[-0.035em] text-fg min-[840px]:col-start-2 min-[840px]:row-start-1">
            {about.headline.main}
            <span className="block text-muted">{about.headline.muted}</span>
          </p>

          <figure className="w-full max-w-[400px] min-[840px]:col-start-1 min-[840px]:row-span-2 min-[840px]:row-start-1">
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

          <div className="flex flex-col gap-5 min-[840px]:col-start-2 min-[840px]:row-start-2">
            <p className="font-heading text-[22px] font-semibold leading-[1.5] text-fg [word-spacing:0.06em]">
              {/* Nama di dalam kalimat pembuka diberi efek kotak. */}
              {about.lead.split(profile.navName).map((part, i) => (
                <Fragment key={i}>
                  {i > 0 && <BoxedName name={profile.navName} />}
                  {part}
                </Fragment>
              ))}
            </p>
            {about.paragraphs.map((text) => (
              <p key={text} className="leading-[1.75] text-body">
                {text}
              </p>
            ))}
          </div>

          <div className="mt-6 md:mt-10 min-[840px]:col-span-2 min-[840px]:row-start-3 min-[840px]:mt-[60px]">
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
