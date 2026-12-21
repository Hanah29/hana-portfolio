import { useRef } from "react";
import useScrollReveal from "../hooks/useScrollReveal";

const skillGroups = [
  {
    title: "Web & Software Development",
    icon: "code",
    skills: [
      "HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS",
      "Node.js", "Express.js", "NestJS", "PHP", "Laravel",
      "Python", "Java", "C++",
    ],
  },
  {
    title: "Database & Mobile Development",
    icon: "database",
    skills: [
      "MongoDB", "PostgreSQL", "SQL",
      "React Native", "Android Development",
    ],
  },
  {
    title: "UI/UX Design, Testing & Deployment",
    icon: "design",
    skills: [
      "Figma", "Cypress", "JUnit", "Docker",
      "Git", "GitHub", "Vercel", "Netlify", "Render",
    ],
  },
  {
    title: "Digital Platforms & Data Management",
    icon: "digital",
    skills: [
      "LMIS", "Musaned", "Easy Enjaz",
      "FETA Agency Application", "TeleSign", "Wafid",
    ],
  },
  {
    title: "Professional & Interpersonal Skills",
    icon: "people",
    skills: [
      "Problem-Solving", "Communication",
      "Teamwork", "Time Management", "Adaptability",
    ],
  },
];

function SkillIcon({ type }) {
  const iconClass = "h-10 w-10 text-accent";

  if (type === "code") {
    return (
      <svg
        className={iconClass}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 8 4 12l4 4M16 8l4 4-4 4M14 4l-4 16"
        />
      </svg>
    );
  }

  if (type === "database") {
    return (
      <svg
        className={iconClass}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        viewBox="0 0 24 24"
      >
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" />
      </svg>
    );
  }

  if (type === "design") {
    return (
      <svg
        className={iconClass}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m14 6 4-4 4 4-4 4M3 21l4-1 12-12-4-4L3 16l-1 5Z"
        />
      </svg>
    );
  }

  if (type === "digital") {
    return (
      <svg
        className={iconClass}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        viewBox="0 0 24 24"
      >
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M7 8h10M7 12h10M7 16h6" />
      </svg>
    );
  }

  return (
    <svg
      className={iconClass}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      viewBox="0 0 24 24"
    >
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="9" r="2.5" />
      <path
        strokeLinecap="round"
        d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 15c3.3-.5 6 1.7 6 5"
      />
    </svg>
  );
}

function Skills() {
  const sliderRef = useRef(null);
  const sectionRef = useScrollReveal();

  const moveSlider = (direction) => {
    const slider = sliderRef.current;

    if (!slider) return;

    const firstCard = slider.firstElementChild;

    if (!firstCard) return;

    const cardWidth = firstCard.getBoundingClientRect().width;
    const gap = 20;

    slider.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="skills-section flex min-h-[calc(100vh-80px)] items-center bg-page px-5 py-10 transition-colors duration-300 lg:px-12 lg:py-12"
    >
      <div className="mx-auto w-full max-w-7xl">

        {/* SECTION HEADING */}
        <div className="skills-heading mb-8 text-center">

          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            WHAT I WORK WITH
          </p>

          <h2 className="text-3xl font-bold text-primary sm:text-4xl">
            Skills &{" "}
            <span className="text-accent-strong">
              Technologies
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted">
            A combination of technical expertise, digital tools,
            and professional abilities.
          </p>

        </div>

        {/* SKILL CARDS WITH SIDE ARROWS */}
        <div className="skills-slider flex items-center gap-3 sm:gap-5">

          {/* LEFT ARROW */}
          <button
            type="button"
            onClick={() => moveSlider(-1)}
            aria-label="Previous skill card"
            className="shrink-0 text-3xl font-light text-accent transition hover:scale-125 hover:text-primary"
          >
            &lt;
          </button>

          {/* SKILL CARDS SLIDER */}
          <div
            ref={sliderRef}
            className="flex min-w-0 flex-1 snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >

            {skillGroups.map((group, index) => (
              <div
                key={group.title}
                style={{ "--card-index": index }}
                className="skill-card min-h-[190px] w-full shrink-0 snap-start rounded-2xl border border-border/30 bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/60 sm:w-[48%] lg:w-[calc((100%-2.5rem)/3)]"
              >

                {/* ICON */}
                <div className="mb-4">
                  <SkillIcon type={group.icon} />
                </div>

                {/* CATEGORY TITLE */}
                <h3 className="mb-2 text-base font-bold text-primary sm:text-lg">
                  {group.title}
                </h3>

                {/* SKILLS */}
                <p className="text-sm leading-6 text-muted">
                  {group.skills.join(", ")}
                </p>

              </div>
            ))}

          </div>

          {/* RIGHT ARROW */}
          <button
            type="button"
            onClick={() => moveSlider(1)}
            aria-label="Next skill card"
            className="shrink-0 text-3xl font-light text-accent transition hover:scale-125 hover:text-primary"
          >
            &gt;
          </button>

        </div>

        <p className="skills-hint mt-3 text-center text-xs text-muted">
          Use the arrows or swipe to explore all skill categories.
        </p>

      </div>
    </section>
  );
}

export default Skills;