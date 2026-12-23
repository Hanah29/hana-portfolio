
import { useState, useRef, useEffect } from "react";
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
  const sliderRef = useRef(null);

  // Each project has its own expanded state.
  const [expandedProjects, setExpandedProjects] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(2);

  useEffect(() => {
    const updateVisibleCards = () => {
      setVisibleCards(window.innerWidth < 768 ? 1 : 2);
    };

    updateVisibleCards();
    window.addEventListener("resize", updateVisibleCards);

    return () => {
      window.removeEventListener("resize", updateVisibleCards);
    };
  }, []);

  const maxIndex = Math.max(0, projects.length - visibleCards);

  const scrollToProject = (index) => {
    if (!sliderRef.current) return;

    const card = sliderRef.current.children[0];

    if (!card) return;

    const gap = 12;
    const cardWidth = card.getBoundingClientRect().width;

    sliderRef.current.scrollTo({
      left: index * (cardWidth + gap),
      behavior: "smooth",
    });

    setCurrentIndex(index);
  };

  const moveSlider = (direction) => {
    const nextIndex = Math.min(
      maxIndex,
      Math.max(0, currentIndex + direction)
    );

    scrollToProject(nextIndex);
  };

  const toggleReadMore = (title) => {
    setExpandedProjects((current) =>
      current.includes(title)
        ? current.filter((item) => item !== title)
        : [...current, title]
    );
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="projects-section min-h-screen overflow-hidden bg-page px-3 py-6 transition-colors duration-300 sm:px-6 sm:py-8 lg:flex lg:items-center lg:px-12 lg:py-8"
    >
      <div className="mx-auto w-full max-w-6xl">

        {/* SECTION HEADING */}

        <div className="project-heading mb-4 text-center sm:mb-5">
          <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-accent sm:text-[10px] sm:tracking-[0.25em]">
            My Recent Work
          </p>

          <h2 className="text-2xl font-bold text-primary sm:text-3xl">
            Featured{" "}
            <span className="text-accent-strong">Projects</span>
          </h2>

          <p className="mx-auto mt-1 max-w-lg text-[10px] text-muted sm:text-xs">
            Explore some of the projects I have designed and developed.
          </p>
        </div>

        {/* PROJECT SLIDER */}

        <div className="relative">

          {/* LEFT ARROW */}

          <button
            type="button"
            onClick={() => moveSlider(-1)}
            disabled={currentIndex === 0}
            aria-label="Previous projects"
            className="absolute -left-2 top-[35%] z-20 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-accent bg-card text-accent shadow-lg transition-all duration-300 hover:bg-button hover:text-white disabled:cursor-not-allowed disabled:opacity-30 sm:-left-4 sm:h-9 sm:w-9"
          >
            <span className="text-xl">‹</span>
          </button>

          {/* PROJECT CARDS */}

          <div
            ref={sliderRef}
            className="flex items-start gap-3 overflow-hidden scroll-smooth"
          >
            {projects.map((project, index) => {
              const isExpanded = expandedProjects.includes(project.title);

              return (
                <article
                  key={project.title}
                  style={{ "--card-index": index }}
                  className="project-card group min-w-0 flex-none basis-full overflow-hidden rounded-xl border border-border/60 bg-card shadow-lg transition-all duration-500 hover:border-accent md:basis-[calc((100%-12px)/2)]"
                >


{/* PROJECT IMAGE */}

<div className="project-image h-40 w-full overflow-hidden bg-section sm:h-48 lg:h-52">
  <img
    src={project.image}
    alt={`${project.title} website preview`}
    className="h-full w-full object-cover object-center"
  />
</div>

                  {/* PROJECT DETAILS */}

                  <div className="p-3 sm:p-4">

                    <p className="mb-1 text-[9px] font-semibold uppercase tracking-wider text-accent sm:text-[10px]">
                      {project.category}
                    </p>

                    <h3 className="mb-2 text-sm font-bold leading-snug text-primary transition-colors duration-300 group-hover:text-accent sm:text-base">
                      {project.title}
                    </h3>

                    {/* READ MORE BUTTON */}

                    <button
                      type="button"
                      onClick={() => toggleReadMore(project.title)}
                      aria-expanded={isExpanded}
                      aria-controls={`project-details-${index}`}
                      className="inline-flex items-center gap-2 rounded-full border border-accent/60 px-3 py-1.5 text-[9px] font-semibold text-accent transition-all duration-300 hover:bg-button hover:text-white sm:px-3.5 sm:text-[10px]"
                    >
                      {isExpanded ? "Read Less" : "Read More"}

                      <span
                        className={`transition-transform duration-300 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      >
                        
                      </span>
                    </button>

                    {/* INDIVIDUAL PROJECT DETAILS */}

                    <div
                      id={`project-details-${index}`}
                      className={`grid transition-all duration-500 ease-in-out ${
                        isExpanded
                          ? "mt-3 grid-rows-[1fr] opacity-100"
                          : "mt-0 grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">

                        <p className="mb-3 text-[10px] leading-5 text-muted sm:text-xs sm:leading-5">
                          {project.description}
                        </p>

                        {/* TECHNOLOGIES */}

                        <div className="mb-3 flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-border/50 bg-section px-2 py-1 text-[8px] font-medium text-primary transition-colors duration-300 hover:border-accent hover:text-accent sm:text-[9px]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* PROJECT LINKS */}

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/40 pt-2">

                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] font-semibold text-accent transition-colors duration-300 hover:text-accent-strong sm:text-xs"
                          >
                            GitHub ↗
                          </a>

                          {project.demo && (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded-full bg-button px-3 py-1.5 text-[9px] font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-button-hover sm:text-[10px]"
                            >
                              Live Demo ↗
                            </a>
                          )}

                        </div>
                      </div>
                    </div>

                  </div>
                </article>
              );
            })}
          </div>

          {/* RIGHT ARROW */}

          <button
            type="button"
            onClick={() => moveSlider(1)}
            disabled={currentIndex >= maxIndex}
            aria-label="Next projects"
            className="absolute -right-2 top-[35%] z-20 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-accent bg-card text-accent shadow-lg transition-all duration-300 hover:bg-button hover:text-white disabled:cursor-not-allowed disabled:opacity-30 sm:-right-4 sm:h-9 sm:w-9"
          >
            <span className="text-xl">›</span>
          </button>

        </div>

        {/* SLIDER INDICATORS */}

        <div className="mt-4 flex justify-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => scrollToProject(index)}
              aria-label={`Go to project position ${index + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                currentIndex === index
                  ? "w-6 bg-accent"
                  : "w-1.5 bg-border/60 hover:bg-accent"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
