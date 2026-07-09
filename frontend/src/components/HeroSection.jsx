import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROFILE, IMAGES } from "@/data/portfolioData";
import MagneticButton from "@/components/MagneticButton";
import TextReveal from "@/components/TextReveal";

const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const lineScale = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      data-testid="hero-section"
      className="relative flex min-h-[100vh] w-full flex-col overflow-hidden bg-[#030303]"
    >
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <img
          src={IMAGES.heroBg}
          alt="Cinematic abstract background representing motion and light"
          className="h-full w-full scale-110 object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030303]/70 via-[#030303]/70 to-[#030303]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#030303]/20 to-[#030303]" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex flex-1 flex-col justify-center px-6 md:px-10 lg:px-16"
      >
        <p
          className="mb-6 text-xs uppercase tracking-[0.3em] text-white/50 md:text-sm"
          data-testid="hero-label"
        >
          {PROFILE.experienceYears} Years — Multidisciplinary Designer
        </p>

        <h1
          className="font-serif font-black uppercase leading-[0.88] tracking-tighter text-[#FAFAFA] text-[16vw] sm:text-[13vw] md:text-[11vw] lg:text-[9.5vw]"
          data-testid="hero-heading"
        >
          <TextReveal text="BOOPATHY" delay={0.1} />
          <br />
          <TextReveal text="M." delay={0.35} />
        </h1>

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="font-serif text-2xl italic text-white/70 sm:text-3xl"
          >
            Design that moves.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="max-w-md text-base text-white/50 md:text-lg md:text-right"
          >
            {PROFILE.tagline}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.95 }}
          className="mt-12 flex flex-wrap items-center gap-4"
        >
          <MagneticButton>
            <button
              data-testid="hero-view-work-button"
              onClick={() => document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" })}
              className="rounded-full bg-white px-8 py-3.5 text-sm font-medium uppercase tracking-[0.15em] text-black transition-colors duration-300 hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            >
              View Work
            </button>
          </MagneticButton>
          <MagneticButton>
            <button
              data-testid="hero-contact-button"
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-medium uppercase tracking-[0.15em] text-white backdrop-blur-xl transition-colors duration-300 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            >
              Start a Project
            </button>
          </MagneticButton>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="relative z-10 mb-10 flex flex-col items-center gap-3 self-center text-white/40"
        aria-hidden="true"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div style={{ scaleY: lineScale }} className="h-10 w-px origin-top bg-white/40" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
