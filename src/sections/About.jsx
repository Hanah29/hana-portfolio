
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
      className="about-section min-h-screen overflow-hidden bg-section px-3 pb-6 pt-20 transition-colors duration-300 sm:px-6 sm:pb-8 sm:pt-24 lg:flex lg:items-center lg:px-12 lg:py-8"
    >
      <div className="mx-auto w-full max-w-7xl">

        {/* ABOUT HEADING */}

        <div className="about-heading mb-4 text-center sm:mb-5">
          <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-accent sm:text-[10px] sm:tracking-[0.3em]">
            Get to know me
          </p>

          <h2 className="text-xl font-bold text-primary sm:text-2xl lg:text-3xl">
            About <span className="text-accent-strong">Me</span>
          </h2>
        </div>

        {/* ABOUT MAIN CONTENT */}

        <div className="grid grid-cols-[0.8fr_1.2fr] items-center gap-3 sm:gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">

          {/* PROFILE IMAGE */}

          <div className="about-image relative mx-auto w-full max-w-[140px] min-w-0 min-[380px]:max-w-[165px] sm:max-w-[230px] lg:max-w-[290px]">

            <div className="about-image-glow absolute -inset-1 rounded-2xl bg-accent/20 blur-xl sm:-inset-2" />

            <div className="about-image-frame relative overflow-hidden rounded-xl sm:rounded-2xl">
              <img
                src={profileImage}
                alt="Hana Ayalew Mhiret"
                className="h-[155px] w-full rounded-xl border border-border/40 object-cover object-center transition-transform duration-700 hover:scale-105 min-[380px]:h-[180px] sm:h-[235px] lg:h-[320px]"
              />
            </div>
          </div>

          {/* ABOUT TEXT */}

          <div className="about-content flex min-w-0 flex-col justify-center">

            <p className="about-item mb-1 text-[9px] font-bold text-accent sm:mb-1.5 sm:text-xs">
              Hello! I'm Hana Ayalew Mhiret.
            </p>

            <h3 className="about-item mb-1.5 text-[11px] font-bold leading-[1.5] text-primary min-[380px]:text-xs sm:mb-2 sm:text-base sm:leading-6 lg:text-lg">
              A Software Engineering graduate passionate about building
              innovative and user-friendly digital solutions.
            </h3>

            <p className="about-item mb-1.5 text-[9px] leading-[1.5] text-muted min-[380px]:text-[10px] sm:mb-2 sm:text-xs sm:leading-5">
              I graduated with a Bachelor's degree in Software Engineering
              from Debre Berhan University in 2026. I enjoy technology,
              problem-solving, and developing modern web applications.
            </p>

            {/* READ MORE CONTENT */}

            <div
              className={`about-extra grid transition-all duration-500 ease-in-out ${
                readMore
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="space-y-1.5 pb-1">

                  <p className="text-[9px] leading-[1.5] text-muted min-[380px]:text-[10px] sm:text-xs sm:leading-5">
                    Through academic projects and onsite and remote internships,
                    I gained practical development experience, teamwork,
                    adaptability, and problem-solving skills.
                  </p>

                  <p className="text-[9px] leading-[1.5] text-muted min-[380px]:text-[10px] sm:text-xs sm:leading-5">
                    I am currently gaining professional experience at a foreign
                    employment agency while improving my technical skills and
                    pursuing Full-Stack Web Development.
                  </p>

                  <p className="text-[9px] leading-[1.5] text-muted min-[380px]:text-[10px] sm:text-xs sm:leading-5">
                    My goal is to keep learning, embrace new challenges, and
                    build reliable software that creates meaningful impact.
                  </p>

                </div>
              </div>
            </div>

            {/* READ MORE BUTTON */}

            <button
              type="button"
              onClick={() => setReadMore(!readMore)}
              aria-expanded={readMore}
              className="about-read-more mb-2 mt-1 w-fit text-[9px] font-bold text-accent transition duration-300 hover:translate-x-1 hover:text-accent-strong sm:mb-2 sm:mt-1.5 sm:text-xs"
            >
              {readMore ? "Read Less " : "Read More "}
            </button>

            {/* PERSONAL INFORMATION */}

            <div className="grid grid-cols-2 gap-x-2 gap-y-2 border-t border-border/30 pt-2 sm:gap-x-5 sm:gap-y-3 sm:pt-3">

              <div className="about-info min-w-0">
                <h4 className="text-[9px] font-bold text-primary sm:text-xs">
                  Education
                </h4>
                <p className="mt-0.5 text-[8px] leading-3 text-muted min-[380px]:text-[9px] sm:text-[10px] sm:leading-4">
                  BSc Software Engineering
                </p>
              </div>

              <div className="about-info min-w-0">
                <h4 className="text-[9px] font-bold text-primary sm:text-xs">
                  Specialization
                </h4>
                <p className="mt-0.5 text-[8px] leading-3 text-muted min-[380px]:text-[9px] sm:text-[10px] sm:leading-4">
                  Full-Stack Development
                </p>
              </div>

              <div className="about-info min-w-0">
                <h4 className="text-[9px] font-bold text-primary sm:text-xs">
                  Career Goal
                </h4>
                <p className="mt-0.5 text-[8px] leading-3 text-muted min-[380px]:text-[9px] sm:text-[10px] sm:leading-4">
                  Building impactful software
                </p>
              </div>

              <div className="about-info min-w-0">
                <h4 className="text-[9px] font-bold text-primary sm:text-xs">
                  Location
                </h4>
                <p className="mt-0.5 text-[8px] leading-3 text-muted min-[380px]:text-[9px] sm:text-[10px] sm:leading-4">
                  Ethiopia
                </p>
              </div>

            </div>

            {/* CONTACT BUTTON */}

            <a
              href="#contact"
              className="about-button mt-2 inline-block w-fit rounded-full bg-button px-3.5 py-1.5 text-[9px] font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-button-hover sm:mt-3 sm:px-5 sm:py-2 sm:text-[10px]"
            >
              Contact Me
            </a>

          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
