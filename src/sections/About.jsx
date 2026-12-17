
import profileImage from "../assets/aboutpic.png";

function About() {
  return (
    <section
      id="about"
      className="bg-[#17110D] px-6 py-24 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#C49A72]">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold text-[#F1E7DC] sm:text-5xl">
            About <span className="text-[#A66A3D]">Me</span>
          </h2>
        </div>

        <div className="grid items-center gap-14 lg:grid-cols-2">

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 rounded-3xl bg-[#8B542E]/20 blur-2xl" />

            <img
              src={profileImage}
              alt="Hana Ayalew Mhiret"
              className="relative h-[420px] w-full rounded-3xl border border-[#8B542E]/40 object-cover sm:h-[480px]"
            />
          </div>

          <div>
            <p className="mb-5 text-lg font-semibold text-[#C49A72]">
              Hello! I'm Hana Ayalew Mhiret.
            </p>

            <h3 className="mb-6 text-3xl font-bold leading-snug text-[#F1E7DC]">
            A dedicated Software Engineering graduate with a passion for building innovative digital solutions.
            </h3>

            <p className="mb-5 leading-8 text-[#B8A89A]">
             I am a Software Engineering graduate from Debre Berhan University, 
             where I completed my Bachelor's degree in 2026. I am passionate about technology,
             problem-solving, and developing innovative web applications that create meaningful digital experiences.
            </p>

            <p className="mb-8 leading-8 text-[#B8A89A]">
             Throughout my academic journey, I worked on various website development projects
              that helped me build a strong foundation in programming and software development. 
              I also gained practical exposure through both onsite and remote internship experiences, 
              where I developed my ability to adapt, collaborate, and learn in professional environments.
            </p>
            <p className="mb-8 leading-8 text-[#B8A89A]">Currently, I am gaining professional experience at 
              a foreign employment agency while continuing to strengthen my technical skills and pursue my passion for
               Full-Stack Web Development.</p>
                <p className="mb-8 leading-8 text-[#B8A89A]">I am always eager to learn new technologies, take on challenges, 
                  and transform creative ideas into reliable, user-friendly digital experiences. My goal is to grow as a software professional and contribute to impactful projects.</p>

            <div className="grid grid-cols-2 gap-5 border-t border-[#8B542E]/30 pt-7">

              <div>
                <h4 className="font-semibold text-[#F1E7DC]">
                 Education
                </h4>
                <p className="mt-2 text-sm text-[#B8A89A]">
                  BSc Software Engineering
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-[#F1E7DC]">
                 Specialization
                </h4>
                <p className="mt-2 text-sm text-[#B8A89A]">
                  Full-Stack Development
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-[#F1E7DC]">
                  Career Goal
                </h4>
                <p className="mt-2 text-sm text-[#B8A89A]">
                 Building impactful software
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-[#F1E7DC]">
                  Location
                </h4>
                <p className="mt-2 text-sm text-[#B8A89A]">
                  Ethiopia
                </p>
              </div>

            </div>

            <a
              href="#contact"
              className="mt-9 inline-block rounded-full bg-[#8B542E] px-8 py-4 font-semibold text-white transition hover:bg-[#A66A3D]"
            >
              Let's Talk
            </a>

          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
