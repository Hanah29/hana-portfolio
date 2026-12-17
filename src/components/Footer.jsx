
function Footer() {
  return (
    <footer className="border-t border-[#8B542E]/30 bg-[#17110D] px-6 py-10">

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-7 md:flex-row">

        <a
          href="#home"
          className="text-2xl font-bold tracking-wider text-[#F1E7DC]"
        >
          HANA<span className="text-[#C49A72]">.</span>
        </a>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-[#B8A89A]">

          <a href="#home" className="transition hover:text-[#C49A72]">
            Home
          </a>

          <a href="#about" className="transition hover:text-[#C49A72]">
            About
          </a>

          <a href="#projects" className="transition hover:text-[#C49A72]">
            Projects
          </a>

          <a href="#contact" className="transition hover:text-[#C49A72]">
            Contact
          </a>

        </div>

        <div className="flex gap-5">

          <a
            href="https://github.com/Hanah29"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold text-[#C49A72] hover:text-white"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/hana-ayalew-335767360?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold text-[#C49A72] hover:text-white"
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

      <div className="mx-auto mt-9 max-w-7xl border-t border-[#8B542E]/20 pt-7 text-center">

        <p className="text-sm text-[#B8A89A]">
          © {new Date().getFullYear()} Hana Ayalew Mhiret.
          All rights reserved.
        </p>

        <p className="mt-3 text-xs text-[#8B542E]">
         Designed and developed by Hana Ayalew Mhiret.
        </p>

      </div>

    </footer>
  );
}

export default Footer;
