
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
    period: "July 2026 – December 2026",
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
      className="experience-section min-h-screen overflow-hidden bg-page px-4 pb-12 pt-24 transition-colors duration-300 sm:px-6 sm:pt-28 lg:px-12 lg:py-16"
    >
      <div className="mx-auto w-full max-w-6xl">

        {/* SECTION HEADING */}
        <div className="experience-heading mb-8 text-center sm:mb-10">

          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent sm:text-[11px] sm:tracking-[0.3em]">
            My journey
          </p>

          <h2 className="text-2xl font-bold text-primary sm:text-3xl lg:text-4xl">
            Experience &{" "}
            <span className="text-accent-strong">
              Education
            </span>
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-xs leading-5 text-muted sm:text-sm sm:leading-6">
            My academic background, professional experience, and continuous
            development journey.
          </p>

        </div>

        {/* TIMELINE */}
        <div className="experience-timeline relative">

          {/* CENTER VERTICAL LINE */}
          <div className="absolute bottom-4 left-[9px] top-4 w-[2px] bg-border/60 lg:left-1/2 lg:-translate-x-1/2" />

          {journey.map((item, index) => (
            <div
              key={item.type}
              style={{ "--card-index": index }}
              className="experience-item relative mb-5 grid min-w-0 grid-cols-[20px_minmax(0,1fr)] items-start gap-2 last:mb-0 sm:grid-cols-[24px_minmax(0,1fr)] sm:gap-3 lg:mb-8 lg:grid-cols-[minmax(0,1fr)_32px_minmax(0,1fr)] lg:items-center lg:gap-4"
            >

              {/* EXPERIENCE CARD */}
              <div
                className={`col-start-2 min-w-0 lg:row-start-1 ${
                  index % 2 === 0
                    ? "lg:col-start-1"
                    : "lg:col-start-3"
                }`}
              >

                <div className="h-full rounded-xl border border-border/40 bg-card p-3 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-accent/70 sm:rounded-2xl sm:p-5 lg:p-6">

                  {/* TYPE AND DATE */}
                  <div className="mb-2 flex flex-wrap items-start justify-between gap-x-3 gap-y-1">

                    <span className="text-[9px] font-bold uppercase tracking-wider text-accent sm:text-xs">
                      {item.type}
                    </span>

                    <span className="text-[9px] leading-4 text-muted sm:text-xs">
                      {item.period}
                    </span>

                  </div>

                  {/* TITLE */}
                  <h3 className="mb-2 break-words text-sm font-bold leading-5 text-primary sm:text-base sm:leading-6 lg:text-lg">
                    {item.title}
                  </h3>

                  {/* ORGANIZATION */}
                  <p className="mb-2 break-words text-[11px] font-semibold text-accent sm:text-sm">
                    {item.organization}
                  </p>

                  {/* DESCRIPTION */}
                  <p className="text-[11px] leading-[1.6] text-muted sm:text-xs sm:leading-6 lg:text-sm">
                    {item.description}
                  </p>

                </div>
              </div>

              {/* TIMELINE DOT */}
              <div className="experience-dot absolute left-[3px] top-4 z-10 h-3.5 w-3.5 rounded-full border-[3px] border-page bg-accent shadow-[0_0_12px_var(--border)] sm:left-[4px] sm:top-5 sm:h-4 sm:w-4 lg:relative lg:left-auto lg:top-auto lg:col-start-2 lg:row-start-1 lg:mx-auto lg:h-5 lg:w-5" />

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Experience;
