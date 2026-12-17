
const skillGroups = [
  {
    title: "Web & Software Development",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS", "Node.js", "Express.js","NestJS","PHP","Laravel","Python","Java","c++"],
  },
  {
    title: "Database & Mobile Development",
    skills: ["MongoDB", "PostgreSQL","SQL","React Native", "Android Development"],
  },
  {
    title: "UI/UX Design, Testing & Deployment",
    skills: ["Figma", "Cypress","JUnit", "Docker","Git", "GitHub","Vercel", "Netlify","Render"],
  },
  {
    title: "Digital Platforms & Data Management",
    skills: ["LMIS", "Musaned", "easy enjaz", "FETA Agency Application","TeleSign", "Wafid"],
  },
    {
    title: "Professional & Interpersonal Skills",
    skills: ["Problem-Solving", "Communication", "Teamwork", "Time Management","Adaptability"],
  },
];

function Skills() {
  return (
    <section id="skills" className="bg-[#0D0B09] px-6 py-24 lg:px-12">

      <div className="mx-auto max-w-7xl">

        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#C49A72]">
           WHAT I WORK WITH
          </p>

          <h2 className="text-4xl font-bold text-[#F1E7DC] sm:text-5xl">
            Skills & <span className="text-[#A66A3D]">Technologies</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[#B8A89A]">
            A combination of technical expertise, digital tools, and professional abilities.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2">

          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-[#8B542E]/30 bg-[#241912] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#C49A72]/60"
            >

              <h3 className="mb-7 text-xl font-bold text-[#C49A72]">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-3">

                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#8B542E]/40 bg-[#0D0B09] px-5 py-3 text-sm font-medium text-[#F1E7DC] transition hover:bg-[#8B542E] hover:text-white"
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
