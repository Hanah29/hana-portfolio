import profileImage from "../assets/profile.jpeg";

function Home() {
  return (
    <section
      id="home"
className="relative flex min-h-[calc(100vh-80px)] items-center overflow-hidden bg-[#0D0B09] px-5 pt-20 pb-16 lg:px-12 lg:pt-22 lg:pb-20"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-40 top-20 h-72 w-72 rounded-full bg-[#4C280D]/20 blur-[110px]" />

      <div className="pointer-events-none absolute -right-40 bottom-5 h-80 w-80 rounded-full bg-[#8B542E]/10 blur-[120px]" />

      {/* MAIN CONTAINER */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">

        {/* LEFT SIDE - INTRODUCTION */}
        <div className="animate-fade-up w-full text-center lg:text-left">

          <p className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#C49A72]">
            <span className="h-px w-7 bg-[#8B542E]" />
            Welcome to my portfolio
            <span className="h-px w-7 bg-[#8B542E] lg:hidden" />
          </p>

          <h1 className="mb-3 text-4xl font-bold leading-tight tracking-tight text-[#F1E7DC] sm:text-5xl xl:text-6xl">
            HANA AYALEW
            <span className="mt-1 block text-[#A66A3D]">
              MHIRET
            </span>
          </h1>

          <h2 className="mb-4 text-xl font-semibold text-[#C49A72] sm:text-2xl">
            Full-Stack Developer | Software Engineering Graduate
          </h2>

          <p className="mx-auto mb-6 max-w-xl text-sm leading-7 text-[#B8A89A] lg:mx-0 sm:text-base">
            I build modern websites and meaningful digital experiences.
            Turning ideas into functional, beautiful, and user-friendly
            web applications through code and creativity.
          </p>

          {/* BUTTONS */}
          <div className="mb-7 flex flex-wrap justify-center gap-3 lg:justify-start">

            <a
              href="#projects"
              className="rounded-full bg-[#8B542E] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#8B542E]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#A66A3D]"
            >
              View My Projects
            </a>

            <a
              href="#contact"
              className="rounded-full border border-[#8B542E] px-6 py-3 text-sm font-semibold text-[#F1E7DC] transition duration-300 hover:-translate-y-1 hover:bg-[#241912]"
            >
              Contact Me
            </a>

            <a
              href="/Hana-Ayalew-CV.pdf"
              download
              className="rounded-full border border-[#8B542E] px-6 py-3 text-sm font-semibold text-[#F1E7DC] transition hover:bg-[#241912]"
            >
              Download My CV ↓
            </a>

          </div>

          {/* SOCIAL LINKS */}
          <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">

            <span className="text-xs text-[#B8A89A]">
              Find me on:
            </span>

            <a
              href="https://github.com/Hanah29"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-sm font-semibold text-[#C49A72] transition hover:text-white"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/hana-ayalew-335767360?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-sm font-semibold text-[#C49A72] transition hover:text-white"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://t.me/Naniya08"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-[#C49A72] transition hover:text-white"
            >
              Telegram ↗
            </a>

          </div>

        </div>

        {/* RIGHT SIDE - PROFILE IMAGE */}
        <div className="animate-float relative mx-auto w-full max-w-xs sm:max-w-sm lg:max-w-md">

          {/* OUTER GLOW */}
          <div className="absolute inset-4 rounded-[2rem] bg-[#8B542E]/30 blur-3xl" />

          {/* IMAGE FRAME */}
          <div className="relative rounded-[2rem] border border-[#8B542E]/40 bg-[#241912] p-2.5 shadow-2xl shadow-black">

            <div className="overflow-hidden rounded-[1.5rem]">

              <img
                src={profileImage}
                alt="Hana Ayalew Mhiret - Full Stack Developer"
                className="h-[300px] w-full object-cover object-center sm:h-[380px] lg:h-[420px]"
              />

            </div>

          </div>

          {/* DECORATIVE LABEL */}
          <div className="absolute -bottom-4 left-2 rounded-xl border border-[#8B542E]/40 bg-[#241912] px-4 py-3 shadow-xl sm:-left-6">

            <p className="text-xs font-semibold text-[#F1E7DC]">
              Full Stack Developer
            </p>

            <p className="mt-1 text-[10px] text-[#C49A72]">
              Creative · Passionate · Innovative
            </p>

          </div>

          {/* TOP DECORATION */}
          <div className="absolute -right-2 -top-3 h-12 w-12 rounded-xl border border-[#C49A72]/40 bg-[#4C280D]/60 backdrop-blur-md sm:-right-4" />

        </div>

      </div>

    </section>
  );
}

export default Home;
