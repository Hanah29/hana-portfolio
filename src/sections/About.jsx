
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
              A passionate developer who loves building digital experiences.
            </h3>

            <p className="mb-5 leading-8 text-[#B8A89A]">
              I am a Full Stack Developer interested in creating
              modern, responsive and user-friendly web applications.
              I enjoy transforming ideas into functional digital
              products through creativity and technology.
            </p>

            <p className="mb-8 leading-8 text-[#B8A89A]">
              My development interests include frontend design,
              backend development, database management and
              building complete web applications.
              I am continuously learning and improving my skills
              through practical projects.
            </p>

            <div className="grid grid-cols-2 gap-5 border-t border-[#8B542E]/30 pt-7">

              <div>
                <h4 className="font-semibold text-[#F1E7DC]">
                  Name
                </h4>
                <p className="mt-2 text-sm text-[#B8A89A]">
                  Hana Ayalew Mhiret
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-[#F1E7DC]">
                  Profession
                </h4>
                <p className="mt-2 text-sm text-[#B8A89A]">
                  Full Stack Developer
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-[#F1E7DC]">
                  Main Focus
                </h4>
                <p className="mt-2 text-sm text-[#B8A89A]">
                  Web Development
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
