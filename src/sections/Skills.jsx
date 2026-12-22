
import { useRef, useState, useEffect } from "react";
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
  const iconClass = "h-8 w-8 text-accent sm:h-10 sm:w-10";

  if (type === "code") {
    return (
      <svg className={iconClass} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 8 4 12l4 4M16 8l4 4-4 4M14 4l-4 16" />
      </svg>
    );
  }

  if (type === "database") {
    return (
      <svg className={iconClass} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" />
      </svg>
    );
  }

  if (type === "design") {
    return (
      <svg className={iconClass} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="m14 6 4-4 4 4-4 4M3 21l4-1 12-12-4-4L3 16l-1 5Z" />
      </svg>
    );
  }

  if (type === "digital") {
    return (
      <svg className={iconClass} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M7 8h10M7 12h10M7 16h6" />
      </svg>
    );
  }

  return (
    <svg className={iconClass} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="9" r="2.5" />
      <path strokeLinecap="round" d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 15c3.3-.5 6 1.7 6 5" />
    </svg>
  );
}

function Skills() {
  const sliderRef = useRef(null);
  const sectionRef = useScrollReveal();

  const [activeDot, setActiveDot] = useState(0);
  const [visibleCards, setVisibleCards] = useState(1);

  // Calculate the number of visible cards for each screen size.
  useEffect(() => {
    const updateVisibleCards = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCards(3);
      } else if (window.innerWidth >= 640) {
        setVisibleCards(2);
      } else {
        setVisibleCards(1);
      }
    };

    updateVisibleCards();

    window.addEventListener("resize", updateVisibleCards);

    return () => window.removeEventListener("resize", updateVisibleCards);
  }, []);

  const totalDots = Math.ceil(skillGroups.length / visibleCards);

  // Move the slider with the arrows.
  const moveSlider = (direction) => {
    const slider = sliderRef.current;

    if (!slider) return;

    const card = slider.firstElementChild;

    if (!card) return;

    const cardWidth = card.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(slider).columnGap) || 0;

    const maxIndex = totalDots - 1;
    const nextIndex = Math.max(
      0,
      Math.min(maxIndex, activeDot + direction)
    );

    slider.scrollTo({
      left: nextIndex * visibleCards * (cardWidth + gap),
      behavior: "smooth",
    });

    setActiveDot(nextIndex);
  };

  // Move directly to a selected dot.
  const goToDot = (index) => {
    const slider = sliderRef.current;

    if (!slider) return;

    const card = slider.firstElementChild;

    if (!card) return;

    const cardWidth = card.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(slider).columnGap) || 0;

    slider.scrollTo({
      left: index * visibleCards * (cardWidth + gap),
      behavior: "smooth",
    });

    setActiveDot(index);
  };

  // Keep dots synchronized when visitors swipe the cards.
  const handleScroll = () => {
    const slider = sliderRef.current;

    if (!slider) return;

    const card = slider.firstElementChild;

    if (!card) return;

    const cardWidth = card.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(slider).columnGap) || 0;
    const position = visibleCards * (cardWidth + gap);

    if (position > 0) {
      setActiveDot(
        Math.min(
          totalDots - 1,
          Math.round(slider.scrollLeft / position)
        )
      );
    }
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="skills-section flex min-h-screen items-center overflow-hidden bg-page px-3 pb-10 pt-24 transition-colors duration-300 sm:px-6 sm:pt-28 lg:min-h-[calc(100vh-80px)] lg:px-12 lg:py-12"
    >
      <div className="mx-auto w-full max-w-7xl">

        {/* SECTION HEADING */}
        <div className="skills-heading mb-6 text-center sm:mb-8 lg:mb-10">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent sm:text-xs sm:tracking-[0.3em]">
            WHAT I WORK WITH
          </p>

          <h2 className="text-2xl font-bold text-primary sm:text-3xl lg:text-4xl">
            Skills &{" "}
            <span className="text-accent-strong">
              Technologies
            </span>
          </h2>

          <p className="mx-auto mt-2 max-w-2xl text-xs leading-5 text-muted sm:mt-3 sm:text-sm sm:leading-6">
            A combination of technical expertise, digital tools,
            and professional abilities.
          </p>
        </div>

        {/* SKILL CARDS WITH SIDE ARROWS */}
        <div className="skills-slider flex min-w-0 items-center gap-2 sm:gap-4 lg:gap-5">

          {/* LEFT ARROW */}
          <button
            type="button"
            onClick={() => moveSlider(-1)}
            disabled={activeDot === 0}
            aria-label="Previous skill cards"
            className="shrink-0 rounded-full text-2xl font-light text-accent transition duration-300 hover:scale-125 hover:text-primary disabled:cursor-not-allowed disabled:opacity-30 sm:text-3xl"
          >
            &lt;
          </button>

          {/* SKILL CARDS */}
          <div
            ref={sliderRef}
            onScroll={handleScroll}
            className="flex min-w-0 flex-1 snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5"
          >
            {skillGroups.map((group, index) => (
              <div
                key={group.title}
                style={{ "--card-index": index }}
                className="skill-card min-h-[190px] w-full shrink-0 snap-start rounded-xl border border-border/30 bg-card p-4 transition duration-300 hover:-translate-y-1 hover:border-accent/60 sm:min-h-[220px] sm:w-[calc((100%-1.25rem)/2)] sm:rounded-2xl sm:p-5 lg:w-[calc((100%-2.5rem)/3)] lg:p-6"
              >
                <div className="mb-3 sm:mb-4">
                  <SkillIcon type={group.icon} />
                </div>

                <h3 className="mb-2 text-sm font-bold leading-5 text-primary sm:text-base sm:leading-6 lg:text-lg">
                  {group.title}
                </h3>

                <p className="text-xs leading-5 text-muted sm:text-sm sm:leading-6">
                  {group.skills.join(", ")}
                </p>
              </div>
            ))}
          </div>

          {/* RIGHT ARROW */}
          <button
            type="button"
            onClick={() => moveSlider(1)}
            disabled={activeDot === totalDots - 1}
            aria-label="Next skill cards"
            className="shrink-0 rounded-full text-2xl font-light text-accent transition duration-300 hover:scale-125 hover:text-primary disabled:cursor-not-allowed disabled:opacity-30 sm:text-3xl"
          >
            &gt;
          </button>

        </div>

        {/* NAVIGATION DOTS */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {Array.from({ length: totalDots }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goToDot(index)}
              aria-label={`Go to skill group ${index + 1}`}
              aria-current={activeDot === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeDot === index
                  ? "w-7 bg-accent"
                  : "w-2 bg-border/60 hover:bg-accent"
              }`}
            />
          ))}
        </div>

        {/* SLIDER HINT */}
        <p className="skills-hint mt-3 text-center text-[10px] text-muted sm:text-xs">
          Use the arrows, dots, or swipe to explore all skill categories.
        </p>

      </div>
    </section>
  );
}

export default Skills;
