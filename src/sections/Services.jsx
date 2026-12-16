
const services = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Building modern, responsive and attractive user interfaces using React, JavaScript and Tailwind CSS.",
    symbol: "01",
  },
  {
    number: "02",
    title: "Backend Development",
    description:
      "Creating server-side applications, REST APIs and backend functionality using Node.js and Express.",
    symbol: "02",
  },
  {
    number: "03",
    title: "Database Management",
    description:
      "Working with MongoDB to organize, store and manage application data.",
    symbol: "03",
  },
  {
    number: "04",
    title: "Full Stack Development",
    description:
      "Combining frontend, backend and database technologies to develop complete web applications.",
    symbol: "04",
  },
];

function Services() {
  return (
    <section id="services" className="bg-[#17110D] px-6 py-24 lg:px-12">

      <div className="mx-auto max-w-7xl">

        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#C49A72]">
            What I can do
          </p>

          <h2 className="text-4xl font-bold text-[#F1E7DC] sm:text-5xl">
            My <span className="text-[#A66A3D]">Services</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[#B8A89A]">
            Development services focused on creating
            useful and effective digital solutions.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {services.map((service) => (
            <div
              key={service.number}
              className="group rounded-2xl border border-[#8B542E]/30 bg-[#241912] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#C49A72]/60"
            >

              <span className="mb-8 block text-4xl font-bold text-[#8B542E] transition group-hover:text-[#C49A72]">
                {service.symbol}
              </span>

              <h3 className="mb-4 text-xl font-bold text-[#F1E7DC]">
                {service.title}
              </h3>

              <p className="leading-7 text-[#B8A89A]">
                {service.description}
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Services;
