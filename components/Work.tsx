import ProjectItem from "@/components/ProjectItem";
import { projects } from "@/data/portfolio";

// Daftar proyek dibaca dari data/portfolio.ts.
export default function Work() {
  return (
    <section id="work" className="bg-bg pb-14 pt-8 md:pb-20">
      <div className="mx-auto max-w-[1200px] px-8">
        <h2
          data-reveal="line"
          suppressHydrationWarning
          className="section-label"
        >
          Work
        </h2>
        <div className="mt-10 flex flex-col gap-14">
          {projects.map((project, i) => (
            <ProjectItem key={project.title} project={project} index={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
