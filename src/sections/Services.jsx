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
      className="services-section flex min-h-[calc(100vh-80px)] items-center bg-section px-5 py-8 transition-colors duration-300 lg:px-12 lg:py-10"
    >
      <div className="mx-auto w-full max-w-7xl">

        {/* SECTION HEADING */}
        <div className="services-heading mb-8 text-center">

          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            What I can do
          </p>

          <h2 className="text-3xl font-bold text-primary sm:text-4xl">
            My <span className="text-accent-strong">Services</span>
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-sm text-muted">
            Development and digital services focused on creating
            useful and effective solutions.
          </p>

        </div>

        {/* SERVICE CARDS */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {services.map((service, index) => (
            <div
              key={service.number}
              className="service-card group flex flex-col rounded-2xl border border-border/30 bg-card p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/70 sm:p-6"
              style={{ "--card-index": index }}
            >

              {/* NUMBER */}
              <span className="mb-5 block text-3xl font-bold text-accent transition group-hover:text-accent-strong">
                {service.number}
              </span>

              {/* TITLE */}
              <h3 className="mb-3 text-lg font-bold leading-6 text-primary">
                {service.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="mb-6 flex-1 text-sm leading-6 text-muted">
                {service.description}
              </p>

              {/* READ MORE BUTTON */}
              <a
                href="#contact"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-border px-5 py-2 text-xs font-semibold text-accent transition duration-300 hover:bg-button hover:text-white"
              >
                Read More
              </a>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Services;