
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
  return (
    <section
      id="services"
      className="flex min-h-[calc(100vh-80px)] items-center bg-[#17110D] px-5 py-8 lg:px-12 lg:py-10"
    >
      <div className="mx-auto w-full max-w-7xl">

        {/* SECTION HEADING */}
        <div className="mb-8 text-center">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.3em] text-[#C49A72]">
            What I can do
          </p>

          <h2 className="text-3xl font-bold text-[#F1E7DC] sm:text-4xl">
            My <span className="text-[#A66A3D]">Services</span>
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-sm text-[#B8A89A]">
            Development and digital services focused on creating
            useful and effective solutions.
          </p>
        </div>

        {/* SERVICE CARDS */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {services.map((service) => (
            <div
              key={service.number}
              className="group flex flex-col rounded-2xl border border-[#8B542E]/30 bg-[#241912] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#C49A72]/70 sm:p-6"
            >

              {/* NUMBER */}
              <span className="mb-5 block text-3xl font-bold text-[#8B542E] transition group-hover:text-[#C49A72]">
                {service.number}
              </span>

              {/* TITLE */}
              <h3 className="mb-3 text-lg font-bold leading-6 text-[#F1E7DC]">
                {service.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="mb-6 flex-1 text-sm leading-6 text-[#B8A89A]">
                {service.description}
              </p>

              {/* LEARN MORE BUTTON */}
              <a
                href="#contact"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-[#8B542E] px-5 py-2 text-xs font-semibold text-[#C49A72] transition duration-300 hover:bg-[#8B542E] hover:text-white"
              >
                Learn More
              </a>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Services;
