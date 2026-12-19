
const projects = [
  {
    title: "SOLLI KIDS",
    category: "Full Stack E-commerce",
    description:
      "A modern children's clothing and accessories e-commerce platform with product browsing, shopping cart, authentication and order management.",
    technologies: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    status: "In Development",
    github: "https://github.com/",
    demo: "",
  },
  {
    title: "Personal Portfolio",
    category: "Frontend Development",
    description:
      "A modern personal portfolio showcasing my professional profile, technical skills, development projects and contact information.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Vite"],
    status: "In Development",
    github: "https://github.com/",
    demo: "",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="bg-section px-6 py-16 transition-colors duration-300 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* SECTION HEADING */}
        <div className="mb-12 text-center">

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            My recent work
          </p>

          <h2 className="text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">
            Featured <span className="text-accent-strong">Projects</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-muted">
            A selection of projects that demonstrate my
            development skills and creativity.
          </p>

        </div>

        {/* PROJECT CARDS */}
        <div className="grid gap-8 md:grid-cols-2">

          {projects.map((project, index) => (
            <article
              key={project.title}
              className="overflow-hidden rounded-2xl border border-border/30 bg-card transition duration-300 hover:-translate-y-2 hover:border-accent/60"
            >

              {/* PROJECT IMAGE / PLACEHOLDER */}
              <div className="flex h-52 items-center justify-center bg-gradient-to-br from-gradient-start to-page">

                <span className="text-5xl font-bold tracking-wider text-accent">
                  {index === 0 ? "SK." : "H."}
                </span>

              </div>

              {/* PROJECT DETAILS */}
              <div className="p-6 sm:p-8">

                <p className="mb-3 text-sm font-semibold text-accent">
                  {project.category}
                </p>

                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

                  <h3 className="text-2xl font-bold text-primary">
                    {project.title}
                  </h3>

                  <span className="rounded-full bg-accent/15 px-3 py-1 text-xs text-accent">
                    {project.status}
                  </span>

                </div>

                <p className="mb-6 leading-7 text-muted">
                  {project.description}
                </p>

                {/* TECHNOLOGIES */}
                <div className="mb-7 flex flex-wrap gap-2">

                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border/30 px-3 py-2 text-xs text-primary"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

                {/* PROJECT LINKS */}
                <div className="flex gap-5 border-t border-border/30 pt-6">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-accent transition hover:text-accent-strong"
                  >
                    GitHub ↗
                  </a>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-accent transition hover:text-accent-strong"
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
