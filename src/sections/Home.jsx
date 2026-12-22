
import { useEffect, useState } from "react";
import profileImage from "../assets/profile.png";
import useScrollReveal from "../hooks/useScrollReveal";

function Home() {
  const sectionRef = useScrollReveal();

  const fullTitle =
    "Full-Stack Developer | Software Engineering Graduate";

  const [typedTitle, setTypedTitle] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // TYPING ANIMATION
  useEffect(() => {
    let timeout;

    if (!isDeleting && typedTitle === fullTitle) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2000);
    } else if (isDeleting && typedTitle === "") {
      timeout = setTimeout(() => {
        setIsDeleting(false);
      }, 500);
    } else {
      timeout = setTimeout(() => {
        setTypedTitle((current) =>
          isDeleting
            ? current.slice(0, -1)
            : fullTitle.slice(0, current.length + 1)
        );
      }, isDeleting ? 30 : 65);
    }

    return () => clearTimeout(timeout);
  }, [typedTitle, isDeleting]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-10 pt-24 transition-colors duration-300 sm:px-6 sm:pt-28 lg:min-h-[calc(100vh-80px)] lg:px-12 lg:py-20"
      style={{ backgroundColor: "var(--section)" }}
    >
      {/* BACKGROUND DECORATION */}
      <div
        className="pointer-events-none absolute -left-40 top-20 h-72 w-72 rounded-full blur-[110px]"
        style={{
          backgroundColor:
            "color-mix(in srgb, var(--accent) 20%, transparent)",
        }}
      />

      <div
        className="pointer-events-none absolute -right-40 bottom-5 h-80 w-80 rounded-full blur-[120px]"
        style={{
          backgroundColor:
            "color-mix(in srgb, var(--accent) 10%, transparent)",
        }}
      />

      {/* MAIN RESPONSIVE CONTAINER */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-[1.15fr_0.85fr] items-center gap-3 min-[480px]:gap-5 sm:gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">

        {/* LEFT SIDE - INTRODUCTION */}
        <div className="animate-fade-up min-w-0 w-full text-left">

          {/* WELCOME TEXT */}
          <p
            className="mb-2 flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.12em] min-[480px]:text-[10px] sm:mb-4 sm:text-xs sm:tracking-[0.2em] lg:text-xs lg:tracking-[0.25em]"
            style={{ color: "var(--accent)" }}
          >
            <span
              className="h-px w-3 shrink-0 min-[480px]:w-5 sm:w-7"
              style={{ backgroundColor: "var(--border)" }}
            />
            <span>Welcome to my portfolio</span>
          </p>

          {/* NAME */}
          <h1
            className="animate-title-reveal mb-2 text-[clamp(1.35rem,5.5vw,3.75rem)] font-bold leading-tight tracking-tight sm:mb-3 sm:text-5xl xl:text-6xl"
            style={{ color: "var(--primary)" }}
          >
            HANA AYALEW
            <span
              className="mt-1 block"
              style={{ color: "var(--accent-strong)" }}
            >
              MHIRET
            </span>
          </h1>

          {/* TYPING PROFESSIONAL TITLE */}
          <h2
            className="mb-2 min-h-[55px] text-[clamp(0.75rem,2.5vw,1.5rem)] font-semibold leading-snug sm:mb-4 sm:min-h-[38px] sm:text-2xl"
            style={{ color: "var(--accent)" }}
          >
            {typedTitle}
            <span className="typing-cursor">|</span>
          </h2>

          {/* DESCRIPTION */}
          <p
            className="mb-3 max-w-xl text-[10px] leading-relaxed min-[480px]:text-xs sm:mb-6 sm:text-base sm:leading-7 lg:text-base"
            style={{ color: "var(--muted)" }}
          >
            I build modern websites and meaningful digital experiences.
            Turning ideas into functional, beautiful, and user-friendly
            web applications through code and creativity.
          </p>

          {/* SOCIAL MEDIA ICONS */}
          <div className="animate-fade-delayed mb-3 flex items-center justify-start gap-2 min-[480px]:gap-3 sm:mb-7 sm:gap-4">

            {/* GITHUB */}
            <a
              href="https://github.com/Hanah29"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-[var(--accent)] transition duration-300 hover:-translate-y-1 hover:bg-[var(--accent)] hover:text-white sm:h-11 sm:w-11"
              style={{ borderColor: "var(--border)" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4 sm:h-5 sm:w-5"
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
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-[var(--accent)] transition duration-300 hover:-translate-y-1 hover:bg-[var(--accent)] hover:text-white sm:h-11 sm:w-11"
              style={{ borderColor: "var(--border)" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4 sm:h-5 sm:w-5"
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
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-[var(--accent)] transition duration-300 hover:-translate-y-1 hover:bg-[var(--accent)] hover:text-white sm:h-11 sm:w-11"
              style={{ borderColor: "var(--border)" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4 sm:h-5 sm:w-5"
              >
                <path d="M21.9 4.2 18.7 19.4c-.24 1.08-.87 1.35-1.76.84l-4.87-3.59-2.35 2.26c-.26.26-.48.48-.98.48l.35-4.96 9.02-8.15c.39-.35-.09-.55-.6-.2L6.35 13.2l-4.78-1.5c-1.04-.33-1.06-1.04.22-1.55L20.48 2.9c.87-.32 1.63.2 1.42 1.3Z" />
              </svg>
            </a>
          </div>

          {/* DOWNLOAD CV BUTTON */}
          <div className="animate-fade-delayed">
            <a
              href="/Hana-Ayalew-CV.pdf"
              download="Hana-Ayalew-CV.pdf"
              className="inline-flex items-center justify-center rounded-lg px-3 py-2 text-[10px] font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:opacity-90 min-[480px]:px-4 sm:px-8 sm:py-3 sm:text-sm"
              style={{
                backgroundColor: "var(--button)",
                boxShadow:
                  "0 10px 25px color-mix(in srgb, var(--accent) 20%, transparent)",
              }}
            >
              Download My CV
            </a>
          </div>
        </div>

        {/* RIGHT SIDE - ORGANIC PROFILE IMAGE */}
        <div className="animate-image-float relative mx-auto w-full min-w-0 max-w-[150px] min-[380px]:max-w-[175px] min-[480px]:max-w-[210px] sm:max-w-sm lg:max-w-md">

          {/* SOFT BACKGROUND SHAPE */}
          <div
            className="absolute inset-2 rotate-[-8deg]"
            style={{
              borderRadius: "48% 52% 55% 45% / 43% 44% 56% 57%",
              backgroundColor:
                "color-mix(in srgb, var(--accent) 15%, var(--section))",
            }}
          />

          {/* OUTER ORGANIC BORDER */}
          <div
            className="absolute inset-0 rotate-[-8deg] border-2"
            style={{
              borderRadius: "48% 52% 55% 45% / 43% 44% 56% 57%",
              borderColor: "var(--border)",
            }}
          />

          {/* PROFILE IMAGE */}
          <div
            className="relative aspect-square w-full overflow-hidden"
            style={{
              borderRadius: "46% 54% 52% 48% / 48% 42% 58% 52%",
              backgroundColor: "var(--card)",
            }}
          >
            <img
              src={profileImage}
              alt="Hana Ayalew Mhiret - Full Stack Developer"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Home;
