
import { useEffect, useRef } from "react";

function useScrollReveal() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    // Replay only the section requested by the Navbar.
    const handleReplay = (event) => {
      const requestedSection = event.detail?.sectionId;

      if (requestedSection !== section.id) return;

      section.classList.remove("section-visible");

      // Force the browser to restart the CSS animations.
      void section.offsetWidth;

      section.classList.add("section-visible");
    };

    window.addEventListener(
      "replay-section-animation",
      handleReplay
    );

    // Observe scrolling into and out of the section.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("section-visible");
        } else {
          section.classList.remove("section-visible");
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();

      window.removeEventListener(
        "replay-section-animation",
        handleReplay
      );
    };
  }, []);

  return sectionRef;
}

export default useScrollReveal;
