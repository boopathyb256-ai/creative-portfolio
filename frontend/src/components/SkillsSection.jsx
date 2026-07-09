import { motion } from "framer-motion";
import { SKILLS } from "@/data/portfolioData";

const SkillsSection = () => {
  return (
    <section
      id="skills"
      data-testid="skills-section"
      className="relative w-full bg-black py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-16 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-neutral-500">
              What I Do
            </span>
            <h2 className="mt-4 font-serif text-4xl tracking-tight text-white md:text-5xl lg:text-6xl">
              Skills &amp; <em className="italic text-neutral-300">Craft</em>
            </h2>
          </div>
          <p className="max-w-sm text-base text-neutral-500">
            A blend of traditional design craft and next-generation AI creative tools.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={`${skill.span} group rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition-colors duration-300 hover:border-white/30 md:p-10`}
              data-testid={`skill-card-${i}`}
            >
              <h3 className="font-serif text-2xl text-white md:text-3xl">{skill.title}</h3>
              <p className="mt-3 max-w-md text-sm text-neutral-500 md:text-base">
                {skill.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-xs uppercase tracking-wide text-neutral-400 transition-colors duration-300 group-hover:border-white/20 group-hover:text-neutral-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
