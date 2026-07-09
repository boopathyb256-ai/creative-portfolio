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
      className="relative w-full bg-[#030303] py-24 md:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-16 max-w-3xl">
          <span className="text-xs uppercase tracking-[0.3em] text-white/50 md:text-sm">
            About Me
          </span>
          <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tighter text-[#FAFAFA] md:text-6xl lg:text-7xl">
            A designer who thinks in <em className="italic text-white/60">frames</em>, brands, and pixels.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 md:sticky md:top-32"
            >
              <img
                src={IMAGES.aboutWorkspace}
                alt="Boopathy's creative workspace with camera and editing monitors"
                className="h-full w-full object-cover grayscale-[40%] transition-all duration-[1.2s] hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030303]/60 via-transparent to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-[#030303]/50 p-4 backdrop-blur-xl">
                {ABOUT.stats.map((stat, i) => (
                  <div key={stat.label} data-testid={`about-stat-${i}`}>
                    <p className="font-serif text-2xl text-[#FAFAFA] md:text-3xl">{stat.value}</p>
                    <p className="mt-0.5 text-[10px] uppercase tracking-[0.15em] text-white/50 md:text-xs">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="md:col-span-7">
            <div className="space-y-6">
              {ABOUT.paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className={`text-base leading-relaxed text-white/60 md:text-lg ${
                    i === 0 ? "first-letter:mr-2 first-letter:float-left first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.8] first-letter:text-[#FAFAFA] md:first-letter:text-7xl" : ""
                  }`}
                  data-testid={`about-paragraph-${i}`}
                >
                  {p}
                </motion.p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
