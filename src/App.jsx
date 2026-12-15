
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="min-h-screen bg-[#0D0B09]">

      {/* NAVBAR */}
      <Navbar />

      {/* TEMPORARY HOME SECTION */}
      <main id="home" className="flex min-h-screen items-center justify-center px-6 pt-24">

        <div className="max-w-3xl text-center">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-[#C49A72]">
            Welcome to my portfolio
          </p>

          <h1 className="mb-6 text-5xl font-bold leading-tight text-[#F1E7DC] sm:text-6xl md:text-7xl">
            HANA AYALEW
            <span className="block text-[#A66A3D]">
              MHIRET
            </span>
          </h1>

          <h2 className="mb-6 text-xl font-medium text-[#C49A72] sm:text-2xl">
            Full Stack Developer
          </h2>

          <p className="mx-auto mb-10 max-w-xl text-base leading-8 text-[#B8A89A]">
            I create modern, responsive and user-friendly
            web applications by combining creative design
            with powerful technologies.
          </p>

          <a
            href="#contact"
            className="inline-block rounded-full bg-[#8B542E] px-9 py-4 font-semibold text-white transition duration-300 hover:scale-105 hover:bg-[#A66A3D]"
          >
            Let's Work Together
          </a>

        </div>

      </main>

    </div>
  );
}

export default App;
