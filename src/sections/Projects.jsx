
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
    <section id="projects" className="bg-[#17110D] px-6 py-24 lg:px-12">

      <div className="mx-auto max-w-7xl">

        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#C49A72]">
            My recent work
          </p>

          <h2 className="text-4xl font-bold text-[#F1E7DC] sm:text-5xl">
            Featured <span className="text-[#A66A3D]">Projects</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[#B8A89A]">
            A selection of projects that demonstrate my
            development skills and creativity.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">

          {projects.map((project, index) => (
            <article
              key={project.title}
              className="overflow-hidden rounded-2xl border border-[#8B542E]/30 bg-[#241912] transition duration-300 hover:-translate-y-2 hover:border-[#C49A72]/60"
            >

              <div className="flex h-52 items-center justify-center bg-gradient-to-br from-[#4C280D] to-[#0D0B09]">

                <span className="text-5xl font-bold tracking-wider text-[#C49A72]">
                  {index === 0 ? "SK." : "H."}
                </span>

              </div>

              <div className="p-8">

                <p className="mb-3 text-sm font-semibold text-[#C49A72]">
                  {project.category}
                </p>

                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

                  <h3 className="text-2xl font-bold text-[#F1E7DC]">
                    {project.title}
                  </h3>

                  <span className="rounded-full bg-[#8B542E]/20 px-3 py-1 text-xs text-[#C49A72]">
                    {project.status}
                  </span>

                </div>

                <p className="mb-6 leading-7 text-[#B8A89A]">
                  {project.description}
                </p>

                <div className="mb-7 flex flex-wrap gap-2">

                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#8B542E]/30 px-3 py-2 text-xs text-[#F1E7DC]"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

                <div className="flex gap-5 border-t border-[#8B542E]/30 pt-6">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#C49A72] hover:text-white"
                  >
                    GitHub ↗
                  </a>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-[#C49A72] hover:text-white"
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
