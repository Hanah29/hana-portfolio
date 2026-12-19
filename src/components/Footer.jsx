
function Footer() {
  return (
    <footer className="border-t border-[var(--border)]/30 bg-[var(--section)] px-6 py-10">

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-7 md:flex-row">

        <a
          href="#home"
          className="text-2xl font-bold tracking-wider text-[var(--primary)]"
        >
          HANA<span className="text-[var(--accent)]">.</span>
        </a>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-[var(--muted)]">

          <a href="#home" className="transition hover:text-[var(--accent)]">
            Home
          </a>

          <a href="#about" className="transition hover:text-[var(--accent)]">
            About
          </a>

          <a href="#projects" className="transition hover:text-[var(--accent)]">
            Projects
          </a>

          <a href="#contact" className="transition hover:text-[var(--accent)]">
            Contact
          </a>

        </div>

        {/* SOCIAL MEDIA ICONS */}
        <div className="mb-7 flex items-center justify-center gap-4 lg:justify-start">

          {/* GITHUB */}
          <a
            href="https://github.com/Hanah29"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--border)] text-[var(--accent)] transition duration-300 hover:-translate-y-1 hover:bg-[var(--button)] hover:text-white"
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
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--border)] text-[var(--accent)] transition duration-300 hover:-translate-y-1 hover:bg-[var(--button)] hover:text-white"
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
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--border)] text-[var(--accent)] transition duration-300 hover:-translate-y-1 hover:bg-[var(--button)] hover:text-white"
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

      </div>

      <div className="mx-auto mt-9 max-w-7xl border-t border-[var(--border)]/20 pt-7 text-center">

        <p className="text-sm text-[var(--muted)]">
          © {new Date().getFullYear()} Hana Ayalew Mhiret.
          All rights reserved.
        </p>

        <p className="mt-3 text-xs text-[var(--accent-strong)]">
          Designed and developed by Hana Ayalew Mhiret.
        </p>

      </div>

    </footer>
  );
}

export default Footer;
