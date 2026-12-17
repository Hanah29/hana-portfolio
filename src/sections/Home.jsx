
import profileImage from "../assets/profile.jpeg";

function Home() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0D0B09] px-6 pb-16 pt-32 lg:px-12"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-40 top-32 h-80 w-80 rounded-full bg-[#4C280D]/20 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#8B542E]/10 blur-[140px]" />

      {/* MAIN CONTAINER */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* LEFT SIDE - INTRODUCTION */}
        <div className="animate-fade-up text-center lg:text-left">

          <p className="mb-6 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#C49A72]">
            <span className="h-px w-8 bg-[#8B542E]" />
            Welcome to my portfolio
            <span className="h-px w-8 bg-[#8B542E] lg:hidden" />
          </p>

          <h1 className="mb-5 text-5xl font-bold leading-tight tracking-tight text-[#F1E7DC] sm:text-6xl xl:text-7xl">
            HANA AYALEW
            <span className="mt-2 block text-[#A66A3D]">
              MHIRET
            </span>
          </h1>

          <h2 className="mb-6 text-2xl font-semibold text-[#C49A72] sm:text-3xl">
            Full-Stack Developer | Software Engineering Graduate
          </h2>

          <p className="mx-auto mb-9 max-w-xl text-base leading-8 text-[#B8A89A] lg:mx-0">
I build modern websites and meaningful digital experiences. Turning ideas into functional, beautiful, and user-friendly web applications through code and creativity.
          </p>

          {/* BUTTONS */}
          <div className="mb-10 flex flex-wrap justify-center gap-4 lg:justify-start">

            <a
              href="#projects"
              className="rounded-full bg-[#8B542E] px-8 py-4 font-semibold text-white shadow-lg shadow-[#8B542E]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#A66A3D]"
            >
              View My Projects
            </a>

            <a
              href="#contact"
              className="rounded-full border border-[#8B542E] px-8 py-4 font-semibold text-[#F1E7DC] transition duration-300 hover:-translate-y-1 hover:bg-[#241912]"
            >
              Contact Me
            </a> <a
  href="/Hana-Ayalew-CV.pdf"
  download
  className="rounded-full border border-[#8B542E] px-8 py-4 font-semibold text-[#F1E7DC] transition hover:bg-[#241912]"
>
  Download My CV ↓
</a>


          </div>

          {/* SOCIAL LINKS */}
          <div className="flex items-center justify-center gap-5 lg:justify-start">

            <span className="text-sm text-[#B8A89A]">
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
            className="text-sm font-semibold text-[#C49A72] hover:text-white"
          >
            Telegram ↗
          </a>
          </div>

        </div>

        {/* RIGHT SIDE - PROFILE IMAGE */}
        <div className="animate-float relative mx-auto w-full max-w-md">

          {/* OUTER GLOW */}
          <div className="absolute inset-4 rounded-[2rem] bg-[#8B542E]/30 blur-3xl" />

          {/* IMAGE FRAME */}
          <div className="relative rounded-[2rem] border border-[#8B542E]/40 bg-[#241912] p-3 shadow-2xl shadow-black">

            <div className="overflow-hidden rounded-[1.5rem]">

              <img
                src={profileImage}
                alt="Hana Ayalew Mhiret - Full Stack Developer"
                className="h-[420px] w-full object-cover object-center sm:h-[500px]"
              />

            </div>

          </div>

          {/* DECORATIVE LABEL */}
          <div className="absolute -bottom-6 -left-5 rounded-2xl border border-[#8B542E]/40 bg-[#241912] px-6 py-4 shadow-xl sm:-left-10">

            <p className="text-sm font-semibold text-[#F1E7DC]">
              Full Stack Developer
            </p>

            <p className="mt-1 text-xs text-[#C49A72]">
              Creative · Passionate · Innovative
            </p>

          </div>

          {/* TOP DECORATION */}
          <div className="absolute -right-3 -top-5 h-16 w-16 rounded-2xl border border-[#C49A72]/40 bg-[#4C280D]/60 backdrop-blur-md sm:-right-6" />

        </div>

      </div>

    </section>
  );
}

export default Home;
