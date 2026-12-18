
import { useState } from "react";
import profileImage from "../assets/aboutpic.png";

function About() {
  const [readMore, setReadMore] = useState(false);

  return (
    <section
      id="about"
      className="flex min-h-[calc(100vh-80px)] items-center bg-[#17110D] px-5 py-6 lg:px-12 lg:py-8"
    >
      <div className="mx-auto w-full max-w-7xl">

        {/* SECTION HEADING */}
        <div className="mb-5 text-center">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.3em] text-[#C49A72]">
            Get to know me
          </p>

          <h2 className="text-2xl font-bold text-[#F1E7DC] sm:text-3xl">
            About <span className="text-[#A66A3D]">Me</span>
          </h2>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid items-center gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">

          {/* PROFILE IMAGE */}
          <div className="relative mx-auto w-full max-w-[280px] lg:max-w-[320px]">
            <div className="absolute -inset-2 rounded-2xl bg-[#8B542E]/20 blur-xl" />

            <img
              src={profileImage}
              alt="Hana Ayalew Mhiret"
              className="relative h-[240px] w-full rounded-2xl border border-[#8B542E]/40 object-cover object-center sm:h-[280px] lg:h-[350px]"
            />
          </div>

          {/* ABOUT TEXT */}
          <div className="flex flex-col justify-center">

            <p className="mb-2 text-sm font-bold text-[#C49A72]">
              Hello! I'm Hana Ayalew Mhiret.
            </p>

            <h3 className="mb-3 text-base font-bold leading-6 text-[#F1E7DC] sm:text-lg">
              A Software Engineering graduate passionate about building
              innovative and user-friendly digital solutions.
            </h3>

            {/* ALWAYS VISIBLE INTRODUCTION */}
            <p className="mb-2 text-sm leading-6 text-[#B8A89A]">
              I graduated with a Bachelor's degree in Software Engineering
              from Debre Berhan University in 2026. I enjoy technology,
              problem-solving, and developing modern web applications.
            </p>

            {/* ADDITIONAL CONTENT */}
            {readMore && (
              <div className="space-y-2">
                <p className="text-sm leading-6 text-[#B8A89A]">
                  Through academic projects and onsite and remote internships,
                  I gained practical development experience, teamwork,
                  adaptability, and problem-solving skills.
                </p>

                <p className="text-sm leading-6 text-[#B8A89A]">
                  I am currently gaining professional experience at a foreign
                  employment agency while improving my technical skills and
                  pursuing Full-Stack Web Development.
                </p>

                <p className="text-sm leading-6 text-[#B8A89A]">
                  My goal is to keep learning, embrace new challenges, and
                  build reliable software that creates meaningful impact.
                </p>
              </div>
            )}

            {/* READ MORE / READ LESS */}
            <button
              type="button"
              onClick={() => setReadMore(!readMore)}
              aria-expanded={readMore}
              className="mb-4 mt-2 w-fit text-sm font-bold text-[#C49A72] transition hover:text-[#F1E7DC]"
            >
              {readMore ? "Read Less ↑" : "Read More ↓"}
            </button>

            {/* PERSONAL INFORMATION */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#8B542E]/30 pt-3">

              <div>
                <h4 className="text-xs font-bold text-[#F1E7DC]">
                  Education
                </h4>
                <p className="mt-1 text-xs text-[#B8A89A]">
                  BSc Software Engineering
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#F1E7DC]">
                  Specialization
                </h4>
                <p className="mt-1 text-xs text-[#B8A89A]">
                  Full-Stack Development
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#F1E7DC]">
                  Career Goal
                </h4>
                <p className="mt-1 text-xs text-[#B8A89A]">
                  Building impactful software
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#F1E7DC]">
                  Location
                </h4>
                <p className="mt-1 text-xs text-[#B8A89A]">
                  Ethiopia
                </p>
              </div>

            </div>

            {/* CONTACT BUTTON */}
            <a
              href="#contact"
              className="mt-4 inline-block w-fit rounded-full bg-[#8B542E] px-6 py-2 text-xs font-bold text-white transition hover:bg-[#A66A3D]"
            >
              Let's Talk →
            </a>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
