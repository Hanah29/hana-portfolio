
const journey = [
  {
    type: "Development Journey",
    title: "Full Stack Development",
    organization: "Personal Development Projects",
    period: "Current",
    description:
      "Developing practical web applications using React, JavaScript, Tailwind CSS, Node.js, Express and MongoDB. Building projects to strengthen frontend and backend development skills.",
  },
  {
    type: "Professional Experience",
    title: "Add Your Professional Job Title",
    organization: "Add Your Organization",
    period: "Add Your Employment Period",
    description:
      "Add a short description of your responsibilities, achievements and professional experience.",
  },
  {
    type: "Education",
    title: "Add Your Qualification",
    organization: "Add Your School or University",
    period: "Add Your Study Period",
    description:
      "Add your educational background, qualification and relevant achievements.",
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#0D0B09] px-6 py-24 lg:px-12"
    >
      <div className="mx-auto max-w-5xl">

        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#C49A72]">
            My journey
          </p>

          <h2 className="text-4xl font-bold text-[#F1E7DC] sm:text-5xl">
            Experience & <span className="text-[#A66A3D]">Education</span>
          </h2>
        </div>

        <div className="relative border-l-2 border-[#8B542E]/50 pl-8 sm:pl-12">

          {journey.map((item) => (
            <div key={item.type} className="relative mb-12 last:mb-0">

              <div className="absolute -left-[42px] top-1 h-5 w-5 rounded-full border-4 border-[#0D0B09] bg-[#C49A72] sm:-left-[58px]" />

              <div className="rounded-2xl border border-[#8B542E]/30 bg-[#241912] p-7 transition hover:border-[#C49A72]/60">

                <div className="mb-4 flex flex-wrap justify-between gap-3">

                  <span className="text-sm font-semibold text-[#C49A72]">
                    {item.type}
                  </span>

                  <span className="text-sm text-[#B8A89A]">
                    {item.period}
                  </span>

                </div>

                <h3 className="mb-2 text-xl font-bold text-[#F1E7DC]">
                  {item.title}
                </h3>

                <p className="mb-4 text-sm text-[#C49A72]">
                  {item.organization}
                </p>

                <p className="leading-7 text-[#B8A89A]">
                  {item.description}
                </p>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Experience;
