
import { useEffect, useRef, useState } from "react";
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
  const sliderRef = useRef(null);

  const [activeDot, setActiveDot] = useState(0);
  const [totalDots, setTotalDots] = useState(1);

  // Calculate the number of carousel pages.
  useEffect(() => {
    const slider = sliderRef.current;

    if (!slider) return;

    const updateDots = () => {
      if (!slider.clientWidth) return;

      const pages = Math.max(
        1,
        Math.ceil(slider.scrollWidth / slider.clientWidth)
      );

      setTotalDots(pages);
      setActiveDot((current) => Math.min(current, pages - 1));
    };

    updateDots();

    const resizeObserver = new ResizeObserver(updateDots);
    resizeObserver.observe(slider);

    return () => resizeObserver.disconnect();
  }, []);

  // Move to the next or previous carousel page.
  const moveSlider = (direction) => {
    const slider = sliderRef.current;

    if (!slider) return;

    slider.scrollBy({
      left: direction * slider.clientWidth,
      behavior: "smooth",
    });
  };

  // Navigate using the dots.
  const goToDot = (index) => {
    const slider = sliderRef.current;

    if (!slider) return;

    slider.scrollTo({
      left: index * slider.clientWidth,
      behavior: "smooth",
    });
  };

  // Keep the active dot synchronized with scrolling.
  const handleScroll = () => {
    const slider = sliderRef.current;

    if (!slider || !slider.clientWidth) return;

    const currentPage = Math.round(
      slider.scrollLeft / slider.clientWidth
    );

    setActiveDot(
      Math.min(currentPage, totalDots - 1)
    );
  };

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

        {/* SERVICE CAROUSEL */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-4 lg:gap-5">

          {/* LEFT ARROW */}
          <button
            type="button"
            onClick={() => moveSlider(-1)}
            aria-label="Previous services"
            className="shrink-0 rounded-full text-2xl font-light text-accent transition duration-300 hover:scale-125 hover:text-primary sm:text-3xl"
          >
            &lt;
          </button>

          {/* SLIDING CARDS */}
          <div
            ref={sliderRef}
            onScroll={handleScroll}
            className="flex min-w-0 flex-1 snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5"
          >
            {services.map((service, index) => (
              <div
                key={service.number}
                className="service-card group flex min-w-0 flex-[0_0_100%] snap-start flex-col rounded-xl border border-border/30 bg-card p-4 transition duration-300 hover:-translate-y-1 hover:border-accent/70 sm:flex-[0_0_calc((100%-1.25rem)/2)] sm:rounded-2xl sm:p-5 lg:flex-[0_0_calc((100%-2.5rem)/3)] lg:p-6"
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
                  Read More 
                </a>

              </div>
            ))}
          </div>

          {/* RIGHT ARROW */}
          <button
            type="button"
            onClick={() => moveSlider(1)}
            aria-label="Next services"
            className="shrink-0 rounded-full text-2xl font-light text-accent transition duration-300 hover:scale-125 hover:text-primary sm:text-3xl"
          >
            &gt;
          </button>

        </div>

        {/* NAVIGATION DOTS */}
        <div className="mt-3 flex items-center justify-center gap-2">
          {Array.from({ length: totalDots }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goToDot(index)}
              aria-label={`Go to services page ${index + 1}`}
              aria-current={activeDot === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeDot === index
                  ? "w-7 bg-accent"
                  : "w-2 bg-border/60 hover:bg-accent/70"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;
