
import useScrollReveal from "../hooks/useScrollReveal";

const services = [
  {
    number: "01",
    title: "Full-Stack Development",
    description:
      "Developing web applications with frontend interfaces, backend functionality, APIs, and databases.",
  },
  {
    number: "02",
    title: "UI Design & Prototyping",
    description:
      "Designing clean user interfaces, website layouts, and interactive prototypes using Figma.",
  },
  {
    number: "03",
    title: "Website Development",
    description:
      "Creating responsive, modern, and user-friendly websites for businesses and individuals.",
  },
  {
    number: "04",
    title: "Data Entry & Digital Support",
    description:
      "Providing accurate data entry, information management, document processing, and digital administrative support.",
  },
];

function Services() {
  const sectionRef = useScrollReveal();

  return (
    <section
      ref={sectionRef}
      id="services"
      className="services-section flex min-h-screen items-center overflow-hidden bg-section px-4 pb-12 pt-24 transition-colors duration-300 sm:px-6 sm:pt-28 lg:min-h-[calc(100vh-80px)] lg:px-12 lg:py-12"
    >
      <div className="mx-auto w-full max-w-7xl">

        {/* SECTION HEADING */}
        <div className="services-heading mb-7 text-center sm:mb-10">

          <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent sm:text-xs sm:tracking-[0.3em]">
            What I can do
          </p>

          <h2 className="text-2xl font-bold text-primary sm:text-3xl lg:text-4xl">
            My <span className="text-accent-strong">Services</span>
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-xs leading-5 text-muted sm:text-sm sm:leading-6">
            Development and digital services focused on creating
            useful and effective solutions.
          </p>

        </div>

        {/* SERVICE CARDS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-5">

          {services.map((service, index) => (
            <div
              key={service.number}
              className="service-card group flex min-w-0 flex-col rounded-xl border border-border/30 bg-card p-4 transition duration-300 hover:-translate-y-1 hover:border-accent/70 sm:rounded-2xl sm:p-5 lg:p-6"
              style={{ "--card-index": index }}
            >

              {/* NUMBER */}
              <span className="mb-3 block text-2xl font-bold text-accent transition group-hover:text-accent-strong sm:mb-5 sm:text-3xl">
                {service.number}
              </span>

              {/* TITLE */}
              <h3 className="mb-2 text-base font-bold leading-6 text-primary sm:mb-3 sm:text-lg">
                {service.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="mb-5 flex-1 text-xs leading-5 text-muted sm:mb-6 sm:text-sm sm:leading-6">
                {service.description}
              </p>

              {/* READ MORE BUTTON */}
              <a
                href="#contact"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-border px-4 py-2 text-[10px] font-semibold text-accent transition duration-300 hover:bg-button hover:text-white sm:px-5 sm:text-xs"
              >
                Read More →
              </a>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Services;
