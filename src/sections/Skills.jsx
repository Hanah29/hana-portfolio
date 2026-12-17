const skillGroups = [
  {
    title: "Web & Software Development",
    skills: [
      "HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS",
      "Node.js", "Express.js", "NestJS", "PHP", "Laravel",
      "Python", "Java", "C++",
    ],
  },
  {
    title: "Database & Mobile Development",
    skills: [
      "MongoDB", "PostgreSQL", "SQL",
      "React Native", "Android Development",
    ],
  },
  {
    title: "UI/UX Design, Testing & Deployment",
    skills: [
      "Figma", "Cypress", "JUnit", "Docker",
      "Git", "GitHub", "Vercel", "Netlify", "Render",
    ],
  },
  {
    title: "Digital Platforms & Data Management",
    skills: [
      "LMIS", "Musaned", "Easy Enjaz",
      "FETA Agency Application", "TeleSign", "Wafid",
    ],
  },
  {
    title: "Professional & Interpersonal Skills",
    skills: [
      "Problem-Solving", "Communication",
      "Teamwork", "Time Management", "Adaptability",
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#0D0B09] px-5 py-12 lg:px-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl">

        {/* SECTION HEADING */}
        <div className="mb-8 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#C49A72]">
            WHAT I WORK WITH
          </p>

          <h2 className="text-3xl font-bold text-[#F1E7DC] sm:text-4xl">
            Skills & <span className="text-[#A66A3D]">Technologies</span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#B8A89A]">
            A combination of technical expertise, digital tools,
            and professional abilities.
          </p>
        </div>

        {/* SKILL CARDS */}
        <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">

          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-[#8B542E]/30 bg-[#241912] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#C49A72]/60 sm:p-6"
            >

              <h3 className="mb-4 text-lg font-bold text-[#C49A72]">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-2">

                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#8B542E]/40 bg-[#0D0B09] px-4 py-2 text-xs font-medium text-[#F1E7DC] transition hover:bg-[#8B542E] hover:text-white sm:text-sm"
                  >
                    {skill}
                  </span>
                ))}

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;
