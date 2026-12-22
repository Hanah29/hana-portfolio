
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

  const moveSlider = (direction) => {
    const nextIndex = Math.min(
      maxIndex,
      Math.max(0, currentIndex + direction)
    );

    setCurrentIndex(nextIndex);

    if (sliderRef.current) {
      const card = sliderRef.current.children[0];

      if (card) {
        const gap = 20;
        const cardWidth = card.getBoundingClientRect().width;

        sliderRef.current.scrollTo({
          left: nextIndex * (cardWidth + gap),
          behavior: "smooth",
        });
      }
    }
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
      className="projects-section min-h-[calc(100vh-80px)] overflow-hidden bg-page px-4 py-8 transition-colors duration-300 sm:px-8 sm:py-10 lg:px-12 lg:py-12"
    >
      <div className="mx-auto w-full max-w-6xl">

        {/* SECTION HEADING */}
        <div className="project-heading mb-6 text-center sm:mb-8">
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

        {/* PROJECT SLIDER */}
        <div className="relative">

          {/* LEFT ARROW */}
          <button
            type="button"
            onClick={() => moveSlider(-1)}
            disabled={currentIndex === 0}
            aria-label="Previous projects"
            className="absolute -left-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-accent bg-card text-accent shadow-lg transition-all duration-300 hover:bg-button hover:text-white disabled:cursor-not-allowed disabled:opacity-30 sm:-left-5 sm:h-11 sm:w-11"
          >
            <span className="text-2xl">‹</span>
          </button>

          {/* CARDS */}
          <div
            ref={sliderRef}
            className="flex gap-5 overflow-hidden scroll-smooth"
          >
            {projects.map((project, index) => {
              const isExpanded = expandedProjects.includes(project.title);

              return (
                <article
                  key={project.title}
                  style={{ "--card-index": index }}
                  className="project-card group min-w-0 flex-none basis-full overflow-hidden rounded-2xl border border-border/60 bg-card shadow-lg transition-all duration-500 hover:border-accent md:basis-[calc((100%-20px)/2)]"
                >

                  {/* PROJECT IMAGE */}
                  <div className="project-image relative h-40 overflow-hidden bg-section sm:h-48 lg:h-52">
                    <img
                      src={project.image}
                      alt={`${project.title} website preview`}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  </div>

                  {/* PROJECT DETAILS */}
                  <div className="p-4 sm:p-5">

                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-accent sm:text-xs">
                      {project.category}
                    </p>

                    <h3 className="mb-3 text-lg font-bold leading-snug text-primary transition-colors duration-300 group-hover:text-accent sm:text-xl">
                      {project.title}
                    </h3>

                    {/* READ MORE */}
                    <button
                      type="button"
                      onClick={() => toggleReadMore(project.title)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-2 rounded-full border border-accent/60 px-4 py-2 text-xs font-semibold text-accent transition-all duration-300 hover:bg-button hover:text-white"
                    >
                      {isExpanded ? "Read Less" : "Read More"}

                      <span
                        className={`transition-transform duration-300 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      >
                        ↓
                      </span>
                    </button>

                    {/* EXPANDED INFORMATION */}
                    <div
                      className={`grid transition-all duration-500 ease-in-out ${
                        isExpanded
                          ? "mt-4 grid-rows-[1fr] opacity-100"
                          : "mt-0 grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">

                        <p className="mb-4 text-sm leading-6 text-muted">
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
                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/40 pt-4">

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
                              className="rounded-full bg-button px-5 py-2.5 text-xs font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-button-hover"
                            >
                              Review Project ↗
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
            className="absolute -right-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-accent bg-card text-accent shadow-lg transition-all duration-300 hover:bg-button hover:text-white disabled:cursor-not-allowed disabled:opacity-30 sm:-right-5 sm:h-11 sm:w-11"
          >
            <span className="text-2xl">›</span>
          </button>

        </div>

        {/* SLIDER INDICATORS */}
        <div className="mt-6 flex justify-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => {
                setCurrentIndex(index);

                if (sliderRef.current) {
                  const card = sliderRef.current.children[0];

                  if (card) {
                    const gap = 20;
                    const cardWidth = card.getBoundingClientRect().width;

                    sliderRef.current.scrollTo({
                      left: index * (cardWidth + gap),
                      behavior: "smooth",
                    });
                  }
                }
              }}
              aria-label={`Go to project position ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === index
                  ? "w-7 bg-accent"
                  : "w-2 bg-border/60 hover:bg-accent"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
