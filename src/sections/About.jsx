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
      className="about-section flex min-h-[calc(100vh-80px)] items-center overflow-hidden bg-section px-5 py-6 transition-colors duration-300 lg:px-12 lg:py-8"
    >
      <div className="mx-auto w-full max-w-7xl">

        {/* SECTION HEADING */}
        <div className="about-heading mb-5 text-center">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Get to know me
          </p>

          <h2 className="text-2xl font-bold text-primary sm:text-3xl">
            About <span className="text-accent-strong">Me</span>
          </h2>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid items-center gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">

          {/* PROFILE IMAGE */}
          <div className="about-image relative mx-auto w-full max-w-[280px] lg:max-w-[320px]">
            <div className="about-image-glow absolute -inset-2 rounded-2xl bg-accent/20 blur-xl" />

            <div className="about-image-frame relative overflow-hidden rounded-2xl">
              <img
                src={profileImage}
                alt="Hana Ayalew Mhiret"
                className="h-[240px] w-full rounded-2xl border border-border/40 object-cover object-center transition-transform duration-700 hover:scale-105 sm:h-[280px] lg:h-[350px]"
              />
            </div>
          </div>

          {/* ABOUT TEXT */}
          <div className="about-content flex flex-col justify-center">

            <p className="about-item mb-2 text-sm font-bold text-accent">
              Hello! I'm Hana Ayalew Mhiret.
            </p>

            <h3 className="about-item mb-3 text-base font-bold leading-6 text-primary sm:text-lg">
              A Software Engineering graduate passionate about building
              innovative and user-friendly digital solutions.
            </h3>

            {/* INTRODUCTION */}
            <p className="about-item mb-2 text-sm leading-6 text-muted">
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

                  <p className="text-sm leading-6 text-muted">
                    Through academic projects and onsite and remote internships,
                    I gained practical development experience, teamwork,
                    adaptability, and problem-solving skills.
                  </p>

                  <p className="text-sm leading-6 text-muted">
                    I am currently gaining professional experience at a foreign
                    employment agency while improving my technical skills and
                    pursuing Full-Stack Web Development.
                  </p>

                  <p className="text-sm leading-6 text-muted">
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
              className="about-read-more mb-4 mt-2 w-fit text-sm font-bold text-accent transition duration-300 hover:translate-x-1 hover:text-accent-strong"
            >
              {readMore ? "Read Less ↑" : "Read More ↓"}
            </button>

            {/* PERSONAL INFORMATION */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border/30 pt-3">

              <div className="about-info">
                <h4 className="text-xs font-bold text-primary">
                  Education
                </h4>
                <p className="mt-1 text-xs text-muted">
                  BSc Software Engineering
                </p>
              </div>

              <div className="about-info">
                <h4 className="text-xs font-bold text-primary">
                  Specialization
                </h4>
                <p className="mt-1 text-xs text-muted">
                  Full-Stack Development
                </p>
              </div>

              <div className="about-info">
                <h4 className="text-xs font-bold text-primary">
                  Career Goal
                </h4>
                <p className="mt-1 text-xs text-muted">
                  Building impactful software
                </p>
              </div>

              <div className="about-info">
                <h4 className="text-xs font-bold text-primary">
                  Location
                </h4>
                <p className="mt-1 text-xs text-muted">
                  Ethiopia
                </p>
              </div>

            </div>

            {/* CONTACT BUTTON */}
            <a
              href="#contact"
              className="about-button mt-4 inline-block w-fit rounded-full bg-button px-6 py-2 text-xs font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-button-hover"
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