import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { PROFILE, IMAGES } from "@/data/portfolioData";

const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      data-testid="hero-section"
      className="relative flex min-h-[100vh] w-full flex-col items-center justify-center overflow-hidden bg-black"
    >
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <img
          src={IMAGES.heroBg}
          alt="Cinematic abstract background"
          className="h-full w-full scale-110 object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/20 to-black" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 flex flex-col items-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6 text-xs uppercase tracking-[0.3em] text-neutral-400"
          data-testid="hero-label"
        >
          {PROFILE.experienceYears} Years — Multidisciplinary Designer
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-5xl leading-none tracking-tighter text-white sm:text-7xl lg:text-[7vw]"
          data-testid="hero-heading"
        >
          BOOPATHY M.
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-4 font-serif text-2xl italic text-neutral-300 sm:text-3xl"
        >
          Design that moves.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 max-w-xl text-base text-neutral-400 md:text-lg"
        >
          {PROFILE.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            data-testid="hero-view-work-button"
            onClick={() => document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" })}
            className="group relative overflow-hidden rounded-full bg-white px-8 py-3.5 text-sm font-medium uppercase tracking-[0.15em] text-black transition-transform duration-300 hover:scale-105"
          >
            View Work
          </button>
          <button
            data-testid="hero-contact-button"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-medium uppercase tracking-[0.15em] text-white backdrop-blur-xl transition-colors duration-300 hover:bg-white/10"
          >
            Start a Project
          </button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-10 z-10 flex flex-col items-center gap-2 text-neutral-500"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
