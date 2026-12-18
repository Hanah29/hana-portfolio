
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);


const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-[#8B542E]/20 bg-[#0D0B09]/95 backdrop-blur-lg">

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">

        {/* LOGO */}
        <a
          href="#home"
          onClick={closeMenu}
          className="text-2xl font-bold tracking-wider text-[#F1E7DC]"
        >
          HANA<span className="text-[#C49A72]">.</span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-8 lg:flex">

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#B8A89A] transition duration-300 hover:text-[#C49A72]"
            >
              {link.name}
            </a>
          ))}

        </div>

        {/* HIRE ME BUTTON */}
        <a
          href="#contact"
          className="hidden rounded-full bg-[#8B542E] px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-[#A66A3D] hover:shadow-lg hover:shadow-[#8B542E]/20 lg:block"
        >
          Contact Me
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex flex-col gap-1.5 rounded-lg p-2 text-[#F1E7DC] lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span
            className={`h-0.5 w-6 bg-current transition-all ${
              menuOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />

          <span
            className={`h-0.5 w-6 bg-current transition-all ${
              menuOpen ? "opacity-0" : ""
            }`}
          />

          <span
            className={`h-0.5 w-6 bg-current transition-all ${
              menuOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>

      </nav>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div className="border-t border-[#8B542E]/20 bg-[#17110D] px-6 py-6 lg:hidden">

          <div className="flex flex-col gap-5">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="text-base font-medium text-[#B8A89A] transition hover:text-[#C49A72]"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={closeMenu}
              className="mt-2 rounded-full bg-[#8B542E] px-6 py-3 text-center font-semibold text-white transition hover:bg-[#A66A3D]"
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
