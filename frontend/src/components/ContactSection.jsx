import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Loader2, CheckCircle2 } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch(`${API}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative w-full bg-black py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 md:grid-cols-12 md:gap-8 md:px-10">
        <div className="md:col-span-5">
          <span className="text-xs uppercase tracking-[0.3em] text-neutral-500">
            Contact
          </span>
          <h2 className="mt-4 font-serif text-4xl tracking-tight text-white md:text-5xl lg:text-6xl">
            Let's create something <em className="italic text-neutral-300">cinematic</em>.
          </h2>
          <p className="mt-6 max-w-md text-base text-neutral-500 md:text-lg">
            Have a brand, campaign, or video in mind? I'm currently available for new
            projects and collaborations.
          </p>

          <div className="mt-12 space-y-5">
            <a
              href={`mailto:${PROFILE.email}`}
              data-testid="contact-email-link"
              className="flex items-center gap-3 text-neutral-400 transition-colors duration-200 hover:text-white"
            >
              <Mail size={18} /> {PROFILE.email}
            </a>
            <a
              href={`tel:${PROFILE.phone}`}
              data-testid="contact-phone-link"
              className="flex items-center gap-3 text-neutral-400 transition-colors duration-200 hover:text-white"
            >
              <Phone size={18} /> {PROFILE.phone}
            </a>
            <div className="flex items-center gap-3 text-neutral-400">
              <MapPin size={18} /> {PROFILE.location}
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="md:col-span-7"
          data-testid="contact-form"
        >
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-neutral-500">Name</label>
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                data-testid="contact-name-input"
                className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white outline-none transition-colors duration-200 focus:border-white"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-neutral-500">Email</label>
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                data-testid="contact-email-input"
                className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white outline-none transition-colors duration-200 focus:border-white"
                placeholder="you@email.com"
              />
            </div>
          </div>

          <div className="mt-8">
            <label className="text-xs uppercase tracking-[0.2em] text-neutral-500">Subject</label>
            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              data-testid="contact-subject-input"
              className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-white outline-none transition-colors duration-200 focus:border-white"
              placeholder="Project inquiry"
            />
          </div>

          <div className="mt-8">
            <label className="text-xs uppercase tracking-[0.2em] text-neutral-500">Message</label>
            <textarea
              required
              rows={4}
              name="message"
              value={form.message}
              onChange={handleChange}
              data-testid="contact-message-input"
              className="mt-2 w-full resize-none border-b border-white/20 bg-transparent py-3 text-white outline-none transition-colors duration-200 focus:border-white"
              placeholder="Tell me about your project..."
            />
          </div>

          <motion.button
            type="submit"
            disabled={status === "loading"}
            data-testid="contact-submit-button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="mt-10 flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-medium uppercase tracking-[0.15em] text-black transition-colors duration-300 hover:bg-neutral-200 disabled:opacity-60"
          >
            {status === "loading" && <Loader2 size={16} className="animate-spin" />}
            {status === "success" ? "Message Sent" : "Send Message"}
          </motion.button>

          {status === "success" && (
            <p
              data-testid="contact-success-message"
              className="mt-4 flex items-center gap-2 text-sm text-neutral-300"
            >
              <CheckCircle2 size={16} /> Thanks — I'll get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p data-testid="contact-error-message" className="mt-4 text-sm text-red-400">
              Something went wrong. Please try again or email me directly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
