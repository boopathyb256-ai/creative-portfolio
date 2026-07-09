import { motion } from "framer-motion";
import { EXPERIENCE } from "@/data/portfolioData";

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      data-testid="experience-section"
      className="relative w-full bg-black py-24 md:py-32"
    >
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <div className="mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-neutral-500">
            Journey
          </span>
          <h2 className="mt-4 font-serif text-4xl tracking-tight text-white md:text-5xl lg:text-6xl">
            Experience &amp; <em className="italic text-neutral-300">Growth</em>
          </h2>
        </div>

        <div className="relative border-l border-white/10 pl-8 md:pl-12">
          {EXPERIENCE.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative mb-14 last:mb-0"
              data-testid={`experience-item-${i}`}
            >
              <span className="absolute -left-[41px] top-1.5 h-3 w-3 rounded-full border border-white/40 bg-black md:-left-[57px]" />
              <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                {exp.period}
              </span>
              <h3 className="mt-2 font-serif text-2xl text-white md:text-3xl">{exp.title}</h3>
              <p className="mt-1 text-sm text-neutral-400">{exp.org}</p>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-500">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
