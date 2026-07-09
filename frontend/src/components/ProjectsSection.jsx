import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { PROJECTS, PROJECT_FILTERS } from "@/data/portfolioData";

const ProjectsSection = () => {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);

  const filtered =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="work"
      data-testid="projects-section"
      className="relative w-full bg-black py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-neutral-500">
              Selected Work
            </span>
            <h2 className="mt-4 font-serif text-4xl tracking-tight text-white md:text-5xl lg:text-6xl">
              Featured <em className="italic text-neutral-300">Projects</em>
            </h2>
          </div>
        </div>

        <div className="mb-12 flex flex-wrap gap-3">
          {PROJECT_FILTERS.map((f) => (
            <button
              key={f}
              data-testid={`project-filter-${f.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-wide transition-colors duration-200 ${
                filter === f
                  ? "border-white bg-white text-black"
                  : "border-white/15 text-neutral-400 hover:border-white/40 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
              onClick={() => setActive(project)}
              className="group cursor-pointer"
              data-testid={`project-card-${project.id}`}
            >
              <div className="relative aspect-[4/3] max-h-[80vh] overflow-hidden rounded-2xl border border-white/10">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover grayscale transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-black/20 transition-opacity duration-300 group-hover:bg-black/0" />
                <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 backdrop-blur-xl transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={18} className="text-white" />
                </div>
              </div>
              <div className="mt-4 flex items-start justify-between transition-transform duration-300 group-hover:translate-x-2">
                <div>
                  <h3 className="font-serif text-xl text-white md:text-2xl">{project.title}</h3>
                  <p className="mt-1 text-sm text-neutral-500">{project.category}</p>
                </div>
                <span className="text-xs uppercase tracking-wide text-neutral-500">
                  {project.year}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-6 backdrop-blur-xl"
            data-testid="project-modal"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-[#0A0A0A]"
            >
              <div className="relative aspect-[16/9]">
                <img src={active.image} alt={active.title} className="h-full w-full object-cover" />
                <button
                  data-testid="project-modal-close-button"
                  onClick={() => setActive(null)}
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition-colors duration-200 hover:bg-black/80"
                  aria-label="Close project details"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                    {active.category} — {active.year}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-3xl text-white">{active.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-neutral-400">
                  {active.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
