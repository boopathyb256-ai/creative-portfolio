import { motion } from "framer-motion";
import { ABOUT, IMAGES } from "@/data/portfolioData";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

const AboutSection = () => {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative w-full bg-black py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:grid-cols-12 md:gap-8 md:px-10">
        <div className="md:col-span-5">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="md:sticky md:top-32"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-neutral-500">
              About Me
            </span>
            <h2 className="mt-4 font-serif text-4xl tracking-tight text-white md:text-5xl lg:text-6xl">
              A designer who thinks in <em className="italic text-neutral-300">frames</em>, brands, and pixels.
            </h2>
          </motion.div>
        </div>

        <div className="md:col-span-7">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-10 aspect-[16/10] overflow-hidden rounded-2xl border border-white/10"
          >
            <img
              src={IMAGES.aboutWorkspace}
              alt="Boopathy's creative workspace"
              className="h-full w-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
            />
          </motion.div>

          <div className="space-y-6">
            {ABOUT.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="text-base leading-relaxed text-neutral-400 md:text-lg"
                data-testid={`about-paragraph-${i}`}
              >
                {p}
              </motion.p>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/10 pt-10 sm:grid-cols-4">
            {ABOUT.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                data-testid={`about-stat-${i}`}
              >
                <p className="font-serif text-3xl text-white md:text-4xl">{stat.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.15em] text-neutral-500">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
