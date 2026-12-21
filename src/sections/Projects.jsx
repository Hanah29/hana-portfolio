
import useScrollReveal from "../hooks/useScrollReveal";

import solliKidsImage from "../assets/solli-kids.png";
import registrationImage from "../assets/registration-system.jpg";

const projects = [
  {
    title: "SOLLI KIDS",
    category: "Full Stack E-commerce",
    description:
      "A modern children's clothing and accessories e-commerce platform featuring product browsing, shopping cart, user authentication and order management.",
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    image: solliKidsImage,
    github: "https://github.com/Hanah29",
    demo: "",
  },
  {
    title: "Registration Management System",
    category: "Full Stack Web Application",
    description:
      "A registration management system developed during my internship at Qemer Software Technology PLC, using modern frontend and backend technologies.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
    ],
    image: registrationImage,
    github:
      "https://github.com/Hanah29/RegistrationSystem_frontend",
    demo: "https://qemerregistrationsystem.netlify.app/",
  },
];

function Projects() {
  const sectionRef = useScrollReveal();

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="projects-section min-h-[calc(100vh-80px)] overflow-hidden bg-page px-5 py-12 transition-colors duration-300 sm:px-8 lg:px-12"
    >
      <div className="mx-auto w-full max-w-6xl">

        {/* SECTION HEADING */}
        <div className="project-heading mb-8 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            My Recent Work
          </p>

          <h2 className="text-3xl font-bold text-primary sm:text-4xl">
            Featured{" "}
            <span className="text-accent-strong">Projects</span>
          </h2>

          <p className="mx-auto mt-2 max-w-lg text-sm text-muted">
            Explore some of the projects I have designed and developed.
          </p>
        </div>

        {/* PROJECT CARDS */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {projects.map((project, index) => (
            <article
              key={project.title}
              style={{ "--card-index": index }}
              className="project-card group overflow-hidden rounded-2xl border border-border/60 bg-card shadow-lg transition-all duration-500 hover:-translate-y-2 hover:border-accent hover:shadow-[0_0_25px_color-mix(in_srgb,var(--accent)_25%,transparent)]"
            >

              {/* PROJECT IMAGE */}
              <div className="project-image relative h-44 overflow-hidden bg-section sm:h-48">
                <img
                  src={project.image}
                  alt={`${project.title} website preview`}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>

              {/* PROJECT DETAILS */}
              <div className="p-5">

                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">
                  {project.category}
                </p>

                <h3 className="mb-2 text-xl font-bold text-primary transition-colors duration-300 group-hover:text-accent">
                  {project.title}
                </h3>

                <p className="mb-4 min-h-[72px] text-sm leading-6 text-muted">
                  {project.description}
                </p>

                {/* TECHNOLOGIES */}
                <div className="mb-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border/50 bg-section px-3 py-1 text-[10px] font-medium text-primary transition-colors duration-300 hover:border-accent hover:text-accent"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* PROJECT LINKS */}
                <div className="flex items-center justify-between gap-3 border-t border-border/40 pt-4">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-accent transition-colors duration-300 hover:text-accent-strong"
                  >
                    GitHub ↗
                  </a>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-button px-5 py-2.5 text-xs font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-button-hover hover:shadow-[0_0_18px_color-mix(in_srgb,var(--accent)_45%,transparent)]"
                    >
                      Review Project ↗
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
