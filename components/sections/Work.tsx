import ProjectItem from "@/components/ui/ProjectItem";
import { projects } from "@/data/projects";

// Daftar proyek dibaca dari folder data/.
export default function Work() {
  return (
    <section id="work" className="bg-bg pb-14 pt-8 md:pb-20">
      <div className="mx-auto max-w-[1200px] px-8">
        <h2
          data-reveal="line"
          suppressHydrationWarning
          className="section-label"
        >
          Selected Work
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
