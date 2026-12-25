
import { useState } from "react";
import useScrollReveal from "../hooks/useScrollReveal";

function Contact() {
  const sectionRef = useScrollReveal();

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    if (status.message) {
      setStatus({ type: "", message: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(
        "https://hana-portfolio-backend-h4pu.onrender.com/api/messages",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send your message.");
      }

      setStatus({
        type: "success",
        message:
          "Your message has been sent successfully! Thank you for contacting me.",
      });

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
        website: "",
      });
    } catch (error) {
      console.error("Contact form error:", error);

      setStatus({
        type: "error",
        message:
          error.message ||
          "Unable to send your message. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="contact-section flex min-h-[calc(100vh-80px)] items-center bg-page px-5 py-3 text-primary transition-colors duration-300 lg:px-12 lg:py-4"
    >
      <div className="mx-auto w-full max-w-7xl">

        {/* SECTION HEADING */}
        <div className="contact-heading mb-3 text-center">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Get in touch
          </p>

          <h2 className="text-2xl font-bold text-primary sm:text-3xl">
            Contact <span className="text-accent-strong">Me</span>
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-xs text-muted sm:text-sm">
            Have a project or an opportunity? I'd love to hear from you.
          </p>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid items-stretch gap-5 lg:grid-cols-2 lg:gap-7">

          {/* CONTACT INFORMATION */}
          <div className="contact-info flex flex-col justify-center rounded-2xl border border-border/30 bg-card p-4 transition-colors duration-300 sm:p-5">

            <h3 className="mb-3 text-lg font-bold text-primary">
              Let's work together
            </h3>

            <p className="mb-3 text-sm leading-5 text-muted">
              I am interested in software development opportunities,
              collaborations, and projects where I can apply my skills,
              learn from others, and contribute to meaningful digital
              solutions.
            </p>

            <div className="space-y-3">

              <div>
                <p className="mb-1 text-xs font-semibold text-accent">
                  Email
                </p>

                <a
                  href="mailto:hanaam1629@gmail.com"
                  className="break-all text-sm text-primary transition hover:text-accent"
                >
                  hanaam1629@gmail.com
                </a>
              </div>

              <div>
                <p className="mb-1 text-xs font-semibold text-accent">
                  Location
                </p>

                <p className="text-sm text-primary">
                  Ethiopia
                </p>
              </div>

              <div>
                <p className="mb-1 text-xs font-semibold text-accent">
                  Profession
                </p>

                <p className="text-sm text-primary">
                  Full Stack Developer
                </p>
              </div>

            </div>
          </div>

          {/* CONTACT FORM */}
          <form
            onSubmit={handleSubmit}
            className="contact-form rounded-2xl border border-border/30 bg-card p-5 transition-colors duration-300 sm:p-6"
          >

            {/* HONEYPOT - HIDDEN SPAM PROTECTION */}
            <input
              type="text"
              name="website"
              value={form.website}
              onChange={handleChange}
              tabIndex="-1"
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px]"
            />

            {/* NAME */}
            <div className="mb-2">
              <label className="mb-1.5 block text-xs font-semibold text-accent">
                Your Name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                maxLength={150}
                className="w-full rounded-lg border border-border/30 bg-input px-3 py-2 text-xs text-primary outline-none transition placeholder:text-muted focus:border-accent"
              />
            </div>

            {/* EMAIL */}
            <div className="mb-3">
              <label className="mb-1.5 block text-xs font-semibold text-accent">
                Your Email
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                maxLength={255}
                className="w-full rounded-lg border border-border/30 bg-input px-4 py-2.5 text-sm text-primary outline-none transition placeholder:text-muted focus:border-accent"
              />
            </div>

            {/* SUBJECT */}
            <div className="mb-3">
              <label className="mb-1.5 block text-xs font-semibold text-accent">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="What is this about?"
                required
                maxLength={255}
                className="w-full rounded-lg border border-border/30 bg-input px-4 py-2.5 text-sm text-primary outline-none transition placeholder:text-muted focus:border-accent"
              />
            </div>

            {/* MESSAGE */}
            <div className="mb-2">
              <label className="mb-1.5 block text-xs font-semibold text-accent">
                Your Message
              </label>

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows="2"
                required
                maxLength={5000}
                className="w-full resize-y rounded-lg border border-border/30 bg-input px-4 py-2.5 text-sm text-primary outline-none transition placeholder:text-muted focus:border-accent"
              />
            </div>

            {/* STATUS MESSAGE */}
            {status.message && (
              <div
                role="status"
                aria-live="polite"
                className={`mb-3 rounded-lg p-3 text-xs ${
                  status.type === "success"
                    ? "border border-green-500/30 bg-green-500/10 text-green-600"
                    : "border border-red-500/30 bg-red-500/10 text-red-500"
                }`}
              >
                {status.message}
              </div>
            )}

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-button px-5 py-2 text-xs font-semibold text-white transition hover:bg-button-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
