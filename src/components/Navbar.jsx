
import { useState } from "react";

function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Services", href: "#services" },
  ];

  const handleNavigation = (href) => {
    setMenuOpen(false);
    setActiveLink(href);

    const sectionId = href.replace("#", "");

    window.dispatchEvent(
      new CustomEvent("replay-section-animation", {
        detail: { sectionId },
      })
    );
  };

  return (
    <header className="navbar-animate fixed left-0 top-0 z-50 w-full border-b border-border/30 bg-section/95 backdrop-blur-lg">

      <nav className="mx-auto flex min-h-[68px] max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:min-h-[80px] lg:px-10">

        {/* LOGO */}
        <a
          href="#home"
          onClick={() => handleNavigation("#home")}
          className="navbar-logo shrink-0 text-xl font-bold tracking-wider text-primary sm:text-2xl"
        >
          HANA<span className="text-accent">.</span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-4 xl:flex">
          {navLinks.map((link) => {
            const isActive = activeLink === link.href;

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => handleNavigation(link.href)}
                className={`navbar-link group relative py-2 text-sm font-medium transition-colors duration-300 ${
                  isActive
                    ? "text-accent"
                    : "text-muted hover:text-accent"
                }`}
              >
                {link.name}

                <span
                  className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-accent transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            );
          })}
        </div>

        {/* RIGHT SIDE */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">

          {/* THEME BUTTON */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-accent transition duration-300 hover:bg-button hover:text-white sm:h-10 sm:w-10"
          >
            {theme === "dark" ? (
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="4" />
                <path
                  strokeLinecap="round"
                  d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
                />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z"
                />
              </svg>
            )}
          </button>

          {/* CONTACT BUTTON */}
          <a
            href="#contact"
            onClick={() => handleNavigation("#contact")}
            className="hidden rounded-full bg-button px-5 py-2.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-button-hover xl:block"
          >
            Contact Me
          </a>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col gap-1.5 rounded-lg p-2 text-primary xl:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span
              className={`h-0.5 w-6 bg-current transition-all duration-300 ${
                menuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-6 bg-current transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-6 bg-current transition-all duration-300 ${
                menuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* MOBILE / TABLET MENU */}
      {menuOpen && (
        <div className="mobile-menu-animate max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-border/30 bg-section px-5 py-5 xl:hidden sm:px-8">

          <div className="mx-auto flex max-w-7xl flex-col gap-3">

            {navLinks.map((link) => {
              const isActive = activeLink === link.href;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => handleNavigation(link.href)}
                  className={`w-full rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-300 ${
                    isActive
                      ? "bg-accent/10 text-accent"
                      : "text-muted hover:bg-accent/10 hover:text-accent"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}

            <a
              href="#contact"
              onClick={() => handleNavigation("#contact")}
              className="mt-2 rounded-full bg-button px-6 py-3 text-center text-sm font-semibold text-white transition duration-300 hover:bg-button-hover"
            >
              Contact Me
            </a>

          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
