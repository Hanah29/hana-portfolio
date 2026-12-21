import useScrollReveal from "../hooks/useScrollReveal";

const journey = [
  {
    type: "Education",
    title: "Bachelor of Science in Software Engineering",
    organization: "Debre Berhan University",
    period: "May 2022 – June 2026",
    description:
      "Completed a Bachelor's degree in Software Engineering, gaining knowledge in programming, software development, databases, web technologies, and software engineering principles.",
  },
  {
    type: "Onsite Internship",
    title: "Software Developer Intern",
    organization: "Qemer Software Technology PLC",
    period: "March 2025 – July 2025",
    description:
      "Worked on a Registration Management System and gained practical experience in frontend and backend development using React.js, Node.js, Express.js, MongoDB, and Tailwind CSS.",
  },
  {
    type: "Remote Internship",
    title: "Web Developer Intern",
    organization: "Kuraz Technologies PLC",
    period: "July 2025 – September 2025",
    description:
      "Gained practical experience in UI design using Figma and backend development using Laravel. Improved application design and remote collaboration skills.",
  },
  {
    type: "Professional Experience",
    title: "Data Encoder & Administrative Assistant",
    organization: "Omiyad Foreign Employment Agency",
    period: "July 2026 – Present",
    description:
      "Manage applicant information and recruitment documentation using digital platforms. Work with LMIS registration, passport and contract uploads, visa processing, medical appointments, insurance applications, and applicant verification.",
  },
  {
    type: "Development Journey",
    title: "Full Stack Development",
    organization: "Personal Development Projects",
    period: "Current",
    description:
      "Building practical web applications using React, JavaScript, Tailwind CSS, Node.js, Express.js, and MongoDB while strengthening frontend and backend development skills.",
  },
];

function Experience() {
  const sectionRef = useScrollReveal();

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="experience-section bg-page px-5 py-12 transition-colors duration-300 lg:px-12 lg:py-16"
    >
      <div className="mx-auto max-w-6xl">

        {/* SECTION HEADING */}
        <div className="experience-heading mb-10 text-center">

          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
            My journey
          </p>

          <h2 className="text-2xl font-bold text-primary sm:text-3xl">
            Experience &{" "}
            <span className="text-accent-strong">Education</span>
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-xs text-muted sm:text-sm">
            My academic background, professional experience, and continuous
            development journey.
          </p>

        </div>

        {/* TIMELINE */}
        <div className="experience-timeline relative">

          {/* CENTER VERTICAL LINE */}
          <div className="absolute bottom-4 left-[11px] top-4 w-[2px] bg-border/60 lg:left-1/2 lg:-translate-x-1/2" />

          {journey.map((item, index) => (
            <div
              key={item.type}
              style={{ "--card-index": index }}
              className="experience-item relative mb-7 grid grid-cols-[24px_1fr] items-center gap-3 last:mb-0 lg:grid-cols-[1fr_32px_1fr] lg:gap-4"
            >

              {/* EXPERIENCE CARD */}
              <div
                className={`col-start-2 lg:row-start-1 ${
                  index % 2 === 0
                    ? "lg:col-start-1"
                    : "lg:col-start-3"
                }`}
              >

                <div className="rounded-2xl border border-border/40 bg-card p-4 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-accent/70 sm:p-5">

                  {/* TYPE AND DATE */}
                  <div className="mb-2 flex flex-wrap justify-between gap-2">

                    <span className="text-[10px] font-bold uppercase tracking-wider text-accent sm:text-xs">
                      {item.type}
                    </span>

                    <span className="text-[10px] text-muted sm:text-xs">
                      {item.period}
                    </span>

                  </div>

                  {/* TITLE */}
                  <h3 className="mb-1.5 text-sm font-bold leading-5 text-primary sm:text-base">
                    {item.title}
                  </h3>

                  {/* ORGANIZATION */}
                  <p className="mb-2 text-xs font-semibold text-accent sm:text-sm">
                    {item.organization}
                  </p>

                  {/* DESCRIPTION */}
                  <p className="text-xs leading-5 text-muted sm:text-[13px]">
                    {item.description}
                  </p>

                </div>
              </div>

              {/* TIMELINE DOT */}
              <div className="experience-dot absolute left-[4px] top-5 z-10 h-4 w-4 rounded-full border-[3px] border-page bg-accent shadow-[0_0_12px_var(--border)] lg:relative lg:left-auto lg:top-auto lg:col-start-2 lg:row-start-1 lg:mx-auto lg:h-5 lg:w-5" />

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Experience;