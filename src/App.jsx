
import Navbar from "./components/Navbar";
import Home from "./sections/Home";

function App() {
  return (
    <div className="min-h-screen bg-[#0D0B09]">

      <Navbar />

      <main>
        <Home />

        {/* OTHER SECTIONS WILL BE ADDED HERE */}
        <section id="about" className="min-h-screen" />
        <section id="skills" className="min-h-screen" />
        <section id="projects" className="min-h-screen" />
        <section id="experience" className="min-h-screen" />
        <section id="contact" className="min-h-screen" />

      </main>

    </div>
  );
}

export default App;
