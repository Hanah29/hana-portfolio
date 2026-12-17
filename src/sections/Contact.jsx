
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

    const email = "YOUR_EMAIL@example.com";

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
    <section id="contact" className="bg-[#0D0B09] px-6 py-24 lg:px-12">

      <div className="mx-auto max-w-7xl">

        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#C49A72]">
            Get in touch
          </p>

          <h2 className="text-4xl font-bold text-[#F1E7DC] sm:text-5xl">
            Contact <span className="text-[#A66A3D]">Me</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[#B8A89A]">
            Have a project or an opportunity?
            I'd love to hear from you.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">

          {/* CONTACT INFORMATION */}
          <div className="rounded-2xl border border-[#8B542E]/30 bg-[#241912] p-8 sm:p-10">

            <h3 className="mb-6 text-2xl font-bold text-[#F1E7DC]">
              Let's work together
            </h3>

            <p className="mb-10 leading-8 text-[#B8A89A]">
            I am interested in software development opportunities, collaborations,  and projects where I can apply my skills, learn from others, and contribute to meaningful digital solutions.
            </p>

            <div className="space-y-7">

              <div>
                <p className="mb-2 text-sm text-[#C49A72]">
                  Email
                </p>

                <a
                  href="mailto:YOUR_EMAIL@example.com"
                  className="break-all text-[#F1E7DC] hover:text-[#C49A72]"
                >
                  hanaam1629@gmail.com
                </a>
              </div>

              <div>
                <p className="mb-2 text-sm text-[#C49A72]">
                  Location
                </p>

                <p className="text-[#F1E7DC]">
                  Ethiopia
                </p>
              </div>

              <div>
                <p className="mb-2 text-sm text-[#C49A72]">
                  Profession
                </p>

                <p className="text-[#F1E7DC]">
                  Full Stack Developer
                </p>
              </div>

            </div>

          </div>

          {/* CONTACT FORM */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#8B542E]/30 bg-[#241912] p-8 sm:p-10"
          >

            <div className="mb-6">
              <label className="mb-2 block text-sm text-[#C49A72]">
                Your Name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="w-full rounded-xl border border-[#8B542E]/30 bg-[#0D0B09] px-5 py-4 text-white outline-none transition focus:border-[#C49A72]"
              />
            </div>

            <div className="mb-6">
              <label className="mb-2 block text-sm text-[#C49A72]">
                Your Email
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full rounded-xl border border-[#8B542E]/30 bg-[#0D0B09] px-5 py-4 text-white outline-none transition focus:border-[#C49A72]"
              />
            </div>

            <div className="mb-6">
              <label className="mb-2 block text-sm text-[#C49A72]">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="What is this about?"
                required
                className="w-full rounded-xl border border-[#8B542E]/30 bg-[#0D0B09] px-5 py-4 text-white outline-none transition focus:border-[#C49A72]"
              />
            </div>

            <div className="mb-7">
              <label className="mb-2 block text-sm text-[#C49A72]">
                Your Message
              </label>

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows="5"
                required
                className="w-full resize-y rounded-xl border border-[#8B542E]/30 bg-[#0D0B09] px-5 py-4 text-white outline-none transition focus:border-[#C49A72]"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[#8B542E] px-8 py-4 font-semibold text-white transition hover:bg-[#A66A3D]"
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
