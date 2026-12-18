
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

          {/* SOCIAL MEDIA ICONS */}
          <div className="mb-7 flex items-center justify-center gap-4 lg:justify-start">

            {/* GITHUB */}
            <a
              href="https://github.com/Hanah29"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#8B542E] text-[#C49A72] transition duration-300 hover:-translate-y-1 hover:bg-[#8B542E] hover:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.14 3.1 1.63.1-.72.4-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.1 5.51.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
              </svg>
            </a>

            {/* LINKEDIN */}
            <a
              href="https://www.linkedin.com/in/hana-ayalew-335767360?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#8B542E] text-[#C49A72] transition duration-300 hover:-translate-y-1 hover:bg-[#8B542E] hover:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path d="M20.45 2H3.55C2.7 2 2 2.67 2 3.5v17c0 .83.7 1.5 1.55 1.5h16.9c.86 0 1.55-.67 1.55-1.5v-17c0-.83-.69-1.5-1.55-1.5ZM8.2 18.5H5.25V9h2.95v9.5ZM6.73 7.7a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42ZM19 18.5h-2.95v-4.62c0-1.1-.02-2.52-1.54-2.52-1.55 0-1.79 1.2-1.79 2.44v4.7H9.77V9h2.83v1.3h.04c.4-.75 1.36-1.54 2.8-1.54 3 0 3.56 1.97 3.56 4.54v5.2Z" />
              </svg>
            </a>

            {/* TELEGRAM */}
            <a
              href="https://t.me/Naniya08"
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
              className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#8B542E] text-[#C49A72] transition duration-300 hover:-translate-y-1 hover:bg-[#8B542E] hover:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path d="M21.9 4.2 18.7 19.4c-.24 1.08-.87 1.35-1.76.84l-4.87-3.59-2.35 2.26c-.26.26-.48.48-.98.48l.35-4.96 9.02-8.15c.39-.35-.09-.55-.6-.2L6.35 13.2l-4.78-1.5c-1.04-.33-1.06-1.04.22-1.55L20.48 2.9c.87-.32 1.63.2 1.42 1.3Z" />
              </svg>
            </a>

          </div>

          {/* DOWNLOAD CV BUTTON */}
          <div className="flex justify-center lg:justify-start">
            <a
              href="/Hana-Ayalew-CV.pdf"
              download
              className="inline-flex items-center gap-2 rounded-lg bg-[#8B542E] px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-[#8B542E]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#A66A3D]"
            >
              Download My CV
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
