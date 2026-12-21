import useScrollReveal from "../hooks/useScrollReveal";

const projects = [
  {
    title: "SOLLI KIDS",
    category: "Full Stack E-commerce",
    description:
      "A modern children's clothing and accessories e-commerce platform with product browsing, shopping cart, authentication and order management.",
    technologies: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    status: "In Development",
    github: "https://github.com/Hanah29",
    demo: "",
    logo: "SK.",
  },
  {
    title: "Personal Portfolio",
    category: "Frontend Development",
    description:
      "A modern personal portfolio showcasing my professional profile, technical skills, development projects and contact information.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Vite"],
    status: "In Development",
    github: "https://github.com/Hanah29",
    demo: "",
    logo: "H.",
  },
];

function Projects() {
  const sectionRef = useScrollReveal();

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="projects-section flex min-h-[calc(100vh-80px)] items-center overflow-hidden bg-section px-4 py-5 transition-colors duration-300 sm:px-6 lg:px-12"
    >
      <div className="mx-auto w-full max-w-5xl">

        {/* SECTION HEADING */}
        <div className="project-heading mb-5 text-center">

          <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-accent">
            My Recent Work
          </p>

          <h2 className="text-2xl font-bold text-primary sm:text-3xl">
            Featured{" "}
            <span className="text-accent-strong">Projects</span>
          </h2>

          <p className="mx-auto mt-1 max-w-lg text-xs text-muted">
            A selection of projects that demonstrate my development skills.
          </p>

        </div>

        {/* PROJECT CARDS */}
        <div className="grid gap-4 md:grid-cols-2">

          {projects.map((project, index) => (
            <article
              key={project.title}
              style={{ "--card-index": index }}
              className="project-card group overflow-hidden rounded-xl border border-border/40 bg-card shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:border-accent hover:shadow-[0_8px_25px_color-mix(in_srgb,var(--accent)_20%,transparent)]"
            >

              {/* PROJECT IMAGE AREA */}
              <div className="project-image relative flex h-24 items-center justify-center overflow-hidden bg-gradient-to-br from-gradient-start to-page sm:h-28">

                <span className="project-logo relative z-10 text-4xl font-bold tracking-wider text-accent">
                  {project.logo}
                </span>

                <div className="absolute -right-6 -top-8 h-24 w-24 rounded-full border border-accent/20 transition-transform duration-700 group-hover:scale-150" />

                <div className="absolute -bottom-10 -left-6 h-24 w-24 rounded-full border border-accent/20 transition-transform duration-700 group-hover:scale-150" />

              </div>

              {/* PROJECT INFORMATION */}
              <div className="p-3 sm:p-4">

                {/* CATEGORY AND STATUS */}
                <div className="mb-1.5 flex items-center justify-between gap-2">

                  <p className="text-[10px] font-semibold text-accent sm:text-xs">
                    {project.category}
                  </p>

                  <span className="shrink-0 rounded-full bg-accent/15 px-2 py-1 text-[9px] text-accent">
                    {project.status}
                  </span>

                </div>

                {/* TITLE */}
                <h3 className="mb-1 text-base font-bold text-primary transition-colors duration-300 group-hover:text-accent sm:text-lg">
                  {project.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mb-2 line-clamp-2 text-[11px] leading-5 text-muted sm:text-xs">
                  {project.description}
                </p>

                {/* TECHNOLOGIES */}
                <div className="mb-3 flex flex-wrap gap-1">

                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border/40 px-2 py-1 text-[9px] text-primary transition-colors duration-300 hover:border-accent hover:text-accent"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

                {/* LINKS */}
                <div className="flex items-center gap-4 border-t border-border/30 pt-2">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] font-semibold text-accent transition duration-300 hover:translate-x-1 hover:text-accent-strong"
                  >
                    GitHub ↗
                  </a>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] font-semibold text-accent transition duration-300 hover:translate-x-1 hover:text-accent-strong"
                    >
                      Live Demo ↗
                    </a>
                  )}

                </div>

              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Projects;