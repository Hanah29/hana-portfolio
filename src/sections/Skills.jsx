
import { useState } from "react";
import useScrollReveal from "../hooks/useScrollReveal";

// ======================================
// DIGITAL PLATFORM LOGOS
// ======================================

import lmisLogo from "../assets/platform-logos/lmis.png";
import musanedLogo from "../assets/platform-logos/musaned.png";
import easyEnjazLogo from "../assets/platform-logos/easyenjaz.png";
import fetaLogo from "../assets/platform-logos/feta.png";
import teleSignLogo from "../assets/platform-logos/telesign.png";
import wafidLogo from "../assets/platform-logos/wafid.png";

// ======================================
// SKILL CATEGORIES
// ======================================

const skillGroups = [
  {
    title: "Web & Software Development",
    icon: "code",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "NestJS",
      "PHP",
      "Laravel",
      "Python",
      "Java",
      "C++",
    ],
  },
  {
    title: "Database & Mobile Development",
    icon: "database",
    skills: [
      "MongoDB",
      "PostgreSQL",
      "SQL",
      "React Native",
      "Android Development",
    ],
  },
  {
    title: "UI/UX, Testing & Deployment",
    icon: "design",
    skills: [
      "Figma",
      "Cypress",
      "JUnit",
      "Docker",
      "Git",
      "GitHub",
      "Vercel",
      "Netlify",
      "Render",
    ],
  },
  {
    title: "Digital Platforms & Data Management",
    icon: "digital",
    skills: [
      "LMIS",
      "Musaned",
      "Easy Enjaz",
      "FETA Agency Application",
      "TeleSign",
      "Wafid",
    ],
  },
  {
    title: "Professional & Interpersonal Skills",
    icon: "people",
    skills: [
      "Problem-Solving",
      "Communication",
      "Teamwork",
      "Time Management",
      "Adaptability",
    ],
  },
];

// ======================================
// TECHNOLOGY LOGOS
// ======================================

const skillLogos = {
  HTML5:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",

  CSS3:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",

  JavaScript:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",

  "React.js":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",

  "Tailwind CSS":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",

  "Node.js":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",

  "Express.js":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",

  NestJS:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg",

  PHP:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",

  Laravel:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",

  Python:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",

  Java:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",

  "C++":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",

  MongoDB:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",

  PostgreSQL:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",

  SQL:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",

  "React Native":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",

  "Android Development":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg",

  Figma:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",

  Cypress:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cypressio/cypressio-original.svg",

  JUnit:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/junit/junit-original.svg",

  Docker:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",

  Git:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",

  GitHub:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",

  Vercel:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",

  Netlify:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg",

  // Local digital platform logos
  LMIS: lmisLogo,
  Musaned: musanedLogo,
  "Easy Enjaz": easyEnjazLogo,
  "FETA Agency Application": fetaLogo,
  TeleSign: teleSignLogo,
  Wafid: wafidLogo,
};

// ======================================
// GENERAL ICONS
// ======================================

const generalIcons = {
  Render: { symbol: "R", color: "#46E3B7" },

  "Problem-Solving": { symbol: "✦", color: "#E5B94B" },
  Communication: { symbol: "◉", color: "#4A90E2" },
  Teamwork: { symbol: "♧", color: "#9B75D7" },
  "Time Management": { symbol: "◷", color: "#E5A43A" },
  Adaptability: { symbol: "↗", color: "#47A98B" },
};

// ======================================
// CATEGORY ICONS
// ======================================

function SkillCategoryIcon({ type }) {
  const className = "h-4 w-4 shrink-0 text-accent sm:h-5 sm:w-5";

  if (type === "code") {
    return (
      <svg
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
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
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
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
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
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
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M7 8h10M7 12h10M7 16h6" />
      </svg>
    );
  }

  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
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

// ======================================
// SKILL LOGO COMPONENT
// ======================================

function SkillLogo({ skill }) {
  const [imageFailed, setImageFailed] = useState(false);

  const logo = skillLogos[skill];
  const general = generalIcons[skill];

  if (logo && !imageFailed) {
    return (
      <img
        src={logo}
        alt={`${skill} logo`}
        title={skill}
        loading="lazy"
        onError={() => setImageFailed(true)}
        className="h-8 w-8 object-contain transition-all duration-300 group-hover:scale-110 sm:h-10 sm:w-10"
      />
    );
  }

  if (general) {
    return (
      <span
        title={skill}
        className="flex h-8 w-8 items-center justify-center text-2xl font-bold transition-all duration-300 group-hover:scale-110 sm:h-10 sm:w-10 sm:text-3xl"
        style={{ color: general.color }}
      >
        {general.symbol}
      </span>
    );
  }

  return (
    <span className="text-xs font-bold text-accent">
      {skill.substring(0, 2).toUpperCase()}
    </span>
  );
}

// ======================================
// SKILLS SECTION
// ======================================

function Skills() {
  const [activeSkill, setActiveSkill] = useState(0);
  const sectionRef = useScrollReveal();

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="skills-section min-h-screen overflow-hidden bg-page px-3 pb-12 pt-24 transition-colors duration-300 sm:px-6 sm:pb-14 sm:pt-28 lg:px-12 lg:py-12"
    >
      <div className="mx-auto w-full max-w-7xl">

        {/* SKILLS HEADING */}

        <div className="skills-heading mb-5 text-center sm:mb-7">
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent sm:text-xs sm:tracking-[0.3em]">
            WHAT I WORK WITH
          </p>

          <h2 className="text-2xl font-bold text-primary sm:text-3xl lg:text-4xl">
            My <span className="text-accent-strong">Skills</span>
          </h2>

          <p className="mt-2 text-[10px] text-muted sm:text-sm">
            Technologies and abilities I work with.
          </p>
        </div>

        {/* SKILL CATEGORIES */}

        <div className="mx-auto max-w-4xl space-y-2">
          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              className={`skill-category border-b border-border/30 transition-colors duration-300 ${
                activeSkill === index ? "pb-3" : "pb-1"
              }`}
              style={{ "--card-index": index }}
            >
              {/* CATEGORY TITLE */}

              <button
                type="button"
                onClick={() =>
                  setActiveSkill(activeSkill === index ? -1 : index)
                }
                aria-expanded={activeSkill === index}
                className="flex w-full items-center justify-between gap-3 py-3 text-left transition-colors duration-300 hover:text-accent"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <SkillCategoryIcon type={group.icon} />

                  <span className="text-xs font-semibold text-primary sm:text-sm">
                    {group.title}
                  </span>
                </span>

                {/* EXPAND ICON */}

                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border/50 text-accent transition-transform duration-300 ${
                    activeSkill === index ? "rotate-180" : ""
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-3 w-3"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m6 9 6 6 6-6"
                    />
                  </svg>
                </span>
              </button>

              {/* EXPANDABLE SKILLS */}

              <div
                className={`grid transition-all duration-500 ease-in-out ${
                  activeSkill === index
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="grid grid-cols-3 gap-x-2 gap-y-4 py-3 sm:grid-cols-5 sm:gap-x-4 sm:gap-y-5 lg:grid-cols-7">
                    {group.skills.map((skill) => (
                      <div
                        key={skill}
                        className="group flex min-w-0 flex-col items-center justify-center gap-1.5 transition duration-300 hover:-translate-y-1"
                      >
                        {/* LOGO */}

                        <div className="flex h-10 w-10 items-center justify-center sm:h-12 sm:w-12">
                          <SkillLogo skill={skill} />
                        </div>

                        {/* SKILL NAME */}

                        <span className="max-w-full text-center text-[9px] leading-4 text-muted transition-colors duration-300 group-hover:text-accent sm:text-[10px]">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 text-center text-[10px] text-muted sm:text-xs">
          Select a category to explore my technical and professional skills.
        </p>
      </div>
    </section>
  );
}

export default Skills;
