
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
  return (
    <section
      id="experience"
      className="bg-[#0D0B09] px-5 py-16 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">

        {/* SECTION HEADING */}
        <div className="mb-14 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#C49A72]">
            My journey
          </p>

          <h2 className="text-3xl font-bold text-[#F1E7DC] sm:text-4xl">
            Experience &{" "}
            <span className="text-[#A66A3D]">Education</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm text-[#B8A89A]">
            My academic background, professional experience, and continuous
            development journey.
          </p>
        </div>

        {/* TIMELINE */}
        <div className="relative">

          {/* CENTER VERTICAL LINE */}
          <div className="absolute bottom-4 left-[11px] top-4 w-[2px] bg-[#8B542E]/60 lg:left-1/2 lg:-translate-x-1/2" />

          {journey.map((item, index) => (
            <div
              key={item.type}
              className="relative mb-10 grid grid-cols-[24px_1fr] items-center gap-4 last:mb-0 lg:grid-cols-[1fr_32px_1fr] lg:gap-5"
            >

              {/* LEFT CARD - EVEN ITEMS */}
              <div
                className={`col-start-2 lg:row-start-1 ${
                  index % 2 === 0
                    ? "lg:col-start-1"
                    : "lg:col-start-3"
                }`}
              >
                <div className="rounded-2xl border border-[#8B542E]/40 bg-[#241912] p-5 shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-[#C49A72]/70 sm:p-6">

                  <div className="mb-3 flex flex-wrap justify-between gap-2 lg:justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C49A72]">
                      {item.type}
                    </span>

                    <span className="text-xs text-[#B8A89A]">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mb-2 text-base font-bold leading-6 text-[#F1E7DC] sm:text-lg">
                    {item.title}
                  </h3>

                  <p className="mb-3 text-sm font-semibold text-[#C49A72]">
                    {item.organization}
                  </p>

                  <p className="text-sm leading-6 text-[#B8A89A]">
                    {item.description}
                  </p>

                </div>
              </div>

              {/* CENTER TIMELINE DOT */}
              <div className="absolute left-[4px] top-6 z-10 h-4 w-4 rounded-full border-[3px] border-[#0D0B09] bg-[#C49A72] shadow-[0_0_12px_#8B542E] lg:relative lg:left-auto lg:top-auto lg:col-start-2 lg:row-start-1 lg:mx-auto lg:h-5 lg:w-5" />

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Experience;
