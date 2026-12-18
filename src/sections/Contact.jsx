
import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = "hanaam1629@gmail.com";

    const body = `
Name: ${form.name}
Email: ${form.email}

${form.message}
    `;

    const mailto = `mailto:${email}?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  };

  return (
    <section
      id="contact"
      className="flex min-h-[calc(100vh-80px)] items-center bg-[#0D0B09] px-5 py-6 lg:px-12 lg:py-8"
    >
      <div className="mx-auto w-full max-w-7xl">

        {/* SECTION HEADING */}
        <div className="mb-5 text-center">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.3em] text-[#C49A72]">
            Get in touch
          </p>

          <h2 className="text-2xl font-bold text-[#F1E7DC] sm:text-3xl">
            Contact <span className="text-[#A66A3D]">Me</span>
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-xs text-[#B8A89A] sm:text-sm">
            Have a project or an opportunity? I'd love to hear from you.
          </p>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid items-stretch gap-5 lg:grid-cols-2 lg:gap-7">

          {/* CONTACT INFORMATION */}
          <div className="flex flex-col justify-center rounded-2xl border border-[#8B542E]/30 bg-[#241912] p-5 sm:p-6">

            <h3 className="mb-3 text-lg font-bold text-[#F1E7DC]">
              Let's work together
            </h3>

            <p className="mb-5 text-sm leading-6 text-[#B8A89A]">
              I am interested in software development opportunities,
              collaborations, and projects where I can apply my skills,
              learn from others, and contribute to meaningful digital
              solutions.
            </p>

            <div className="space-y-4">

              <div>
                <p className="mb-1 text-xs font-semibold text-[#C49A72]">
                  Email
                </p>

                <a
                  href="mailto:hanaam1629@gmail.com"
                  className="break-all text-sm text-[#F1E7DC] transition hover:text-[#C49A72]"
                >
                  hanaam1629@gmail.com
                </a>
              </div>

              <div>
                <p className="mb-1 text-xs font-semibold text-[#C49A72]">
                  Location
                </p>

                <p className="text-sm text-[#F1E7DC]">
                  Ethiopia
                </p>
              </div>

              <div>
                <p className="mb-1 text-xs font-semibold text-[#C49A72]">
                  Profession
                </p>

                <p className="text-sm text-[#F1E7DC]">
                  Full Stack Developer
                </p>
              </div>

            </div>
          </div>

          {/* CONTACT FORM */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#8B542E]/30 bg-[#241912] p-5 sm:p-6"
          >

            {/* NAME */}
            <div className="mb-3">
              <label className="mb-1.5 block text-xs font-semibold text-[#C49A72]">
                Your Name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="w-full rounded-lg border border-[#8B542E]/30 bg-[#0D0B09] px-4 py-2.5 text-sm text-white outline-none transition focus:border-[#C49A72]"
              />
            </div>

            {/* EMAIL */}
            <div className="mb-3">
              <label className="mb-1.5 block text-xs font-semibold text-[#C49A72]">
                Your Email
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full rounded-lg border border-[#8B542E]/30 bg-[#0D0B09] px-4 py-2.5 text-sm text-white outline-none transition focus:border-[#C49A72]"
              />
            </div>

            {/* SUBJECT */}
            <div className="mb-3">
              <label className="mb-1.5 block text-xs font-semibold text-[#C49A72]">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="What is this about?"
                required
                className="w-full rounded-lg border border-[#8B542E]/30 bg-[#0D0B09] px-4 py-2.5 text-sm text-white outline-none transition focus:border-[#C49A72]"
              />
            </div>

            {/* MESSAGE */}
            <div className="mb-4">
              <label className="mb-1.5 block text-xs font-semibold text-[#C49A72]">
                Your Message
              </label>

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows="2"
                required
                className="w-full resize-y rounded-lg border border-[#8B542E]/30 bg-[#0D0B09] px-4 py-2.5 text-sm text-white outline-none transition focus:border-[#C49A72]"
              />
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="w-full rounded-full bg-[#8B542E] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A66A3D]"
            >
              Send Message →
            </button>

          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
