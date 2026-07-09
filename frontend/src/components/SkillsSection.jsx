import { motion } from "framer-motion";
import { SKILLS } from "@/data/portfolioData";
import SpotlightCard from "@/components/SpotlightCard";

const SkillsSection = () => {
  return (
    <section
      id="skills"
      data-testid="skills-section"
      className="relative w-full bg-[#030303] py-24 md:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-white/50 md:text-sm">
              What I Do
            </span>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tighter text-[#FAFAFA] md:text-6xl lg:text-7xl">
              Skills &amp; <em className="italic text-white/60">Craft</em>
            </h2>
          </div>
          <p className="max-w-sm text-base text-white/50 md:text-lg">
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
              className={skill.span}
            >
              <SpotlightCard
                className="group h-full rounded-2xl border border-white/5 bg-white/[0.02] p-8 transition-colors duration-500 hover:border-white/15 md:p-12"
                data-testid={`skill-card-${i}`}
              >
                <h3 className="font-serif text-2xl text-[#FAFAFA] md:text-3xl">{skill.title}</h3>
                <p className="mt-3 max-w-md text-sm text-white/50 md:text-base">
                  {skill.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 px-3 py-1.5 text-xs uppercase tracking-wide text-white/50 transition-colors duration-300 group-hover:border-white/25 group-hover:text-white/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
