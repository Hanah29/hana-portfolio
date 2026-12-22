
import { useState } from "react";
import profileImage from "../assets/aboutpic.png";
import useScrollReveal from "../hooks/useScrollReveal";

function About() {
  const [readMore, setReadMore] = useState(false);
  const sectionRef = useScrollReveal();

  return (
    <section
      ref={sectionRef}
      id="about"
      className="about-section flex min-h-screen items-center overflow-hidden bg-section px-3 pb-10 pt-24 transition-colors duration-300 sm:px-6 sm:pt-28 lg:min-h-[calc(100vh-80px)] lg:px-12 lg:py-10"
    >
      <div className="mx-auto w-full max-w-7xl">

        {/* SECTION HEADING */}
        <div className="about-heading mb-6 text-center sm:mb-8">
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent sm:text-xs sm:tracking-[0.3em]">
            Get to know me
          </p>

          <h2 className="text-2xl font-bold text-primary sm:text-3xl lg:text-4xl">
            About <span className="text-accent-strong">Me</span>
          </h2>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-[0.8fr_1.2fr] items-center gap-3 sm:gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">

          {/* PROFILE IMAGE */}
          <div className="about-image relative mx-auto w-full max-w-[150px] min-w-0 min-[380px]:max-w-[180px] sm:max-w-[280px] lg:max-w-[350px]">
            <div className="about-image-glow absolute -inset-1 rounded-2xl bg-accent/20 blur-xl sm:-inset-3" />

            <div className="about-image-frame relative overflow-hidden rounded-xl sm:rounded-2xl">
              <img
                src={profileImage}
                alt="Hana Ayalew Mhiret"
                className="h-[170px] w-full rounded-xl border border-border/40 object-cover object-center transition-transform duration-700 hover:scale-105 min-[380px]:h-[200px] sm:h-[280px] lg:h-[380px]"
              />
            </div>
          </div>

          {/* ABOUT TEXT */}
          <div className="about-content flex min-w-0 flex-col justify-center">

            <p className="about-item mb-1 text-[10px] font-bold text-accent sm:mb-2 sm:text-sm">
              Hello! I'm Hana Ayalew Mhiret.
            </p>

            <h3 className="about-item mb-2 text-xs font-bold leading-5 text-primary min-[380px]:text-sm sm:mb-3 sm:text-lg sm:leading-7 lg:text-xl">
              A Software Engineering graduate passionate about building
              innovative and user-friendly digital solutions.
            </h3>

            {/* INTRODUCTION */}
            <p className="about-item mb-2 text-[10px] leading-[1.5] text-muted min-[380px]:text-xs sm:mb-3 sm:text-sm sm:leading-6">
              I graduated with a Bachelor's degree in Software Engineering
              from Debre Berhan University in 2026. I enjoy technology,
              problem-solving, and developing modern web applications.
            </p>

            {/* ADDITIONAL CONTENT */}
            <div
              className={`about-extra grid transition-all duration-500 ease-in-out ${
                readMore
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="space-y-2 pb-1">

                  <p className="text-[10px] leading-[1.5] text-muted min-[380px]:text-xs sm:text-sm sm:leading-6">
                    Through academic projects and onsite and remote internships,
                    I gained practical development experience, teamwork,
                    adaptability, and problem-solving skills.
                  </p>

                  <p className="text-[10px] leading-[1.5] text-muted min-[380px]:text-xs sm:text-sm sm:leading-6">
                    I am currently gaining professional experience at a foreign
                    employment agency while improving my technical skills and
                    pursuing Full-Stack Web Development.
                  </p>

                  <p className="text-[10px] leading-[1.5] text-muted min-[380px]:text-xs sm:text-sm sm:leading-6">
                    My goal is to keep learning, embrace new challenges, and
                    build reliable software that creates meaningful impact.
                  </p>

                </div>
              </div>
            </div>

            {/* READ MORE / READ LESS */}
            <button
              type="button"
              onClick={() => setReadMore(!readMore)}
              aria-expanded={readMore}
              className="about-read-more mb-3 mt-1 w-fit text-[10px] font-bold text-accent transition duration-300 hover:translate-x-1 hover:text-accent-strong sm:mb-4 sm:mt-2 sm:text-sm"
            >
              {readMore ? "Read Less ↑" : "Read More ↓"}
            </button>

            {/* PERSONAL INFORMATION */}
            <div className="grid grid-cols-2 gap-x-2 gap-y-3 border-t border-border/30 pt-3 sm:gap-x-5 sm:gap-y-4 sm:pt-4">

              <div className="about-info min-w-0">
                <h4 className="text-[10px] font-bold text-primary sm:text-sm">
                  Education
                </h4>
                <p className="mt-1 text-[9px] leading-4 text-muted min-[380px]:text-[10px] sm:text-xs">
                  BSc Software Engineering
                </p>
              </div>

              <div className="about-info min-w-0">
                <h4 className="text-[10px] font-bold text-primary sm:text-sm">
                  Specialization
                </h4>
                <p className="mt-1 text-[9px] leading-4 text-muted min-[380px]:text-[10px] sm:text-xs">
                  Full-Stack Development
                </p>
              </div>

              <div className="about-info min-w-0">
                <h4 className="text-[10px] font-bold text-primary sm:text-sm">
                  Career Goal
                </h4>
                <p className="mt-1 text-[9px] leading-4 text-muted min-[380px]:text-[10px] sm:text-xs">
                  Building impactful software
                </p>
              </div>

              <div className="about-info min-w-0">
                <h4 className="text-[10px] font-bold text-primary sm:text-sm">
                  Location
                </h4>
                <p className="mt-1 text-[9px] leading-4 text-muted min-[380px]:text-[10px] sm:text-xs">
                  Ethiopia
                </p>
              </div>

            </div>

            {/* CONTACT BUTTON */}
            <a
              href="#contact"
              className="about-button mt-3 inline-block w-fit rounded-full bg-button px-4 py-2 text-[10px] font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-button-hover sm:mt-5 sm:px-6 sm:text-xs"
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
