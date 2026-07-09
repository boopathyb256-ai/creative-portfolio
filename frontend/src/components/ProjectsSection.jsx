import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { PROJECTS, PROJECT_FILTERS } from "@/data/portfolioData";
import ProjectCard from "@/components/ProjectCard";

const LAYOUT_PATTERN = [
  { span: "col-span-12", aspect: "aspect-[16/9]" },
  { span: "col-span-12 md:col-span-5", aspect: "aspect-[3/4]" },
  { span: "col-span-12 md:col-span-7", aspect: "aspect-[4/3]" },
];

const ProjectsSection = () => {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);

  const filtered =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="work"
      data-testid="projects-section"
      className="relative w-full bg-[#030303] py-24 md:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-white/50 md:text-sm">
              Selected Work
            </span>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tighter text-[#FAFAFA] md:text-6xl lg:text-7xl">
              Featured <em className="italic text-white/60">Projects</em>
            </h2>
          </div>
        </div>

        <div className="mb-12 flex flex-wrap gap-x-8 gap-y-3">
          {PROJECT_FILTERS.map((f) => (
            <button
              key={f}
              data-testid={`project-filter-${f.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setFilter(f)}
              className={`relative pb-1 text-xs uppercase tracking-[0.15em] transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-white after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.65,0.05,0.36,1)] hover:after:origin-left hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 ${
                filter === f ? "text-white after:origin-left after:scale-x-100" : "text-white/40 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-8 md:gap-10">
          {filtered.map((project, i) => {
            const layout = LAYOUT_PATTERN[i % 3];
            return (
              <ProjectCard
                key={project.id}
                project={project}
                span={layout.span}
                aspect={layout.aspect}
                index={i}
                onOpen={setActive}
              />
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#030303]/90 p-6 backdrop-blur-xl"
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
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#030303]/60 text-white transition-colors duration-200 hover:bg-[#030303]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                  aria-label="Close project details"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] text-white/50">
                    {active.category} — {active.year}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-3xl text-[#FAFAFA]">{active.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-white/60">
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
